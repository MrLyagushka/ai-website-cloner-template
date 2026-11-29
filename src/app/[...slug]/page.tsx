import type { Metadata } from "next";
import Link from "next/link";
import { Fab } from "@/components/sites/happ-promo/Fab";
import { KeyBuddy } from "@/components/sites/happ-promo/KeyBuddy";
import { SiteFooter } from "@/components/sites/happ-promo/SiteFooter";
import { SiteHeader } from "@/components/sites/happ-promo/SiteHeader";

const titles: Record<string, string> = {
  skachat: "Скачать Happ",
  "skachat/windows": "Happ для ПК (Windows)",
  "skachat/android": "Happ на Android",
  "skachat/iphone": "Happ на iPhone",
  "skachat/mac": "Happ для Mac",
  "skachat/linux": "Happ для Linux",
  "skachat/android-tv": "Happ на Android TV",
  "skachat/apple-tv": "Happ на Apple TV",
  nastrojka: "Как настроить Happ",
  "nastrojka/dobavit-klyuch": "Как добавить ссылку на подписку",
  "nastrojka/podelitsya-podpiskoj": "Поделиться подпиской",
  "nastrojka/tun-ili-proxy": "TUN или прокси",
  "nastrojka/marshrutizaciya": "Маршрутизация",
  "nastrojka/ping": "Проверка пинга",
  oshibki: "Ошибки Happ",
  "oshibki/ne-rabotaet": "Happ не работает",
  faq: "Вопросы и ответы",
  "chto-takoe-happ": "Что такое Happ",
  "happ-plus": "Happ Plus",
  "lichnyj-kabinet": "Личный кабинет",
  klyuch: "Ссылка на подписку для Happ",
  besplatno: "Бесплатные 14 дней",
  terms: "Оферта",
  privacy: "Конфиденциальность",
  refund: "Возврат",
};

type Props = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() {
  return Object.keys(titles).map((path) => ({ slug: path.split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const title = titles[slug.join("/")] ?? "Раздел сайта";
  return { title: `${title} — Lyagushka` };
}

export default async function StubPage({ params }: Props) {
  const { slug } = await params;
  const path = slug.join("/");
  const title = titles[path] ?? "Раздел сайта";
  return (
    <>
      <a className="skip" href="#main">
        К содержанию
      </a>
      <SiteHeader />
      <main id="main">
        <div className="wrap">
          <nav className="crumbs" aria-label="Навигационная цепочка">
            <ol>
              <li>
                <Link href="/">Главная</Link>
              </li>
              <li>
                <span aria-current="page">{title}</span>
              </li>
            </ol>
          </nav>
        </div>
        <article className="wrap">
          <header className="page-head">
            <h1>{title}</h1>
            <p className="lead">
              Этот раздел ещё не перенесён в локальную версию сайта. Пока
              доступна главная страница — гайд «Как скачать Happ на iPhone в
              России».
            </p>
          </header>
          <div className="prose">
            <p>
              <Link className="btn" href="/">
                На главную
              </Link>
            </p>
          </div>
        </article>
      </main>
      <SiteFooter />
      <Fab />
      <KeyBuddy />
    </>
  );
}
