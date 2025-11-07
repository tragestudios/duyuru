import { useEffect } from 'react';
import { 
  Globe, 
  Smartphone, 
  Brain, 
  Gamepad2, 
  Shield, 
  Cpu,
  Instagram,
  Twitter,
  Linkedin,
  Github,
  Youtube,
  MessageCircle
} from 'lucide-react';

interface ServiceData {
  id: number;
  title: string;
  link: string;
  icon: JSX.Element;
  delay: number;
}

const ServicesData: ServiceData[] = [
  {
    id: 1,
    title: "Web",
    link: "https://github.com/bbclubspace/web",
    icon: <Globe className="text-[#384150]" size={32} />,
    delay: 0.2,
  },
  {
    id: 2,
    title: "Mobil",
    link: "https://github.com/bbclubspace/mobile",
    icon: <Smartphone className="text-[#384150]" size={32} />,
    delay: 0.3,
  },
  {
    id: 3,
    title: "Yapay Zeka",
    link: "https://github.com/bbclubspace/artificial-intelligence",
    icon: <Brain className="text-[#384150]" size={32} />,
    delay: 0.4,
  },
  {
    id: 4,
    title: "Oyun",
    link: "https://github.com/bbclubspace/game",
    icon: <Gamepad2 className="text-[#384150]" size={32} />,
    delay: 0.5,
  },
  {
    id: 5,
    title: "Ağ Güvenliği",
    link: "https://github.com/bbclubspace/network-security",
    icon: <Shield className="text-[#384150]" size={32} />,
    delay: 0.6,
  },
  {
    id: 6,
    title: "Donanım",
    link: "https://github.com/bbclubspace/embedded-software",
    icon: <Cpu className="text-[#384150]" size={32} />,
    delay: 0.7,
  },
];

// İletişim verileri
const ContactData: ServiceData[] = [
  {
    id: 1,
    title: "Instagram",
    link: "https://www.instagram.com/bbclubspace/",
    icon: <Instagram className="text-[#384150]" size={32} />,
    delay: 0.2,
  },
  {
    id: 2,
    title: "Twitter",
    link: "https://x.com/bbclubspace",
    icon: <Twitter className="text-[#384150]" size={32} />,
    delay: 0.3,
  },
  {
    id: 3,
    title: "LinkedIn",
    link: "https://linkedin.com/company/bbclubspace",
    icon: <Linkedin className="text-[#384150]" size={32} />,
    delay: 0.4,
  },
  {
    id: 4,
    title: "GitHub",
    link: "https://github.com/bbclubspace",
    icon: <Github className="text-[#384150]" size={32} />,
    delay: 0.5,
  },
  {
    id: 5,
    title: "YouTube",
    link: "https://www.youtube.com/@bbclubspace",
    icon: <Youtube className="text-[#384150]" size={32} />,
    delay: 0.6,
  },
  {
    id: 6,
    title: "WhatsApp",
    link: "https://chat.whatsapp.com/G2pQQLsMKGK1sbVM0xwbxu",
    icon: <MessageCircle className="text-[#384150]" size={32} />,
    delay: 0.7,
  },
];

const Services = () => {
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
      {/* Teknoloji Alanları */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-[#384150] text-center mb-4 animate-on-load animate-fadeInUp">
            Sizlerle neler yapabiliriz?
          </h2>
          <p className="text-lg text-gray-600 text-center mb-12 animate-on-load animate-fadeInUp animate-delay-200">
            Farklı teknoloji alanlarında projeler geliştiriyoruz
          </p>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 lg:gap-8">
            {ServicesData.map((service) => (
              <a 
                href={service.link} 
                key={service.id} 
                className="no-underline group"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div
                  className="bg-gray-50 rounded-2xl flex flex-col gap-4 items-center justify-center p-4 py-7 hover:bg-[#f7c31f] hover:scale-110 duration-300 hover:shadow-2xl cursor-pointer group-hover:text-white transition-all animate-on-load animate-fadeInUp"
                  style={{ animationDelay: `${service.delay * 1000}ms` }}
                >
                  <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-center px-3 text-[#384150] group-hover:text-white transition-colors duration-300">
                    {service.title}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Banner2 - Katılım Daveti */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Banner Text */}
          <div className="flex flex-col justify-center animate-on-load animate-slideInLeft">
            <div className="text-center md:text-left space-y-6 lg:max-w-[450px]">
              <h2 className="text-4xl font-bold text-[#384150] !leading-snug">
                Kendini geride kalmış mı hissediyorsun?
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Gelişen teknolojiye ayak uydurarak yeniliklere beraber deneyimleyip bizlerle proje geliştirebilirsin. 
                Böylece kendi kapasiteni görerek onu geliştirmeye devam edebilirsin.
              </p>
              <a
                href="https://linkedin.com/company/bbclubspace"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#f7c31f] text-[#384150] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#e6b01f] transition-all duration-300 transform hover:scale-105 hover:shadow-xl mt-6"
              >
                Bize katıl
              </a>
            </div>
          </div>
          
          {/* Banner Image */}
          <div className="flex justify-center items-center animate-on-load animate-slideInRight">
            <div className="relative">
              {/* Placeholder illustration */}
              <div className="w-80 h-80 lg:w-96 lg:h-96 bg-gradient-to-br from-[#384150] to-[#4a5568] rounded-3xl flex items-center justify-center shadow-2xl">
                <div className="text-[#f7c31f] text-8xl lg:text-9xl">🚀</div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-[#f7c31f] bg-opacity-20 rounded-full animate-bounce-slow animate-delay-200"></div>
              <div className="absolute -bottom-8 -left-8 w-12 h-12 bg-[#384150] bg-opacity-30 rounded-full animate-bounce-slow animate-delay-500"></div>
            </div>
          </div>
        </div>
      </section>

      {/* İletişim Kanalları */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-[#384150] text-left mb-4 animate-on-load animate-fadeInUp">
            Bize nerelerden ulaşabilirsin?
          </h2>
          <p className="text-lg text-gray-600 text-left mb-12 animate-on-load animate-fadeInUp animate-delay-200">
            Dilediğin zaman bizimle iletişime geçebileceğin sosyal medya hesaplarımız
          </p>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 lg:gap-8">
            {ContactData.map((contact) => (
              <a 
                href={contact.link} 
                key={contact.id} 
                className="no-underline group"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div
                  className="bg-gray-50 rounded-2xl flex flex-col gap-4 items-center justify-center p-4 py-7 hover:bg-[#f7c31f] hover:scale-110 duration-300 hover:shadow-2xl cursor-pointer group-hover:text-white transition-all animate-on-load animate-fadeInUp"
                  style={{ animationDelay: `${contact.delay * 1000}ms` }}
                >
                  <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">
                    {contact.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-center px-3 text-[#384150] group-hover:text-white transition-colors duration-300">
                    {contact.title}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;