export { default } from "next-auth/middleware";

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/programs/:path*",
    "/projects/:path*",
  ],
};

