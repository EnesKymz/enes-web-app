import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import WhatsAppButton from "../../components/WhatsAppButton";
import { PERSONAL_INFO, PROJECTS, Project } from "../../data/portfolioData";

interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);

  if (!project) {
    return {
      title: `Proje Bulunamadı — ${PERSONAL_INFO.name}`,
    };
  }

  return {
    title: `${project.title} — ${PERSONAL_INFO.name}`,
    description: project.tagline,
    openGraph: {
      title: `${project.title} — ${PERSONAL_INFO.name}`,
      description: project.description,
      images: project.imageUrl ? [{ url: project.imageUrl }] : undefined,
    },
  };
}

function getCategoryEmoji(category: Project["category"]) {
  switch (category) {
    case "Araştırma":
      return "🛰️";
    case "Web3 & Blockchain":
      return "⚡";
    case "Otomasyon & Sistem":
      return "⚙️";
    default:
      return "💻";
  }
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { id } = await params;
  const projectIndex = PROJECTS.findIndex((p) => p.id === id);

  if (projectIndex === -1) {
    notFound();
  }

  const project = PROJECTS[projectIndex];
  const prevProject = projectIndex > 0 ? PROJECTS[projectIndex - 1] : null;
  const nextProject =
    projectIndex < PROJECTS.length - 1 ? PROJECTS[projectIndex + 1] : null;

  return (
    <div className="relative min-h-screen bg-[#080b11] text-gray-100 selection:bg-indigo-500/30 selection:text-indigo-200 flex flex-col">
      <Navbar />

      <main className="relative flex-1 pt-28 pb-20 overflow-hidden">
        {/* Ambient background glow */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[640px] h-[340px] bg-indigo-600/15 blur-[130px] rounded-full pointer-events-none -z-10" />
        <div className="absolute top-64 right-1/4 w-[280px] h-[220px] bg-cyan-600/10 blur-[110px] rounded-full pointer-events-none -z-10" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
          {/* Top Breadcrumb & Back Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-mono text-gray-400"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Ana Sayfa
              </Link>
              <span className="text-gray-600">/</span>
              <Link
                href="/projelerim"
                className="hover:text-white transition-colors"
              >
                Projelerim
              </Link>
              <span className="text-gray-600">/</span>
              <span className="text-indigo-300 truncate max-w-[200px] sm:max-w-xs">
                {project.title}
              </span>
            </nav>

            <Link
              href="/#projeler"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white text-xs font-mono border border-white/10 transition-all"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              <span>Projelere Dön</span>
            </Link>
          </div>

          {/* Hero Header */}
          <header className="space-y-5">
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                {project.title}
              </h1>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-3xl">
                {project.tagline}
              </p>
            </div>

            {/* Primary Action Links */}
            {(project.liveUrl || project.githubUrl) && (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {project.liveUrl && (
                  <Link
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-mono font-medium transition-all shadow-lg shadow-indigo-600/25 flex items-center gap-2"
                  >
                    <span>Görüntüle</span>
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </Link>
                )}

                {project.githubUrl && (
                  <Link
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-200 hover:text-white text-xs sm:text-sm font-mono border border-white/10 transition-all flex items-center gap-2"
                  >
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span>GitHub Deposu</span>
                  </Link>
                )}
              </div>
            )}
          </header>

          {/* Project Visual Showcase */}
          <div className="glass-panel rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
            {project.imageUrl ? (
              <div className="relative h-64 sm:h-96 md:h-[440px] w-full bg-[#0d131f]">
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  fill
                  priority
                  className=""
                  sizes="(max-width: 1024px) 100vw, 1024px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080b11]/70 via-transparent to-transparent pointer-events-none" />
              </div>
            ) : (
              <div className="relative h-56 sm:h-72 w-full bg-gradient-to-br from-indigo-950/60 via-[#0d131f] to-slate-900 flex flex-col items-center justify-center gap-4 p-6 text-center">
                <div className="w-20 h-20 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-4xl">
                  {getCategoryEmoji(project.category)}
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-mono text-indigo-300">
                    {project.category}
                  </p>
                  <p className="text-xs text-gray-400">
                    Sistem Mimarisi & Teknik Çözüm
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Description & Features */}
            <div className="lg:col-span-2 space-y-6">
              <section className="rounded-3xl p-3 sm:p-8 space-y-4">
                <h2 className="text-md uppercase font-mono tracking-wider text-indigo-400">
                  Proje Hakkında
                </h2>
                <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
                  {project.description}
                </p>
              </section>

              {project.features && project.features.length > 0 && (
                <section className=" rounded-3xl p-3 sm:p-8 space-y-4">
                  <h2 className="text-xs uppercase font-mono tracking-wider text-indigo-400">
                    Önemli Özellikler
                  </h2>
                  <ul className="space-y-3">
                    {project.features.map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/[0.03] border border-white/5 text-sm text-gray-200"
                      >
                        <span className="text-indigo-400 font-bold mt-0.5">
                          ▹
                        </span>
                        <span className="leading-relaxed">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>

          {/* Previous / Next Project Navigation */}
          <nav
            aria-label="Diğer Projeler"
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4"
          >
            {prevProject ? (
              <Link
                href={`/projelerim/${prevProject.id}`}
                className="glass-panel glass-panel-hover rounded-2xl p-5 border border-white/10 flex flex-col gap-1 group"
              >
                <span className="text-[11px] font-mono text-gray-400 flex items-center gap-1.5">
                  <span>←</span>
                  <span>Önceki Proje</span>
                </span>
                <span className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">
                  {prevProject.title}
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {nextProject && (
              <Link
                href={`/projelerim/${nextProject.id}`}
                className="glass-panel glass-panel-hover rounded-2xl p-5 border border-white/10 flex flex-col items-end text-right gap-1 group"
              >
                <span className="text-[11px] font-mono text-gray-400 flex items-center gap-1.5">
                  <span>Sonraki Proje</span>
                  <span>→</span>
                </span>
                <span className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">
                  {nextProject.title}
                </span>
              </Link>
            )}
          </nav>
        </div>
      </main>

      <WhatsAppButton />
      <Footer />
    </div>
  );
}
