import { groq } from "next-sanity";

// Query para el Hero (Configuración Global)
export const heroQuery = groq`
  *[_type == "siteSettings"][0] {
    heroTitle,
    heroSubtitle,
    heroPrimaryBtn,
    heroSecondaryBtn
  }
`;

// Query para los Servicios
export const servicesQuery = groq`
  *[_type == "service"] | order(order asc) {
    _id,
    title,
    description,
    tag,
    "icon": icon.asset->url,
    color,
    bg
  }
`;