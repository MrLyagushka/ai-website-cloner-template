import Link from "next/link";

const columns = [
  {
    title: "Скачать Happ",
    links: [
      { href: "/skachat/windows/", label: "Happ для ПК (Windows)" },
      { href: "/skachat/android/", label: "Happ на Android" },
      { href: "/skachat/iphone/", label: "Happ на iPhone" },
      { href: "/skachat/mac/", label: "Happ для Mac" },
      { href: "/skachat/linux/", label: "Happ для Linux" },
      { href: "/skachat/android-tv/", label: "Happ на Android TV" },
      { href: "/skachat/apple-tv/", label: "Happ на Apple TV" },
    ],
  },
  {
    title: "Настройка",
    links: [
      { href: "/nastrojka/", label: "Как настроить Happ" },
      { href: "/nastrojka/dobavit-klyuch/", label: "Как добавить ссылку на подписку" },
      { href: "/nastrojka/podelitsya-podpiskoj/", label: "Поделиться подпиской" },
      { href: "/nastrojka/tun-ili-proxy/", label: "TUN или прокси" },
      { href: "/nastrojka/marshrutizaciya/", label: "Маршрутизация" },
      { href: "/nastrojka/ping/", label: "Проверка пинга" },
    ],
  },
  {
    title: "Помощь",
    links: [
      { href: "/oshibki/", label: "Ошибки Happ" },
      { href: "/oshibki/ne-rabotaet/", label: "Happ не работает" },
      { href: "/faq/", label: "Вопросы и ответы" },
      { href: "/chto-takoe-happ/", label: "Что такое Happ" },
      { href: "/happ-plus/", label: "Happ Plus" },
      { href: "/lichnyj-kabinet/", label: "Личный кабинет" },
    ],
  },
  {
    title: "Подписка",
    links: [
      { href: "/klyuch/", label: "Ссылка на подписку для Happ" },
      { href: "/besplatno/", label: "Бесплатные 14 дней" },
      { href: "https://lk.happ.promo/support", label: "Поддержка" },
      { href: "/terms/", label: "Оферта" },
      { href: "/privacy/", label: "Конфиденциальность" },
      { href: "/refund/", label: "Возврат" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr__grid">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="ftr__t">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    {l.href.startsWith("http") ? (
                      <a href={l.href}>{l.label}</a>
                    ) : (
                      <Link href={l.href}>{l.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="ftr__note">
          happ.lyagushkas — независимый гайд по приложению Happ и сайт сервиса Lyagushka,
          подписки которого работают в Happ. Мы не разработчики Happ и не связаны
          с Flyfrog LLC. Happ — бесплатное приложение, его официальный сайт —{" "}
          <a href="https://happ.info" rel="nofollow noopener">
            happ.info
          </a>
          ; ссылки на загрузку ведут в App Store и на GitHub разработчика.
        </p>
        <p className="ftr__copy">© 2026 Lyagushka</p>
      </div>
    </footer>
  );
}
