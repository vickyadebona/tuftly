"use client";

import { useAccount } from "@/lib/account";
import { useHydrated } from "@/lib/store";
import { useAuthUser } from "@/lib/useAuthUser";

/** True once we know someone is set up on this device or signed in online. */
export function useSignedIn(): boolean {
  const hydrated = useHydrated();
  const account = useAccount();
  const auth = useAuthUser();
  return hydrated && Boolean(account || auth.user);
}

/**
 * Shows `signedIn` for people already using the app and `signedOut` for everyone else.
 * The server render and first paint use `signedOut`, so visitors and search engines
 * always get the sign-up buttons.
 */
export function SignedInSwitch({ signedIn, signedOut }: { signedIn: React.ReactNode; signedOut: React.ReactNode }) {
  return <>{useSignedIn() ? signedIn : signedOut}</>;
}
