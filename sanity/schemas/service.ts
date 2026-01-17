import { defineField, defineType } from "sanity";
import { Laptop } from "lucide-react";

export default defineType({
  name: "service",
  title: "Servicios",
  type: "document",
  icon: Laptop,
  fields: [
    defineField({
      name: "title",
      title: "Título del Servicio",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "description",
      title: "Descripción",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.max(200),
    }),
    defineField({
      name: "tag",
      title: "Etiqueta / Categoría",
      type: "string",
      placeholder: "Ej: Desarrollo Web",
    }),
    defineField({
      name: "order",
      title: "Orden de aparición",
      type: "number",
    }),
  ],
});
