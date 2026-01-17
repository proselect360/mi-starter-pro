'use client'

import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim"; 

export default function FondoParticulas() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      className="absolute inset-0 -z-10"
      options={{
        fullScreen: { enable: false }, // Para que se quede dentro del contenedor
        fpsLimit: 60,
        particles: {
          number: { value: 60, density: { enable: true, rotate: { x: 600, y: 1200 } } },
          color: { value: "#3b82f6" }, // Azul Cobalto
          shape: { type: "circle" },
          opacity: {
            value: 0.2, // Muy sutil para no verse opaco
            random: true,
            anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false }
          },
          size: {
            value: { min: 1, max: 3 },
          },
          links: {
            enable: true,
            distance: 150,
            color: "#6366f1", // Indigo
            opacity: 0.15,
            width: 1,
          },
          move: {
            enable: true,
            speed: 0.8,
            direction: "none",
            random: false,
            straight: false,
            outModes: { default: "out" },
          },
        },
        interactivity: {
          events: {
            onHover: { enable: true, mode: "grab" }, // Interacción premium al pasar el mouse
          },
          modes: {
            grab: { distance: 200, links: { opacity: 0.4 } },
          },
        },
        detectRetina: true,
      }}
    />
  );
}
