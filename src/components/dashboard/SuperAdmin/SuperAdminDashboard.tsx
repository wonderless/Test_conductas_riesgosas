'use client';
import { useState, useEffect, useRef } from "react";
import ListaAdmin from "./ListaAdmin";
import { LogOut, Menu } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const SuperAdminDashboard = () => {
  const [selectedOption, setSelectedOption] = useState("Administradores creados");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const { signOut } = useAuth();
  
  const renderContent = () => {
    switch (selectedOption) {
      case "Administradores creados":
        return <ListaAdmin />;
      default:
        return <div>Seleccione una opción</div>;
    } 
  };

  // Cerrar sidebar cuando se hace clic fuera de él
  useEffect(() => {
    function handleClickOutside(event: MouseEvent | TouchEvent) {
      if (sidebarOpen && 
          sidebarRef.current && 
          !sidebarRef.current.contains(event.target as Node) &&
          event.target instanceof Element && !event.target.closest('button[aria-label="Toggle menu"]')) {
        setSidebarOpen(false);
      }
    }

    // Agregar evento solo si el sidebar está abierto
    if (sidebarOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("touchstart", handleClickOutside);
    }
    
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [sidebarOpen]);

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <div className="flex h-screen">
      {/* Mobile Header */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)} 
          className="text-white bg-azul p-2 rounded"
          aria-label="Toggle menu"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className={`
          fixed top-0 left-0 h-full bg-ambar text-gray-900 z-40 transform 
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          transition-transform duration-300
          md:static md:translate-x-0 md:w-auto md:min-w-52
        `}
      >
        <div className="p-5">
          <h2 className="text-xl font-bold mb-4 mt-12 md:mt-0">Panel de Administrador</h2>
          <ul>
            {["Administradores creados"].map((option) => (
              <li
                key={option}
                className={`p-3 cursor-pointer rounded-lg hover:bg-ambar-oscuro ${
                  selectedOption === option ? "bg-ambar-oscuro font-semibold" : ""
                }`}
                onClick={() => {
                  setSelectedOption(option);
                  setSidebarOpen(false);
                }}
              >
                {option}
              </li>
            ))}
          </ul>
        </div>

        {/* Sign Out Button */}
        <div className="p-5 border-t border-gray-900/20">
          <button
            onClick={handleSignOut}
            className="w-full flex items-center gap-2 p-3 text-left hover:bg-ambar-oscuro rounded-lg transition-colors"
          >
            <LogOut size={20} />
            Cerrar Sesión
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-10 bg-crema overflow-y-auto md:ml-0">{renderContent()}</div>
    </div>
  );
};

export default SuperAdminDashboard;