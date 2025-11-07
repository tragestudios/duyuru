import { useEffect } from 'react';
import { 
  BookOpen, 
  Users, 
  Clock 
} from 'lucide-react';

const Banner = () => {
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
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Banner Image */}
        <div className="flex justify-center items-center animate-on-load animate-slideInLeft">
          <div className="relative">
            {/* Main illustration - using emoji as placeholder */}
            <div className="w-80 h-80 lg:w-96 lg:h-96 bg-gradient-to-br from-[#f7c31f] to-[#e6b01f] rounded-3xl flex items-center justify-center shadow-2xl">
              <div className="text-[#384150] text-8xl lg:text-9xl">🎓</div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-[#384150] bg-opacity-10 rounded-full animate-bounce-slow animate-delay-200"></div>
            <div className="absolute -bottom-8 -left-8 w-12 h-12 bg-[#f7c31f] bg-opacity-30 rounded-full animate-bounce-slow animate-delay-500"></div>
            <div className="absolute top-1/2 -left-12 w-8 h-8 bg-[#384150] bg-opacity-15 rounded-full animate-pulse-slow animate-delay-300"></div>
          </div>
        </div>

        {/* Banner Text */}
        <div className="flex flex-col justify-center animate-on-load animate-slideInRight">
          <div className="text-center md:text-left space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-[#384150] !leading-snug animate-on-load animate-fadeInUp">
              Milyonlarca dijital içerikle kendinizi geliştirebilme fırsatı
            </h2>
            
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4 p-6 bg-white rounded-2xl hover:bg-[#f7c31f] hover:bg-opacity-10 duration-300 hover:shadow-lg transition-all animate-on-load animate-fadeInUp animate-delay-200">
                <BookOpen className="text-2xl text-[#384150]" />
                <p className="text-lg text-gray-700">Sosyal medya içerikleri</p>
              </div>
              
              <div className="flex items-center gap-4 p-6 bg-white rounded-2xl hover:bg-[#f7c31f] hover:bg-opacity-10 duration-300 hover:shadow-lg transition-all animate-on-load animate-fadeInUp animate-delay-400">
                <Users className="text-2xl text-[#384150]" />
                <p className="text-lg text-gray-700">Bilgi öğrenerek uzmanlaşma fırsatı</p>
              </div>
              
              <div className="flex items-center gap-4 p-6 bg-white rounded-2xl hover:bg-[#f7c31f] hover:bg-opacity-10 duration-300 hover:shadow-lg transition-all animate-on-load animate-fadeInUp animate-delay-600">
                <Clock className="text-2xl text-[#384150]" />
                <p className="text-lg text-gray-700">Yeni kişiler, yeni bilgiler</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;