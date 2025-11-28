import React from 'react';
import { Gamepad2 } from 'lucide-react';

interface FloatingButtonProps {
  onClick: () => void;
}

const FloatingButton: React.FC<FloatingButtonProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-10 left-1/2 -translate-x-1/2 z-40 group flex items-center justify-center"
      aria-label="Abrir Quiz"
    >
      {/* Ping effect behind */}
      <div className="absolute inset-0 bg-sirius-orange rounded-full animate-ping opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
      
      <div className="relative backdrop-blur-sm bg-transparent text-white p-4 px-8 rounded-full border-2 border-white/50 group-hover:border-sirius-orange group-hover:bg-sirius-orange transition-all duration-500 ease-out flex items-center gap-3 shadow-lg group-hover:shadow-[0_0_30px_rgba(255,107,0,0.6)]">
        <Gamepad2 size={28} className="group-hover:scale-110 transition-transform duration-300" />
        <span className="font-bold tracking-widest uppercase text-lg">
           Iniciar Quiz
        </span>
      </div>
    </button>
  );
};

export default FloatingButton;