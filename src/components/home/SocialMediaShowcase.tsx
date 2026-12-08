"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { Reveal } from "@/components/motion/Reveal";

interface ManagedAccount {
  id: string;
  eyebrow: string;
  name: string;
  description: string;
  deliverables: string;
  handle: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

interface PortfolioVisual {
  label: string;
  accent?: boolean;
  muted?: boolean;
  src: string;
  alt: string;
}

interface PortfolioCase {
  id: "gala" | "spiderman" | "doom";
  tabLabel: string;
  title: string;
  summary: string;
  points: readonly [string, string, string];
  layout: "before-to-two" | "before-to-one" | "single";
  visuals: readonly PortfolioVisual[];
}

const MANAGED_ACCOUNTS: readonly ManagedAccount[] = [
  {
    id: "bogazici-denizcilik",
    eyebrow: "AKTİF HESAP YÖNETİMİ · İSTANBUL",
    name: "Boğaziçi Denizcilik",
    description:
      "MEB onaylı eğitim duyuruları, aylık takvim serileri, rehber hikâyeler ve hareketli Reels kurguları tek kurumsal dilde.",
    deliverables: "Post · Story · Reels · Aylık Takvim",
    handle: "@bogazicidenizcilik",
    href: "https://www.instagram.com/bogazicidenizcilik/",
    imageSrc: "/social-media/bogazici-showcase.jpg",
    imageAlt: "Boğaziçi Denizcilik Instagram tasarımı ve telefon önizlemesi",
  },
  {
    id: "ozel-bodrum-denizcilik",
    eyebrow: "AKTİF HESAP YÖNETİMİ · BODRUM",
    name: "Özel Bodrum Denizcilik",
    description:
      "Yüksek kontrastlı denizcilik tipografisi, yatay bant takvim tasarımları ve seslendirmeli dikey Reels prodüksiyonu.",
    deliverables: "Post · Carousel · Story · Reels",
    handle: "@ozelbodrumdenizcilik",
    href: "https://www.instagram.com/ozelbodrumdenizcilik/",
    imageSrc: "/social-media/ozel-bodrum-showcase.jpg",
    imageAlt: "Özel Bodrum Denizcilik Instagram tasarımı ve telefon önizlemesi",
  },
];

const PORTFOLIO_CASES: readonly PortfolioCase[] = [
  {
    id: "gala",
    tabLabel: "01 · Gala Çekilişi",
    title: "Avengers: Doomsday — Gala Çekilişi Yenilemesi",
    summary:
      "Tek kareye sıkışan kampanya bilgisi, mobil akışta durduran sinematik kapak ve kolay taranabilir 2. slayt katılım rehberine dönüştürüldü.",
    points: [
      "Metin yoğunluğu iki kaydırmalı akışa bölünerek nefes alanı açıldı.",
      "Resmi film anahtarı ve ışık hiyerarşisiyle yüksek kontrast sağlandı.",
      "Katılım koşulları 1-2-3 adımlarıyla tek bakışta okunur hale getirildi.",
    ],
    layout: "before-to-two",
    visuals: [
      {
        label: "BİZDEN ÖNCE",
        muted: true,
        src: "/social-media/paribu-before-gala.jpg",
        alt: "Mevcut gala çekilişi sosyal medya paylaşımı",
      },
      {
        label: "BİZDEN SONRA · 01",
        accent: true,
        src: "/social-media/paribu-after-gala-1.jpg",
        alt: "Vice Yazılım önerisi Avengers: Doomsday gala çekilişi 1. slayt",
      },
      {
        label: "BİZDEN SONRA · 02",
        accent: true,
        src: "/social-media/paribu-after-gala-2.jpg",
        alt: "Vice Yazılım önerisi Avengers: Doomsday gala çekilişi 2. slayt",
      },
    ],
  },
  {
    id: "spiderman",
    tabLabel: "02 · Vizyon Afişi",
    title: "Spider-Man: Brand New Day — Vizyon İlanı",
    summary:
      "Standart çerçeveli duyuru şablonu yerine, tam kadraj sinematik derinlik ve net tarih hiyerarşisiyle dikey 4:5 akışa özel kurgu.",
    points: [
      "Dış çerçeveler kaldırılarak afişin sinematik etkisi tüm ekrana yayıldı.",
      "Vizyon tarihi ve marka imzası alt blokta temiz bir düzenle toplandı.",
      "İlk yarım saniyede film adı ve tarih okunacak görsel denge kuruldu.",
    ],
    layout: "before-to-one",
    visuals: [
      {
        label: "BİZDEN ÖNCE",
        muted: true,
        src: "/social-media/paribu-before-spidey.jpg",
        alt: "Mevcut Spider-Man vizyon duyurusu paylaşımı",
      },
      {
        label: "BİZDEN SONRA",
        accent: true,
        src: "/social-media/paribu-after-spidey.jpg",
        alt: "Vice Yazılım önerisi Spider-Man: Brand New Day vizyon ilanı",
      },
    ],
  },
  {
    id: "doom",
    tabLabel: "03 · DOOM Teaser",
    title: "Doctor Doom — Sosyal Medya Teaser Serisi",
    summary:
      "Büyük vizyon yapımlarının geri sayım dönemine özel, gürültüsüz ve atmosfer odaklı özgün kreatif seri önerisi.",
    points: [
      "Tek odak noktası ve yüksek kontrastla karanlık editoryal atmosfer.",
      "Instagram 4:5 dikey ekran oranını maksimum kullanan tipografi.",
      "Kampanya boyunca genişletilebilir modüler seri dili.",
    ],
    layout: "single",
    visuals: [
      {
        label: "ÖZGÜN KONSEPT TASARIM",
        accent: true,
        src: "/social-media/paribu-after-doom.jpg",
        alt: "Vice Yazılım özgün Doctor Doom teaser konsept tasarımı",
      },
    ],
  },
];

function PortfolioFigure({
  visual,
  sizes,
}: {
  visual: PortfolioVisual;
  sizes: string;
}) {
  return (
    <figure className="flex flex-col gap-3">
      <figcaption
        className={`text-center text-[11px] font-medium uppercase tracking-[0.18em] ${
          visual.accent ? "text-accent" : "text-fg-subtle"
        }`}
      >
        {visual.label}
      </figcaption>
      <div
        className={`relative aspect-[4/5] w-full overflow-hidden rounded-xl border ${
          visual.accent ? "border-accent/25" : "border-white/10"
        } bg-[#05080f]`}
      >
        <Image
          src={visual.src}
          alt={visual.alt}
          fill
          sizes={sizes}
          className={`object-cover ${visual.muted ? "opacity-85" : ""}`}
        />
      </div>
    </figure>
  );
}

function TransformArrow() {
  return (
    <>
      {/* Desktop horizontal arrow centered vertically beside the posters */}
      <div
        aria-hidden="true"
        className="hidden items-center justify-center pt-6 text-accent sm:flex"
      >
        <svg
          width="44"
          height="24"
          viewBox="0 0 44 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2 12H41"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M34 5L42 12L34 19"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Mobile vertical downward arrow */}
      <div
        aria-hidden="true"
        className="flex items-center justify-center py-1 text-accent sm:hidden"
      >
        <svg
          width="24"
          height="32"
          viewBox="0 0 24 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2V29"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M6 23L12 30L18 23"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </>
  );
}

export function SocialMediaShowcase() {
  const [activeId, setActiveId] = useState<PortfolioCase["id"]>("gala");
  const activeCase =
    PORTFOLIO_CASES.find((item) => item.id === activeId) ?? PORTFOLIO_CASES[0];

  const isBeforeToTwo = activeCase.layout === "before-to-two";
  const isBeforeToOne = activeCase.layout === "before-to-one";

  return (
    <section
      aria-labelledby="social-media-showcase-title"
      className="home-defer px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto w-full max-w-[1400px]">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-fg-subtle">
              Sosyal Medya Yönetimi · Kreatif Tasarım
            </p>
            <h2
              id="social-media-showcase-title"
              className="mt-4 max-w-3xl text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-fg"
            >
              Sosyal medyada marka disiplini.
            </h2>
          </div>

          <div className="flex max-w-md flex-col gap-3.5 lg:pb-1">
            <p className="text-[15px] leading-relaxed text-fg-muted">
              Yalnızca gönderi değil; tutarlı görsel dil, kampanya kurgusu ve
              hareketli içerikten oluşan yaşayan bir vitrin tasarlıyoruz.
            </p>
            <div>
              <Link
                href="/hizmetler/sosyal-medya-yonetimi"
                className="group inline-flex items-center gap-2 text-sm font-medium text-fg transition-colors hover:text-accent"
              >
                <span>Sosyal medya hizmetleri</span>
                <ArrowRight
                  size={15}
                  weight="regular"
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Part A: Managed Accounts (Edge-to-Edge Brand Surfaces) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 lg:grid-cols-2">
          {MANAGED_ACCOUNTS.map((account, index) => (
            <Reveal key={account.id} index={index}>
              <article className="flex h-full flex-col overflow-hidden rounded-[2rem] border border-hairline bg-bg-elevated">
                <div className="relative aspect-[19/14] w-full overflow-hidden">
                  <Image
                    src={account.imageSrc}
                    alt={account.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-5 border-t border-hairline px-7 py-6 md:px-8 md:py-7">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-fg-subtle">
                      {account.eyebrow}
                    </p>
                    <h3 className="mt-2.5 text-xl font-semibold tracking-[-0.02em] text-fg md:text-[1.4rem]">
                      {account.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                      {account.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                    <span className="text-xs text-fg-subtle">
                      {account.deliverables}
                    </span>
                    <a
                      href={account.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-fg transition-colors hover:text-accent"
                    >
                      <span>{account.handle}</span>
                      <ArrowUpRight
                        size={14}
                        weight="regular"
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Part B: Creative Portfolio Deck (Paribu Cineverse Spec Case Study) */}
        <Reveal index={1} className="mt-8 md:mt-10">
          <div className="overflow-hidden rounded-[2rem] border border-hairline bg-[#080e18]">
            {/* Deck Header + Tabs */}
            <div className="flex flex-col gap-5 border-b border-hairline px-6 py-6 md:flex-row md:items-end md:justify-between md:px-10 md:py-7">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
                  PORTFOLYO SUNUMU · ÖRNEK KONSEPT ÇALIŞMA
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-fg md:text-[1.75rem]">
                  Paribu Cineverse × Marvel
                </h3>
              </div>

              <div
                role="tablist"
                aria-label="Paribu Cineverse kreatif sunum örnekleri"
                className="flex flex-wrap gap-2"
              >
                {PORTFOLIO_CASES.map((item) => {
                  const isActive = item.id === activeCase.id;
                  return (
                    <button
                      key={item.id}
                      id={`social-tab-${item.id}`}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      aria-controls={`social-panel-${item.id}`}
                      onClick={() => setActiveId(item.id)}
                      className={`cursor-pointer rounded-lg border px-3.5 py-2 text-xs font-medium tracking-[-0.01em] transition-colors ${
                        isActive
                          ? "border-white/25 bg-white/[0.08] text-fg"
                          : "border-hairline bg-transparent text-fg-muted hover:border-hairline-strong hover:text-fg"
                      }`}
                    >
                      {item.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Presentation Panel */}
            <div
              id={`social-panel-${activeCase.id}`}
              role="tabpanel"
              aria-labelledby={`social-tab-${activeCase.id}`}
              className="px-6 py-8 md:px-10 md:py-10"
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                {/* Editorial Narrative Column */}
                <div
                  className={
                    isBeforeToTwo
                      ? "lg:col-span-4"
                      : isBeforeToOne
                        ? "lg:col-span-5"
                        : "lg:col-span-6"
                  }
                >
                  <h4 className="text-xl font-semibold leading-[1.2] tracking-[-0.025em] text-fg md:text-2xl">
                    {activeCase.title}
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-fg-muted md:text-[15px]">
                    {activeCase.summary}
                  </p>

                  <ol className="mt-6 divide-y divide-hairline border-t border-hairline">
                    {activeCase.points.map((point, idx) => (
                      <li
                        key={point}
                        className="flex items-baseline gap-4 py-3.5 text-sm leading-relaxed text-fg-muted"
                      >
                        <span className="shrink-0 font-mono text-xs text-accent">
                          0{idx + 1}
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Visual Comparison Column */}
                <div
                  className={
                    isBeforeToTwo
                      ? "lg:col-span-8"
                      : isBeforeToOne
                        ? "lg:col-span-7"
                        : "lg:col-span-6"
                  }
                >
                  {isBeforeToTwo && (
                    <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,2.06fr)] sm:gap-4">
                      <PortfolioFigure
                        visual={activeCase.visuals[0]}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 30vw, 18vw"
                      />
                      <TransformArrow />
                      <div className="grid grid-cols-2 gap-3.5">
                        <PortfolioFigure
                          visual={activeCase.visuals[1]}
                          sizes="(max-width: 640px) 48vw, (max-width: 1024px) 30vw, 18vw"
                        />
                        <PortfolioFigure
                          visual={activeCase.visuals[2]}
                          sizes="(max-width: 640px) 48vw, (max-width: 1024px) 30vw, 18vw"
                        />
                      </div>
                    </div>
                  )}

                  {isBeforeToOne && (
                    <div className="grid max-w-[680px] grid-cols-1 items-center gap-4 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-5 lg:ml-auto">
                      <PortfolioFigure
                        visual={activeCase.visuals[0]}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 42vw, 22vw"
                      />
                      <TransformArrow />
                      <PortfolioFigure
                        visual={activeCase.visuals[1]}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 42vw, 22vw"
                      />
                    </div>
                  )}

                  {activeCase.layout === "single" && (
                    <div className="mx-auto w-full max-w-[320px]">
                      <PortfolioFigure
                        visual={activeCase.visuals[0]}
                        sizes="(max-width: 640px) 90vw, 320px"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Deck Footer */}
            <div className="flex flex-col gap-4 border-t border-hairline px-6 py-5 sm:flex-row sm:items-center sm:justify-between md:px-10">
              <p className="text-xs leading-relaxed text-fg-subtle">
                Örnek konsept çalışmadır. Resmi tanıtım materyalleriyle Vice
                Yazılım kreatif standartlarını göstermek amacıyla
                hazırlanmıştır.
              </p>
              <Link
                href="/iletisim"
                className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm font-medium text-fg transition-colors hover:text-accent"
              >
                <span>Markanız için sunum isteyin</span>
                <ArrowRight
                  size={15}
                  weight="regular"
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
