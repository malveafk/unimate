"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { createAdminClient } from "@/utils/supabase/admin";
import { isAdminEmail } from "@/utils/adminEmails";

/**
 * Decide on a housing listing that is waiting in the review queue.
 *
 * A Server Action is a public endpoint: Next.js gives it a URL, and anyone who
 * finds that URL can call it with any id they like. Rendering the buttons only
 * for an admin is therefore NOT a security measure — it only hides them. So the
 * caller is authenticated and checked against ADMIN_EMAILS again here, exactly
 * as app/admin/page.tsx does before rendering, and the service-role client is
 * only created after that check passes.
 *
 * The service role is what makes the write go through: the trigger in
 * supabase/housing_listing_review.sql refuses a status change from any other
 * role, which is the whole point of the queue.
 */
async function setListingStatus(id: string, status: "approved" | "rejected"): Promise<void> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || !isAdminEmail(user.email)) throw new Error("not-an-admin");

  const admin = createAdminClient();
  // reviewed_at is the decision time shown under "Recently decided"; updated_at
  // can't serve, since it moves on every later write to the row.
  const { error } = await admin
    .from("housing_listings")
    .update({ status, reviewed_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw error;

  // The queue and the map both change as a result of this decision.
  revalidatePath("/admin");
  revalidatePath("/housing");
}

/** Reads the id out of the submitted form and rejects anything that isn't a uuid. */
function listingIdFrom(formData: FormData): string {
  const id = String(formData.get("id") ?? "");
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id)) {
    throw new Error("bad-listing-id");
  }
  return id;
}

export async function approveListing(formData: FormData): Promise<void> {
  await setListingStatus(listingIdFrom(formData), "approved");
}

export async function rejectListing(formData: FormData): Promise<void> {
  await setListingStatus(listingIdFrom(formData), "rejected");
}

// ── Reports ──────────────────────────────────────────────────────────────────
//
// Same shape as the listing decisions above, and the same reason for it: a
// Server Action is a public URL, so the admin check is repeated here rather
// than trusted from the fact that the page rendered the button.
//
// A report is evidence, never an instruction. Nothing a reporter wrote reaches
// the database through these: the admin's decision is the only input, and
// `reason`/`details` are shown on the page for a human to read and weigh.

async function requireAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || !isAdminEmail(user.email)) throw new Error("not-an-admin");
  return createAdminClient();
}

function uuidFrom(formData: FormData, field: string): string {
  const value = String(formData.get(field) ?? "");
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value)) {
    throw new Error(`bad-${field}`);
  }
  return value;
}

async function setReportStatus(admin: ReturnType<typeof createAdminClient>, id: string, status: "actioned" | "dismissed") {
  const { error } = await admin.from("housing_reports").update({ status }).eq("id", id);
  if (error) throw error;
}

/** Looked at it, nothing wrong. The report stays on file. */
export async function dismissReport(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  await setReportStatus(admin, uuidFrom(formData, "id"), "dismissed");
  revalidatePath("/admin");
}

/**
 * Agreed with the report and acted on it.
 *
 * For a listing that means taking it off the map, which is the same
 * 'rejected' state the review queue uses — one way for a listing to be
 * unpublished, not two, so the owner's account page keeps telling them the
 * truth with no extra code. For a report on a person (left over from the
 * roommate profiles) there is nothing to unpublish, so this only records the
 * verdict.
 */
export async function actionReport(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = uuidFrom(formData, "id");
  const listingId = String(formData.get("listingId") ?? "");

  if (listingId) {
    const { error } = await admin
      .from("housing_listings")
      .update({ status: "rejected" })
      .eq("id", uuidFrom(formData, "listingId"));
    if (error) throw error;
  }

  await setReportStatus(admin, id, "actioned");
  revalidatePath("/admin");
  revalidatePath("/housing");
}

// ── Agencies ─────────────────────────────────────────────────────────────────
//
// A sponsored agency is an ordinary account with a row in housing_agencies
// (supabase/migrations/20261210120000_housing_agencies.sql). With that row the
// account's edits and new listings go on the map at once, under the agency's
// badge, and the import script of that source stops. These actions are the
// only way the row is written: the browser roles have no write rights on it.
//
// They answer with a redirect carrying a short message, so a mistake (an email
// with no account, a key already taken) is shown on the page instead of an
// error screen.

function agencyNotice(text: string): never {
  revalidatePath("/admin");
  redirect(`/admin?agency=${encodeURIComponent(text)}#agencies`);
}

/** The account with this email, or null. Emails are compared case-insensitively. */
async function accountByEmail(admin: ReturnType<typeof createAdminClient>, raw: FormDataEntryValue | null) {
  const email = String(raw ?? "").trim().toLowerCase();
  if (!email || !email.includes("@")) return null;
  const { data } = await admin.from("profiles").select("id, email").eq("email", email).maybeSingle();
  return data ? { id: data.id as string, email: data.email as string } : null;
}

/**
 * Turns an account into a sponsored agency. With "move listings" ticked, every
 * listing of that source with no owner yet (the imported ones) passes to the
 * account, so the agency finds them in its account page.
 */
export async function addAgency(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const account = await accountByEmail(admin, formData.get("email"));
  if (!account) agencyNotice("No account with that email. The agency must sign up on the site first.");

  const source = String(formData.get("source") ?? "").trim().toLowerCase();
  const name = String(formData.get("name") ?? "").trim();
  if (!/^[a-z0-9-]{2,40}$/.test(source)) agencyNotice("The key may use only lowercase letters, digits and dashes (2 to 40).");
  if (!name || name.length > 80) agencyNotice("Write the agency's name (up to 80 characters).");

  const { error } = await admin.from("housing_agencies").insert({ user_id: account.id, source, name });
  if (error) {
    if (error.code === "23505") agencyNotice("That account or that key is already an agency.");
    if (error.code === "PGRST205" || error.code === "42P01") agencyNotice("Run supabase/migrations/20261210120000_housing_agencies.sql first.");
    throw error;
  }

  let moved = 0;
  if (formData.get("move") === "on") {
    const { data, error: moveError } = await admin
      .from("housing_listings")
      .update({ created_by: account.id })
      .eq("source", source)
      .is("created_by", null)
      .select("id");
    if (moveError) throw moveError;
    moved = data?.length ?? 0;
  }

  revalidatePath("/housing");
  agencyNotice(`${name} is now an agency on ${account.email}.${formData.get("move") === "on" ? ` ${moved} listings moved to the account.` : ""}`);
}

/**
 * Stops an account being an agency. Its listings stay on the account and on
 * the map; from now on its edits go through the review queue like anybody
 * else's, and the import script of that source runs again, but only on the
 * listings that have no owner.
 */
export async function removeAgency(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const userId = uuidFrom(formData, "userId");
  const { error } = await admin.from("housing_agencies").delete().eq("user_id", userId);
  if (error) throw error;
  agencyNotice("Agency removed. Its listings stay on its account.");
}

/**
 * Gives one listing to an account: how a flat an owner emailed us, and that we
 * inserted, ends up in the owner's account page.
 */
export async function assignListing(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const account = await accountByEmail(admin, formData.get("email"));
  if (!account) agencyNotice("No account with that email. The owner must sign up on the site first.");
  const raw = String(formData.get("listingId") ?? "").trim();
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(raw)) agencyNotice("That listing id is not valid.");

  const { data, error } = await admin.from("housing_listings").update({ created_by: account.id }).eq("id", raw).select("title");
  if (error) throw error;
  if (!data?.length) agencyNotice("No listing with that id.");
  revalidatePath("/housing");
  agencyNotice(`"${data[0].title}" now belongs to ${account.email}.`);
}
