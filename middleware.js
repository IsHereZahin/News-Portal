import { NextResponse } from "next/server";
import { match } from '@formatjs/intl-localematcher'
import Negotiator from 'negotiator'

// Supported locales
let locales = ["en", "bn"];
let defaultLocale = "en";

// Get the locale
function getLocale(request) {
    const acceptLanguage = request.headers.get("accept-language") ?? undefined;
    let headers = { "accept-language": acceptLanguage };
    let languages = new Negotiator({ headers }).languages();
    return match(languages, locales, defaultLocale);
}

// Middleware
export function middleware(request) {
    const pathName = request.nextUrl.pathname;

    const pathNameIsMissingLocale = locales.every(
        (locale) => !pathName.startsWith(`/${locale}/`) && pathName !== `/${locale}`
    );

    if (pathNameIsMissingLocale) {
        const locale = getLocale(request);
        return NextResponse.redirect(new URL(`/${locale}${pathName}`, request.url));
    }
}

// Config
export const config = {
    matcher: [
        "/((?!api|assets|.*\\..*|_next).*)",
    ],
};