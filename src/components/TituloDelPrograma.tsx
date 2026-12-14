import { NOMBRE_PROGRAMA, SUBTITULO_PROGRAMA, VERSION_PROGRAMA } from "@/constants/programa";

// El título completo es largo, así que el nombre va en su propia línea y el
// resto debajo, algo más pequeño. Sigue siendo un solo <h1>: el nombre
// accesible del encabezado es el título entero.
export const TituloDelPrograma = ({ className = "" }: { className?: string }) => (
  <h1 className={`font-bold text-center text-ambar ${className}`}>
    <span className="block text-2xl sm:text-3xl md:text-4xl">{NOMBRE_PROGRAMA}:</span>
    <span className="block mt-1 text-base sm:text-lg md:text-xl">{SUBTITULO_PROGRAMA}</span>
  </h1>
);

export const PieDeVersion = () => (
  <footer className="mt-8 text-center text-base text-gray-600">
    Versión {VERSION_PROGRAMA}
  </footer>
);
