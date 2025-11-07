import AnnouncementsPage from './pages/AnnouncementsPage';

function App() {
  const handleMenuClick = (action: string) => {
    switch (action) {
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

  return <AnnouncementsPage onMenuClick={handleMenuClick} />;
}

export default App;
