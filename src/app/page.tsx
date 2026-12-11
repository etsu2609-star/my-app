import Link from 'next/link'
import Image from 'next/image'
import { Shippori_Mincho, Zen_Kaku_Gothic_New } from 'next/font/google'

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

const features = [
  {
    title: 'Web で簡単検索',
    desc: '契約セラピストをエリア・タグ・名前で絞り込み、自分に合った一人を見つけられます。',
    icon: (
      <>
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </>
    ),
  },
  {
    title: '直接コンタクト',
    desc: 'チャットや予約機能を使って、セラピストと直接やり取り。施術内容の交渉もスムーズに。',
    icon: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  },
  {
    title: '安心・安全・自由',
    desc: '当社契約のセラピストのみ掲載。エリア密着だから、近くの信頼できる一人に出会えます。',
    icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  },
]

const steps = [
  { title: 'セラピストを探す', desc: 'エリア・タグ・名前から、気になるセラピストのページを見つけます。' },
  { title: 'チャットで相談', desc: '施術内容や日程を、セラピストと直接やり取りして決められます。' },
  { title: '予約リクエスト', desc: '希望の日時で予約リクエストを送れば、あとはその日を待つだけ。' },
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

function ArrowIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 5 7 7-7 7" />
    </svg>
  )
}

export default function HomePage() {
  const h = `${mincho.className} font-extrabold`

  return (
    <main className={`${gothic.className} flex flex-col text-foreground`}>

      {/* ===== ヒーロー ===== */}
      <section className="relative overflow-hidden h-[640px] lg:h-[760px] flex items-center justify-center bg-[#1e1813]">
        <Image
          src="/images/banner-relax.jpg"
          alt="アロマオイルやタオルが並ぶリラクゼーションのテーブル"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[rgba(30,24,19,0.5)]" />
        <div className="relative flex flex-col items-center text-center gap-6 lg:gap-7 text-background px-5 w-full max-w-[800px]">
          <div className="flex items-center gap-3 lg:gap-3.5">
            <span className="w-7 lg:w-10 h-px bg-accent-200" />
            <span className="font-serif italic text-base lg:text-xl text-accent-200">Therapist Link</span>
            <span className="w-7 lg:w-10 h-px bg-accent-200" />
          </div>
          <h1 className={`${h} text-[32px] sm:text-5xl lg:text-[60px] leading-normal lg:leading-[1.4] tracking-[0.02em] lg:tracking-[0.04em]`}>
            新感覚の、<br />これからの当たり前。
          </h1>
          <p className="text-sm lg:text-lg leading-loose text-background/85">
            まだ誰も知らない、その心地良さ——<br />
            「こういうのが欲しかった」を、形にしました。
          </p>
          <Link
            href="/employees"
            className="self-stretch sm:self-auto mt-2 inline-flex items-center justify-center gap-3 px-8 sm:px-10 py-[18px] lg:py-5 bg-accent-500 text-white rounded-full font-bold lg:text-[17px] shadow-[0_12px_32px_rgba(179,102,58,0.35)] hover:bg-accent-600 transition"
          >
            セラピストを探す
            <ArrowIcon />
          </Link>
        </div>
      </section>

      {/* ===== サイト概要 ===== */}
      <section id="about" className="bg-[#f3ece2] px-5 sm:px-10 lg:px-20 py-18 lg:py-30">
        <div className="max-w-7xl mx-auto flex flex-col gap-9 lg:gap-16">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3 lg:gap-12">
            <div className="flex flex-col gap-3 lg:gap-4">
              <Eyebrow>About</Eyebrow>
              <h2 className={`${h} text-[28px] lg:text-[44px] leading-normal lg:leading-[1.4]`}>
                安心・安全・自由な、<br />エリア密着のマッチング。
              </h2>
            </div>
            <p className="max-w-[460px] text-sm lg:text-base leading-loose text-gray-600">
              契約セラピストをWebで検索し、気になるセラピストへ直接コンタクト。<span className="hidden lg:inline">実店舗での即リアルマッチングも可能で、</span>施術の交渉もセラピストと直接行えます。
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-4 lg:gap-6">
            {features.map((f, i) => (
              <div key={f.title} className="bg-white rounded-[20px] lg:rounded-3xl px-6 py-7 lg:px-8 lg:py-10 flex flex-col gap-4 lg:gap-5">
                <div className="flex justify-between items-center">
                  <span className="font-serif text-[32px] lg:text-[40px] leading-none text-accent-500">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {f.icon}
                  </svg>
                </div>
                <h3 className={`${mincho.className} font-bold text-xl lg:text-2xl leading-normal`}>{f.title}</h3>
                <p className="text-sm lg:text-[15px] leading-[1.9] text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== ご利用の流れ ===== */}
      <section className="bg-foreground text-background px-5 sm:px-10 lg:px-20 py-18 lg:py-30">
        <div className="max-w-7xl mx-auto flex flex-col gap-9 lg:gap-16">
          <div className="flex flex-col gap-3 lg:gap-4 lg:items-center lg:text-center">
            <Eyebrow light>How to Use</Eyebrow>
            <h2 className={`${h} text-[28px] lg:text-[44px] leading-normal lg:leading-[1.4]`}>
              出会いまでは、3ステップ。
            </h2>
          </div>
          <ol className="grid lg:grid-cols-3 border-y border-white/15 lg:border-0">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="flex lg:flex-col gap-5 lg:gap-4.5 py-5.5 lg:py-0 lg:px-10 lg:first:pl-0 lg:last:pr-0 border-t first:border-t-0 lg:border-t-0 lg:border-r lg:last:border-r-0 border-white/15"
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

      {/* ===== CTA ===== */}
      <section className="relative overflow-hidden min-h-[520px] lg:min-h-[560px] flex items-center justify-center">
        <Image src="/images/banner-relax.jpg" alt="" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[rgba(30,24,19,0.66)]" />
        <div className="relative flex flex-col items-center text-center gap-5.5 lg:gap-7 text-background px-5 py-14 lg:p-20 w-full max-w-3xl">
          <span className="font-serif italic text-[17px] lg:text-xl text-accent-200">Find your therapist</span>
          <h2 className={`${h} text-[30px] lg:text-[52px] leading-normal lg:leading-[1.4]`}>
            まずは、<br className="lg:hidden" />セラピストを<br />探してみませんか。
          </h2>
          <p className="text-sm lg:text-[17px] leading-loose text-background/80">
            札幌市・近郊エリアのセラピストが登録中。<br />
            あなたにぴったりの一人が、きっと見つかります。
          </p>
          <Link
            href="/employees"
            className="self-stretch sm:self-auto mt-2 inline-flex items-center justify-center gap-3 px-11 py-[18px] lg:py-[22px] bg-accent-500 text-white rounded-full font-bold lg:text-lg hover:bg-accent-600 transition"
          >
            セラピストを探す
            <ArrowIcon />
          </Link>
        </div>
      </section>

      {/* ===== セラピスト募集 ===== */}
      <section className="px-5 sm:px-10 lg:px-20 py-18 lg:py-30">
        <div className="max-w-[1040px] mx-auto grid lg:grid-cols-2 bg-white border border-[#ece4d9] rounded-3xl lg:rounded-[32px] overflow-hidden shadow-[0_24px_56px_rgba(43,36,29,0.08)]">
          <div className="relative h-[220px] lg:h-auto lg:min-h-[440px]">
            <Image
              src="/images/banner-relax.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center gap-4 lg:gap-5 px-6 py-8 lg:p-14">
            <Eyebrow>For Therapists</Eyebrow>
            <h2 className={`${h} text-2xl lg:text-[34px] leading-normal`}>
              あなたの技術を、<br />ここで届けませんか。
            </h2>
            <p className="text-sm lg:text-[15px] leading-loose text-gray-600">
              プロフィールもメニューも料金も、あなた自身で。お客様とチャット・予約で直接つながれます。
            </p>
            <Link
              href="/recruit"
              className="lg:self-start mt-2 inline-flex items-center justify-center gap-3 whitespace-nowrap px-7 lg:px-[30px] py-4 border border-accent-500 text-accent-600 rounded-full font-bold hover:bg-accent-500 hover:text-white transition"
            >
              募集について詳しく見る
              <ArrowIcon size={16} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  )
}
