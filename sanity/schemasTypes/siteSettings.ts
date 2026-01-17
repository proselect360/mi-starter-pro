import { defineField, defineType } from "sanity";
import { Settings } from "lucide-react";

export default defineType({
  name: "siteSettings",
  title: "Configuración Global",
  type: "document",
  icon: Settings,
  fields: [
    defineField({
      name: "heroTitle",
      title: "Título Principal (Hero)",
      type: "string",
      description: "Usa <br /> para saltos de línea si tu componente lo soporta.",
    }),
    defineField({
      name: "heroSubtitle",
      title: "Subtítulo (Hero)",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "heroPrimaryBtn",
      title: "Texto Botón Principal",
      type: "string",
    }),
    defineField({
      name: "heroSecondaryBtn",
      title: "Texto Botón Secundario",
      type: "string",
    }),
  ],
});
