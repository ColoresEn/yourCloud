import { createNeonAuth } from "@neon/auth/next/server";
import { notFound, redirect } from "next/navigation";

export const auth = createNeonAuth({
  baseUrl: process.env.NEON_AUTH_BASE_URL!,
  cookies: {
    secret: process.env.NEON_AUTH_COOKIE_SECRET!,
  },
});

export async function requireOwner() {
  const { data: session, error } = await auth.getSession();

  if (error) {
    throw new Error(`No se pudo validar la sesión: ${error.message}`);
  }

  if (!session?.user) {
    redirect("/auth/sign-in");
  }

  const ownerEmail = process.env.OWNER_EMAIL?.trim().toLowerCase();
  if (!ownerEmail || session.user.email.toLowerCase() !== ownerEmail) {
    notFound();
  }

  return session.user;
}
