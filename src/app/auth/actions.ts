"use server";

import { auth } from "@/lib/auth/server";
import { redirect } from "next/navigation";

export type AuthFormState = {
  error?: string;
  verificationEmail?: string;
} | null;

function readField(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function readPassword(formData: FormData) {
  const value = formData.get("password");
  return typeof value === "string" ? value : "";
}

export async function signInAction(
  _previousState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const email = readField(formData, "email").toLowerCase();
  const password = readPassword(formData);

  if (!email || !password) {
    return { error: "Escribe tu correo y contraseña." };
  }

  const { error } = await auth.signIn.email({ email, password });
  if (error) {
    return { error: error.message || "No se pudo iniciar sesión." };
  }

  redirect("/dashboard");
}

export async function signUpOwnerAction(
  _previousState: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const name = readField(formData, "name");
  const email = readField(formData, "email").toLowerCase();
  const password = readPassword(formData);
  const ownerEmail = process.env.OWNER_EMAIL?.trim().toLowerCase();

  if (process.env.ALLOW_OWNER_SIGNUP !== "true") {
    return { error: "El alta inicial está cerrada." };
  }

  if (!ownerEmail || email !== ownerEmail) {
    return { error: "El registro está reservado para la cuenta propietaria." };
  }

  if (!name || !email || password.length < 12) {
    return {
      error: "Completa los campos y usa una contraseña de al menos 12 caracteres.",
    };
  }

  const { error } = await auth.signUp.email({ email, name, password });
  if (error) {
    return { error: error.message || "No se pudo crear la cuenta." };
  }

  return { verificationEmail: email };
}
