import { Section } from "@/components/layout/Section";
import { Container, Heading, Card, Button } from "@/components/ui"; 
import { Laptop, Rocket, Shield, Send, Sparkles, ArrowRight } from "lucide-react";
import { sanityFetch } from "@/lib/sanity.client";
import { servicesQuery } from "@/lib/sanity.queries";
import FondoParticulas from "@/components/ui/FondoParticulas";
import Link from "next/link";

interface Service {
  _id: string;
  title: string;
  description: string;
  tag: string;
}

export default async function Home() {
  let services: Service[] = [];


  
  return (
    <main className="relative min-h-screen bg-slate-950 overflow-hidden">
      {/* CAPA DINÁMICA: Partículas e Iluminación */}
      <FondoParticulas />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(59,130,246,0.15),transparent_70%)] pointer-events-none" />

      {/* SECCIÓN HERO: Eliminamos la opacidad con colores vivos */}
      <Section className="relative z-10 min-h-[90vh] flex items-center justify-center pt-20">
        <div className="text-center space-y-10 px-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-black text-[10px] uppercase tracking-[0.4em] mx-auto animate-fade-in">
            <Sparkles className="w-3.5 h-3.5" /> Estándar de Ingeniería Veritus
          </div>

          <Heading level={1} className="text-6xl md:text-8xl font-black tracking-tighter text-white leading-[0.9]">
            Diseño que <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-blue-600 italic">vende más.</span>
          </Heading>
          
          <p className="text-slate-200 max-w-2xl mx-auto text-lg md:text-xl font-medium leading-relaxed opacity-90">
            Arquitectura de componentes de alto rendimiento. Construimos ecosistemas digitales que 
            <span className="text-white font-bold"> aceleran tu conversión</span> en tiempo récord.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              className="bg-blue-600 hover:bg-blue-500 text-white px-10 py-7 rounded-full text-[11px] font-black uppercase tracking-[0.2em] shadow-2xl shadow-blue-600/20 transition-all active:scale-95"
            >
              Iniciar Proyecto <Send size={18} className="ml-2" />
            </Button>
            <Link href="/metodologia">
                <Button 
                variant="outline" 
                className="border-white/10 text-white hover:bg-white/5 px-10 py-7 rounded-full text-[11px] font-black uppercase tracking-[0.2em]"
                >
                Ver Metodología
                </Button>
            </Link>
          </div>
        </div>
      </Section>

      {/* SECCIÓN DE TARJETAS: Contraste mejorado */}
      <Container className="relative z-10 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services?.length > 0 ? (
            services.map((service, index) => (
              <Card 
                key={service._id}
                icon={<Laptop size={24} className="text-blue-400" />} 
                title={service.title}
                description={service.description}
                delay={0.1 * (index + 1)}
                className="bg-slate-900/50 border-white/5 hover:border-blue-500/50 backdrop-blur-sm"
              />
            ))
          ) : (
            <>
              <Card 
                icon={<Laptop size={24} className="text-blue-400" />} 
                title="Web Design"
                description="Interfaces exclusivas. Cero plantillas, 100% ADN de tu marca para destacar en el mercado."
                delay={0.1}
                className="bg-slate-900/50 border-white/5 hover:border-blue-400/50 backdrop-blur-sm p-10 rounded-[2.5rem]"
              />
              <Card 
                icon={<Rocket size={24} className="text-indigo-400" />} 
                title="Performance"
                description="Sitios optimizados para cargar en menos de 1 segundo. El SEO ama nuestra velocidad."
                delay={0.2}
                className="bg-slate-900/50 border-white/5 hover:border-indigo-400/50 backdrop-blur-sm p-10 rounded-[2.5rem]"
              />
              <Card 
                icon={<Shield size={24} className="text-emerald-400" />} 
                title="Secure Code"
                description="Infraestructura robusta con Next.js 15 y Vercel Edge. Seguridad de grado industrial."
                delay={0.3}
                className="bg-slate-900/50 border-white/5 hover:border-emerald-400/50 backdrop-blur-sm p-10 rounded-[2.5rem]"
              />
            </>
          )}
        </div>
      </Container>
    </main>
  );
}