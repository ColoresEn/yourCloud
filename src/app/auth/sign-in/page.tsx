import { AuthShell } from "@/components/auth/auth-shell";
import { SignInForm } from "@/components/auth/sign-in-form";

export default function SignInPage() {
  return (
    <AuthShell
      title="Iniciar sesión"
      description="Entra con la cuenta propietaria para abrir el panel privado."
    >
      <SignInForm />
    </AuthShell>
  );
}
