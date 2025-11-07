import { useEffect } from 'react';
import { 
  Instagram, 
  Youtube, 
  Twitter, 
  Linkedin,
  Send
} from 'lucide-react';

// Navbar menü dizisi
const NavbarMenu = [
  { id: 1, title: "Anasayfa", path: "/" },
  { id: 2, title: "İletişim", path: "#iletisim" },
  { id: 3, title: "Biz kimiz", path: "#bizkimiz" },
  { id: 4, title: "Sosyal medyada biz", path: "#sosyalmedya" },
];

const Footer = () => {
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
    <footer className="py-16 bg-[#f7f7f7]">
      <div className="container mx-auto px-4 animate-on-load animate-fadeInUp">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-8">
          {/* Logo ve Açıklama */}
          <div className="space-y-6 max-w-[350px] animate-on-load animate-fadeInUp animate-delay-200">
            <div className="flex items-center space-x-3">
              <div className="w-16 h-16 bg-gradient-to-br from-[#384150] to-[#4a5568] rounded-xl flex items-center justify-center">
                <span className="text-[#f7c31f] text-2xl font-bold">BB</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#384150]">BBCLUB</h3>
                <p className="text-sm text-gray-600">Bilgisayar Mühendisliği</p>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed">
              BBCLUB Bilecik Şeyh Edebali Üniversitesi Bilgisayar Mühendisliği gençleri 
              tarafından yürütülmektedir. Amacımız sürekli gelişen teknolojiyi güncel 
              olarak takip ederek bilgi ve birikimlerimizi yaş fark etmeksizin 
              topluluğumuzla paylaşmaktır.
            </p>
          </div>

          {/* İçerikler & Linkler */}
          <div className="grid grid-cols-2 gap-8 animate-on-load animate-fadeInUp animate-delay-400">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#384150]">İçerikler</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="cursor-pointer hover:text-[#f7c31f] transition-colors duration-200">Web</li>
                <li className="cursor-pointer hover:text-[#f7c31f] transition-colors duration-200">Mobil</li>
                <li className="cursor-pointer hover:text-[#f7c31f] transition-colors duration-200">Yapay Zeka</li>
                <li className="cursor-pointer hover:text-[#f7c31f] transition-colors duration-200">Oyun Programlama</li>
                <li className="cursor-pointer hover:text-[#f7c31f] transition-colors duration-200">Ağ Güvenliği</li>
                <li className="cursor-pointer hover:text-[#f7c31f] transition-colors duration-200">Donanım</li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-[#384150]">Linklerimiz</h3>
              <ul className="space-y-3 text-gray-700">
                {NavbarMenu.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.path}
                      className="block cursor-pointer hover:text-[#f7c31f] transition-colors duration-200"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* İletişim ve Sosyal Medya */}
          <div className="space-y-6 max-w-[350px] animate-on-load animate-fadeInUp animate-delay-600">
            <h3 className="text-xl font-bold text-[#384150]">Bize Ulaşın</h3>
            
            {/* Newsletter (deaktif) */}
            <div className="flex items-center">
              <input
                type="email"
                placeholder="Yakında aktif olacak!"
                disabled
                className="p-3 rounded-l-xl bg-white w-full py-4 focus:ring-0 focus:outline-none placeholder:text-gray-500 text-gray-400 cursor-not-allowed"
              />
              <button 
                disabled
                className="bg-gray-400 text-white font-semibold py-4 px-6 rounded-r-xl cursor-not-allowed flex items-center gap-2"
              >
                <Send size={16} />
              </button>
            </div>

            {/* Sosyal Medya İkonları */}
            <div>
              <h4 className="text-lg font-semibold text-[#384150] mb-4">Sosyal Medya</h4>
              <div className="flex space-x-4">
                <a 
                  href="https://www.instagram.com/bbclubspace/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-white rounded-full hover:bg-[#f7c31f] transition-all duration-300 hover:scale-110 group"
                >
                  <Instagram className="text-[#384150] group-hover:text-white" size={20} />
                </a>
                <a 
                  href="https://www.youtube.com/@bbclubspace" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-white rounded-full hover:bg-[#f7c31f] transition-all duration-300 hover:scale-110 group"
                >
                  <Youtube className="text-[#384150] group-hover:text-white" size={20} />
                </a>
                <a 
                  href="https://x.com/bbclubspace" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-white rounded-full hover:bg-[#f7c31f] transition-all duration-300 hover:scale-110 group"
                >
                  <Twitter className="text-[#384150] group-hover:text-white" size={20} />
                </a>
                <a 
                  href="https://linkedin.com/company/bbclubspace" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-white rounded-full hover:bg-[#f7c31f] transition-all duration-300 hover:scale-110 group"
                >
                  <Linkedin className="text-[#384150] group-hover:text-white" size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-300 mt-12 pt-8 text-center animate-on-load animate-fadeInUp animate-delay-800">
          <p className="text-gray-600">
            &copy; 2024 BBCLUB. Tüm hakları saklıdır. | 
            <span className="text-[#f7c31f] font-semibold"> Bilecik Şeyh Edebali Üniversitesi</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;