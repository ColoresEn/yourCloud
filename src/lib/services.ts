import {
  Calendar,
  FileText,
  HardDrive,
  Image,
  Sheet,
  Users,
} from "lucide-react";

export const services = [
  {
    name: "Google Drive",
    description: "Tus archivos, en tu servidor.",
    href: "https://drive.google.com/",
    icon: HardDrive,
  },
  {
    name: "Google Docs",
    description: "Documentos accesibles desde tu panel.",
    href: "https://docs.google.com/document/",
    icon: FileText,
  },
  {
    name: "Google Sheets",
    description: "Hojas de cálculo bajo tu control.",
    href: "https://docs.google.com/spreadsheets/",
    icon: Sheet,
  },
  {
    name: "Google Photos",
    description: "Tu biblioteca de fotos, privada.",
    href: "https://photos.google.com/",
    icon: Image,
  },
  {
    name: "Google Contacts",
    description: "Contactos sincronizados contigo.",
    href: "https://contacts.google.com/",
    icon: Users,
  },
  {
    name: "Google Calendar",
    description: "Tu agenda, en tu propia infraestructura.",
    href: "https://calendar.google.com/",
    icon: Calendar,
  },
];
