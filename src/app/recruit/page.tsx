import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Shippori_Mincho, Zen_Kaku_Gothic_New } from 'next/font/google'
import { SUBSCRIPTION_PRICE_JPY } from '@/lib/stripe'

// 和文フォントはサブセット化できないため preload しない
const mincho = Shippori_Mincho({
  weight: ['700', '800'],
  subsets: ['latin'],
  preload: false,
})

const gothic = Zen_Kaku_Gothic_New({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  preload: false,
})

export const metadata: Metadata = {
  title: 'セラピスト募集 | Therapist Link',
  description:
    '札幌市・近郊エリアのセラピストとお客様を直接つなぐ Therapist Link で、あなたの技術を届けませんか。プロフィールもメニューも料金も、あなた自身で決められます。',
}

const SIGNUP_HREF = '/login?mode=signup&role=employee'

const merits = [
  {
    title: ['あなた専用の', 'プロフィールページ'],
    desc: 'バナー画像、アイコン、自己紹介、セラピスト歴まで。あなたの魅力をそのまま伝えられます。',
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4 4-7 8-7s8 3 8 7" />
      </>
    ),
  },
  {
    title: ['メニューと料金を', '自由に設定'],
    desc: '施術メニューも価格も、すべてあなた次第。得意な技術やタグで、探しているお客様に見つけてもらえます。',
    icon: (
      <>
        <path d="M4 6h16" />
        <path d="M4 12h16" />
        <path d="M4 18h10" />
      </>
    ),
  },
  {
    title: ['チャット・予約で', 'お客様と直接つながる'],
    desc: '間に誰も入らないから、施術内容の相談や日程の調整もスムーズ。信頼関係をじっくり育てられます。',
    icon: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  },
  {
    title: ['掲載のオン・オフは', 'ワンタップ'],
    desc: '忙しい時期はお休みして、余裕ができたら再開。自分のペースで無理なく続けられます。',
    icon: (
      <>
        <rect x="2" y="7" width="20" height="10" rx="5" />
        <circle cx="16" cy="12" r="3" />
      </>
    ),
  },
]

const steps = [
  { title: 'アカウント登録', desc: 'メールアドレスでセラピストとしてアカウントを作成します。' },
  { title: 'プロフィール作成', desc: '写真・自己紹介・タグ・メニューをダッシュボードから入力します。' },
  { title: '掲載プランに加入', desc: 'カード決済で月額プランに加入。手続きはオンラインで完結します。' },
  { title: '公開スタート', desc: '掲載をオンにすれば、検索結果にあなたのページが表示されます。' },
]

const planItems = [
  'セラピスト一覧・検索への掲載',
  'プロフィール・バナー・メニュー編集',
  'お客様とのチャット',
  '予約リクエストの受付',
  '掲載オン・オフの切り替え',
]

const faqs = [
  { q: 'どのエリアで活動できますか？', a: '現在は札幌市・近郊エリアを中心に展開しています。' },
  {
    q: '料金はどうやって決めればいいですか？',
    a: 'メニューごとに、あなたが自由に設定できます。施術内容の細かな相談も、お客様とチャットで直接行えます。',
  },
  {
    q: '解約はすぐにできますか？',
    a: 'ダッシュボードからいつでも解約できます。お支払い済みの期間が終わるまでは掲載が続きます。',
  },
  {
    q: '一時的に掲載を止めることはできますか？',
    a: 'はい。掲載トグルをオフにすれば、プランはそのままに検索結果から非表示にできます。',
  },
]

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span
      className={`font-serif italic text-base sm:text-lg ${light ? 'text-accent-300' : 'text-accent-500'}`}
    >
      {children}
    </span>
  )
}

function ArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 5 7 7-7 7" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-accent-500" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export default function RecruitPage() {
  const h = `${mincho.className} font-extrabold`

  return (
    <main className={`${gothic.className} flex flex-col text-foreground`}>

      {/* ===== ヒーロー ===== */}
      <section className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 lg:min-h-[720px]">
        <div className="order-2 lg:order-1 flex flex-col justify-center gap-7 lg:gap-8 px-5 sm:px-10 lg:pl-20 lg:pr-12 pb-14 pt-8 lg:py-20">
          <div className="flex items-center gap-3">
            <span className="w-8 lg:w-10 h-px bg-accent-500" />
            <Eyebrow>Therapist Recruitment</Eyebrow>
          </div>
          <h1 className={`${h} text-[32px] sm:text-5xl lg:text-4xl xl:text-5xl leading-[1.4] tracking-[0.02em] whitespace-nowrap`}>
            あなたの手を、<br />待っている人がいる。
          </h1>
          <p className="text-[15px] sm:text-lg leading-loose text-gray-600 max-w-[520px]">
            Therapist Link は、札幌市・近郊エリアのセラピストとお客様を直接つなぐマッチングプラットフォーム。プロフィールもメニューも料金も、あなた自身で決められます。
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 pt-1">
            <Link
              href={SIGNUP_HREF}
              className="inline-flex items-center justify-center gap-3 px-9 py-[18px] sm:py-5 bg-accent-500 text-white rounded-full font-bold sm:text-[17px] shadow-[0_12px_32px_rgba(179,102,58,0.28)] hover:bg-accent-600 transition"
            >
              セラピストとして登録する
              <ArrowIcon />
            </Link>
            <a
              href="#flow"
              className="text-center py-3 underline underline-offset-8 decoration-1 hover:text-accent-600 transition"
            >
              登録の流れを見る
            </a>
          </div>
        </div>

        <div className="order-1 lg:order-2 relative px-5 pt-6 sm:px-10 lg:pl-0 lg:pr-20 lg:py-12">
          <div className="relative h-80 sm:h-[420px] lg:h-full rounded-t-[999px] rounded-b-3xl overflow-hidden">
            <Image
              src="/images/banner-relax.jpg"
              alt="アロマオイルやタオルが並ぶリラクゼーションのテーブル"
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="hidden lg:flex absolute -left-12 bottom-24 w-[280px] flex-col gap-2.5 p-6 bg-white rounded-[20px] shadow-[0_24px_48px_rgba(43,36,29,0.14)]">
            <span className="text-xs tracking-[0.18em] text-accent-500 font-bold">YOUR STYLE</span>
            <span className={`${mincho.className} font-bold text-[22px] leading-normal`}>
              働き方も、料金も、<br />あなたが決める。
            </span>
          </div>
        </div>
      </section>

      {/* ===== 掲載のメリット ===== */}
      <section id="merit" className="bg-[#f3ece2] px-5 sm:px-10 lg:px-20 py-18 lg:py-30">
        <div className="max-w-7xl mx-auto flex flex-col gap-9 lg:gap-16">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 lg:gap-12">
            <div className="flex flex-col gap-3 lg:gap-4">
              <Eyebrow>Why Therapist Link</Eyebrow>
              <h2 className={`${h} text-[28px] lg:text-[44px] leading-normal lg:leading-[1.4]`}>
                自分らしく働くための、<br />4つのしくみ。
              </h2>
            </div>
            <p className="hidden lg:block max-w-[440px] leading-loose text-gray-600">
              お店に縛られず、あなたの技術と人柄で選ばれる。そのために必要な道具を、ひとつの場所にそろえました。
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {merits.map((m, i) => (
              <div key={i} className="bg-white rounded-[20px] lg:rounded-3xl px-6 py-7 lg:px-7.5 lg:py-9 flex flex-col gap-4 lg:gap-5">
                <div className="flex lg:flex-col justify-between items-center lg:items-start gap-5">
                  <span className="font-serif text-[32px] lg:text-[40px] leading-none text-accent-500">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {m.icon}
                  </svg>
                </div>
                <h3 className={`${mincho.className} font-bold text-xl lg:text-[22px] leading-normal`}>
                  {m.title[0]}<br className="hidden lg:inline" />{m.title[1]}
                </h3>
                <p className="text-sm leading-[1.9] text-gray-600">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 掲載ページの見え方 ===== */}
      <section className="px-5 sm:px-10 lg:px-20 py-18 lg:py-30">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8 lg:gap-24 items-center">
          <div className="flex flex-col gap-3 lg:gap-6">
            <Eyebrow>Your Page</Eyebrow>
            <h2 className={`${h} text-[28px] lg:text-[44px] leading-normal lg:leading-[1.4]`}>
              あなたのページは、<br />こんなふうに届きます。
            </h2>
            <p className="text-sm lg:text-base leading-loose text-gray-600">
              お客様はエリアやタグ、名前からセラピストを探します。写真と言葉で伝わる、あなただけのページが入り口になります。
            </p>
            <ul className="hidden lg:flex flex-col gap-3.5 pt-2 text-[15px]">
              {['エリア・タグ・名前で検索結果に表示', 'メニューをタブで分けて見やすく掲載', 'ページから直接チャット・予約リクエスト'].map((t) => (
                <li key={t} className="flex items-center gap-3.5">
                  <CheckIcon />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* プロフィールカードの見本（装飾のため読み上げ対象外） */}
          <div className="relative flex justify-center" aria-hidden="true">
            <div className="hidden lg:block absolute top-10 right-5 w-[420px] h-[520px] rounded-[32px] bg-[#f3ece2]" />
            <div className="relative w-full max-w-[460px] bg-white rounded-3xl lg:rounded-[28px] overflow-hidden shadow-[0_32px_64px_rgba(43,36,29,0.14)]">
              <div className="relative h-[120px] lg:h-[150px]">
                <Image src="/images/banner-relax.jpg" alt="" fill sizes="460px" className="object-cover" />
              </div>
              <div className="px-6 pb-6 lg:px-8 lg:pb-8 flex flex-col gap-4">
                <div className={`${mincho.className} relative z-10 -mt-10 lg:-mt-11 w-19 h-19 lg:w-22 lg:h-22 rounded-full bg-accent-200 border-4 border-white flex items-center justify-center text-[28px] lg:text-[32px] font-bold text-accent-800`}>
                  あ
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className={`${mincho.className} font-bold text-[22px] lg:text-2xl`}>あなたの名前</span>
                  <span className="text-xs lg:text-[13px] text-gray-500">肩書き ・ 札幌市 ・ セラピスト歴 ◯年</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['得意な施術', 'タグ', 'タグ'].map((t, i) => (
                    <span key={i} className="px-3.5 py-1.5 rounded-full bg-accent-50 text-accent-700 text-xs font-medium">{t}</span>
                  ))}
                </div>
                <div className="flex flex-col border-t border-[#ece4d9] text-[13px] lg:text-sm">
                  {['60分', '90分'].map((d) => (
                    <div key={d} className="flex justify-between py-3 lg:py-3.5 border-b border-[#ece4d9]">
                      <span>メニュー名 {d}</span>
                      <span className="font-bold">¥ ー</span>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2.5 text-[13px] lg:text-sm font-bold text-center">
                  <span className="py-3.5 rounded-xl lg:rounded-2xl border border-foreground">チャットする</span>
                  <span className="py-3.5 rounded-xl lg:rounded-2xl bg-foreground text-white">予約する</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 登録の流れ ===== */}
      <section id="flow" className="bg-foreground text-background px-5 sm:px-10 lg:px-20 py-18 lg:py-30 scroll-mt-16">
        <div className="max-w-7xl mx-auto flex flex-col gap-9 lg:gap-16">
          <div className="flex flex-col gap-3 lg:gap-4 lg:items-center lg:text-center">
            <Eyebrow light>How to Start</Eyebrow>
            <h2 className={`${h} text-[28px] lg:text-[44px] leading-normal lg:leading-[1.4]`}>
              掲載までは、4ステップ。
            </h2>
          </div>
          <ol className="grid lg:grid-cols-4 border-y border-white/15 lg:border-0">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="flex lg:flex-col gap-5 lg:gap-4.5 py-5.5 lg:py-0 lg:px-8 lg:first:pl-0 lg:last:pr-0 border-t first:border-t-0 lg:border-t-0 lg:border-r lg:last:border-r-0 border-white/15"
              >
                <span className="font-serif text-accent-300 text-[28px] leading-none w-10 shrink-0 lg:w-auto lg:text-sm lg:tracking-[0.2em]">
                  <span className="hidden lg:inline">STEP </span>{String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-2 lg:gap-4.5">
                  <h3 className={`${mincho.className} font-bold text-[19px] lg:text-2xl`}>{s.title}</h3>
                  <p className="text-[13px] lg:text-sm leading-[1.9] text-background/70">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== 料金 ===== */}
      <section id="plan" className="px-5 sm:px-10 lg:px-20 py-18 lg:py-30">
        <div className="max-w-[880px] mx-auto flex flex-col gap-8 lg:gap-14">
          <div className="flex flex-col gap-3 lg:gap-4 lg:items-center lg:text-center">
            <Eyebrow>Plan</Eyebrow>
            <h2 className={`${h} text-[28px] lg:text-[44px] leading-normal lg:leading-[1.4]`}>
              シンプルな、<br className="lg:hidden" />ひとつのプラン。
            </h2>
          </div>
          <div className="grid lg:grid-cols-2 bg-white rounded-3xl lg:rounded-[32px] overflow-hidden border border-[#ece4d9] shadow-[0_24px_56px_rgba(43,36,29,0.08)]">
            <div className="bg-accent-50 px-6 py-8 lg:px-12 lg:py-14 flex flex-col gap-4 lg:gap-5">
              <span className="text-xs lg:text-[13px] tracking-[0.2em] font-bold text-accent-700">掲載プラン</span>
              <div className="flex items-baseline gap-2">
                <span className="font-serif font-semibold text-[52px] lg:text-7xl leading-none tracking-tight">
                  ¥{SUBSCRIPTION_PRICE_JPY.toLocaleString()}
                </span>
                <span className="text-sm lg:text-base text-gray-600">/ 月</span>
              </div>
              <p className="text-[13px] lg:text-sm leading-[1.9] text-gray-600">
                いつでも解約OK。解約後も、お支払い済みの期間が終わるまで掲載が続きます。
              </p>
              <Link
                href={SIGNUP_HREF}
                className="hidden lg:block mt-3 py-[18px] text-center bg-accent-500 text-white rounded-full font-bold hover:bg-accent-600 transition"
              >
                登録してはじめる
              </Link>
            </div>
            <div className="px-6 py-7 lg:px-12 lg:py-14 flex flex-col justify-center gap-3.5 lg:gap-4.5">
              <span className="hidden lg:block text-[13px] tracking-[0.2em] font-bold text-gray-500">プランに含まれるもの</span>
              <ul className="flex flex-col gap-3.5 lg:gap-4.5 text-sm lg:text-[15px]">
                {planItems.map((t) => (
                  <li key={t} className="flex items-center gap-3">
                    <CheckIcon />
                    {t}
                  </li>
                ))}
              </ul>
              <Link
                href={SIGNUP_HREF}
                className="lg:hidden mt-2.5 py-4 text-center bg-accent-500 text-white rounded-full font-bold text-[15px] hover:bg-accent-600 transition"
              >
                登録してはじめる
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 契約セラピスト募集への導線 ===== */}
      <section className="px-5 sm:px-10 lg:px-20 pb-12 lg:pb-16">
        <div className="max-w-[880px] mx-auto rounded-3xl bg-accent-50 px-6 py-7 lg:px-12 lg:py-10 flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-10">
          <div className="flex flex-col gap-2 flex-1">
            <span className="text-xs tracking-[0.18em] font-bold text-accent-700">PARTNER THERAPIST</span>
            <p className={`${mincho.className} font-bold text-xl lg:text-2xl leading-normal`}>
              集客や送迎は、運営にまかせたい方へ。
            </p>
            <p className="text-[13px] lg:text-sm leading-[1.9] text-gray-600">
              運営と業務委託契約を結ぶ「契約セラピスト」も募集中です。お客様のご紹介・送迎・研修つき。
            </p>
          </div>
          <Link
            href="/recruit/partner"
            className="shrink-0 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-accent-500 text-accent-700 font-bold text-sm hover:bg-accent-500 hover:text-white transition"
          >
            契約セラピストについて
            <ArrowIcon />
          </Link>
        </div>
      </section>

      {/* ===== よくある質問 ===== */}
      <section id="faq" className="px-5 sm:px-10 lg:px-20 pt-6 lg:pt-10 pb-18 lg:pb-30">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-7 lg:gap-16">
          <div className="flex flex-col gap-3 lg:gap-4">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className={`${h} text-[28px] lg:text-[40px] leading-normal lg:leading-[1.4]`}>
              よくある<br className="hidden lg:inline" />ご質問
            </h2>
          </div>
          <dl className="lg:col-span-2 border-t border-gray-300">
            {faqs.map((f) => (
              <div key={f.q} className="py-5.5 lg:py-7 border-b border-gray-300 flex flex-col gap-2.5 lg:gap-3">
                <dt className={`${mincho.className} font-bold text-[17px] lg:text-xl`}>Q. {f.q}</dt>
                <dd className="text-sm lg:text-[15px] leading-[1.9] text-gray-600">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section id="join" className="relative overflow-hidden min-h-[520px] lg:min-h-[560px] flex items-center justify-center">
        <Image src="/images/banner-relax.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[rgba(30,24,19,0.66)]" />
        <div className="relative flex flex-col items-center text-center gap-5.5 lg:gap-7 text-background px-5 py-14 lg:p-20 w-full max-w-3xl">
          <span className="font-serif italic text-[17px] lg:text-xl text-accent-200">Join us</span>
          <h2 className={`${h} text-[30px] lg:text-[52px] leading-normal lg:leading-[1.4]`}>
            あなたの技術を、<br />必要としている人の<br className="lg:hidden" />もとへ。
          </h2>
          <p className="text-sm lg:text-[17px] leading-loose text-background/80">
            登録は数分で完了。<br className="lg:hidden" />まずはプロフィールをつくるところから。
          </p>
          <Link
            href={SIGNUP_HREF}
            className="self-stretch sm:self-auto mt-2 inline-flex items-center justify-center gap-3 px-11 py-[18px] lg:py-[22px] bg-accent-500 text-white rounded-full font-bold lg:text-lg hover:bg-accent-600 transition"
          >
            セラピストとして登録する
            <ArrowIcon />
          </Link>
        </div>
      </section>

    </main>
  )
}
