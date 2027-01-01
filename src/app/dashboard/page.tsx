import { SignOutButton } from "@/components/auth/sign-out-button";
import { requireOwner } from "@/lib/auth/server";
import { services } from "@/lib/services";
import { Cloud } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-paper px-6 py-20 text-ink dark:bg-night dark:text-night-ink">
          Cargando tu panel...
        </main>
      }
    >
      <PrivateDashboard />
    </Suspense>
  );
}

async function PrivateDashboard() {
  const owner = await requireOwner();

  return (
    <main className="min-h-screen bg-paper text-ink dark:bg-night dark:text-night-ink">
      <header className="border-b border-line dark:border-night-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-5 px-6 py-5">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-moss-soft text-moss dark:bg-night-moss-soft dark:text-night-moss">
              <Cloud className="h-5 w-5" />
            </span>
            <span className="text-xl font-semibold tracking-tight">yourCloud</span>
          </Link>
          <SignOutButton />
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-sm text-ink-muted dark:text-night-muted">
            Sesión propietaria · {owner.email}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-[-0.03em]">
            Tus accesos privados.
          </h1>
          <p className="mt-4 text-base leading-7 text-ink-muted dark:text-night-muted">
            Estos enlaces abren los servicios de Google. El acceso a tus datos
            dentro de Google también depende de la cuenta activa en ese sitio.
          </p>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <a
                key={service.name}
                href={service.href}
                target="_blank"
                rel="noreferrer"
                className="group flex min-h-36 items-start gap-4 rounded-lg border border-line bg-white p-5 transition-colors hover:border-moss/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss dark:border-night-line dark:bg-night-surface"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-moss-soft text-moss dark:bg-night-moss-soft dark:text-night-moss">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-medium transition-colors group-hover:text-moss dark:group-hover:text-night-moss">
                    {service.name}
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-ink-muted dark:text-night-muted">
                    {service.description}
                  </span>
                </span>
              </a>
            );
          })}
        </div>
      </section>
    </main>
  );
}
