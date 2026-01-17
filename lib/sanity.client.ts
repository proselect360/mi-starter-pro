import { createClient } from "next-sanity";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "p0j3ct10";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
});

// Helper para fetch que no rompe la app si no hay internet/proyecto
export async function sanityFetch<QueryResponse>({
  query,
  params = {},
}: {
  query: string;
  params?: any;
}): Promise<QueryResponse | null> {
  try {
    return await client.fetch<QueryResponse>(query, params);
  } catch (error) {
    console.warn("⚠️ Sanity no conectado: Usando datos locales o vacíos.");
    return null; // Retornamos null para que tu componente use el "Fallback"
  }
}