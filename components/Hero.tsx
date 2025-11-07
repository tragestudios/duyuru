import { ArrowRight } from 'lucide-react';
import { useEffect } from 'react';
import Navbar from './Navbar';
import BizKimiz from './BizKimiz';
import Services from './Services';
import Banner from './Banner';
import Subscribe from './Subscribe';
import Footer from './Footer';

const FadeUp = (delay: number) => {
  return {
    animationDelay: `${delay}s`,
  };
};

interface HeroProps {
  onDuyurulariGor: () => void;
  onMenuClick: (action: string) => void;
}

const Hero = ({ onDuyurulariGor, onMenuClick }: HeroProps) => {
  useEffect(() => {
    // Trigger animations after component mount
    const timer = setTimeout(() => {
      const elements = document.querySelectorAll('.animate-on-load');
      elements.forEach(el => {
        el.classList.remove('animate-on-load');
      });
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <section className="bg-gradient-to-br from-[#384150] to-[#4a5568] overflow-hidden relative min-h-screen">
        <Navbar onMenuClick={onMenuClick} currentPage="hero" />
        
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 min-h-[calc(100vh-120px)] px-4">
          {/* Brand Info */}
          <div className="flex flex-col justify-center py-14 md:py-0 relative z-20">
            <div className="text-center md:text-left space-y-10 lg:max-w-[500px]">
              <h1
                className="text-4xl lg:text-6xl font-bold leading-tight text-white animate-on-load animate-fadeInUp"
                style={FadeUp(0.6)}
              >
                Bilgi paylaştıkça değerlenir{" "}
                <span className="text-[#f7c31f]">harekete</span> geçin
              </h1>
              
              <p 
                className="text-xl text-gray-300 leading-relaxed animate-on-load animate-fadeInUp"
                style={FadeUp(0.8)}
              >
                En güncel duyurular, önemli bildirimler ve haberlerden anında haberdar olun.
              </p>
              
              <div
                className="flex justify-center md:justify-start animate-on-load animate-fadeInUp"
                style={FadeUp(1.0)}
              > 
                <button
                  onClick={onDuyurulariGor}
                  className="bg-[#f7c31f] text-[#384150] px-8 py-4 rounded-lg font-semibold text-lg flex items-center gap-3 hover:bg-[#e6b01f] transition-all duration-300 transform hover:scale-105 hover:shadow-xl group"
                >
                  Duyuruları Görüntüle
                  <ArrowRight className="text-xl transition-transform duration-300 group-hover:translate-x-2" />
                </button>
              </div>
            </div>
          </div>
          
          {/* Hero Image/Visual */}
          <div className="flex justify-center items-center relative">
            <div 
              className="relative animate-on-load animate-fadeInScale"
              style={FadeUp(0.4)}
            >
              {/* Main announcement icon */}
              <div className="w-80 h-80 lg:w-96 lg:h-96 bg-gradient-to-br from-[#f7c31f] to-[#e6b01f] rounded-full flex items-center justify-center shadow-2xl animate-pulse-slow">
                <div className="text-[#384150] text-8xl lg:text-9xl">📢</div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-white bg-opacity-20 rounded-full animate-bounce-slow animate-delay-200"></div>
              <div className="absolute -bottom-8 -left-8 w-12 h-12 bg-[#f7c31f] bg-opacity-30 rounded-full animate-bounce-slow animate-delay-500"></div>
              <div className="absolute top-1/2 -left-12 w-8 h-8 bg-white bg-opacity-15 rounded-full animate-pulse-slow animate-delay-300"></div>
              <div className="absolute top-20 right-20 w-6 h-6 bg-[#f7c31f] bg-opacity-40 rounded-full animate-pulse-slow animate-delay-700"></div>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white border-opacity-50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white bg-opacity-70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>
      
      {/* Biz Kimiz Section */}
      <BizKimiz />
      
      {/* Services Section */}
      <Services />
      
      {/* Banner Section */}
      <Banner />
      
      {/* Subscribe Section */}
      <Subscribe />
      
      {/* Footer Section */}
      <Footer />
    </>
  );
};

export default Hero;