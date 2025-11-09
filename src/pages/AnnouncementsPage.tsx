import { useEffect, useState } from 'react';
import { getDuyurular, Duyuru } from '../lib/database';
import AnnouncementHeader from '../components/AnnouncementHeader';
import AnnouncementCard from '../components/ui/AnnouncementCard';
import AnnouncementDialog from '../components/ui/AnnouncementDialog';
import { Loader2, AlertCircle } from 'lucide-react';

interface AnnouncementsPageProps {
  onMenuClick: (action: string) => void;
}

const AnnouncementsPage = ({ onMenuClick }: AnnouncementsPageProps) => {
  const [duyurular, setDuyurular] = useState<Duyuru[]>([]);
  const [yükleniyor, setYükleniyor] = useState(true);
  const [hata, setHata] = useState<string | null>(null);
  const [seçiliDuyuru, setSeçiliDuyuru] = useState<Duyuru | null>(null);
  const [dialogAçık, setDialogAçık] = useState(false);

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

  const duyurularıGetir = async () => {
    try {
      setYükleniyor(true);
      setHata(null);
      const data = await getDuyurular();
      setDuyurular(data);
    } catch (err) {
      setHata(err instanceof Error ? err.message : 'Duyurular yüklenirken hata oluştu');
    } finally {
      setYükleniyor(false);
    }
  };

  useEffect(() => {
    duyurularıGetir();
  }, []);

  const duyuruAç = (duyuru: Duyuru) => {
    setSeçiliDuyuru(duyuru);
    setDialogAçık(true);
  };

  const dialogKapat = () => {
    setDialogAçık(false);
    setSeçiliDuyuru(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <AnnouncementHeader onMenuClick={onMenuClick} />

      <div className="max-w-6xl mx-auto px-4 py-12 animate-on-load animate-fadeInUp animate-delay-300">
        {yükleniyor && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 size={48} className="text-[#f7c31f] animate-spin mb-4" />
            <p className="text-gray-600 animate-pulse">Duyurular yükleniyor...</p>
          </div>
        )}

        {hata && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 flex items-center gap-3 animate-fadeInScale">
            <AlertCircle className="text-red-600 animate-pulse" size={24} />
            <p className="text-red-800">{hata}</p>
          </div>
        )}

        {!yükleniyor && !hata && duyurular.length === 0 && (
          <div className="text-center py-20 animate-fadeInUp">
            <div className="text-6xl mb-4 animate-bounce-slow">📢</div>
            <p className="text-gray-500 text-lg">Duyuru bulunamadı</p>
          </div>
        )}

        {!yükleniyor && !hata && duyurular.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {duyurular.map((duyuru: Duyuru, index: number) => (
              <div
                key={duyuru.id}
                className="animate-on-load animate-fadeInUp"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <AnnouncementCard
                  announcement={duyuru}
                  onClick={() => duyuruAç(duyuru)}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <AnnouncementDialog
        isOpen={dialogAçık}
        onClose={dialogKapat}
        announcement={seçiliDuyuru}
      />
    </div>
  );
};

export default AnnouncementsPage;