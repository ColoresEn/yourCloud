"use client";

import { useActionState, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signUpOwnerAction } from "@/app/auth/actions";
import { authClient } from "@/lib/auth/client";

export function SignUpForm() {
  const [state, formAction, isPending] = useActionState(signUpOwnerAction, null);
  const [code, setCode] = useState("");
  const [verificationError, setVerificationError] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const router = useRouter();

  async function verifyEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!state?.verificationEmail) return;

    setIsVerifying(true);
    setVerificationError("");

    try {
      const { error } = await authClient.emailOtp.verifyEmail({
        email: state.verificationEmail,
        otp: code,
      });

      if (error) {
        setVerificationError(error.message || "El código no es válido.");
        return;
      }

      const sessionResult = await authClient.getSession();
      if (sessionResult.error) {
        setVerificationError(
          sessionResult.error.message || "No se pudo cargar la sesión.",
        );
        return;
      }

      if (sessionResult.data?.session) {
        router.replace("/dashboard");
        router.refresh();
        return;
      }

      setIsVerified(true);
    } catch (caughtError) {
      setVerificationError(
        caughtError instanceof Error
          ? caughtError.message
          : "No se pudo verificar el correo.",
      );
    } finally {
      setIsVerifying(false);
    }
  }

  if (state?.verificationEmail) {
    return (
      <div>
        {isVerified ? (
          <>
            <p className="text-sm leading-6 text-ink-muted dark:text-night-muted">
              Correo verificado. Ya puedes iniciar sesión.
            </p>
            <Link
              href="/auth/sign-in"
              className="mt-6 inline-flex rounded-md bg-moss px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-moss-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss dark:bg-night-moss dark:text-[#10231B] dark:hover:bg-[#7FD6B1]"
            >
              Ir a iniciar sesión
            </Link>
          </>
        ) : (
          <>
            <p className="mb-6 text-sm leading-6 text-ink-muted dark:text-night-muted">
              Enviamos un código a {state.verificationEmail}. Introdúcelo para
              confirmar que controlas esa dirección.
            </p>
            <form onSubmit={verifyEmail} className="space-y-5">
              <div>
                <label htmlFor="otp" className="mb-2 block text-sm font-medium">
                  Código de verificación
                </label>
                <input
                  id="otp"
                  name="otp"
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  required
                  value={code}
                  onChange={(event) => setCode(event.target.value)}
                  className="w-full rounded-md border border-line-strong bg-white px-3.5 py-3 text-sm outline-none transition focus:border-moss focus:ring-2 focus:ring-moss/20 dark:border-night-line dark:bg-night-surface"
                />
              </div>
              {verificationError && (
                <p role="alert" className="text-sm text-red-700 dark:text-red-300">
                  {verificationError}
                </p>
              )}
              <button
                type="submit"
                disabled={isVerifying || !code.trim()}
                className="w-full rounded-md bg-moss px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-moss-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss disabled:cursor-wait disabled:opacity-60 dark:bg-night-moss dark:text-[#10231B] dark:hover:bg-[#7FD6B1]"
              >
                {isVerifying ? "Verificando..." : "Verificar correo"}
              </button>
            </form>
          </>
        )}
      </div>
    );
  }

  return (
    <>
      <form action={formAction} className="space-y-5">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-medium">
            Nombre
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className="w-full rounded-md border border-line-strong bg-white px-3.5 py-3 text-sm outline-none transition focus:border-moss focus:ring-2 focus:ring-moss/20 dark:border-night-line dark:bg-night-surface"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium">
            Correo propietario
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
            autoComplete="new-password"
            minLength={12}
            required
            className="w-full rounded-md border border-line-strong bg-white px-3.5 py-3 text-sm outline-none transition focus:border-moss focus:ring-2 focus:ring-moss/20 dark:border-night-line dark:bg-night-surface"
          />
          <p className="mt-2 text-xs text-ink-faint dark:text-night-muted">
            Usa al menos 12 caracteres.
          </p>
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
          {isPending ? "Creando cuenta..." : "Crear cuenta propietaria"}
        </button>
      </form>
      <p className="mt-7 text-sm text-ink-muted dark:text-night-muted">
        Esta alta solo acepta el correo configurado como propietario.{" "}
        <Link
          href="/auth/sign-in"
          className="font-medium text-moss underline-offset-4 hover:underline dark:text-night-moss"
        >
          Ya tengo cuenta
        </Link>
      </p>
    </>
  );
}
