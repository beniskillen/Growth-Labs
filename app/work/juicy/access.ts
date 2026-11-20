import { createHash, timingSafeEqual } from "node:crypto";

export const JUICY_COOKIE = "juicy_case";

const PASSWORD = "juicygrowth";

export function juicyToken() {
  return createHash("sha256").update(`juicy-fest-case:${PASSWORD}`).digest("hex");
}

export function passwordMatches(input: string) {
  const given = createHash("sha256").update(input).digest();
  const expected = createHash("sha256").update(PASSWORD).digest();
  return timingSafeEqual(given, expected);
}
