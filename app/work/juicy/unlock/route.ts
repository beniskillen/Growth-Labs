import { NextResponse } from "next/server";
import { JUICY_COOKIE, juicyToken, passwordMatches } from "../access";

export async function POST(request: Request) {
  const form = await request.formData();
  const password = String(form.get("password") ?? "");
  const url = new URL("/work/juicy", request.url);

  if (!passwordMatches(password)) {
    url.searchParams.set("error", "1");
    return NextResponse.redirect(url, 303);
  }

  const response = NextResponse.redirect(url, 303);
  response.cookies.set(JUICY_COOKIE, juicyToken(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/work/juicy",
    maxAge: 60 * 60 * 24 * 30,
    secure: process.env.NODE_ENV === "production",
  });
  return response;
}
