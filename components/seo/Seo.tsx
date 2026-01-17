import Head from 'next/head';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
}

export function SEO({ 
  title = "Veritus Studio | Diseño Pro", 
  description = "Agencia de diseño y desarrollo digital de alto impacto.",
  image = "/og-image.jpg" 
}: SEOProps) {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
    </>
  );
}