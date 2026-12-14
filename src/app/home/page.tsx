'use client';
import Link from 'next/link';
import { TituloDelPrograma } from '@/components/TituloDelPrograma';

export default function HomePage() {
  return (
    <div className="min-h-screen w-full bg-crema flex flex-col items-center justify-center p-4">
      {/* max-w-3xl evita que el título se estire a todo lo ancho en monitores
          grandes, donde una línea tan larga cuesta de leer. */}
      <TituloDelPrograma className="mb-8 md:mb-12 max-w-3xl" />
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md mb-8">
        <h2 className="text-xl font-bold text-center mb-4 text-ambar">Acceso de Usuarios</h2>
        
        <div className="space-y-4">
          <Link
            href="/auth/loginUser"
            className="w-full block text-center bg-azul text-white py-3 px-4 rounded-lg hover:bg-azul-oscuro transition duration-200"
          >
            Iniciar Sesión como Usuario
          </Link>
          
          <p className="text-sm text-gray-600 text-center">
            ¿No tienes cuenta?
            <Link
              href="/auth/registerUser"
              className="text-azul hover:text-azul-oscuro transition duration-200"
            >
              Regístrate aquí
            </Link>
          </p>
        </div>
      </div>
      
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-xl font-bold text-center mb-4 text-ambar">Acceso de Administradores</h2>
        
        <Link
          href="/auth/loginAdmin"
          className="w-full block text-center bg-azul text-white py-3 px-4 rounded-lg hover:bg-azul-oscuro transition duration-200"
        >
          Iniciar Sesión como Administrador
        </Link>
      </div>
    </div>
  );
}