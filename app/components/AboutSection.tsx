import { PERSONAL_INFO } from "../data/portfolioData";

export default function AboutSection() {
  const pillars = [
    {
      title: "Mimari ve Sıfır Gecikme",
      description:
        "Next.js 16 App Router, Server Components ve optimize asenkron veri modelleriyle kullanıcıya anlık tepki veren, yarış durumlarından (race conditions) arındırılmış akıcı deneyimler inşa ediyorum.",
      icon: "⚡",
      badge: "Architecture"
    },
    {
      title: "Uçtan Uca Sistem Güvenliği",
      description:
        "Sunucu eylemlerinde (Server Actions) yetkilendirme sınırları, IDOR açığı önleme, güvenli oturum yönetimi ve veritabanı yalıtımını projenin ilk satırından itibaren temel standart kabul ediyorum.",
      icon: "🛡️",
      badge: "Security-First"
    },
    {
      title: "Donanım, Bulut ve Web3 Hibriti",
      description:
        "Yalnızca tarayıcıyla sınırlı kalmayıp; C# SignalR ile TV/konsol otomasyonları, Telegram Botları ve IAC 2026 düzeyinde Blockchain Fractional NFT algoritmaları geliştiriyorum.",
      icon: "🌐",
      badge: "Cross-Platform"
    }
  ];

  return (
    <section id="hakkimda" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Hakkımda
          </h2>
        </div>

        {/* Bio Card */}
        <div className="rounded-3xl p-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="text-gray-300 text-sm sm:text-base leading-relaxed space-y-3 font-sans">
                <p>
                  Yazılım dünyasındaki yolculuğumda temel ilkem; karmaşık problemleri zarif, anlaşılır ve güvenilir kod bloklarına dönüştürmek oldu. Bir fikrin mimarisini tasarlamaktan bulutta canlıya alınmasına kadar olan tüm yaşam döngüsüne aktif olarak liderlik ediyorum.
                </p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
