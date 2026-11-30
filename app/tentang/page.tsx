import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  MapPin,
  Clock,
  Sparkles,
  Award,
  Layers,
  ArrowRight,
  Store,
  ExternalLink,
  MessageCircle,
  IceCream,
} from "lucide-react";
import { DEFAULT_OUTLETS } from "@/lib/outlets-data";
import { IceCreamDecoration } from "@/components/ui/ice-cream-decoration";

const VALUE_PILLARS = [
  {
    title: "Resep Homemade Klasik",
    desc: "Diracik langsung dengan bahan pilihan untuk menghasilkan tekstur es krim yang lembut dan creamy di setiap sendokan.",
    icon: Heart,
    bg: "bg-pink-50 border-pink-100",
    iconColor: "text-brand-pink bg-white",
  },
  {
    title: "Manisnya Pas & Segar",
    desc: "Keseimbangan rasa yang pas dan tidak bikin enek—nyaman dinikmati anak-anak, remaja, hingga orang tua.",
    icon: Sparkles,
    bg: "bg-amber-50/70 border-amber-100",
    iconColor: "text-amber-600 bg-white",
  },
  {
    title: "Single & Double Cup",
    desc: "Mau nikmati satu rasa favorit atau kombinasi dua rasa sekaligus dalam satu cup? Semua bisa dipilih dengan mudah.",
    icon: Layers,
    bg: "bg-sky-50/70 border-sky-100",
    iconColor: "text-sky-600 bg-white",
  },
  {
    title: "Fresh Setiap Hari",
    desc: "Diproduksi higienis di Makassar dengan standar mutu terjaga agar kesegaran rasanya selalu konsisten.",
    icon: Award,
    bg: "bg-emerald-50/70 border-emerald-100",
    iconColor: "text-emerald-600 bg-white",
  },
];

export default function TentangPage() {
  const mainStore = DEFAULT_OUTLETS.find((o) => o.type === "main") || DEFAULT_OUTLETS[0];
  const mallOutlets = DEFAULT_OUTLETS.filter((o) => o.type !== "main");

  return (
    <div className="bg-gradient-to-b from-pink-50/40 via-white to-pink-50/30 min-h-screen pb-32 md:pb-20 font-nunito">
      {/* ─── 1. Hero Storytelling Banner ─────────────────────────────── */}
      <section className="container-brand pt-6 sm:pt-10 pb-8">
        <div
          className="relative overflow-hidden rounded-3xl p-6 sm:p-10 md:p-12 text-white shadow-lg border border-white/40"
          style={{
            background: "linear-gradient(135deg, #FF6B9D 0%, #FF8AB3 55%, #FFB3D1 100%)",
          }}
        >
          {/* Ambient Decorative Circles */}
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/15 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-16 w-72 h-72 rounded-full bg-brand-yellow/15 blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden ring-4 ring-white/50 shadow-xl mb-5 bg-white">
              <Image
                src="/logo.jpg"
                alt="Logo Pea Ice Cream Makassar"
                width={96}
                height={96}
                className="w-full h-full object-cover"
                priority
              />
            </div>

            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/25 backdrop-blur-md border border-white/30 text-xs sm:text-sm font-bold mb-4 shadow-xs">
              <IceCream className="w-4 h-4 text-brand-yellow" />
              <span>100% Homemade Ice Cream Makassar</span>
            </span>

            <h1 className="font-fredoka text-3xl sm:text-4xl md:text-5xl font-bold leading-snug mb-4 drop-shadow-sm">
              Cerita di Balik Setiap Scoop Pea Ice Cream
            </h1>

            <p className="text-white/95 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mb-7">
              Berawal dari kecintaan pada es krim klasik buatan tangan, kami hadir di Kota Makassar untuk menyajikan kelembutan rasa yang manisnya pas, segar, dan membawa kebahagiaan sederhana di setiap momen.
            </p>

            {/* Quick Highlight Stats */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-4 w-full max-w-lg">
              <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-3 sm:p-4">
                <span className="font-fredoka text-xl sm:text-2xl font-bold block">100%</span>
                <span className="text-[11px] sm:text-xs text-white/90 font-semibold">Homemade</span>
              </div>
              <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-3 sm:p-4">
                <span className="font-fredoka text-xl sm:text-2xl font-bold block">Mix 2 Rasa</span>
                <span className="text-[11px] sm:text-xs text-white/90 font-semibold">Single / Double</span>
              </div>
              <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-3 sm:p-4">
                <span className="font-fredoka text-xl sm:text-2xl font-bold block">{DEFAULT_OUTLETS.length} Titik</span>
                <span className="text-[11px] sm:text-xs text-white/90 font-semibold">Outlet Makassar</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. Kisah Kami (2-Column Story Card) ──────────────────────── */}
      <section className="container-brand py-8 sm:py-12">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-pink-100 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Visual Column */}
          <div className="md:col-span-5 flex flex-col items-center justify-center bg-gradient-to-br from-pink-50 via-white to-amber-50/50 rounded-3xl p-6 sm:p-8 border border-pink-100/80 relative">
            <div className="flex items-center justify-center gap-3 mb-4">
              <IceCreamDecoration variant="scoop" size={56} animationClass="animate-bounce-soft" ariaLabel="" />
              <IceCreamDecoration variant="cone" size={64} animationClass="animate-bounce-soft [animation-delay:0.25s]" ariaLabel="" />
              <IceCreamDecoration variant="popsicle" size={56} animationClass="animate-bounce-soft [animation-delay:0.5s]" ariaLabel="" />
            </div>
            <div className="text-center">
              <span className="font-fredoka text-lg sm:text-xl text-brand-dark-blue block">
                pea ice cream
              </span>
              <span className="text-xs font-bold text-brand-pink uppercase tracking-wider">
                Classic • Homemade • Makassar
              </span>
            </div>
            <div className="mt-4 px-3.5 py-1.5 rounded-full bg-white border border-pink-200 text-[11px] font-bold text-brand-dark-blue shadow-xs">
              Dibuat Fresh Setiap Hari
            </div>
          </div>

          {/* Story Text Column */}
          <div className="md:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-brand-pink font-bold text-xs uppercase tracking-wider">
              <Heart className="w-4 h-4 fill-brand-pink" />
              <span>Kenali Pea Lebih Dekat</span>
            </div>

            <h2 className="font-fredoka text-2xl sm:text-3xl text-brand-dark-blue leading-snug">
              Dari Dapur Homemade Makassar ke Berbagai Sudut Kota
            </h2>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Selamat datang di <strong>Pea Ice Cream</strong>! Kami adalah brand es krim artisan lokal yang berbasis di Kota Makassar, Sulawesi Selatan. Sejak awal berdiri, kami memegang prinsip sederhana: es krim yang enak tidak harus terlalu manis, melainkan harus punya <strong>rasa autentik, tekstur lembut, dan bahan yang jujur</strong>.
            </p>

            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Mulai dari varian klasik favorit seperti <em>Chocolate Chip, Vanilla, dan Strawberry Cream Cheese</em> hingga cita rasa khas yang menyegarkan seperti <em>Markisa, Thai Tea, Durian, dan Kacang Merah</em>, setiap cup diracik untuk menghadirkan senyum di tengah cuaca hangat Makassar.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/katalog"
                className="px-6 py-2.5 rounded-full bg-brand-pink hover:bg-brand-pink-dark text-white font-bold text-xs sm:text-sm shadow-pink-sm transition-all inline-flex items-center gap-2 active:scale-95"
              >
                <span>Jelajahi Menu Es Krim</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/6281355611666"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 font-bold text-xs sm:text-sm transition-colors inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Tanya Admin</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. Keunggulan Pea (4 Value Pillars) ─────────────────────── */}
      <section className="container-brand py-6 sm:py-10">
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="text-xs font-bold text-brand-pink uppercase tracking-wider block mb-1">
            Keunggulan Kami
          </span>
          <h2 className="font-fredoka text-2xl sm:text-3xl text-brand-dark-blue">
            Kenapa Pelanggan Suka Pea Ice Cream?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {VALUE_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`rounded-3xl p-5 sm:p-6 border shadow-xs hover:shadow-md transition-all duration-300 flex flex-col gap-3 ${item.bg}`}
              >
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-xs ${item.iconColor}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-fredoka text-lg text-brand-dark-blue">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── 4. Jaringan Outlet di Makassar ──────────────────────────── */}
      <section className="container-brand py-8 sm:py-12">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-pink-100 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-pink-50 pb-4">
            <div>
              <h2 className="font-fredoka text-2xl text-brand-dark-blue flex items-center gap-2">
                <Store className="w-5 h-5 text-brand-pink" />
                <span>Temukan Outlet Kami di Makassar</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-0.5">
                Bisa pesan online antar ke alamat, atau ambil langsung (Pick Up) bebas ongkir di outlet terdekat.
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-pink-50 text-brand-pink text-xs font-bold border border-pink-100 self-start sm:self-auto">
              {DEFAULT_OUTLETS.length} Lokasi Aktif
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Main Store Card */}
            <div className="md:col-span-5 p-5 rounded-2xl bg-gradient-to-br from-brand-pink to-brand-pink-light text-white shadow-sm flex flex-col justify-between gap-4">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/25 text-[10px] font-bold uppercase tracking-wider mb-2">
                  Toko Utama (Main Store)
                </span>
                <h3 className="font-fredoka text-xl font-bold mb-1">
                  {mainStore.name}
                </h3>
                <p className="text-xs sm:text-sm text-white/95 flex items-start gap-1.5 leading-relaxed">
                  <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{mainStore.address}</span>
                </p>
              </div>

              <div className="pt-3 border-t border-white/20 flex items-center justify-between gap-2 text-xs">
                <span className="flex items-center gap-1.5 font-semibold">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{mainStore.hours}</span>
                </span>
                {mainStore.googleMapsUrl && (
                  <a
                    href={mainStore.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-full bg-white text-brand-pink font-bold text-[11px] hover:bg-pink-50 transition-colors inline-flex items-center gap-1 flex-shrink-0"
                  >
                    <span>Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>

            {/* Mall Branches Grid */}
            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {mallOutlets.map((outlet) => (
                <div
                  key={outlet.id}
                  className="p-4 rounded-2xl bg-pink-50/40 border border-pink-100 flex flex-col justify-between gap-2 hover:border-brand-pink/40 transition-colors"
                >
                  <div>
                    <h4 className="font-fredoka text-base text-brand-dark-blue font-semibold">
                      {outlet.name}
                    </h4>
                    <p className="text-[11px] text-gray-600 mt-0.5 leading-snug">
                      {outlet.detailLocation || outlet.address}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-gray-500 pt-2 border-t border-pink-100/70">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-brand-pink" />
                      <span>{outlet.openTime}–{outlet.closeTime} WITA</span>
                    </span>
                    {outlet.googleMapsUrl && (
                      <a
                        href={outlet.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-pink font-bold hover:underline inline-flex items-center gap-0.5"
                      >
                        <span>Rute</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
