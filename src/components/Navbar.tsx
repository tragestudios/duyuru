import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NavbarMenu = [
  { id: 1, title: "Anasayfa", action: "home" },
  { id: 2, title: "Duyurular", action: "announcements" },
  { id: 3, title: "İletişim", action: "contact" },
  { id: 4, title: "Hakkımızda", action: "about" },
];

interface NavbarProps {
  onMenuClick: (action: string) => void;
  currentPage: 'hero' | 'duyurular' | 'home';
}

const Navbar = ({ onMenuClick, currentPage }: NavbarProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMenuClick = (action: string) => {
    onMenuClick(action);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="relative z-50">
      <div className="container mx-auto py-6 px-4 flex justify-between items-center">
        {/* Logo */}
        <div 
          onClick={() => handleMenuClick('home')}
          className="flex items-center cursor-pointer group"
        >
          <div className="text-3xl font-bold text-white group-hover:text-[#f7c31f] transition-colors duration-300">
            <span className="text-[#f7c31f]">BB</span>CLUB
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:block">
          <ul className="flex items-center gap-8 text-white">
            {NavbarMenu.map((menu) => (
              <li key={menu.id}>
                <button
                  onClick={() => handleMenuClick(menu.action)}
                  className={`relative py-2 px-3 transition-all duration-300 group ${
                    (currentPage === 'hero' && menu.action === 'home') ||
                    (currentPage === 'home' && menu.action === 'home') ||
                    (currentPage === 'duyurular' && menu.action === 'announcements')
                      ? 'text-[#f7c31f]'
                      : 'hover:text-[#f7c31f]'
                  }`}
                >
                  <div className={`w-2 h-2 bg-[#f7c31f] absolute mt-4 rounded-full left-1/2 -translate-x-1/2 top-1/2 transition-all duration-300 ${
                    (currentPage === 'hero' && menu.action === 'home') ||
                    (currentPage === 'home' && menu.action === 'home') ||
                    (currentPage === 'duyurular' && menu.action === 'announcements')
                      ? 'block'
                      : 'group-hover:block hidden'
                  }`}></div>
                  {menu.title}
                </button>
              </li>
            ))}
            <a
              href="https://github.com/bbclubspace"
              className="bg-[#f7c31f] text-[#384150] px-6 py-2 rounded-lg font-semibold hover:bg-[#e6b01f] transition-all duration-300 hover:scale-105"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </ul>
        </div>

        {/* Mobile Hamburger */}
        <div className="lg:hidden z-50" onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? (
            <X className="text-3xl text-white" />
          ) : (
            <Menu className="text-3xl text-white" />
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed top-0 right-0 w-3/4 h-full bg-[#384150] bg-opacity-95 backdrop-blur-md text-white p-8 z-40 lg:hidden animate-fadeInScale">
          <div className="mt-16 space-y-8">
            {NavbarMenu.map((menu) => (
              <button
                key={menu.id}
                onClick={() => handleMenuClick(menu.action)}
                className={`block text-lg transition-colors duration-300 ${
                  (currentPage === 'hero' && menu.action === 'home') ||
                  (currentPage === 'home' && menu.action === 'home') ||
                  (currentPage === 'duyurular' && menu.action === 'announcements')
                    ? 'text-[#f7c31f]'
                    : 'hover:text-[#f7c31f]'
                }`}
              >
                {menu.title}
              </button>
            ))}
            <a
              href="https://github.com/bbclubspace"
              className="bg-[#f7c31f] text-[#384150] px-6 py-3 rounded-lg font-semibold block text-center mt-8 hover:bg-[#e6b01f] transition-all duration-300"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;