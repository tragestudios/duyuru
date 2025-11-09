import { X, Calendar, MessageCircle } from 'lucide-react';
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

      return () => {
        body.style.overflow = '';
        body.style.paddingRight = '';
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
      case 'iş imkanları':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const contacts = [
    { name: 'Levent Aslan', phone: '905537743726' },
    { name: 'Burçin Güngör', phone: '905318427406' },
    { name: 'Emre Bahçeci', phone: '905363279351' },
    { name: 'Eda Nur Urtekin', phone: '905382909179' },
    { name: 'Reyhan Yanıkoğlu', phone: '905308219197' },
    { name: 'Sevde Nur Yıldız', phone: '905519742530' },
    { name: 'Zeynep Akdeniz', phone: '905422816652' },
    { name: 'Emirhan Arslan', phone: '905445671307' },
  ];

  const openWhatsApp = (phone: string) => {
    window.open(`https://wa.me/${phone}`, '_blank');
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
        <div className="p-4 sm:p-6">
          <h1 className="text-3xl font-bold text-[#384150] mb-4">
            {announcement.baslik}
          </h1>

          <div className="flex items-center gap-2 mb-6 text-sm text-gray-600">
            <Calendar size={16} />
            <span>{formatDate(announcement.yayinlanma_tarihi)}</span>
          </div>

          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 mb-6 leading-relaxed text-justify">
              {announcement.aciklama}
            </p>

            <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-6 transition-all duration-300 hover:shadow-md">
              <h3 className="text-xl font-semibold text-[#384150] mb-3 flex items-center gap-2">
                <div className="w-1 h-6 bg-[#f7c31f] rounded"></div>
                Detaylı Bilgi
              </h3>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line text-justify">
                {announcement.detayliAciklama}
              </p>
            </div>
          </div>

          <div className="mt-8">
            <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-6 mb-6">
              <h3 className="text-xl font-semibold text-[#384150] mb-4 flex items-center gap-2">
                <MessageCircle className="text-green-600" size={24} />
                İletişim
              </h3>
              <div className="bg-red-100 border-2 border-red-300 rounded-lg p-4 mb-4">
                <p className="text-red-800 font-bold text-center">
                  Altta iletişime geçebileceğiniz kişilerin üzerine tıklayarak Whatsapp üzerinden ulaşabilirsiniz.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {contacts.map((contact, index) => (
                  <button
                    key={index}
                    onClick={() => openWhatsApp(contact.phone)}
                    className="flex items-center gap-2 bg-white hover:bg-green-50 text-gray-700 hover:text-green-700 px-4 py-3 rounded-lg transition-all duration-300 shadow-sm hover:shadow-md border border-gray-200 hover:border-green-300"
                  >
                    <MessageCircle size={18} className="text-green-600" />
                    <span className="font-medium">{contact.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end">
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
    </div>
  );
}