import { auth } from "@/auth";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL?.trim().toLowerCase();

export async function isAdmin() {
  if (!ADMIN_EMAIL) {
    console.error("ADMIN_EMAIL is not configured.");
    return false;
  }

  const session = await auth();
  const userEmail = session?.user?.email?.trim().toLowerCase();

  return Boolean(userEmail && userEmail === ADMIN_EMAIL);
}

export async function requireAdmin() {
  const authorized = await isAdmin();

  if (!authorized) {
    return {
      authorized: false as const,
      status: 403,
      error: "Forbidden: Admin access required.",
    };
  }

  return {
    authorized: true as const,
  };
}