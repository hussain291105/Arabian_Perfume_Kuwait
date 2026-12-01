import type { DefaultSession } from "next-auth";
import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      given_name?: string;
      family_name?: string;
      email_verified?: boolean;
      google_id?: string;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    given_name?: string;
    family_name?: string;
    email_verified?: boolean;
    google_id?: string;
  }
}