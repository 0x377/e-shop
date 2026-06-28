import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
  const userAgent = request.headers.get("user-agent");
  console.log("\n\nUser Agent:", userAgent);
  return NextResponse.next();
}

export const config = {
  matcher: "/about/:path*",
};
