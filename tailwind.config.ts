import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta del sistema. `azul` es el color principal (botones,
        // cabeceras, enlaces), `ambar` el de acento y `crema` el fondo. Los
        // colores de nivel (ALTO rojo, MEDIO amarillo, BAJO verde) no salen
        // de aquí: tienen significado y se quedan como semáforo.
        azul: {
          DEFAULT: '#2862FF', // Azul eléctrico
          oscuro: '#1A4FD6',
          claro: '#EAF0FF',
        },
        ambar: {
          DEFAULT: '#F5B142', // Naranja ámbar
          oscuro: '#E09A2A',
          claro: '#FDF1DC',
        },
        crema: '#FAF5F0', // Fondo crema cálido

        background: "var(--background)",
        foreground: "var(--foreground)",
      },
    },
  },
  plugins: [],
} satisfies Config;
