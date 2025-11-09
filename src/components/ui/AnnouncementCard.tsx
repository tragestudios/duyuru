import { Calendar } from 'lucide-react';
import { Duyuru } from '../src/lib/database';

interface AnnouncementCardProps {
  announcement: Duyuru;
  onClick: () => void;
}

export default function AnnouncementCard({ announcement, onClick }: AnnouncementCardProps) {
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
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md cursor-pointer p-0 card-hover"
    >
      {/* Image */}
      <div className="relative overflow-hidden rounded-t-lg bg-white flex items-center justify-center">
        <img
          src={announcement.gorselUrl}
          alt={announcement.baslik}
          className="w-full h-48 object-contain transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute top-3 right-3 transform transition-all duration-300 hover:scale-110">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${getCategoryColor(
              announcement.kategori
            )}`}
          >
            {announcement.kategori.charAt(0).toUpperCase() + announcement.kategori.slice(1)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-[#384150] mb-3 transition-colors duration-300 hover:text-[#f7c31f]">
          {announcement.baslik}
        </h3>
        
        <p className="text-gray-700 mb-4 leading-relaxed line-clamp-3">{announcement.aciklama}</p>

        <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
          <Calendar size={16} />
          <span>{formatDate(announcement.yayinlanma_tarihi)}</span>
        </div>

        <div className="text-center">
          <span className="text-[#384150] text-sm font-medium bg-[#384150]/10 px-3 py-1 rounded-full transition-all duration-300 hover:bg-[#f7c31f]/20">
            Detayları görmek için tıklayın
          </span>
        </div>
      </div>
    </div>
  );
}
