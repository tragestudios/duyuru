import { X, Calendar, Tag } from 'lucide-react';
import { Duyuru } from '../lib/database';
import { useEffect } from 'react';

interface AnnouncementDialogProps {
  isOpen: boolean;
  onClose: () => void;
  announcement: Duyuru | null;
}

export default function AnnouncementDialog({ isOpen, onClose, announcement }: AnnouncementDialogProps) {
  useEffect(() => {
    if (isOpen) {
      // Dialog açıldığında body scroll'u devre dışı bırak ve scrollbar kaymasını önle
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      const body = document.body;
      
      body.style.overflow = 'hidden';
      body.style.paddingRight = `${scrollbarWidth}px`;
      
      // Prevent scroll on touch devices
      const preventDefault = (e: TouchEvent) => {
        e.preventDefault();
      };
      
      document.addEventListener('touchmove', preventDefault, { passive: false });
      
      return () => {
        body.style.overflow = '';
        body.style.paddingRight = '';
        document.removeEventListener('touchmove', preventDefault);
      };
    }
  }, [isOpen]);

  // ESC tuşu ile kapatma
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !announcement) return null;

  const getCategoryColor = (kategori: string) => {
    switch (kategori.toLowerCase()) {
      case 'güncelleme':
        return 'bg-blue-100 text-blue-800';
      case 'haber':
        return 'bg-green-100 text-green-800';
      case 'uyarı':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityLabel = (oncelik: string) => {
    switch (oncelik.toLowerCase()) {
      case 'yüksek':
        return 'Yüksek Öncelik';
      case 'orta':
        return 'Orta Öncelik';
      case 'düşük':
        return 'Düşük Öncelik';
      default:
        return 'Normal Öncelik';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-overlayIn overflow-hidden"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-modalIn dialog-content relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative">
          <img 
            src={announcement.gorselUrl} 
            alt={announcement.baslik}
            className="w-full h-64 object-cover rounded-t-xl"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-2 button-hover"
          >
            <X size={24} className="text-gray-600" />
          </button>
          <div className="absolute bottom-4 left-4">
            <span
              className={`px-3 py-1 rounded-full text-sm font-semibold backdrop-blur-sm ${getCategoryColor(
                announcement.kategori
              )}`}
            >
              {announcement.kategori.charAt(0).toUpperCase() + announcement.kategori.slice(1)}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h1 className="text-3xl font-bold text-[#384150] mb-4">
            {announcement.baslik}
          </h1>

          <div className="flex items-center gap-6 mb-6 text-sm text-gray-600">
            <div className="flex items-center gap-2 transition-colors duration-300 hover:text-[#384150]">
              <Calendar size={16} />
              <span>{formatDate(announcement.yayinlanma_tarihi)}</span>
            </div>
            <div className="flex items-center gap-2 transition-colors duration-300 hover:text-[#384150]">
              <Tag size={16} />
              <span>{getPriorityLabel(announcement.oncelik)}</span>
            </div>
          </div>

          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              {announcement.aciklama}
            </p>
            
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-6 transition-all duration-300 hover:shadow-md">
              <h3 className="text-xl font-semibold text-[#384150] mb-3 flex items-center gap-2">
                <div className="w-1 h-6 bg-[#f7c31f] rounded"></div>
                Detaylı Bilgi
              </h3>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {announcement.detayliAciklama}
              </p>
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <button
              onClick={onClose}
              className="bg-[#384150] text-white px-6 py-3 rounded-lg button-hover"
            >
              Kapat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}