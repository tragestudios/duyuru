import { Megaphone, ArrowLeft } from 'lucide-react';
import Navbar from './Navbar';

interface AnnouncementHeaderProps {
  onBackClick?: () => void;
  onMenuClick: (action: string) => void;
}

export default function AnnouncementHeader({ onBackClick, onMenuClick }: AnnouncementHeaderProps) {
  return (
    <div className="bg-gradient-to-r from-[#384150] to-[#4a5568] text-white">
      <Navbar onMenuClick={onMenuClick} currentPage="duyurular" />
      
      <div className="py-16 px-4 relative">
        {/* Back button */}
        {onBackClick && (
          <button
            onClick={onBackClick}
            className="absolute top-6 left-6 bg-white bg-opacity-10 hover:bg-opacity-20 p-3 rounded-full transition-all duration-300 hover:scale-110 backdrop-blur-sm"
          >
            <ArrowLeft size={24} />
          </button>
        )}
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex items-center justify-center gap-4 mb-6 animate-on-load animate-fadeInScale">
            <Megaphone size={48} className="text-[#f7c31f] animate-bounce-slow" />
          </div>
          <h1 className="text-5xl font-bold text-center mb-4 animate-on-load animate-fadeInUp animate-delay-200">
            Duyurular
          </h1>
          <p className="text-xl text-center text-gray-300 max-w-2xl mx-auto animate-on-load animate-fadeInUp animate-delay-400">
            En son haberler, güncellemeler ve önemli bilgilerden haberdar olun.
          </p>
        </div>
      </div>
    </div>
  );
}
