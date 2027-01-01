This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Autenticación

El panel privado usa Neon Auth. Crea o selecciona un proyecto Neon, habilita
Managed Better Auth con autenticación por correo y contraseña y configura las
variables de `.env.example` en `.env.local`. Genera el secreto de cookies con:

```bash
openssl rand -base64 32
```

El registro está cerrado por defecto, tanto en la app como en Neon. Para crear
la cuenta propietaria, habilita temporalmente el registro solo en tu entorno
local y en la rama Neon; establece `OWNER_EMAIL` y
`ALLOW_OWNER_SIGNUP=true`. Habilita OTP y verificación obligatoria en el
proyecto Neon; el formulario solo acepta ese correo y exige confirmar el código
enviado a esa dirección:

```bash
neon neon-auth config email-password update \
  --enabled \
  --require-email-verification \
  --send-verification-email-on-sign-up \
  --email-verification-method otp \
  --auto-sign-in-after-verification \
  --disable-sign-up false \
  --project-id <project-id>
```

Después de verificar la cuenta, cambia `ALLOW_OWNER_SIGNUP` a `false` y cierra
también el registro en Neon antes de publicar:

```bash
neon neon-auth config email-password update \
  --disable-sign-up \
  --project-id <project-id>
```

No despliegues con el registro habilitado. El panel verifica la sesión y el
correo propietario en el servidor; los accesos externos a Google siguen sujetos
a la sesión y permisos de Google.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
