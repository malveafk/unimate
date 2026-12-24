"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/utils/supabase/client";
import { formatCurrency } from "@/utils/formatCurrency";
import AuthModal from "../components/AuthModal";
import AccountIcon from "../components/AccountIcon";
import { housingCityCoords } from "@/app/data/housing-cities";

// ── Types (only the columns this page needs) ───────────────────────────────

type MyListing = {
  id: string;
  title: string;
  city: string;
  price: number;
  available_from: string | null;
  // From supabase/housing_partner_listings.sql: the gallery, the end of the
  // availability and the address. Older databases may not have them.
  available_to?: string | null;
  image?: string[] | null;
  address?: string | null;
  // From supabase/migrations/20261210130000_housing_listing_ical.sql.
  ical_url?: string | null;
  // From supabase/migrations/20261210150000_housing_ical_sync.sql: the daily sync.
  ical_synced_at?: string | null;
  ical_error?: string | null;
  description: string | null;
  link: string | null;
  photo_path: string | null;
  is_active: boolean;
  // Only present once supabase/housing_listing_review.sql has been run.
  status?: "pending" | "approved" | "rejected";
  created_at: string;
};

const LISTING_COLS = "id, title, city, price, available_from, description, link, photo_path, is_active, created_at";
const PARTNER_COLS = "available_to, image, address";
const ICAL_COL = "ical_url";
const ICAL_SYNC_COLS = "ical_synced_at, ical_error";

// A sponsored agency (supabase/migrations/20261210120000_housing_agencies.sql).
type Agency = { source: string; name: string };

// ── Small UI pieces ─────────────────────────────────────────────────────────

const card: React.CSSProperties = {
  background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 18,
  padding: "26px 28px", display: "flex", flexDirection: "column", gap: 16,
};

function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div>
      <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "var(--text-1)", letterSpacing: "-0.3px" }}>{title}</h2>
      {subtitle && <p style={{ margin: "4px 0 0", fontSize: 13, color: "var(--text-3)", lineHeight: 1.6 }}>{subtitle}</p>}
    </div>
  );
}

function Pill({ label, rgb }: { label: string; rgb: string }) {
  return (
    <span style={{
      display: "inline-block", padding: "3px 10px", borderRadius: 999, fontSize: 11, fontWeight: 700,
      background: `rgba(${rgb},0.12)`, border: `1px solid rgba(${rgb},0.3)`, color: `rgb(${rgb})`,
      whiteSpace: "nowrap",
    }}>{label}</span>
  );
}

function Button({ children, onClick, tone = "default", disabled, type = "button" }: {
  children: React.ReactNode; onClick?: () => void; tone?: "default" | "primary" | "danger"; disabled?: boolean; type?: "button" | "submit";
}) {
  const styles: Record<string, React.CSSProperties> = {
    default: { background: "transparent", border: "1px solid var(--border-strong)", color: "var(--text-1)" },
    primary: { background: "var(--text-1)", border: "1px solid var(--text-1)", color: "var(--bg)" },
    danger: { background: "rgba(248,113,113,0.08)", border: "1px solid rgba(248,113,113,0.35)", color: "#f87171" },
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        ...styles[tone], padding: "9px 16px", borderRadius: 10, fontSize: 13, fontWeight: 600,
        cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.5 : 1, fontFamily: "inherit",
      }}
    >
      {children}
    </button>
  );
}

const inputStyle: React.CSSProperties = {
  padding: "10px 13px", borderRadius: 10, border: "1px solid var(--border)", background: "var(--surface-2)",
  color: "var(--text-1)", fontSize: 14, outline: "none", fontFamily: "inherit", width: "100%", boxSizing: "border-box",
};

function listingStatus(l: MyListing, isAgency = false): { label: string; rgb: string; note: string } {
  if (l.status === "pending") return { label: "Waiting for review", rgb: "251,191,36", note: "We check every listing before it goes on the map. This usually takes a day or two." };
  if (l.status === "rejected") return { label: "Not approved", rgb: "248,113,113", note: "This listing wasn't approved. Email us if you'd like to know why." };
  if (!l.is_active) return { label: "Hidden", rgb: "150,150,150", note: "Only you can see it. Show it again whenever you like." };
  return { label: "Live on the map", rgb: "52,211,153", note: isAgency ? "Students can see this listing. Hide it when it is booked." : "Students can see this listing." };
}

// ── Page ────────────────────────────────────────────────────────────────────

export default function AccountPage() {
  const supabase = createClient();
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(true);
  const [authOpen, setAuthOpen] = useState(false);

  const [listings, setListings] = useState<MyListing[]>([]);
  const [loadError, setLoadError] = useState("");
  const [agency, setAgency] = useState<Agency | null>(null);
  // Whether the database has the calendar column yet: the field is shown only then.
  const [icalSupported, setIcalSupported] = useState(false);

  // ── Data ──
  const load = useCallback(async (uid: string) => {
    // `status` only exists after the listing-review SQL has been run, so ask
    // for it first and fall back to the older columns if the database says no.
    const fetchListings = (cols: string) => supabase.from("housing_listings").select(cols)
      .eq("created_by", uid).order("created_at", { ascending: false });
    // An agency can have hundreds of listings: read them in pages, because
    // the database answers at most 1,000 rows at a time.
    const fetchAll = async (cols: string) => {
      const rows: MyListing[] = [];
      for (let from = 0; ; from += 1000) {
        const res = await fetchListings(cols).range(from, from + 999);
        if (res.error) return { error: res.error, rows };
        rows.push(...(res.data as unknown as MyListing[]));
        if (res.data.length < 1000) return { error: null, rows };
      }
    };
    let res = await fetchAll(`${LISTING_COLS}, ${PARTNER_COLS}, ${ICAL_COL}, ${ICAL_SYNC_COLS}, status`);
    if (res.error) res = await fetchAll(`${LISTING_COLS}, ${PARTNER_COLS}, ${ICAL_COL}, status`);
    setIcalSupported(!res.error);
    if (res.error) res = await fetchAll(`${LISTING_COLS}, ${PARTNER_COLS}, status`);
    if (res.error) res = await fetchAll(`${LISTING_COLS}, status`);
    if (res.error) res = await fetchAll(LISTING_COLS);
    setLoadError(res.error ? "Couldn't load your listings. Please refresh the page." : "");
    setListings(res.rows);

    // No row (or no table yet, before the agencies migration) = not an agency.
    const { data: agencyRow } = await supabase.from("housing_agencies").select("source, name").eq("user_id", uid).maybeSingle();
    setAgency((agencyRow as Agency | null) ?? null);
  }, [supabase]);


  // ── Auth ──
  useEffect(() => {
    supabase.auth.getUser()
      .then(({ data }) => {
        setUser(data.user);
        if (data.user) load(data.user.id);
      })
      .catch(() => setUser(null))
      .finally(() => setChecking(false));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      // Signing in from this page (via the modal) should load their data too.
      if (event === "SIGNED_IN" && session?.user) load(session.user.id);
    });
    return () => subscription.unsubscribe();
  }, [supabase, load]);


  // ── Signed-out / loading states ──
  if (checking) {
    return <div style={{ maxWidth: 820, margin: "0 auto", padding: "80px 24px", color: "var(--text-3)", fontSize: 14 }}>Loading your account…</div>;
  }

  if (!user) {
    return (
      <div style={{ maxWidth: 520, margin: "0 auto", padding: "100px 24px", textAlign: "center" }}>
        <div style={{ color: "var(--text-1)", display: "flex", justifyContent: "center", marginBottom: 20 }}><AccountIcon size={56} /></div>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: "var(--text-1)", margin: "0 0 10px", letterSpacing: "-0.6px" }}>Your account</h1>
        <p style={{ fontSize: 14, color: "var(--text-2)", lineHeight: 1.7, margin: "0 0 24px" }}>
          Sign in to manage your apartment listings and your account settings.
        </p>
        <Button tone="primary" onClick={() => setAuthOpen(true)}>Sign in</Button>
        {authOpen && <AuthModal onClose={() => setAuthOpen(false)} />}
      </div>
    );
  }

  const provider = (user.app_metadata?.provider as string | undefined) ?? "email";

  return (
    <div style={{ maxWidth: 820, margin: "0 auto", padding: "56px 24px 96px", display: "flex", flexDirection: "column", gap: 22 }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 6 }}>
        <div style={{ color: "var(--text-1)", flexShrink: 0 }}><AccountIcon size={52} /></div>
        <div style={{ minWidth: 0 }}>
          <h1 style={{ margin: 0, fontSize: 30, fontWeight: 800, color: "var(--text-1)", letterSpacing: "-0.7px" }}>My account</h1>
          <p style={{ margin: "4px 0 0", fontSize: 14, color: "var(--text-2)", overflow: "hidden", textOverflow: "ellipsis" }}>{user.email}</p>
        </div>
      </div>

      {loadError && <p style={{ margin: 0, fontSize: 13, color: "#f87171" }}>{loadError}</p>}

      <AccountSection user={user} provider={provider} onSignOut={async () => { await supabase.auth.signOut(); router.push("/"); }} />
      <ListingsSection userId={user.id} agency={agency} icalSupported={icalSupported} listings={listings} onChanged={() => load(user.id)} />
      <DeleteSection onDeleted={async () => { await supabase.auth.signOut(); router.push("/"); }} />
    </div>
  );
}

// ── Account details + password ──────────────────────────────────────────────

function AccountSection({ user, provider, onSignOut }: { user: User; provider: string; onSignOut: () => void }) {
  const supabase = createClient();
  const [showPw, setShowPw] = useState(false);
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  async function changePassword(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    if (pw.length < 8) return setMsg({ ok: false, text: "Password must be at least 8 characters." });
    if (pw !== pw2) return setMsg({ ok: false, text: "Passwords don't match." });
    setSaving(true);
    const { error } = await supabase.auth.updateUser({ password: pw });
    setSaving(false);
    if (error) setMsg({ ok: false, text: error.message });
    else { setMsg({ ok: true, text: "Password updated." }); setPw(""); setPw2(""); setShowPw(false); }
  }

  const joined = new Date(user.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

  return (
    <section style={card}>
      <SectionTitle title="Account" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
        {[
          { label: "Email", value: user.email ?? "—" },
          { label: "Signs in with", value: provider === "google" ? "Google" : "Email and password" },
          { label: "Member since", value: joined },
        ].map(({ label, value }) => (
          <div key={label} style={{ background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 10, padding: "10px 14px", minWidth: 0 }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-3)", fontFamily: "var(--font-mono)", marginBottom: 4 }}>{label}</div>
            <div style={{ fontSize: 14, color: "var(--text-1)", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis" }}>{value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
        <Button onClick={() => { setShowPw(v => !v); setMsg(null); }}>
          {provider === "google" ? "Set a password" : "Change password"}
        </Button>
        <Button onClick={onSignOut}>Sign out</Button>
      </div>

      {showPw && (
        <form onSubmit={changePassword} style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 360 }}>
          {provider === "google" && (
            <p style={{ margin: 0, fontSize: 12, color: "var(--text-3)", lineHeight: 1.6 }}>
              Optional: lets you sign in with your email as well as with Google.
            </p>
          )}
          <input type="password" placeholder="New password (8+ characters)" value={pw} onChange={e => setPw(e.target.value)} style={inputStyle} />
          <input type="password" placeholder="Confirm new password" value={pw2} onChange={e => setPw2(e.target.value)} style={inputStyle} />
          <div><Button type="submit" tone="primary" disabled={saving}>{saving ? "Saving…" : "Save password"}</Button></div>
        </form>
      )}
      {msg && <p style={{ margin: 0, fontSize: 13, color: msg.ok ? "var(--green)" : "#f87171" }}>{msg.text}</p>}
    </section>
  );
}

// ── Apartment listings ──────────────────────────────────────────────────────

const PAGE_SIZE = 20;
const MAX_PHOTOS = 20;
const MAX_PHOTO_BYTES = 8 * 1024 * 1024;
const PHOTO_BUCKET = "housing-photos";

function ListingsSection({ userId, agency, icalSupported, listings, onChanged }: {
  userId: string; agency: Agency | null; icalSupported: boolean; listings: MyListing[]; onChanged: () => void;
}) {
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(PAGE_SIZE);
  const [adding, setAdding] = useState(false);

  const q = query.trim().toLowerCase();
  const filtered = q
    ? listings.filter(l => `${l.title} ${l.city} ${l.address ?? ""}`.toLowerCase().includes(q))
    : listings;

  const subtitle = listings.length === 0
    ? (agency ? "No listings yet. Add your first one." : "You haven't posted an apartment yet.")
    : `${listings.length} listing${listings.length === 1 ? "" : "s"}`;

  return (
    <section style={card}>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "flex-start", flexWrap: "wrap" }}>
        <SectionTitle title={agency ? `${agency.name} listings` : "My apartment listings"} subtitle={subtitle} />
        {agency ? (
          !adding && <Button tone="primary" onClick={() => setAdding(true)}>Add a listing</Button>
        ) : (
          <Link href="/housing/post-listing" style={{ textDecoration: "none" }}><Button tone="primary">Post an apartment</Button></Link>
        )}
      </div>

      {agency && (
        <p style={{ margin: 0, fontSize: 13, color: "var(--text-2)", lineHeight: 1.6 }}>
          What you change here goes live on 4UNI straight away. Hide a listing when it is booked and show it again when it is free.
        </p>
      )}

      {adding && agency && (
        <ListingForm
          userId={userId}
          agency={agency}
          icalSupported={icalSupported}
          onCancel={() => setAdding(false)}
          onSaved={() => { setAdding(false); onChanged(); }}
        />
      )}

      {listings.length > PAGE_SIZE && (
        <input
          style={inputStyle}
          value={query}
          onChange={e => { setQuery(e.target.value); setShown(PAGE_SIZE); }}
          placeholder="Search by title, area or address"
        />
      )}

      {filtered.slice(0, shown).map(l => <ListingRow key={l.id} userId={userId} agency={agency} icalSupported={icalSupported} listing={l} onChanged={onChanged} />)}

      {q && filtered.length === 0 && <p style={{ margin: 0, fontSize: 13, color: "var(--text-3)" }}>No listing matches that search.</p>}
      {filtered.length > shown && (
        <div><Button onClick={() => setShown(n => n + PAGE_SIZE)}>Show more ({filtered.length - shown} left)</Button></div>
      )}
    </section>
  );
}

function normalizeLink(raw: string): string | null {
  const v = raw.trim();
  if (!v) return "";
  const withScheme = /^https?:\/\//i.test(v) ? v : `https://${v}`;
  try {
    const url = new URL(withScheme);
    return url.hostname.includes(".") ? url.toString() : null;
  } catch {
    return null;
  }
}

/**
 * The storage path of a photo URL, when the photo is one this account uploaded
 * to our bucket; null for any other URL (a partner's own image server). Only
 * those files are ours to delete.
 */
function ownPhotoPath(url: string, userId: string): string | null {
  const marker = `/storage/v1/object/public/${PHOTO_BUCKET}/`;
  const at = url.indexOf(marker);
  if (at < 0) return null;
  const path = decodeURIComponent(url.slice(at + marker.length));
  return path.startsWith(`${userId}/`) ? path : null;
}

/** All the photos of a listing, gallery first, the older single photo as a fallback. */
function listingPhotos(listing: MyListing, supabase: ReturnType<typeof createClient>): string[] {
  if (listing.image && listing.image.length > 0) return listing.image;
  if (listing.photo_path) return [supabase.storage.from(PHOTO_BUCKET).getPublicUrl(listing.photo_path).data.publicUrl];
  return [];
}

function PhotoEditor({ userId, photos, onChange, disabled }: {
  userId: string; photos: string[]; onChange: (next: string[]) => void; disabled?: boolean;
}) {
  const supabase = createClient();
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function upload(files: FileList | null) {
    if (!files || files.length === 0) return;
    setError("");
    const room = MAX_PHOTOS - photos.length;
    const chosen = Array.from(files).slice(0, Math.max(room, 0));
    if (chosen.length < files.length) setError(`A listing can have up to ${MAX_PHOTOS} photos.`);
    setUploading(true);
    const added: string[] = [];
    for (const file of chosen) {
      if (!file.type.startsWith("image/")) { setError("Only image files can be added."); continue; }
      if (file.size > MAX_PHOTO_BYTES) { setError("Each photo must be under 8 MB."); continue; }
      const ext = (file.name.split(".").pop() ?? "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg";
      // Flat under the account's folder: the storage policies allow writes
      // there, and account deletion empties exactly that folder.
      const path = `${userId}/${crypto.randomUUID()}.${ext}`;
      const { error: upErr } = await supabase.storage.from(PHOTO_BUCKET).upload(path, file, { contentType: file.type });
      if (upErr) { setError("A photo couldn't be uploaded. Please try again."); continue; }
      added.push(supabase.storage.from(PHOTO_BUCKET).getPublicUrl(path).data.publicUrl);
    }
    setUploading(false);
    if (added.length) onChange([...photos, ...added]);
  }

  function move(i: number, by: number) {
    const j = i + by;
    if (j < 0 || j >= photos.length) return;
    const next = [...photos];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ fontSize: 12, color: "var(--text-3)" }}>Photos ({photos.length}/{MAX_PHOTOS}). The first one is the cover.</div>
      {photos.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))", gap: 8 }}>
          {photos.map((url, i) => (
            <div key={`${i}-${url}`} style={{ position: "relative", border: "1px solid var(--border)", borderRadius: 8, overflow: "hidden", background: "var(--surface-2)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={url} alt="" style={{ width: "100%", height: 80, objectFit: "cover", display: "block" }} />
              <div style={{ display: "flex", justifyContent: "space-between", padding: 4, gap: 4 }}>
                <PhotoButton label="Move left" onClick={() => move(i, -1)} disabled={disabled || i === 0}>&larr;</PhotoButton>
                <PhotoButton label="Remove photo" onClick={() => onChange(photos.filter((_, k) => k !== i))} disabled={disabled}>&times;</PhotoButton>
                <PhotoButton label="Move right" onClick={() => move(i, 1)} disabled={disabled || i === photos.length - 1}>&rarr;</PhotoButton>
              </div>
            </div>
          ))}
        </div>
      )}
      <label style={{ alignSelf: "flex-start" }}>
        <input
          type="file" accept="image/*" multiple hidden
          disabled={disabled || uploading || photos.length >= MAX_PHOTOS}
          onChange={e => { upload(e.target.files); e.target.value = ""; }}
        />
        <span style={{
          display: "inline-block", padding: "8px 14px", borderRadius: 10, fontSize: 13, fontWeight: 600,
          border: "1px solid var(--border-strong)", color: "var(--text-1)",
          cursor: disabled || uploading || photos.length >= MAX_PHOTOS ? "default" : "pointer",
          opacity: disabled || uploading || photos.length >= MAX_PHOTOS ? 0.5 : 1,
        }}>
          {uploading ? "Uploading…" : "Add photos"}
        </span>
      </label>
      {error && <p style={{ margin: 0, fontSize: 12, color: "#f87171" }}>{error}</p>}
    </div>
  );
}

function PhotoButton({ children, label, onClick, disabled }: { children: React.ReactNode; label: string; onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button" aria-label={label} title={label} onClick={onClick} disabled={disabled}
      style={{
        flex: 1, padding: "2px 0", borderRadius: 6, border: "1px solid var(--border)", background: "var(--panel)",
        color: "var(--text-1)", fontSize: 13, cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.35 : 1, fontFamily: "inherit",
      }}
    >
      {children}
    </button>
  );
}

type FormState = {
  title: string; city: string; price: string; availableFrom: string; availableTo: string;
  description: string; link: string; photos: string[]; ical: string;
};

function formFrom(listing: MyListing | null, photos: string[], city: string): FormState {
  return {
    title: listing?.title ?? "",
    city: listing?.city ?? city,
    price: listing ? String(listing.price) : "",
    availableFrom: listing?.available_from ?? "",
    availableTo: listing?.available_to ?? "",
    description: listing?.description ?? "",
    link: listing?.link ?? "",
    photos,
    ical: listing?.ical_url ?? "",
  };
}

/** Checks the form; returns the error to show, or the columns to write. */
/**
 * A calendar link as stored: "" for none, null when it isn't a web address.
 * Booking systems often hand out webcal:// links, which are the same address
 * over https.
 */
function normalizeIcal(raw: string): string | null {
  const v = raw.trim();
  if (!v) return "";
  const withScheme = v.replace(/^webcals?:\/\//i, "https://");
  if (!/^https?:\/\//i.test(withScheme) || withScheme.length > 2000) return null;
  try {
    return new URL(withScheme).hostname.includes(".") ? withScheme : null;
  } catch {
    return null;
  }
}

function validate(form: FormState, currentCity?: string, icalSupported = false): { error: string } | { values: Record<string, unknown> } {
  const price = Number(form.price);
  const link = normalizeLink(form.link);
  const ical = normalizeIcal(form.ical);
  if (!form.title.trim()) return { error: "Please add a title." };
  // A listing may sit in a city the list doesn't have (an older entry): keeping it is fine.
  if (!housingCityCoords[form.city] && form.city !== currentCity) return { error: "Please choose a city." };
  if (!Number.isFinite(price) || price <= 0) return { error: "Please enter a valid monthly rent." };
  if (form.availableFrom && form.availableTo && form.availableTo < form.availableFrom) {
    return { error: "\"Available until\" must come after \"Available from\"." };
  }
  if (form.description.trim().length < 20) return { error: "The description needs at least 20 characters." };
  if (link === null) return { error: "That website doesn't look like a web address." };
  if (ical === null) return { error: "The calendar link doesn't look right. Copy the iCal export link of this room from your booking system." };
  return {
    values: {
      title: form.title.trim(),
      city: form.city,
      price: Math.round(price),
      available_from: form.availableFrom || null,
      available_to: form.availableTo || null,
      description: form.description.trim(),
      link: link || null,
      image: form.photos,
      // Only once the database has the column: older databases would refuse the write.
      ...(icalSupported ? { ical_url: ical || null } : {}),
    },
  };
}

function ListingFields({ form, setForm, userId, busy, cityLocked, icalSupported }: {
  form: FormState; setForm: React.Dispatch<React.SetStateAction<FormState>>; userId: string; busy: boolean; cityLocked: boolean; icalSupported: boolean;
}) {
  const label: React.CSSProperties = { display: "flex", flexDirection: "column", gap: 4, fontSize: 12, color: "var(--text-3)" };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <input style={inputStyle} value={form.title} maxLength={120} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="Title" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 10 }}>
        <label style={label}>City
          <select style={inputStyle} value={form.city} disabled={cityLocked} onChange={e => setForm(f => ({ ...f, city: e.target.value }))}>
            <option value="">Choose a city</option>
            {Object.keys(housingCityCoords).sort().map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <label style={label}>Rent, € per month
          <input style={inputStyle} inputMode="numeric" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value.replace(/[^0-9]/g, "") }))} placeholder="e.g. 650" />
        </label>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 10 }}>
        <label style={label}>Available from
          <input style={{ ...inputStyle, colorScheme: "dark" }} type="date" value={form.availableFrom} onChange={e => setForm(f => ({ ...f, availableFrom: e.target.value }))} />
        </label>
        <label style={label}>Available until (optional)
          <input style={{ ...inputStyle, colorScheme: "dark" }} type="date" value={form.availableTo} onChange={e => setForm(f => ({ ...f, availableTo: e.target.value }))} />
        </label>
      </div>
      <textarea style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }} rows={5} maxLength={2000} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Description" />
      <input style={inputStyle} value={form.link} onChange={e => setForm(f => ({ ...f, link: e.target.value }))} placeholder="Your website or contact page (optional)" />
      {icalSupported && (
        <label style={label}>Calendar link (iCal, optional)
          <input style={inputStyle} value={form.ical} onChange={e => setForm(f => ({ ...f, ical: e.target.value }))} placeholder="https://… .ics, from Airbnb, Booking or your booking system" />
          <span style={{ lineHeight: 1.5 }}>
            The export link of this room&apos;s booking calendar. Once a day 4UNI reads it and sets the dates above from it (and hides the room if it has no free month in the next 18 months), so changes you type in the dates are replaced at the next check.
          </span>
        </label>
      )}
      <PhotoEditor userId={userId} photos={form.photos} onChange={photos => setForm(f => ({ ...f, photos }))} disabled={busy} />
    </div>
  );
}

/** Deletes the files of photos that were in `before` and are no longer in `after`, when they are ours. */
async function removeDroppedPhotos(supabase: ReturnType<typeof createClient>, userId: string, before: string[], after: string[]) {
  const kept = new Set(after);
  const paths = before.filter(u => !kept.has(u)).map(u => ownPhotoPath(u, userId)).filter((p): p is string => Boolean(p));
  if (paths.length) await supabase.storage.from(PHOTO_BUCKET).remove(paths);
}

/** The "Add a listing" form of a sponsored agency. */
function ListingForm({ userId, agency, icalSupported, onCancel, onSaved }: {
  userId: string; agency: Agency; icalSupported: boolean; onCancel: () => void; onSaved: () => void;
}) {
  const supabase = createClient();
  const [form, setForm] = useState<FormState>(() => formFrom(null, [], ""));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function save() {
    setError("");
    const checked = validate(form, undefined, icalSupported);
    if ("error" in checked) return setError(checked.error);
    setBusy(true);
    // status and source are set by the database (the review trigger): an
    // agency's listing is published at once, under its badge.
    const { error } = await supabase.from("housing_listings").insert({
      ...checked.values,
      created_by: userId,
      platform: agency.name,
      is_active: true,
    });
    setBusy(false);
    if (error) setError("Couldn't add this listing. Please try again.");
    else onSaved();
  }

  async function cancel() {
    // Photos uploaded for a listing that was never saved belong to nothing.
    await removeDroppedPhotos(supabase, userId, form.photos, []);
    onCancel();
  }

  return (
    <div style={{ border: "1px solid var(--border-strong)", borderRadius: 14, padding: 16, display: "flex", flexDirection: "column", gap: 12, background: "var(--panel)" }}>
      <div style={{ fontSize: 15, fontWeight: 700, color: "var(--text-1)" }}>New listing</div>
      <ListingFields form={form} setForm={setForm} userId={userId} busy={busy} cityLocked={false} icalSupported={icalSupported} />
      <div style={{ display: "flex", gap: 10 }}>
        <Button tone="primary" onClick={save} disabled={busy}>{busy ? "Publishing…" : "Publish"}</Button>
        <Button onClick={cancel} disabled={busy}>Cancel</Button>
      </div>
      {error && <p style={{ margin: 0, fontSize: 13, color: "#f87171" }}>{error}</p>}
    </div>
  );
}

function ListingRow({ userId, agency, icalSupported, listing, onChanged }: {
  userId: string; agency: Agency | null; icalSupported: boolean; listing: MyListing; onChanged: () => void;
}) {
  const supabase = createClient();
  const photos = listingPhotos(listing, supabase);
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState<FormState>(() => formFrom(listing, photos, listing.city));

  const status = listingStatus(listing, Boolean(agency));

  function startEditing() {
    setForm(formFrom(listing, photos, listing.city));
    setEditing(true);
  }

  async function toggleVisible() {
    setBusy(true); setError("");
    const { error } = await supabase.from("housing_listings").update({ is_active: !listing.is_active }).eq("id", listing.id);
    setBusy(false);
    if (error) setError("Couldn't update this listing. Please try again.");
    else onChanged();
  }

  async function save() {
    setError("");
    const checked = validate(form, listing.city, icalSupported);
    if ("error" in checked) return setError(checked.error);
    // Untouched gallery: leave the column alone. A listing that only had the
    // older single photo would otherwise gain a copy of it in `image`, which
    // counts as an edit and, for anyone but an agency, costs the approval.
    if (form.photos.join("\n") === photos.join("\n")) delete checked.values.image;
    setBusy(true);
    const { error } = await supabase.from("housing_listings").update(checked.values).eq("id", listing.id);
    if (!error) await removeDroppedPhotos(supabase, userId, photos, form.photos);
    setBusy(false);
    if (error) setError("Couldn't save your changes. Please try again.");
    else { setEditing(false); onChanged(); }
  }

  async function cancel() {
    // Photos uploaded during this edit and not saved belong to nothing.
    await removeDroppedPhotos(supabase, userId, form.photos, photos);
    setEditing(false); setError("");
  }

  async function remove() {
    if (!window.confirm(`Delete "${listing.title}"? This can't be undone.`)) return;
    setBusy(true); setError("");
    const { error } = await supabase.from("housing_listings").delete().eq("id", listing.id);
    if (!error) {
      const paths = [listing.photo_path, ...photos.map(u => ownPhotoPath(u, userId))]
        .filter((p): p is string => Boolean(p));
      if (paths.length) await supabase.storage.from(PHOTO_BUCKET).remove([...new Set(paths)]);
    }
    setBusy(false);
    if (error) setError("Couldn't delete this listing. Please try again.");
    else onChanged();
  }

  const dates = [
    listing.available_from && `from ${formatDay(listing.available_from)}`,
    listing.available_to && `until ${formatDay(listing.available_to)}`,
  ].filter(Boolean).join(" ");

  return (
    <div style={{ border: "1px solid var(--border)", borderRadius: 14, padding: 16, display: "flex", flexDirection: "column", gap: 12, background: "var(--panel)" }}>
      <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
        {photos[0] && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={photos[0]} alt="" loading="lazy" style={{ width: 84, height: 64, objectFit: "cover", borderRadius: 8, border: "1px solid var(--border)", flexShrink: 0 }} />
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "flex-start", flexWrap: "wrap" }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: "var(--text-1)" }}>{listing.title}</div>
            <Pill label={status.label} rgb={status.rgb} />
          </div>
          <div style={{ fontSize: 13, color: "var(--text-2)", marginTop: 3 }}>
            {listing.city} · {formatCurrency(listing.price)}/month{dates ? ` · ${dates}` : ""}
          </div>
          {icalSupported && <CalendarStatus listing={listing} />}
          <div style={{ fontSize: 12, color: "var(--text-3)", marginTop: 6, lineHeight: 1.5 }}>{status.note}</div>
        </div>
      </div>

      {editing ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <ListingFields form={form} setForm={setForm} userId={userId} busy={busy} cityLocked={!agency} icalSupported={icalSupported} />
          {!agency && listing.status === "approved" && (
            <p style={{ margin: 0, fontSize: 12, color: "var(--text-3)" }}>Saving changes sends a live listing back for a quick review before it shows again.</p>
          )}
          <div style={{ display: "flex", gap: 10 }}>
            <Button tone="primary" onClick={save} disabled={busy}>{busy ? "Saving…" : "Save changes"}</Button>
            <Button onClick={cancel} disabled={busy}>Cancel</Button>
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <Button onClick={startEditing} disabled={busy}>Edit</Button>
          {listing.status !== "rejected" && (
            <Button onClick={toggleVisible} disabled={busy}>{listing.is_active ? "Hide" : "Show again"}</Button>
          )}
          <Button tone="danger" onClick={remove} disabled={busy}>Delete</Button>
        </div>
      )}
      {error && <p style={{ margin: 0, fontSize: 13, color: "#f87171" }}>{error}</p>}
    </div>
  );
}

/** One line under a listing: whether its calendar is linked, last read, or failing. */
function CalendarStatus({ listing }: { listing: MyListing }) {
  if (!listing.ical_url) {
    return <div style={{ fontSize: 12, marginTop: 4, color: "var(--text-3)" }}>No calendar linked: keep the dates up to date by hand.</div>;
  }
  if (listing.ical_error) {
    return (
      <div style={{ fontSize: 12, marginTop: 4, color: "#f87171" }}>
        Calendar linked, but the last check failed ({listing.ical_error}). The dates were left as they were.
      </div>
    );
  }
  const when = listing.ical_synced_at
    ? new Date(listing.ical_synced_at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })
    : null;
  return (
    <div style={{ fontSize: 12, marginTop: 4, color: "var(--green)" }}>
      {when ? `Dates follow your calendar · last checked ${when}` : "Calendar linked · first check within a day"}
    </div>
  );
}

function formatDay(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

// ── Delete account ──────────────────────────────────────────────────────────

function DeleteSection({ onDeleted }: { onDeleted: () => void }) {
  const [open, setOpen] = useState(false);
  const [confirmText, setConfirmText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function deleteAccount() {
    setBusy(true); setError("");
    try {
      const res = await fetch("/api/account/delete", { method: "POST" });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error ?? "Something went wrong.");
      onDeleted();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
      setBusy(false);
    }
  }

  return (
    <section style={{ ...card, border: "1px solid rgba(248,113,113,0.25)" }}>
      <SectionTitle
        title="Delete account"
        subtitle="Permanently deletes your account, your apartment listings and your AI chats. This can't be undone."
      />
      {!open ? (
        <div><Button tone="danger" onClick={() => setOpen(true)}>Delete my account</Button></div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 360 }}>
          <label style={{ fontSize: 13, color: "var(--text-2)" }}>Type <strong style={{ color: "var(--text-1)" }}>DELETE</strong> to confirm</label>
          <input style={inputStyle} value={confirmText} onChange={e => setConfirmText(e.target.value)} placeholder="DELETE" autoComplete="off" />
          <div style={{ display: "flex", gap: 10 }}>
            <Button tone="danger" onClick={deleteAccount} disabled={busy || confirmText !== "DELETE"}>
              {busy ? "Deleting…" : "Permanently delete"}
            </Button>
            <Button onClick={() => { setOpen(false); setConfirmText(""); setError(""); }} disabled={busy}>Cancel</Button>
          </div>
        </div>
      )}
      {error && <p style={{ margin: 0, fontSize: 13, color: "#f87171" }}>{error}</p>}
    </section>
  );
}
