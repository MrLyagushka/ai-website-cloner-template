import Link from "next/link";
import { Fab } from "@/components/sites/happ-promo/Fab";
import { KeyBuddy } from "@/components/sites/happ-promo/KeyBuddy";
import { RegionDemo } from "@/components/sites/happ-promo/RegionDemo";
import { SiteFooter } from "@/components/sites/happ-promo/SiteFooter";
import { SiteHeader } from "@/components/sites/happ-promo/SiteHeader";
import structuredData from "@/components/sites/happ-promo/structured-data.json";

const faq = [
  {
    q: "Можно ли скачать Happ на айфон в России без смены региона?",
    a: "Нет: в российском App Store Happ сейчас нет. Но регион основного аккаунта менять не обязательно — достаточно второго Apple ID только для App Store.",
  },
  {
    q: "Нужна ли зарубежная карта?",
    a: "Для второго Apple ID — нет: при создании через загрузку бесплатного приложения можно выбрать оплату «Нет». Для смены региона основного аккаунта Apple обычно просит способ оплаты новой страны.",
  },
  {
    q: "Пропадут ли фото и iCloud?",
    a: "Нет. Вы выходите только из App Store («Медиаматериалы и покупки»), iCloud остаётся на основном Apple ID.",
  },
  {
    q: "Какую страну выбрать?",
    a: "Любую, где Happ есть в App Store: по нашей проверке 7 ноября 2026 года это, например, Казахстан, Беларусь, Грузия, Узбекистан, Киргизия, Турция, ОАЭ, Германия и США. Удобнее страна, где App Store на русском, — Казахстан или Беларусь.",
  },
  {
    q: "Как обновлять Happ потом?",
    a: "Войдите в App Store вторым Apple ID, обновите Happ и при желании вернитесь в основной аккаунт.",
  },
];

const related = [
  {
    href: "/skachat/iphone/",
    title: "Happ на iPhone",
    text: "Требования, ссылка на подписку и настройка.",
  },
  {
    href: "/klyuch/",
    title: "Ссылка на подписку для Happ",
    text: "Оплата картой или СБП.",
  },
  {
    href: "/happ-plus/",
    title: "Что такое Happ Plus",
    text: "Почему его нет в App Store.",
  },
];

export default function Home() {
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
                <span aria-current="page">Как скачать Happ на iPhone в России</span>
              </li>
            </ol>
          </nav>
        </div>
        <article className="wrap">
          <header className="page-head">
            <h1>Как скачать Happ на iPhone в России</h1>
            <p className="lead">
              В российском App Store Happ нет, но приложение доступно в App Store
              других стран — например, Казахстана, Беларуси, Грузии, Узбекистана,
              Турции или США. Чтобы его установить, нужна учётная запись Apple с
              другой страной. Ниже — два способа: быстрый и безопасный (второй
              Apple ID) и через смену региона текущей учётной записи.
            </p>
            <p className="updated">Обновлено 7 ноября 2026.</p>
          </header>
          <RegionDemo />
          <div className="prose">
            <section>
              <h2>Какой способ выбрать</h2>
              <ul>
                <li>
                  <strong>Второй Apple ID</strong> — рекомендуем. Ваш основной
                  аккаунт, iCloud, фото, подписки и покупки остаются как есть;
                  вторую учётную запись вы используете только для App Store.
                  Занимает 5–10 минут.
                </li>
                <li>
                  <strong>Смена региона текущего Apple ID</strong> — подходит,
                  если у вас нет подписок и денег на балансе. Минус: российские
                  приложения из App Store вы перестанете видеть, пока не вернёте
                  регион.
                </li>
              </ul>
            </section>
            <section>
              <h2>Способ 1. Второй Apple ID другой страны</h2>
              <ol className="steps">
                <li>
                  Подготовьте почту, к которой ещё не привязан Apple ID, —
                  например, новый ящик на Яндексе или Gmail.
                </li>
                <li>
                  На iPhone откройте{" "}
                  <strong>Настройки → [ваше имя] → Медиаматериалы и покупки</strong>{" "}
                  и нажмите <strong>«Выйти»</strong>. Выходите только из App
                  Store: iCloud, фото и контакты останутся.
                </li>
                <li>
                  Откройте App Store, найдите любое <strong>бесплатное</strong>{" "}
                  приложение и нажмите «Загрузить». Когда App Store попросит
                  войти, выберите <strong>«Создать новый Apple ID»</strong>.
                </li>
                <li>
                  Укажите страну — например, <strong>Казахстан</strong>, — новую
                  почту, пароль и номер телефона. Подойдёт ваш российский номер:
                  на него придёт код подтверждения.
                </li>
                <li>
                  На шаге оплаты выберите <strong>«Нет»</strong> — карта не
                  нужна. Этот вариант появляется именно потому, что вы создаёте
                  учётную запись при загрузке бесплатного приложения. Заполните
                  адрес в выбранной стране.
                </li>
                <li>
                  Подтвердите почту кодом из письма. Теперь в App Store открыт
                  магазин выбранной страны.
                </li>
                <li>
                  Найдите <strong>Happ — Proxy Utility</strong>, проверьте, что
                  разработчик — <strong>Flyfrog LLC</strong>, и нажмите
                  «Загрузить».
                </li>
              </ol>
              <p className="note">
                После установки можно снова войти в «Медиаматериалы и покупки»
                основным Apple ID — Happ останется на телефоне и продолжит
                работать. Для обновлений Happ временно переключайтесь на второй
                Apple ID.
              </p>
            </section>
            <section>
              <h2>Способ 2. Сменить регион текущего Apple ID</h2>
              <p>
                Подходит, если на вашем Apple ID нет активных подписок и денег
                на балансе — иначе Apple не даст сменить страну (
                <a
                  href="https://support.apple.com/ru-ru/118283"
                  rel="noopener"
                  target="_blank"
                >
                  справка Apple
                </a>
                ). Если подписки есть, проще первый способ. Сменить регион можно
                прямо в App Store — так, как на схеме выше:
              </p>
              <ol className="steps">
                <li>
                  Откройте <strong>App Store</strong> и коснитесь фото профиля в
                  правом верхнем углу.
                </li>
                <li>
                  Коснитесь своего имени — откроются{" "}
                  <strong>«Настройки учётной записи»</strong>.
                </li>
                <li>
                  Выберите{" "}
                  <strong>«Страна/регион» → «Изменить страну или регион»</strong>.
                </li>
                <li>
                  Найдите страну через поиск — например,{" "}
                  <strong>Казахстан</strong> — и выберите её.
                </li>
                <li>
                  Прочитайте условия и нажмите <strong>«Принять»</strong>.
                </li>
                <li>
                  В способе оплаты выберите <strong>«Нет»</strong>. Если хотите
                  привязать карту, учтите: страна банка, выпустившего карту,
                  должна совпадать с выбранным регионом.
                </li>
                <li>
                  Заполните <strong>адрес для выставления счёта</strong> в
                  выбранной стране: улица, город, индекс и телефон в формате этой
                  страны. Apple не присылает на этот номер коды — это просто поле
                  адреса.
                </li>
                <li>
                  Нажмите <strong>«Готово»</strong>. Теперь в App Store открыт
                  магазин выбранной страны — найдите{" "}
                  <strong>Happ — Proxy Utility</strong> от Flyfrog LLC и
                  установите.
                </li>
              </ol>
              <p className="note">
                То же можно сделать через{" "}
                <strong>
                  Настройки → [ваше имя] → Медиаматериалы и покупки → Просмотреть
                  → Страна/регион
                </strong>
                . В некоторых версиях iOS пункт называется «Контент и покупки».
                После смены региона App Store может попросить войти в учётную
                запись заново. Когда Happ установлен, регион можно вернуть
                обратно — приложение останется.
              </p>
            </section>
            <section>
              <h2>Частые проблемы</h2>
              <ul>
                <li>
                  <strong>Нет кнопки «Нет» на шаге оплаты</strong> — вы создаёте
                  Apple ID не через загрузку бесплатного приложения. Выйдите и
                  начните заново с шага 3 первого способа.
                </li>
                <li>
                  <strong>«Этот Apple ID уже используется»</strong> — на эту
                  почту уже зарегистрирован Apple ID. Возьмите другую почту.
                </li>
                <li>
                  <strong>Не меняется регион</strong> — остались подписки, деньги
                  на балансе или семейный доступ. Проще воспользоваться первым
                  способом.
                </li>
                <li>
                  <strong>Apple не принимает карту</strong> — карта выпущена
                  банком другой страны. Выберите способ оплаты «Нет».
                </li>
                <li>
                  <strong>В поиске App Store нет Happ</strong> — проверьте, что в
                  «Медиаматериалах и покупках» вы вошли вторым Apple ID и страна
                  не Россия. Или откройте{" "}
                  <a
                    href="https://apps.apple.com/us/app/happ-proxy-utility/id6504287215"
                    rel="noopener"
                    target="_blank"
                  >
                    ссылку на Happ в App Store
                  </a>
                  .
                </li>
                <li>
                  <strong>Нашлось приложение «Happ» от другого разработчика</strong>{" "}
                  — это клон. Настоящий Happ выпускает Flyfrog LLC.
                </li>
              </ul>
            </section>
            <section>
              <h2>Что дальше</h2>
              <p>
                Happ установлен — осталось добавить ссылку на подписку.{" "}
                <Link href="/klyuch/">Ссылка на подписку Lyagushka</Link>{" "}
                появится на экране сразу после оплаты, нажмите «Добавить в
                Happ» — и можно подключаться. Первые 14 дней —{" "}
                <Link href="/besplatno/">бесплатно</Link>. Подробно о
                настройке — в инструкции{" "}
                <Link href="/skachat/iphone/">Happ на iPhone</Link>.
              </p>
            </section>
          </div>
          <aside className="kcta" aria-label="Ссылка на подписку для Happ">
            <div className="kcta__body">
              <p className="kcta__t">Ссылка на подписку для Happ за пару минут</p>
              <p className="kcta__x">
                Подписка Lyagushka добавляется в Happ одной кнопкой: серверы в 10
                странах, протокол VLESS Reality, российские сайты открываются
                напрямую. Оплата картой или СБП — ссылка на подписку появится на
                экране сразу.
              </p>
              <div className="btns">
                <Link className="btn" href="/klyuch/">
                  Купить подписку от 129 р/мес
                </Link>
                <Link className="btn btn--ghost" href="/besplatno/">
                  14 дней бесплатно
                </Link>
              </div>
            </div>
            <svg className="kcta__art" viewBox="0 0 200 120" aria-hidden="true">
              <circle
                cx="52"
                cy="60"
                r="30"
                fill="none"
                stroke="currentColor"
                strokeWidth="12"
              />
              <path
                d="M82 60h104M150 60v26M178 60v18"
                fill="none"
                stroke="currentColor"
                strokeWidth="12"
                strokeLinecap="round"
              />
            </svg>
          </aside>
          <div className="prose">
            <section className="faq" id="faq">
              <h2>Вопросы и ответы</h2>
              <div className="faq__list">
                {faq.map((item) => (
                  <details key={item.q}>
                    <summary>{item.q}</summary>
                    <div className="faq__a">{item.a}</div>
                  </details>
                ))}
              </div>
            </section>
          </div>
          <section className="rel">
            <h2>Читайте также</h2>
            <div className="grid grid--3">
              {related.map((card) => (
                <Link className="rel__c" href={card.href} key={card.href}>
                  <span className="rel__t">{card.title}</span>
                  <span className="rel__x">{card.text}</span>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>
      <SiteFooter />
      <Fab />
      <KeyBuddy />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
