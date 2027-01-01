import { AuthShell } from "@/components/auth/auth-shell";
import { SignUpForm } from "@/components/auth/sign-up-form";
import Link from "next/link";

export default function SignUpPage() {
  const signUpEnabled = process.env.ALLOW_OWNER_SIGNUP === "true";

  return (
    <AuthShell
      title="Crear cuenta propietaria"
      description="Configura la única cuenta que podrá acceder a tu panel."
    >
      {signUpEnabled ? (
        <SignUpForm />
      ) : (
        <div>
          <p className="text-sm leading-6 text-ink-muted dark:text-night-muted">
            El alta inicial está cerrada. Actívala solo durante la configuración
            de tu cuenta propietaria.
          </p>
          <Link
            href="/auth/sign-in"
            className="mt-6 inline-flex rounded-md bg-moss px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-moss-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss dark:bg-night-moss dark:text-[#10231B] dark:hover:bg-[#7FD6B1]"
          >
            Ir a iniciar sesión
          </Link>
        </div>
      )}
    </AuthShell>
  );
}
