import Link from "next/link";
import { Cloud, LockKeyhole } from "lucide-react";
import type { ReactNode } from "react";

type AuthShellProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function AuthShell({ title, description, children }: AuthShellProps) {
  return (
    <main className="min-h-screen bg-paper text-ink dark:bg-night dark:text-night-ink">
      <div className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-[1.05fr_0.95fr]">
        <aside className="flex flex-col justify-between border-b border-line px-6 py-7 dark:border-night-line lg:border-b-0 lg:border-r lg:px-12 lg:py-10">
          <Link href="/" className="inline-flex w-fit items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-moss-soft text-moss dark:bg-night-moss-soft dark:text-night-moss">
              <Cloud className="h-5 w-5" />
            </span>
            <span className="text-xl font-semibold tracking-tight">yourCloud</span>
          </Link>

          <div className="hidden max-w-xl py-16 lg:block">
            <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-white text-moss dark:border-night-line dark:bg-night-surface dark:text-night-moss">
              <LockKeyhole className="h-5 w-5" />
            </div>
            <h1 className="max-w-[12ch] text-5xl font-semibold leading-[1.02] tracking-[-0.035em]">
              Un acceso privado a tu panel.
            </h1>
            <p className="mt-6 max-w-md text-base leading-7 text-ink-muted dark:text-night-muted">
              Solo la cuenta propietaria puede abrir los accesos de yourCloud.
              Google sigue controlando el inicio de sesión en sus propios
              servicios.
            </p>
          </div>

          <p className="hidden text-sm text-ink-faint dark:text-night-muted lg:block">
            Tus accesos, detrás de tu cuenta.
          </p>
        </aside>

        <section className="flex items-center justify-center px-6 py-14 lg:px-12">
          <div className="w-full max-w-md">
            <Link
              href="/"
              className="mb-10 inline-flex text-sm text-ink-muted underline-offset-4 hover:text-ink hover:underline dark:text-night-muted dark:hover:text-night-ink"
            >
              Volver al inicio
            </Link>
            <h2 className="text-3xl font-semibold tracking-[-0.025em]">{title}</h2>
            <p className="mt-3 mb-8 text-sm leading-6 text-ink-muted dark:text-night-muted">
              {description}
            </p>
            {children}
          </div>
        </section>
      </div>
    </main>
  );
}
