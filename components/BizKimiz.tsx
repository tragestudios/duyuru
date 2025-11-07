import { useEffect } from 'react';

const BizKimiz = () => {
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

  return (
    <section className="bg-[#f7f7f7] py-16">
      <div className="container mx-auto px-4">
        <div className="flex flex-col justify-center animate-on-load animate-fadeInScale">
          <div className="text-center space-y-6 lg:max-w-[600px] mx-auto">
            <h2 className="text-4xl lg:text-5xl font-bold text-[#384150] !leading-snug animate-on-load animate-fadeInUp">
              Biz Kimiz?
            </h2>
            <p className="text-lg lg:text-xl text-gray-700 font-light leading-relaxed animate-on-load animate-fadeInUp animate-delay-200">
              BBCLUB Bilecik Şeyh Edebali Üniversitesi Bilgisayar Mühendisliği gençleri
              tarafından yürütülmektedir. Amacımız sürekli gelişen teknolojiyi güncel
              olarak takip ederek bilgi ve birikimlerimizi yaş fark etmeksizin
              topluluğumuzla paylaşmaktır.
            </p>
            
            {/* İstatistikler veya özellikler */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center animate-on-load animate-fadeInUp animate-delay-300">
                <div className="text-3xl lg:text-4xl font-bold text-[#f7c31f] mb-2">50+</div>
                <p className="text-gray-600">Aktif Üye</p>
              </div>
              
              <div className="text-center animate-on-load animate-fadeInUp animate-delay-400">
                <div className="text-3xl lg:text-4xl font-bold text-[#f7c31f] mb-2">100+</div>
                <p className="text-gray-600">Etkinlik</p>
              </div>
              
              <div className="text-center animate-on-load animate-fadeInUp animate-delay-500">
                <div className="text-3xl lg:text-4xl font-bold text-[#f7c31f] mb-2">5+</div>
                <p className="text-gray-600">Yıllık Deneyim</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BizKimiz;