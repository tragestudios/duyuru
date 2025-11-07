export interface Duyuru {
  id: string;
  baslik: string;
  aciklama: string;
  detayliAciklama: string;
  kategori: string;
  oncelik: string;
  yayinlanma_tarihi: string;
  olusturulma_tarihi: string;
  gorselUrl: string;
}

export const mockDuyurular: Duyuru[] = [
  {
    id: '1',
    baslik: 'Yeni Sistem Güncellemesi',
    aciklama: 'Sistemimizde yapılan son güncellemeler hakkında bilgi almak için bu duyuruyu okuyun.',
    detayliAciklama: 'Bu güncelleme ile birlikte sistemimizde performans iyileştirmeleri yapıldı. Yeni özellikler arasında gelişmiş arama sistemi, daha hızlı yükleme süreleri ve geliştirilmiş kullanıcı arayüzü bulunmaktadır. Ayrıca güvenlik açıkları kapatılmış ve sistem kararlılığı artırılmıştır. Güncelleme otomatik olarak uygulanacaktır.',
    kategori: 'güncelleme',
    oncelik: 'yüksek',
    yayinlanma_tarihi: '2024-11-06T10:00:00Z',
    olusturulma_tarihi: '2024-11-06T09:30:00Z',
    gorselUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop',
  },
  {
    id: '2',
    baslik: 'Önemli Bakım Bildirimi',
    aciklama: 'Yarın saat 02:00-04:00 arası planlı bakım çalışması yapılacaktır. Bu süre zarfında hizmet kesintisi yaşanabilir.',
    detayliAciklama: 'Sistem bakımı kapsamında sunucu altyapısında önemli güncellemeler yapılacaktır. Bu süre zarfında tüm hizmetler geçici olarak durduruluacktır. Bakım çalışması tamamlandığında sistem normal çalışma düzenine dönecektir. Kullanıcılarımızdan anlayış bekliyoruz.',
    kategori: 'uyarı',
    oncelik: 'yüksek',
    yayinlanma_tarihi: '2024-11-05T15:30:00Z',
    olusturulma_tarihi: '2024-11-05T15:00:00Z',
    gorselUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=400&fit=crop',
  },
  {
    id: '3',
    baslik: 'Yeni Özellikler Eklendi',
    aciklama: 'Uygulamaya yeni özellikler eklendi. Detaylar için lütfen yardım dökümanlarını inceleyin.',
    detayliAciklama: 'Kullanıcı deneyimini geliştirmek amacıyla uygulamaya birçok yeni özellik eklendi. Bunlar arasında gelişmiş filtreleme seçenekleri, karanlık mod desteği, gelişmiş bildirim sistemi ve mobil cihazlarda daha iyi performans yer almaktadır. Ayrıca kullanıcı arayüzü tamamen yenilendi.',
    kategori: 'haber',
    oncelik: 'orta',
    yayinlanma_tarihi: '2024-11-04T12:15:00Z',
    olusturulma_tarihi: '2024-11-04T11:45:00Z',
    gorselUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop',
  },
  {
    id: '4',
    baslik: 'Güvenlik Güncelleme Bildirimi',
    aciklama: 'Sistemin güvenliği için önemli bir güncelleme yayınlandı. Tüm kullanıcıların uygulamayı güncellemesi önerilir.',
    detayliAciklama: 'Güvenlik araştırmacıları tarafından bildirilen güvenlik açıkları kapatılmıştır. Bu güncelleme ile birlikte veri şifreleme algoritmaları güçlendirilmiş ve kullanıcı verilerinin güvenliği artırılmıştır. Ayrıca iki faktörlü kimlik doğrulama sistemi geliştirilmiştir.',
    kategori: 'güncelleme',
    oncelik: 'yüksek',
    yayinlanma_tarihi: '2024-11-03T08:00:00Z',
    olusturulma_tarihi: '2024-11-03T07:30:00Z',
    gorselUrl: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=400&fit=crop',
  },
  {
    id: '5',
    baslik: 'Haftalık Haber Bülteni',
    aciklama: 'Bu hafta yaşanan gelişmeler ve yeni projeler hakkında bilgi edinin.',
    detayliAciklama: 'Bu hafta ekibimiz tarafından gerçekleştirilen çalışmalar ve gelecek dönemde planladığımız yenilikler hakkında detaylı bilgiler. Ayrıca kullanıcı geri bildirimlerine dayalı iyileştirmeler ve yeni partnerlik anlaşmaları hakkında güncellemeler bulabilirsiniz.',
    kategori: 'haber',
    oncelik: 'düşük',
    yayinlanma_tarihi: '2024-11-01T14:00:00Z',
    olusturulma_tarihi: '2024-11-01T13:30:00Z',
    gorselUrl: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&h=400&fit=crop',
  }
];

// Mock API function to simulate data fetching
export const getDuyurular = async (): Promise<Duyuru[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return mockDuyurular.sort((a, b) => 
    new Date(b.yayinlanma_tarihi).getTime() - new Date(a.yayinlanma_tarihi).getTime()
  );
};
