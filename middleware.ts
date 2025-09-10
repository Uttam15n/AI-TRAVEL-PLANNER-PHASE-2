// middleware.ts
import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware({
  publicRoutes: ["/", "/sign-in", "/sign-up"],
});

export const config = {
  matcher: [
    // Protect everything except static files
    "/((?!_next|.*\\..*).*)",
  ],
};

console.log("Middleware ran");