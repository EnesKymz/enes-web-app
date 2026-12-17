import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function ProjectNotFound() {
  return (
    <div className="relative min-h-screen bg-[#080b11] text-gray-100 flex flex-col">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 pt-24 pb-16">
        <div className="glass-panel rounded-3xl p-8 sm:p-10 max-w-md w-full text-center space-y-5 border border-white/10">
          <div className="text-4xl font-mono font-bold text-indigo-400">
            404
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-white">
            Proje Bulunamadı
          </h1>
          <p className="text-sm text-gray-400 leading-relaxed">
            Aradığınız proje bulunamadı veya kaldırılmış olabilir. Tüm projelerimi
            projeler sayfasından inceleyebilirsiniz.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link
              href="/projelerim"
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-medium transition-colors"
            >
              Tüm Projeler
            </Link>
            <Link
              href="/"
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-200 text-xs font-mono border border-white/10 transition-colors"
            >
              Ana Sayfa
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
