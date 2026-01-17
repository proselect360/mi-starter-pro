import { createClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";

export const client = createClient({
  // Usamos las variables de entorno que pusiste en el .env.local
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: true, // Esto es clave para mantener el 93+ en Speed Index
});

// Configuramos el constructor de imágenes
const builder = imageUrlBuilder(client);

// Esta es la función mágica que usarás en tus componentes
export function urlFor(source: any) {
  return builder.image(source);
}