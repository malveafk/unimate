import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { createAdminClient } from "@/utils/supabase/admin";

// Permanently deletes the signed-in user's account and everything tied to it
// (GDPR "right to erasure"). Runs server-side with the service role, because a
// user cannot delete their own auth record from the browser.
//
// What goes, in order:
//   1. Their files in storage, kept under a folder named after the user id:
//      listing photos, and any identity document left over from the ID check
//      that was removed in November 2026.
//   2. Their apartment listings. The foreign key is ON DELETE SET NULL, so
//      without this step the listings would stay on the map with no owner.
//   3. Their AI-chat quota row.
//   4. The auth user itself. Everything else that points at auth.users
//      (profiles, AI chats, reports) is ON DELETE CASCADE and disappears
//      with it.

// Buckets that hold per-user folders. The private bucket of the removed ID
// check ("housing-ids") was emptied and deleted on 3 Dec 2026, so the listing
// photos are the only files a user owns.
const USER_FOLDER_BUCKETS = ["housing-photos"] as const;

export async function POST() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Not signed in." }, { status: 401 });
  }

  const admin = createAdminClient();
  const uid = user.id;

  try {
    // A failure here stops the deletion before the account is gone, so the
    // user can retry: better than an account deleted with its files left behind.
    for (const bucket of USER_FOLDER_BUCKETS) {
      // In rounds: list() returns at most 1,000 names, and an agency can hold
      // more photos than that. Each round deletes what it listed, so the next
      // list starts again from the top until the folder is empty.
      for (;;) {
        const { data: files, error } = await admin.storage.from(bucket).list(uid, { limit: 1000 });
        if (error) throw error;
        const paths = (files ?? []).map((f) => `${uid}/${f.name}`);
        if (paths.length === 0) break;
        const { error: removeError } = await admin.storage.from(bucket).remove(paths);
        if (removeError) throw removeError;
        if (paths.length < 1000) break;
      }
    }

    const { error: listingsError } = await admin.from("housing_listings").delete().eq("created_by", uid);
    if (listingsError) throw listingsError;

    // Not linked to auth.users by a foreign key, so it would not cascade.
    // Best-effort: the table may not exist in every environment.
    await admin.from("message_quota").delete().eq("identifier", uid);

    const { error: userError } = await admin.auth.admin.deleteUser(uid);
    if (userError) throw userError;

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Account deletion failed:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { error: "We couldn't delete your account. Please try again, or email us and we'll do it for you." },
      { status: 500 }
    );
  }
}
