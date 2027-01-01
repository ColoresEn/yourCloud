import { ThemeToggle } from "@/components/theme-toggle";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Cloud,
  Code2,
  FileText,
  HardDrive,
  Image,
  LayoutDashboard,
  Lock,
  RefreshCw,
  Server,
  Sheet,
  Users,
} from "lucide-react";

const services = [
  {
    name: "Google Drive",
    description: "Tus archivos, en tu servidor.",
    icon: HardDrive,
  },
  {
    name: "Google Docs",
    description: "Documentos accesibles desde tu panel.",
    icon: FileText,
  },
  {
    name: "Google Sheets",
    description: "Hojas de cálculo bajo tu control.",
    icon: Sheet,
  },
  {
    name: "Google Photos",
    description: "Tu biblioteca de fotos, privada.",
    icon: Image,
  },
  {
    name: "Google Contacts",
    description: "Contactos sincronizados contigo.",
    icon: Users,
  },
  {
    name: "Google Calendar",
    description: "Tu agenda, en tu propia infraestructura.",
    icon: Calendar,
  },
];

const steps = [
  {
    number: "1",
    title: "Conecta tu cuenta de Google",
    description:
      "Autentícate con Google OAuth. Tú decides a qué servicios dar acceso y en ningún momento cedes el control de tu servidor.",
    icon: Lock,
  },
  {
    number: "2",
    title: "Sincroniza lo que necesitas",
    description:
      "Elige qué integrar: Drive, Docs, Sheets, Photos, Contacts, Calendar u otros servicios. Sincronización selectiva, sin migraciones forzadas.",
    icon: RefreshCw,
  },
  {
    number: "3",
    title: "Accede desde tu dashboard",
    description:
      "Un panel web centralizado en tu VPS para consultar y gestionar tus servicios. Tus datos viven en tu máquina.",
    icon: LayoutDashboard,
  },
];

const principles = [
  {
    title: "Privacidad por diseño",
    description:
      "Los datos residen en tu propio servidor, no en nubes de terceros. Tú defines dónde viven y quién accede.",
  },
  {
    title: "Accesibilidad sobre complejidad",
    description:
      "El auto-hosting no debería exigir conocimientos avanzados. yourCloud reduce la fricción técnica para que más personas puedan hacerlo.",
  },
  {
    title: "Transición gradual",
    description:
      "Mantén la integración con Google mientras migras a tu ritmo. No hace falta elegir entre comodidad y control de un día para otro.",
  },
  {
    title: "Open source transparente",
    description:
      "Código abierto para auditar, mejorar y confiar. Sin cajas negras entre tú y tus datos.",
  },
];

const audiences = [
  "Desarrolladores y power users que quieren control real sobre sus datos.",
  "Personas que buscan privacidad sin sacrificar usabilidad.",
  "Pequeños equipos que necesitan una alternativa auto-hospedada a Google Workspace.",
];

export default function Home() {
  return (
    <div className="min-h-screen bg-paper text-ink dark:bg-night dark:text-night-ink font-sans">
      <header className="sticky top-0 z-20 border-b border-line/80 bg-paper/90 backdrop-blur dark:border-night-line dark:bg-night/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-10">
          <a href="#" className="flex items-center gap-2.5 text-ink dark:text-night-ink">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-moss-soft text-moss dark:bg-night-moss-soft dark:text-night-moss">
              <Cloud className="h-5 w-5" />
            </span>
            <span className="text-xl font-semibold tracking-tight">yourCloud</span>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            <a
              href="#servicios"
              className="text-sm text-ink-muted transition-colors hover:text-ink dark:text-night-muted dark:hover:text-night-ink"
            >
              Servicios
            </a>
            <a
              href="#como-funciona"
              className="text-sm text-ink-muted transition-colors hover:text-ink dark:text-night-muted dark:hover:text-night-ink"
            >
              Cómo funciona
            </a>
            <a
              href="#principios"
              className="text-sm text-ink-muted transition-colors hover:text-ink dark:text-night-muted dark:hover:text-night-ink"
            >
              Principios
            </a>
            <a
              href="https://github.com"
              className="inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-ink dark:text-night-muted dark:hover:text-night-ink"
            >
              <Code2 className="h-4 w-4" />
              GitHub
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <a
              href="#empezar"
              className="inline-flex items-center gap-2 rounded-md bg-moss px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-moss-hover dark:bg-night-moss dark:text-[#10231B] dark:hover:bg-[#7FD6B1]"
            >
              Empezar
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="border-b border-line dark:border-night-line">
          <div className="mx-auto grid max-w-7xl gap-14 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:px-10 lg:py-24">
            <div className="max-w-2xl">
              <p className="mb-6 inline-flex items-center gap-3 font-mono text-[12px] tracking-[0.04em] text-ink-muted dark:text-night-muted">
                <span className="h-px w-8 bg-moss dark:bg-night-moss" />
                Open source · Auto-hospedado en tu VPS
              </p>
              <h1 className="max-w-[11ch] text-[clamp(2.6rem,6vw,4.6rem)] font-semibold leading-[0.96] tracking-[-0.035em] text-ink dark:text-night-ink">
                Tus servicios de Google, en tu propio servidor.
              </h1>
              <p className="mt-7 max-w-[38rem] text-[1.0625rem] leading-8 text-ink-muted dark:text-night-muted">
                yourCloud es un dashboard open source que integra Drive, Docs,
                Sheets, Photos, Contacts y más en un VPS que controlas tú.
                Mantén la conexión con Google sin entregar tus datos a nubes de
                terceros.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#como-funciona"
                  className="inline-flex items-center gap-2 rounded-md bg-moss px-6 py-3.5 text-base font-medium text-white transition-colors hover:bg-moss-hover dark:bg-night-moss dark:text-[#10231B] dark:hover:bg-[#7FD6B1]"
                >
                  Ver cómo funciona
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#servicios"
                  className="inline-flex items-center gap-2 rounded-md border border-line-strong px-6 py-3.5 text-base font-medium text-ink transition-colors hover:bg-paper-warm dark:border-night-line dark:text-night-ink dark:hover:bg-night-surface-2"
                >
                  <BookOpen className="h-4 w-4 text-ink-muted dark:text-night-muted" />
                  Explorar servicios
                </a>
              </div>
              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[12px] text-ink-faint dark:text-night-muted">
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-moss dark:bg-night-moss" />
                  Google OAuth
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-moss dark:bg-night-moss" />
                  Sincronización selectiva
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-moss dark:bg-night-moss" />
                  Datos en tu VPS
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_18px_50px_-24px_rgba(26,36,33,0.28)] dark:border-night-line dark:bg-night-surface dark:shadow-none">
                <div className="mb-5 flex items-center justify-between gap-4 border-b border-line pb-4 dark:border-night-line">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.04em] text-ink-faint dark:text-night-muted">
                      panel.yourcloud.local
                    </p>
                    <p className="mt-1 text-sm font-medium text-ink dark:text-night-ink">
                      Servicios conectados
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-moss-soft px-3 py-1 font-mono text-[11px] text-moss dark:bg-night-moss-soft dark:text-night-moss">
                    <span className="h-1.5 w-1.5 rounded-full bg-moss dark:bg-night-moss" />
                    6 activos
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {services.map((service) => {
                    const Icon = service.icon;
                    return (
                      <div
                        key={service.name}
                        className="rounded-xl border border-line bg-paper/70 p-4 dark:border-night-line dark:bg-night-surface-2/70"
                      >
                        <div className="mb-5 flex items-start justify-between gap-3">
                          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-moss ring-1 ring-line dark:bg-night-surface dark:text-night-moss dark:ring-night-line">
                            <Icon className="h-[18px] w-[18px]" />
                          </span>
                          <span className="font-mono text-[10px] tracking-[0.03em] text-moss dark:text-night-moss">
                            activo
                          </span>
                        </div>
                        <p className="text-sm font-medium leading-5 text-ink dark:text-night-ink">
                          {service.name.replace("Google ", "")}
                        </p>
                        <p className="mt-1 text-[12px] leading-5 text-ink-faint dark:text-night-muted">
                          Sincronizado
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-line bg-paper/70 px-4 py-3 dark:border-night-line dark:bg-night-surface-2/70">
                  <div className="flex items-center gap-3">
                    <Server className="h-4 w-4 text-ink-muted dark:text-night-muted" />
                    <span className="text-sm text-ink-muted dark:text-night-muted">
                      Alojado en tu VPS
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-ink-faint dark:text-night-muted">
                    tú tienes el control
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="servicios" className="border-b border-line dark:border-night-line">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16">
              <div>
                <p className="font-mono text-[12px] tracking-[0.04em] text-moss dark:text-night-moss">
                  Servicios integrados
                </p>
                <h2 className="mt-4 max-w-[10ch] text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink dark:text-night-ink sm:text-4xl">
                  Lo esencial de Google, en un solo lugar.
                </h2>
                <p className="mt-5 max-w-[30rem] text-base leading-7 text-ink-muted dark:text-night-muted">
                  Conecta los servicios que usas a diario y consúltalos desde un
                  dashboard centralizado. Sin depender de la nube de terceros para
                  alojar tu información.
                </p>
              </div>

              <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2">
                {services.map((service) => {
                  const Icon = service.icon;
                  return (
                    <div
                      key={service.name}
                      className="border-t border-line pt-5 dark:border-night-line"
                    >
                      <div className="flex items-start gap-4">
                        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-moss-soft text-moss dark:bg-night-moss-soft dark:text-night-moss">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="text-base font-medium text-ink dark:text-night-ink">
                            {service.name}
                          </h3>
                          <p className="mt-2 text-sm leading-6 text-ink-muted dark:text-night-muted">
                            {service.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section
          id="como-funciona"
          className="border-b border-line bg-paper-warm/50 dark:border-night-line dark:bg-night-surface/40"
        >
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
            <div className="max-w-2xl">
              <p className="font-mono text-[12px] tracking-[0.04em] text-moss dark:text-night-moss">
                Cómo funciona
              </p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink dark:text-night-ink sm:text-4xl">
                De tu cuenta de Google a tu VPS, en tres pasos.
              </h2>
              <p className="mt-5 max-w-[38rem] text-base leading-7 text-ink-muted dark:text-night-muted">
                Un flujo simple para mantener la comodidad de Google con la
                privacidad y el control de un servidor propio.
              </p>
            </div>

            <div className="mt-14 grid gap-10 lg:grid-cols-3 lg:gap-12">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.number} className="relative">
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-sm text-moss dark:text-night-moss">
                        0{step.number}
                      </span>
                      <div className="h-px flex-1 bg-line dark:bg-night-line" />
                    </div>
                    <div className="mt-6 flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-white text-ink dark:border-night-line dark:bg-night-surface dark:text-night-ink">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-5 text-xl font-medium tracking-[-0.01em] text-ink dark:text-night-ink">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-[30rem] text-base leading-7 text-ink-muted dark:text-night-muted">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="principios" className="border-b border-line dark:border-night-line">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
            <div className="grid gap-12 lg:grid-cols-[0.38fr_0.62fr] lg:gap-16">
              <div>
                <p className="font-mono text-[12px] tracking-[0.04em] text-moss dark:text-night-moss">
                  Por qué yourCloud
                </p>
                <h2 className="mt-4 max-w-[12ch] text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink dark:text-night-ink sm:text-4xl">
                  Control sin complicaciones.
                </h2>
                <p className="mt-5 max-w-[30rem] text-base leading-7 text-ink-muted dark:text-night-muted">
                  A diferencia de sistemas de archivos genéricos como Nextcloud u
                  ownCloud, yourCloud mantiene una integración continua con Google
                  mientras te permite hacer self-hosting. No tienes que migrarlo
                  todo para recuperar el control.
                </p>
              </div>

              <div className="grid gap-8 sm:grid-cols-2">
                {principles.map((principle) => (
                  <div key={principle.title} className="border-t border-line pt-5 dark:border-night-line">
                    <h3 className="text-lg font-medium tracking-[-0.01em] text-ink dark:text-night-ink">
                      {principle.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-ink-muted dark:text-night-muted">
                      {principle.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-line dark:border-night-line">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[0.55fr_0.45fr] lg:items-start lg:px-10 lg:py-24">
            <div>
              <p className="font-mono text-[12px] tracking-[0.04em] text-moss dark:text-night-moss">
                Para quién es
              </p>
              <h2 className="mt-4 max-w-[14ch] text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink dark:text-night-ink sm:text-4xl">
                Hecho para quienes quieren elegir dónde viven sus datos.
              </h2>
            </div>
            <ul className="space-y-5">
              {audiences.map((item) => (
                <li key={item} className="flex gap-4 border-t border-line pt-5 dark:border-night-line">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-moss dark:bg-night-moss" />
                  <p className="text-base leading-7 text-ink-muted dark:text-night-muted">{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="empezar" className="dark:bg-night-surface/30">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
            <div className="rounded-2xl border border-line bg-white px-6 py-10 dark:border-night-line dark:bg-night-surface sm:px-10 sm:py-12">
              <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <p className="font-mono text-[12px] tracking-[0.04em] text-moss dark:text-night-moss">
                    Empieza con tu propio cloud
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink dark:text-night-ink sm:text-4xl">
                    Tu VPS. Tus servicios. Tus reglas.
                  </h2>
                  <p className="mt-5 max-w-[38rem] text-base leading-7 text-ink-muted dark:text-night-muted">
                    yourCloud es open source y está pensado para que puedas
                    auto-hospedar tus servicios de Google con un flujo claro:
                    conectar, sincronizar y acceder desde tu propio panel.
                  </p>
                </div>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="https://github.com"
                    className="inline-flex items-center gap-2 rounded-md bg-moss px-6 py-3.5 text-base font-medium text-white transition-colors hover:bg-moss-hover dark:bg-night-moss dark:text-[#10231B] dark:hover:bg-[#7FD6B1]"
                  >
                    <Code2 className="h-4 w-4" />
                    Ver en GitHub
                  </a>
                  <a
                    href="#servicios"
                    className="inline-flex items-center gap-2 rounded-md border border-line-strong px-6 py-3.5 text-base font-medium text-ink transition-colors hover:bg-paper-warm dark:border-night-line dark:text-night-ink dark:hover:bg-night-surface-2"
                  >
                    Ver servicios
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line dark:border-night-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-moss-soft text-moss dark:bg-night-moss-soft dark:text-night-moss">
              <Cloud className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-medium text-ink dark:text-night-ink">yourCloud</p>
              <p className="text-sm text-ink-muted dark:text-night-muted">
                Dashboard open source para auto-hospedar tus servicios de Google.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-muted dark:text-night-muted">
            <span className="font-mono text-[12px]">Open source</span>
            <span className="font-mono text-[12px]">Privacidad por diseño</span>
            <span className="font-mono text-[12px]">Hecho para tu VPS</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
