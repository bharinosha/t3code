import { describe, expect, it } from "vite-plus/test";

import {
  clerkFrontendApiHostnameFromPublishableKey,
  clerkFrontendApiUrlFromPublishableKey,
} from "./relayAuth.ts";

const clerkPublishableKey = (hostname: string): string => `pk_test_${btoa(`${hostname}$`)}`;

describe("Clerk relay auth", () => {
  it("derives a custom Frontend API hostname from a Clerk publishable key", () => {
    expect(clerkFrontendApiHostnameFromPublishableKey(clerkPublishableKey("clerk.bharinosha.github.io/t3code"))).toBe(
      "clerk.bharinosha.github.io/t3code",
    );
    expect(clerkFrontendApiUrlFromPublishableKey(clerkPublishableKey("clerk.bharinosha.github.io/t3code"))).toBe(
      "https://clerk.bharinosha.github.io/t3code",
    );
  });
});
