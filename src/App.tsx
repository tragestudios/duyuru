import { useEffect, useState } from 'react';
import HomePage from './pages/HomePage';
import AnnouncementsPage from './pages/AnnouncementsPage';

function App() {
  const [sayfaDurumu, setSayfaDurumu] = useState<'home' | 'duyurular'>('home');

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

  const duyurularaSayfaGit = () => {
    setSayfaDurumu('duyurular');
  };

  const anaSayfayaDön = () => {
    setSayfaDurumu('home');
  };

  const handleMenuClick = (action: string) => {
    switch (action) {
      case 'home':
        setSayfaDurumu('home');
        break;
      case 'announcements':
        setSayfaDurumu('duyurular');
        break;
      case 'contact':
        // İletişim sayfası için gelecekte eklenebilir
        alert('İletişim sayfası yakında eklenecek!');
        break;
      case 'about':
        // Hakkımızda sayfası için gelecekte eklenebilir
        alert('Hakkımızda sayfası yakında eklenecek!');
        break;
      default:
        break;
    }
  };

  // Sayfa durumuna göre component render et
  switch (sayfaDurumu) {
    case 'home':
      return <HomePage onMenuClick={handleMenuClick} onDuyurulariGor={duyurularaSayfaGit} />;
    case 'duyurular':
      return <AnnouncementsPage onBackClick={anaSayfayaDön} onMenuClick={handleMenuClick} />;
    default:
      return <HomePage onMenuClick={handleMenuClick} onDuyurulariGor={duyurularaSayfaGit} />;
  }
}

export default App;
