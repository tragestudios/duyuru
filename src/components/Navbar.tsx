interface NavbarProps {
  onMenuClick: (action: string) => void;
  currentPage: 'hero' | 'duyurular' | 'home';
}

const Navbar = ({ onMenuClick, currentPage }: NavbarProps) => {
  return (
    <nav className="relative z-50">
      <div className="container mx-auto py-6 px-4 flex justify-start items-center">
        {/* Logo */}
        <a
          href="https://bbclub.space"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center cursor-pointer group"
        >
          <div className="text-3xl font-bold text-white group-hover:text-[#f7c31f] transition-colors duration-300">
            <span className="text-[#f7c31f]">BB</span>CLUB
          </div>
        </a>
      </div>

      {/* Title and Description - Centered */}
      <div className="flex flex-col items-center py-16">
        <h1 className="text-5xl font-bold text-center mb-4 text-white">
          Duyurular
        </h1>
        <h2 className="text-xl text-center text-gray-300">
          En son haberler, güncellemeler ve önemli bilgilerden haberdar olun.
        </h2>
      </div>
    </nav>
  );
};

export default Navbar;