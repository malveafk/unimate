import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { createAdminClient } from "@/utils/supabase/admin";
import { isAdminEmail } from "@/utils/adminEmails";
import { formatCurrency } from "@/utils/formatCurrency";
import { approveListing, rejectListing, actionReport, dismissReport, addAgency, removeAgency, assignListing } from "./actions";
import { REPORT_REASONS } from "@/utils/reportReasons";
import { PARTNER_THEMES } from "@/app/data/housing-partners";
import { PARTNER_CLICK_PLACEMENTS, type PartnerClickPlacement } from "@/utils/partnerClicks";

// One row of partner_click_counts().
type PartnerClickCount = { partner: string; placement: string; clicks: number | string };

// The moment `days` days before this request, for the "last 30 days" column.
// Outside the component: the page renders once per request, so reading the
// clock here is what is meant, not a render that could repeat.
function daysAgo(days: number): string {
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
}

// One line per partner, every partner listed even with no clicks yet, so a
// zero reads as zero and not as a partner that was forgotten.
function partnerClickTable(all: PartnerClickCount[], last30: PartnerClickCount[]) {
  const sum = (rows: PartnerClickCount[], partner: string, placement?: string) =>
    rows
      .filter(r => r.partner === partner && (!placement || r.placement === placement))
      .reduce((n, r) => n + Number(r.clicks), 0);
  return Object.entries(PARTNER_THEMES).map(([partner, theme]) => ({
    partner,
    name: theme.name,
    all: Object.fromEntries(
      PARTNER_CLICK_PLACEMENTS.map(pl => [pl, sum(all, partner, pl)])
    ) as Record<PartnerClickPlacement, number>,
    total30: sum(last30, partner),
    totalAll: sum(all, partner),
  }));
}

// A listing waiting in the review queue, with the photo an admin needs in
// order to decide.
type QueueListing = {
  id: string;
  created_at: string;
  title: string;
  city: string;
  price: number;
  rooms: number | null;
  furnished: boolean;
  available_from: string | null;
  description: string | null;
  link: string | null;
  created_by: string | null;
  photoUrl: string | null;
};

// An open report, with enough of its target resolved that the admin can judge
// it without opening another tab.
type OpenReport = {
  id: string;
  created_at: string;
  reason: string;
  details: string | null;
  reporterEmail: string;
  // Exactly one of these two is set (enforced by a check constraint).
  listing: { id: string; title: string; city: string; price: number; status: string } | null;
  profile: { userId: string; name: string | null; email: string | null } | null;
};

type DecidedListing = {
  id: string;
  title: string;
  city: string;
  price: number;
  status: string;
  // When the admin decided (supabase/housing_listing_review.sql). Not
  // updated_at: that moves on every later write, such as the owner hiding the
  // flat.
  reviewed_at: string | null;
  created_by: string | null;
};

const card = {
  background: "var(--surface)",
  border: "1px solid var(--border)",
  borderRadius: 12,
} as const;

const field: React.CSSProperties = {
  padding: "9px 12px", borderRadius: 8, border: "1px solid var(--border)", background: "var(--surface-2)",
  color: "var(--text-1)", fontSize: 13, fontFamily: "inherit", outline: "none", minWidth: 0,
};

const primaryButton: React.CSSProperties = {
  padding: "9px 18px", borderRadius: 10, border: "none", cursor: "pointer",
  background: "var(--text-1)", color: "var(--bg)", fontSize: 13, fontWeight: 700, fontFamily: "inherit",
};

const smallButton: React.CSSProperties = {
  padding: "6px 12px", borderRadius: 8, cursor: "pointer", background: "transparent",
  color: "#f87171", border: "1px solid rgba(248,113,113,0.5)", fontSize: 12, fontWeight: 600, fontFamily: "inherit",
};

const th = {
  textAlign: "left" as const,
  padding: "8px 12px",
  color: "var(--text-2)",
  fontWeight: 500,
};

function SectionTitle({ children, count }: { children: React.ReactNode; count?: number }) {
  return (
    <h2 style={{ fontSize: 16, fontWeight: 600, color: "var(--text-1)", marginBottom: 12, display: "flex", alignItems: "center", gap: 10 }}>
      {children}
      {count !== undefined && count > 0 && (
        <span style={{
          fontSize: 12, fontWeight: 700, color: "var(--bg)", background: "var(--green)",
          borderRadius: 999, padding: "2px 9px",
        }}>
          {count}
        </span>
      )}
    </h2>
  );
}

function Stat({ label, value, highlight }: { label: string; value: number | string; highlight?: boolean }) {
  return (
    <div style={{
      ...card,
      padding: "14px 18px",
      minWidth: 120,
      borderColor: highlight ? "var(--green)" : "var(--border)",
    }}>
      <div style={{ fontSize: 22, fontWeight: 700, color: highlight ? "var(--green)" : "var(--text-1)" }}>{value}</div>
      <div style={{ fontSize: 12, color: "var(--text-2)", textTransform: "uppercase", letterSpacing: "0.04em" }}>
        {label}
      </div>
    </div>
  );
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  // Message left by the agency actions in ./actions.ts after a redirect.
  const { agency: agencyMessage } = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user || !isAdminEmail(user.email)) {
    redirect("/");
  }

  const admin = createAdminClient();

  const { data: profiles } = await admin
    .from("profiles")
    .select("id, email, created_at")
    .order("created_at", { ascending: false });

  const { data: logs } = await admin
    .from("logs")
    .select("action, ip, created_at")
    .order("created_at", { ascending: false })
    .limit(100);

  // ── Clicks sent to housing partners ─────────────────────────────────────────
  // Totals from partner_click_counts() (supabase/migrations/
  // 20261207094500_partner_clicks.sql). Until that file is run the call fails
  // and the section says so.
  const since30 = daysAgo(30);
  const [clicksAll, clicks30] = await Promise.all([
    admin.rpc("partner_click_counts", { p_since: null }),
    admin.rpc("partner_click_counts", { p_since: since30 }),
  ]);
  const clickRows = partnerClickTable(
    (clicksAll.data ?? []) as PartnerClickCount[],
    (clicks30.data ?? []) as PartnerClickCount[],
  );

  // ── The review queue ───────────────────────────────────────────────────────
  // `status` arrives with supabase/housing_listing_review.sql. If that file has
  // not been run on this database the select fails with 42703 (undefined
  // column); the page says so rather than crashing, the same way
  // fetchApartmentPins() tolerates unapplied migrations.
  const queueResult = await admin
    .from("housing_listings")
    .select("id, created_at, title, city, price, rooms, furnished, available_from, description, link, photo_path, created_by")
    .eq("status", "pending")
    .order("created_at", { ascending: true });

  const migrationMissing = queueResult.error?.code === "42703";

  // Only listings a student posted: the partner feeds carry created_by = null
  // and are imported already approved, so they are not decisions anyone made.
  const decidedResult = migrationMissing
    ? { data: null }
    : await admin
        .from("housing_listings")
        .select("id, title, city, price, status, reviewed_at, created_by")
        .in("status", ["approved", "rejected"])
        .not("created_by", "is", null)
        // An agency's listings are approved without a decision: no reviewed_at.
        .not("reviewed_at", "is", null)
        .order("reviewed_at", { ascending: false, nullsFirst: false })
        .limit(8);

  const emailOf = new Map((profiles ?? []).map(p => [p.id as string, p.email as string]));

  // ── Reports ────────────────────────────────────────────────────────────────
  // Same tolerance as the queue above: if supabase/housing_reports_blocks.sql
  // has not been run here, the select fails with PGRST205 (PostgREST's "table
  // not in schema cache", which it returns before any SQL reaches Postgres, so
  // never 42P01 here) and the section says so instead of taking the whole admin
  // page down.
  const reportsResult = await admin
    .from("housing_reports")
    .select("id, created_at, reporter_id, target_type, listing_id, profile_user_id, reason, details")
    .eq("status", "open")
    .order("created_at", { ascending: true });

  const reportsMissing = reportsResult.error?.code === "PGRST205" || reportsResult.error?.code === "42P01";
  const reportRows = (reportsResult.data ?? []) as Record<string, unknown>[];

  // One lookup for the whole batch rather than one per report.
  const reportedListingIds = reportRows.map(r => r.listing_id as string | null).filter(Boolean) as string[];

  const { data: reportedListings } = reportedListingIds.length
    ? await admin.from("housing_listings").select("id, title, city, price, status").in("id", reportedListingIds)
    : { data: [] };

  const listingById = new Map((reportedListings ?? []).map(l => [l.id as string, l]));

  const reports: OpenReport[] = reportRows.map(row => {
    const listingId = row.listing_id as string | null;
    const profileUserId = row.profile_user_id as string | null;
    const listing = listingId ? listingById.get(listingId) : null;
    return {
      id: row.id as string,
      created_at: row.created_at as string,
      reason: row.reason as string,
      details: (row.details as string | null) ?? null,
      reporterEmail: emailOf.get(row.reporter_id as string) ?? "unknown account",
      listing: listing
        ? {
            id: listing.id as string,
            title: listing.title as string,
            city: listing.city as string,
            price: listing.price as number,
            status: (listing.status as string) ?? "approved",
          }
        : null,
      profile: profileUserId
        ? {
            userId: profileUserId,
            // The roommate profiles these reports were about no longer exist,
            // so the account's email is all there is to show.
            name: null,
            email: emailOf.get(profileUserId) ?? null,
          }
        : null,
    };
  });

  const reasonLabel = (value: string) =>
    REPORT_REASONS.find(r => r.value === value)?.label ?? value;

  // Photo is in a public bucket, so a plain URL is enough.
  const queue: QueueListing[] = await Promise.all(
    ((queueResult.data ?? []) as Record<string, unknown>[]).map(async (row) => {
      const photoPath = row.photo_path as string | null;
      return {
        id: row.id as string,
        created_at: row.created_at as string,
        title: row.title as string,
        city: row.city as string,
        price: row.price as number,
        rooms: (row.rooms as number | null) ?? null,
        furnished: Boolean(row.furnished),
        available_from: (row.available_from as string | null) ?? null,
        description: (row.description as string | null) ?? null,
        link: (row.link as string | null) ?? null,
        created_by: (row.created_by as string | null) ?? null,
        photoUrl: photoPath
          ? admin.storage.from("housing-photos").getPublicUrl(photoPath).data.publicUrl
          : null,
      };
    })
  );

  const decided = (decidedResult.data ?? []) as DecidedListing[];

  // ── Agencies ───────────────────────────────────────────────────────────────
  // supabase/migrations/20261210120000_housing_agencies.sql. Until it is run
  // the select fails and the section says so.
  const agenciesResult = await admin
    .from("housing_agencies")
    .select("user_id, source, name, created_at")
    .order("created_at", { ascending: true });
  const agenciesMissing = Boolean(agenciesResult.error);
  const agencies = await Promise.all(
    ((agenciesResult.data ?? []) as { user_id: string; source: string; name: string; created_at: string }[]).map(async a => {
      const { count } = await admin
        .from("housing_listings")
        .select("id", { count: "exact", head: true })
        .eq("created_by", a.user_id);
      return { ...a, email: emailOf.get(a.user_id) ?? "unknown account", listings: count ?? 0 };
    })
  );

  const counts = (logs ?? []).reduce<Record<string, number>>((acc, log) => {
    acc[log.action] = (acc[log.action] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: "48px 24px" }}>
      <h1 style={{ fontSize: 26, fontWeight: 700, color: "var(--text-1)", marginBottom: 8 }}>
        Admin
      </h1>
      <p style={{ fontSize: 13, color: "var(--text-2)", marginBottom: 32 }}>
        Signed in as {user.email}
      </p>

      <div style={{ display: "flex", gap: 12, marginBottom: 44, flexWrap: "wrap" }}>
        <Stat label="Users" value={profiles?.length ?? 0} />
        <Stat label="Awaiting review" value={queue.length} highlight={queue.length > 0} />
        <Stat label="Open reports" value={reports.length} highlight={reports.length > 0} />
        {Object.entries(counts).map(([action, count]) => (
          <Stat key={action} label={action} value={count} />
        ))}
      </div>

      {/* ── Reports ───────────────────────────────────────────────────────── */}
      {/* Above the review queue on purpose: a pending listing is nobody's
          problem yet, while a report is about something already live. */}
      <SectionTitle count={reports.length}>Reports</SectionTitle>
      <p style={{ fontSize: 13, color: "var(--text-2)", marginBottom: 16, lineHeight: 1.6 }}>
        Students reported these. A report is one person&apos;s account of what
        happened, not a verdict — read it, then decide. <strong>Take down</strong>{" "}
        unpublishes the listing (the same state as rejecting one in the queue, so
        it can be approved again later). <strong>Dismiss</strong> leaves everything
        as it is. Either way the report stops appearing here.
      </p>

      {reportsMissing ? (
        <div style={{ ...card, padding: 18, marginBottom: 44, borderColor: "var(--accent)" }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "var(--accent)", marginBottom: 6 }}>
            Reporting is not set up on this database
          </div>
          <div style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.6 }}>
            Run <code>supabase/housing_reports_blocks.sql</code> in the Supabase SQL
            Editor. Until then the report button on the site will fail.
          </div>
        </div>
      ) : reports.length === 0 ? (
        <div style={{ ...card, padding: 24, marginBottom: 44, textAlign: "center" }}>
          <div style={{ fontSize: 14, color: "var(--text-2)" }}>No open reports.</div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 44 }}>
          {reports.map(r => (
            <div key={r.id} style={{ ...card, padding: 16, display: "flex", gap: 16, flexWrap: "wrap", borderColor: "rgba(248,113,113,0.3)" }}>
              <div style={{ flex: "1 1 360px", minWidth: 0 }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap", marginBottom: 6 }}>
                  <span style={{
                    fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em",
                    color: "#f87171", background: "rgba(248,113,113,0.1)",
                    border: "1px solid rgba(248,113,113,0.3)", borderRadius: 999, padding: "2px 9px",
                  }}>
                    {reasonLabel(r.reason)}
                  </span>
                  <span style={{ fontSize: 12, color: "var(--text-3)" }}>
                    {new Date(r.created_at).toLocaleString()}
                  </span>
                </div>

                <div style={{ fontSize: 15, fontWeight: 700, color: "var(--text-1)", marginBottom: 4 }}>
                  {r.listing
                    ? r.listing.title
                    : `Profile: ${r.profile?.name ?? r.profile?.email ?? "unknown account"}`}
                </div>
                <div style={{ fontSize: 13, color: "var(--text-2)", marginBottom: 8 }}>
                  {r.listing
                    ? <>{r.listing.city} · {formatCurrency(r.listing.price)}/month · currently <strong>{r.listing.status}</strong></>
                    : <>{r.profile?.email ?? "email not available"}</>}
                </div>

                {r.details && (
                  <div style={{
                    fontSize: 13, color: "var(--text-2)", lineHeight: 1.6, whiteSpace: "pre-wrap",
                    borderLeft: "2px solid var(--border-strong)", paddingLeft: 12, marginBottom: 8,
                  }}>
                    {r.details}
                  </div>
                )}

                <div style={{ fontSize: 12, color: "var(--text-3)" }}>
                  reported by {r.reporterEmail}
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 8, justifyContent: "center" }}>
                {/* A profile report has nothing to unpublish, so it gets the
                    "agreed" button without a listing id attached. */}
                <form action={actionReport}>
                  <input type="hidden" name="id" value={r.id} />
                  {r.listing && <input type="hidden" name="listingId" value={r.listing.id} />}
                  <button type="submit" style={{
                    padding: "10px 22px", borderRadius: 10, border: "none", cursor: "pointer",
                    background: "#f87171", color: "var(--bg)", fontSize: 13, fontWeight: 700,
                    fontFamily: "inherit", width: "100%",
                  }}>
                    {r.listing ? "Take down" : "Mark actioned"}
                  </button>
                </form>
                <form action={dismissReport}>
                  <input type="hidden" name="id" value={r.id} />
                  <button type="submit" style={{
                    padding: "10px 22px", borderRadius: 10, cursor: "pointer",
                    background: "transparent", color: "var(--text-2)", border: "1px solid var(--border-strong)",
                    fontSize: 13, fontWeight: 700, fontFamily: "inherit", width: "100%",
                  }}>
                    Dismiss
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Housing requests ──────────────────────────────────────────────── */}
      <SectionTitle count={queue.length}>Housing requests</SectionTitle>
      <p style={{ fontSize: 13, color: "var(--text-2)", marginBottom: 16, lineHeight: 1.6 }}>
        A student has asked to publish these. They are not on the map yet — only
        the person who posted one can see it. Approving puts it in front of
        everyone; rejecting keeps the record without publishing it, and can be
        undone by approving later.
      </p>

      {migrationMissing ? (
        <div style={{ ...card, padding: 18, marginBottom: 44, borderColor: "var(--accent)" }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: "var(--accent)", marginBottom: 6 }}>
            The review queue is not set up on this database
          </div>
          <div style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.6 }}>
            Run <code>supabase/housing_listing_review.sql</code> in the Supabase SQL
            Editor. Until then every new listing publishes itself immediately.
          </div>
        </div>
      ) : queue.length === 0 ? (
        <div style={{ ...card, padding: 24, marginBottom: 44, textAlign: "center" }}>
          <div style={{ fontSize: 14, color: "var(--text-2)" }}>Nothing waiting. All caught up.</div>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 44 }}>
          {queue.map(l => (
            <div key={l.id} style={{ ...card, padding: 16, display: "flex", gap: 16, flexWrap: "wrap" }}>
              {l.photoUrl ? (
                <img
                  src={l.photoUrl}
                  alt=""
                  style={{ width: 160, height: 120, objectFit: "cover", borderRadius: 8, flexShrink: 0, background: "var(--surface-2)" }}
                />
              ) : (
                <div style={{
                  width: 160, height: 120, borderRadius: 8, flexShrink: 0,
                  background: "var(--surface-2)", border: "1px dashed var(--border)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 12, color: "var(--text-3)",
                }}>
                  no photo
                </div>
              )}

              <div style={{ flex: "1 1 320px", minWidth: 0 }}>
                <div style={{ fontSize: 16, fontWeight: 700, color: "var(--text-1)", marginBottom: 4 }}>
                  {l.title}
                </div>
                <div style={{ fontSize: 13, color: "var(--text-2)", marginBottom: 8 }}>
                  {l.city} · {formatCurrency(l.price)}/month
                  {l.rooms ? ` · ${l.rooms} rooms` : ""}
                  {l.furnished ? " · furnished" : ""}
                  {l.available_from ? ` · from ${new Date(l.available_from).toLocaleDateString()}` : ""}
                </div>

                {l.description && (
                  <div style={{ fontSize: 13, color: "var(--text-2)", lineHeight: 1.6, marginBottom: 8, whiteSpace: "pre-wrap" }}>
                    {l.description}
                  </div>
                )}

                <div style={{ fontSize: 12, color: "var(--text-3)", display: "flex", gap: 14, flexWrap: "wrap" }}>
                  <span>
                    posted by {(l.created_by && emailOf.get(l.created_by)) || "unknown account"}
                  </span>
                  <span>{new Date(l.created_at).toLocaleString()}</span>
                </div>

                <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 8 }}>
                  {l.link && (
                    <a href={l.link} target="_blank" rel="noopener noreferrer"
                       style={{ fontSize: 12, color: "var(--accent)" }}>
                      original listing ↗
                    </a>
                  )}
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 8, justifyContent: "center" }}>
                <form action={approveListing}>
                  <input type="hidden" name="id" value={l.id} />
                  <button type="submit" style={{
                    padding: "10px 22px", borderRadius: 10, border: "none", cursor: "pointer",
                    background: "var(--green)", color: "var(--bg)", fontSize: 13, fontWeight: 700,
                    fontFamily: "inherit", width: "100%",
                  }}>
                    Approve
                  </button>
                </form>
                <form action={rejectListing}>
                  <input type="hidden" name="id" value={l.id} />
                  <button type="submit" style={{
                    padding: "10px 22px", borderRadius: 10, cursor: "pointer",
                    background: "transparent", color: "#f87171", border: "1px solid #f87171",
                    fontSize: 13, fontWeight: 700, fontFamily: "inherit", width: "100%",
                  }}>
                    Reject
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Recent decisions ──────────────────────────────────────────────── */}
      {decided.length > 0 && (
        <>
          <SectionTitle>Recently decided</SectionTitle>
          <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 44, fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border-strong)" }}>
                <th style={th}>Listing</th>
                <th style={th}>Posted by</th>
                <th style={th}>Status</th>
                <th style={th}>Decided</th>
              </tr>
            </thead>
            <tbody>
              {decided.map(d => (
                <tr key={d.id} style={{ borderBottom: "1px solid var(--border)" }}>
                  <td style={{ padding: "8px 12px", color: "var(--text-1)" }}>
                    {d.title} <span style={{ color: "var(--text-3)" }}>· {d.city} · {formatCurrency(d.price)}</span>
                  </td>
                  <td style={{ padding: "8px 12px", color: "var(--text-2)" }}>
                    {(d.created_by && emailOf.get(d.created_by)) || "—"}
                  </td>
                  <td style={{ padding: "8px 12px" }}>
                    <span style={{
                      fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em",
                      color: d.status === "approved" ? "var(--green)" : "#f87171",
                    }}>
                      {d.status}
                    </span>
                  </td>
                  <td style={{ padding: "8px 12px", color: "var(--text-2)" }}>
                    {d.reviewed_at ? new Date(d.reviewed_at).toLocaleString() : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {/* ── Agencies ──────────────────────────────────────────────────────── */}
      <div id="agencies" />
      <SectionTitle count={agencies.length}>Agencies</SectionTitle>
      <p style={{ fontSize: 13, color: "var(--text-2)", marginBottom: 16, lineHeight: 1.6 }}>
        A sponsored agency manages its listings from its account page: what it
        changes or adds goes on the map at once, with its badge, and the import
        script of its key stops, so nothing it changed is overwritten. The agency
        must sign up on the site first. Use an existing partner key
        ({Object.keys(PARTNER_THEMES).join(", ")}) to keep that partner&apos;s colours.
      </p>
      {typeof agencyMessage === "string" && (
        <div style={{ ...card, padding: 14, marginBottom: 16, fontSize: 13, color: "var(--text-1)" }}>{agencyMessage}</div>
      )}
      {agenciesMissing ? (
        <p style={{ fontSize: 13, color: "var(--text-3)", marginBottom: 44 }}>
          Not available: run supabase/migrations/20261210120000_housing_agencies.sql on this database.
        </p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 44 }}>
          {agencies.length > 0 && (
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border-strong)" }}>
                  <th style={th}>Agency</th>
                  <th style={th}>Key</th>
                  <th style={th}>Account</th>
                  <th style={th}>Listings</th>
                  <th style={th}></th>
                </tr>
              </thead>
              <tbody>
                {agencies.map(a => (
                  <tr key={a.user_id} style={{ borderBottom: "1px solid var(--border)" }}>
                    <td style={{ padding: "8px 12px", color: "var(--text-1)", fontWeight: 600 }}>{a.name}</td>
                    <td style={{ padding: "8px 12px", color: "var(--text-2)" }}><code>{a.source}</code></td>
                    <td style={{ padding: "8px 12px", color: "var(--text-2)" }}>{a.email}</td>
                    <td style={{ padding: "8px 12px", color: "var(--text-2)" }}>{a.listings}</td>
                    <td style={{ padding: "8px 12px", textAlign: "right" }}>
                      <form action={removeAgency}>
                        <input type="hidden" name="userId" value={a.user_id} />
                        <button type="submit" style={smallButton}>Remove agency</button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          <form action={addAgency} style={{ ...card, padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-1)" }}>Add an agency</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10 }}>
              <input name="email" type="email" required placeholder="Account email" style={field} />
              <input name="name" required maxLength={80} placeholder="Agency name, e.g. Place to Stay" style={field} />
              <input name="source" required pattern="[a-z0-9-]{2,40}" placeholder="Key, e.g. placetostay" style={field} />
            </div>
            <label style={{ fontSize: 13, color: "var(--text-2)", display: "flex", gap: 8, alignItems: "center" }}>
              <input type="checkbox" name="move" defaultChecked />
              Move the imported listings with this key to the account
            </label>
            <div><button type="submit" style={primaryButton}>Add agency</button></div>
          </form>

          <form action={assignListing} style={{ ...card, padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-1)" }}>Give one listing to an account</div>
            <div style={{ fontSize: 12, color: "var(--text-3)", lineHeight: 1.6 }}>
              For a flat an owner emailed us: once it is on the site, it shows in the
              owner&apos;s account page, where they can hide it or edit it (edits go
              back to the review queue unless the owner is an agency).
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10 }}>
              <input name="listingId" required placeholder="Listing id (uuid)" style={field} />
              <input name="email" type="email" required placeholder="Owner's account email" style={field} />
            </div>
            <div><button type="submit" style={primaryButton}>Give listing</button></div>
          </form>
        </div>
      )}

      {/* ── Users ─────────────────────────────────────────────────────────── */}
      <SectionTitle>Users</SectionTitle>
      <p style={{ fontSize: 13, color: "var(--text-2)", marginBottom: 12 }}>
        {profiles?.length ?? 0} registered
      </p>
      <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 44, fontSize: 13 }}>
        <thead>
          <tr style={{ borderBottom: "1px solid var(--border-strong)" }}>
            <th style={th}>Email</th>
            <th style={th}>Signed up</th>
          </tr>
        </thead>
        <tbody>
          {(profiles ?? []).map(p => (
            <tr key={p.id} style={{ borderBottom: "1px solid var(--border)" }}>
              <td style={{ padding: "8px 12px", color: "var(--text-1)" }}>{p.email}</td>
              <td style={{ padding: "8px 12px", color: "var(--text-2)" }}>
                {new Date(p.created_at).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ── Partner clicks ────────────────────────────────────────────────── */}
      <SectionTitle>Clicks to housing partners</SectionTitle>
      <p style={{ fontSize: 13, color: "var(--text-2)", marginBottom: 12 }}>
        Students sent to each partner from the partner box on /housing, &quot;View full listing&quot; and
        &quot;Chat on WhatsApp&quot;. Counted in the browser, so ad blockers and right-click &quot;open in new
        tab&quot; are missed: treat the numbers as a floor, not an exact figure.
      </p>
      {clicksAll.error ? (
        <p style={{ fontSize: 13, color: "var(--text-3)", marginBottom: 44 }}>
          Not available: run supabase/migrations/20261207094500_partner_clicks.sql on this database.
        </p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 44, fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--border-strong)" }}>
              <th style={th}>Partner</th>
              <th style={th}>Partner box</th>
              <th style={th}>View listing</th>
              <th style={th}>WhatsApp</th>
              <th style={th}>Total, last 30 days</th>
              <th style={th}>Total, all time</th>
            </tr>
          </thead>
          <tbody>
            {clickRows.map(r => (
              <tr key={r.partner} style={{ borderBottom: "1px solid var(--border)" }}>
                <td style={{ padding: "8px 12px", color: "var(--text-1)" }}>{r.name}</td>
                <td style={{ padding: "8px 12px", color: "var(--text-2)" }}>{r.all.banner}</td>
                <td style={{ padding: "8px 12px", color: "var(--text-2)" }}>{r.all.listing}</td>
                <td style={{ padding: "8px 12px", color: "var(--text-2)" }}>{r.all.whatsapp}</td>
                <td style={{ padding: "8px 12px", color: "var(--text-2)" }}>{r.total30}</td>
                <td style={{ padding: "8px 12px", color: "var(--text-1)", fontWeight: 600 }}>{r.totalAll}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* ── Recent activity ───────────────────────────────────────────────── */}
      <SectionTitle>Recent activity</SectionTitle>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ borderBottom: "1px solid var(--border-strong)" }}>
            <th style={th}>Action</th>
            <th style={th}>IP</th>
            <th style={th}>When</th>
          </tr>
        </thead>
        <tbody>
          {(logs ?? []).map((log, i) => (
            <tr key={i} style={{ borderBottom: "1px solid var(--border)" }}>
              <td style={{ padding: "8px 12px", color: "var(--text-1)" }}>{log.action}</td>
              <td style={{ padding: "8px 12px", color: "var(--text-2)" }}>{log.ip}</td>
              <td style={{ padding: "8px 12px", color: "var(--text-2)" }}>
                {new Date(log.created_at).toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
