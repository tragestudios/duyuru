import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import BizKimiz from '../components/sections/BizKimiz';
import Services from '../components/sections/Services';
import Banner from '../components/sections/Banner';
import Subscribe from '../components/sections/Subscribe';
import Footer from '../components/sections/Footer';
import BBLogo from '../assets/BB.svg';
import BgImage from '../assets/bg.png';

const FadeUp = (delay: number) => {
  return {
    animationDelay: `${delay}s`,
  };
};

interface HomePageProps {
  onMenuClick: (action: string) => void;
  onDuyurulariGor: () => void;
}

const HomePage = ({ onMenuClick, onDuyurulariGor }: HomePageProps) => {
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
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{ backgroundImage: `url(${BgImage})` }}
        ></div>
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#384150]/80 to-[#4a5568]/80"></div>
        
        <Navbar onMenuClick={onMenuClick} currentPage="home" />
        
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
              <div className="w-80 h-80 lg:w-96 lg:h-96 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center shadow-2xl">
                {/* Hero Image Background */}
                <div 
                  className="w-64 h-64 lg:w-80 lg:h-80 bg-cover bg-center rounded-2xl flex items-center justify-center relative overflow-hidden"
                >
                  {/* Logo overlay */}
                  <div className="absolute inset-0 bg-[#384150]/70 rounded-2xl flex items-center justify-center">
                    <img 
                      src={BBLogo} 
                      alt="BBCLUB Logo" 
                      className="w-50 h-50 lg:w-70 lg:h-70 object-contain"
                    />
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-white bg-opacity-20 rounded-full animate-bounce-slow animate-delay-200"></div>
              <div className="absolute -bottom-8 -left-8 w-12 h-12 bg-[#f7c31f] bg-opacity-30 rounded-full animate-bounce-slow animate-delay-500"></div>
              <div className="absolute top-1/2 -left-12 w-8 h-8 bg-white bg-opacity-15 rounded-full animate-pulse-slow animate-delay-300"></div>
              <div className="absolute top-20 right-20 w-6 h-6 bg-[#f7c31f] bg-opacity-40 rounded-full animate-pulse-slow animate-delay-700"></div>
            </div>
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

export default HomePage;