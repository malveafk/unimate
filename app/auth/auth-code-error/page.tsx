import ResendLink from "./ResendLink";

export default async function AuthCodeError({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  // Set by /auth/confirm when a link fails: tells which kind of link to resend.
  const { type } = await searchParams;

  return (
    <div className="max-w-md mx-auto px-6 py-24 text-center text-zinc-400">
      <h1 className="text-2xl font-bold text-white mb-4">Sign-in link expired</h1>
      <p className="text-sm">
        This link is invalid or has expired. Please try signing in again.
      </p>
      <ResendLink recovery={type === "recovery"} />
    </div>
  );
}
