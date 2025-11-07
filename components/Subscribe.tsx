import { useEffect } from 'react';
import { Bell } from 'lucide-react';

const Subscribe = () => {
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
    <section className="bg-gradient-to-r from-[#384150] to-[#4a5568] text-white py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col justify-center animate-on-load animate-fadeInScale">
          <div className="text-center space-y-6 lg:max-w-[500px] mx-auto">
            <h2 className="text-4xl lg:text-5xl font-bold !leading-snug animate-on-load animate-fadeInUp">
              Bilgi paylaştıkça değerlenir
            </h2>
            <p className="text-lg lg:text-xl text-gray-200 leading-relaxed animate-on-load animate-fadeInUp animate-delay-200">
              Sizlerle bilgilerimize bilgi katarak birlikte projeler geliştireceğiz
            </p>
            <div className="animate-on-load animate-fadeInUp animate-delay-400">
              <a
                href="https://www.instagram.com/bbclubspace/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-4 bg-[#f7c31f] text-[#384150] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#e6b01f] transition-all duration-300 transform hover:scale-105 hover:shadow-xl group mt-8"
              >
                İletişime geç!
                <Bell className="group-hover:animate-bounce transition-all duration-200 group-hover:scale-110" />
              </a>
            </div>
            
            {/* Social proof or additional info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 animate-on-load animate-fadeInUp animate-delay-600">
              <div className="text-center">
                <div className="text-2xl font-bold text-[#f7c31f] mb-2">Instagram</div>
                <p className="text-gray-300 text-sm">@bbclubspace</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#f7c31f] mb-2">GitHub</div>
                <p className="text-gray-300 text-sm">Open Source</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-[#f7c31f] mb-2">Discord</div>
                <p className="text-gray-300 text-sm">Topluluk</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Subscribe;