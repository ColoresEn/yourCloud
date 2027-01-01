"use client";

import { useActionState } from "react";
import Link from "next/link";
import { signInAction } from "@/app/auth/actions";

export function SignInForm() {
  const [state, formAction, isPending] = useActionState(signInAction, null);

  return (
    <>
      <form action={formAction} className="space-y-5">
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium">
            Correo electrónico
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="w-full rounded-md border border-line-strong bg-white px-3.5 py-3 text-sm outline-none transition focus:border-moss focus:ring-2 focus:ring-moss/20 dark:border-night-line dark:bg-night-surface"
          />
        </div>
        <div>
          <label htmlFor="password" className="mb-2 block text-sm font-medium">
            Contraseña
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            className="w-full rounded-md border border-line-strong bg-white px-3.5 py-3 text-sm outline-none transition focus:border-moss focus:ring-2 focus:ring-moss/20 dark:border-night-line dark:bg-night-surface"
          />
        </div>
        {state?.error && (
          <p role="alert" className="text-sm text-red-700 dark:text-red-300">
            {state.error}
          </p>
        )}
        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-md bg-moss px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-moss-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss disabled:cursor-wait disabled:opacity-60 dark:bg-night-moss dark:text-[#10231B] dark:hover:bg-[#7FD6B1]"
        >
          {isPending ? "Comprobando..." : "Entrar al panel"}
        </button>
      </form>
      <p className="mt-7 text-sm text-ink-muted dark:text-night-muted">
        ¿Aún no has creado tu cuenta propietaria?{" "}
        <Link
          href="/auth/sign-up"
          className="font-medium text-moss underline-offset-4 hover:underline dark:text-night-moss"
        >
          Crear cuenta
        </Link>
      </p>
    </>
  );
}
