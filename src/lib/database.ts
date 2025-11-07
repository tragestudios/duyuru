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
    id: "1",
    baslik: "Staj ve İş İmkanları - JuniusApp & JtalentHub İş Birliği",
    aciklama: "Topluluğumuz JuniusApp, JtalentHub, JuniusTech gibi şirketlerle iş birliği yaparak üyelerimize staj ve iş imkanları sunuyor.",
    detayliAciklama: `Merhaba arkadaşlar,

Sizlere staj ve iş imkanı için belirli görüşmeler yaptığımızı sunumlarda da bireysel konuşma yapmak için gelenlerle de paylaşıyorduk. JuniusApp, JtalentHub, JuniusTech gibi birçok alt şirketi bulunan bir yer ile uzun süredir başlangıçta sadece iş görüşmesi olarak başlayan yer ile topluluk olarak iş birliği için görüşüyoruz. Çalışma stilleri Shareolder ve Freelancer olarak ilerliyor. Burada shareolder kısmında sizin geliştirdiğiniz ya da mevcut bir fikriniz için ilerlerken Freelancer kısmında da kurdukları yapıda mevcut projelere sizleri dahil ederek iki yapıda da pay bazlı bir sistem ile çalışıyorlar.

Bizim topluluğumuzu ve okulumuzdaki yaptığımız ve yapmayı amaçladığımız etkinlikleri, okul içerisinde geliştirilen tasarım projelerinin içeriğini yaptığımız toplantılarda onlar ile paylaşarak bunun güzel bir ilişki olacağını ilettik. Yaptıkları geri dönüşte yakın zamanda ilan açmayı düşündüklerini ama görüşmeler sonucunda bizim topluluğumuzdaki insan kaynağının varlığını bildikleri için ilk olarak topluluğumuz ile denemek istediler. Bizden şuan staj değilde iş için arayışta olduğundan iş deneyimi olmasa bile geliştirdiği projeler ve deneyimlediği teknolojiler olan yani tecrübesi olan arkadaşlar ile görüşmeler gerçekleştirerek referans olduğumuz kişileri iletmemizi istediler. Okulumuzdaki sistemin detaylarını da iletince süreç olumlu ilerler ise orada staj imkanı için tekrar görüşme yapılabileceğini ilettiler.

Burada bizlerinde yaşadığı staj ve iş bulma zamanının zorluğunu sizlerin yaşamaması için bir çaba gösteriyoruz. Şuan için bir sayı belirtmediler fakat önümüzdeki hafta toplantıları olduğu için pazar gününe kadar referans olunacak arkadaşların belirtilmesini istediler bu yüzden süreci güzel ilerletirsek bu bağlantının hem topluluk açısından hem de gelecek açısından güzel olacağını düşünüyoruz.`,
    kategori: "İş İmkanları",
    oncelik: "Yüksek",
    yayinlanma_tarihi: "2025-11-07",
    olusturulma_tarihi: "2025-11-07",
    gorselUrl: "/src/assets/resim1.png"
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
