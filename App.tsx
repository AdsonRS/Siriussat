import React, { useState, useEffect } from 'react';
import { Menu, Satellite, Globe, Cpu, Users, Maximize, Minimize } from 'lucide-react';
import QuizModal from './components/QuizModal';
import FloatingButton from './components/FloatingButton';

function App() {
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <div className="min-h-screen font-sans text-white selection:bg-sirius-orange selection:text-white flex flex-col">
      
      {/* Navbar - Hidden initially, appears on hover */}
      <nav className="fixed top-0 w-full z-50 bg-sirius-blue/90 backdrop-blur-md border-b border-white/10 opacity-0 hover:opacity-100 transition-opacity duration-700 ease-in-out">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-4">
              <img 
                src="https://i.imgur.com/8EAxfYk.png" 
                alt="Sirius Sat Logo" 
                className="h-10 w-auto brightness-200 contrast-200" 
              />
              <div className="hidden md:block">
                <span className="block text-xl font-black tracking-tighter leading-none">SIRIUS SAT</span>
                <span className="block text-xs font-bold text-sirius-orange tracking-[0.3em]">UFMA</span>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8 items-center">
                <a href="#home" className="hover:text-sirius-orange transition px-3 py-2 rounded-md font-bold text-sm uppercase">Início</a>
                <a href="#about" className="hover:text-sirius-orange transition px-3 py-2 rounded-md font-bold text-sm uppercase">Equipe</a>
                <a href="#projects" className="hover:text-sirius-orange transition px-3 py-2 rounded-md font-bold text-sm uppercase">Projetos</a>
                <button 
                  onClick={toggleFullscreen}
                  className="hover:text-sirius-orange transition p-2 rounded-full hover:bg-white/5"
                  title={isFullscreen ? "Sair da Tela Cheia" : "Tela Cheia"}
                >
                  {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
                </button>
              </div>
            </div>
            <div className="md:hidden flex items-center gap-4">
              <button 
                onClick={toggleFullscreen}
                className="text-white hover:text-sirius-orange p-1"
              >
                 {isFullscreen ? <Minimize size={24} /> : <Maximize size={24} />}
              </button>
              <button className="text-white hover:text-sirius-orange">
                <Menu size={28} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section - Full Screen, Giant Logo */}
      <section id="home" className="relative h-screen w-full flex flex-col justify-center items-center overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-sirius-orange/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[80px] -z-10"></div>
        
        {/* Giant Centered Logo Group */}
        <div className="relative z-10 p-8 transform transition duration-1000 ease-in-out cursor-default flex flex-col items-center">
            
            <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
                <img 
                    src="https://i.imgur.com/8EAxfYk.png" 
                    alt="Sirius Sat Huge Logo" 
                    className="w-full max-w-xs md:max-w-2xl h-auto drop-shadow-2xl animate-float"
                />
                
                {/* QR Code - Smaller and side-by-side on desktop */}
                <div 
                  className="flex flex-col items-center animate-float"
                  style={{ animationDelay: '1.5s' }}
                >
                    <img 
                        src="https://i.imgur.com/caHbcTw.png" 
                        alt="QR Code" 
                        className="w-32 md:w-48 h-auto bg-white p-2 rounded-xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500"
                    />
                    <span className="mt-2 text-xs font-mono text-gray-400 tracking-widest uppercase">Escaneie-me</span>
                </div>
            </div>

            {/* Subtle text below logo only visible on close inspection/hover of area */}
            <div className="opacity-0 hover:opacity-100 transition-opacity duration-500 text-center mt-12">
                 <h1 className="text-xl md:text-3xl font-black tracking-[0.5em] text-sirius-orange uppercase">
                    Universidade Federal do Maranhão
                 </h1>
            </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-b from-sirius-blue to-black relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white mb-4">
                    Nossa <span className="text-sirius-orange">Missão</span>
                </h2>
                <div className="h-1 w-24 bg-sirius-orange mx-auto"></div>
                <p className="mt-6 text-xl text-gray-300 max-w-2xl mx-auto">
                    Desenvolvemos tecnologia aeroespacial de ponta através de nanosatélites e pesquisa aplicada.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card 
                    icon={<Satellite size={40} />}
                    title="Desenvolvimento"
                    description="Projetamos e construímos CubeSats e CanSats para fins educacionais e científicos, aplicando engenharia de ponta."
                />
                <Card 
                    icon={<Globe size={40} />}
                    title="Pesquisa"
                    description="Realizamos experimentos em órbita baixa e estratosfera, coletando dados cruciais para estudos climáticos e tecnológicos."
                />
                <Card 
                    icon={<Users size={40} />}
                    title="Competição"
                    description="Representamos a UFMA e o Brasil em competições nacionais e internacionais de satélites e foguetemodelismo."
                />
            </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-black py-10 border-t border-white/10 mt-auto z-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
            <img 
                src="https://i.imgur.com/8EAxfYk.png" 
                alt="Sirius Sat Logo" 
                className="h-12 w-auto mx-auto mb-6 opacity-60 grayscale hover:grayscale-0 transition duration-500"
            />
            <p className="text-gray-500 text-sm font-medium">
                © {new Date().getFullYear()} Sirius Sat - Universidade Federal do Maranhão.
            </p>
            <p className="text-gray-600 text-xs mt-2 font-mono">
                AD ASTRA PER ASPERA
            </p>
        </div>
      </footer>

      {/* Floating Action Button - Now Centered Bottom */}
      <FloatingButton onClick={() => setIsQuizOpen(true)} />

      {/* Quiz Modal */}
      <QuizModal isOpen={isQuizOpen} onClose={() => setIsQuizOpen(false)} />
      
    </div>
  );
}

const Card = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
    <div className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition duration-300 group hover:-translate-y-2">
        <div className="text-sirius-orange mb-6 group-hover:scale-110 transition duration-300 transform inline-block">
            {icon}
        </div>
        <h3 className="text-2xl font-bold mb-4">{title}</h3>
        <p className="text-gray-400 leading-relaxed">
            {description}
        </p>
    </div>
);

export default App;