import { NextResponse, userAgent, type NextRequest } from "next/server";
import { getApp } from "@/apps";

/**
 * An app's product page (`/fullhouse`) opened on a phone skips the page and goes
 * straight to that phone's store: Play on Android, the App Store on iOS. Desktops,
 * link previews (bots) and platforms without a store listing yet fall through to
 * the page. Sub-pages (`/fullhouse/privacy`, `/fullhouse/howtoplay`) never redirect,
 * since the apps link to them from inside.
 */
export function proxy(request: NextRequest) {
  const app = getApp(request.nextUrl.pathname.slice(1));
  if (!app) return NextResponse.next();

  const { os, isBot } = userAgent(request);
  if (isBot) return NextResponse.next();

  const store =
    os.name === "Android" ? playWithReferrer(app.play, request.nextUrl.searchParams)
    : os.name === "iOS" ? app.appStore
    : "";
  return isStoreUrl(store) ? NextResponse.redirect(store) : NextResponse.next();
}

function isStoreUrl(url: string | undefined): url is string {
  return !!url && /^https?:\/\//.test(url);
}

/**
 * The Play link, with the visit's utm_* tags (e.g. an in-app invite's
 * `utm_source=invite`) as its install referrer, replacing the site's own, so the
 * app's install attribution reports that channel. Without utm tags the listing's
 * own referrer is kept.
 */
function playWithReferrer(play: string | undefined, params: URLSearchParams): string {
  if (!isStoreUrl(play)) return "";
  const utm = new URLSearchParams(
    [...params].filter(([key]) => key.startsWith("utm_")),
  );
  if (!utm.size) return play;
  const url = new URL(play);
  url.searchParams.set("referrer", utm.toString());
  return url.toString();
}

export const config = {
  // One path segment only: product pages, not their sub-pages or /_next assets.
  matcher: "/:app",
};
