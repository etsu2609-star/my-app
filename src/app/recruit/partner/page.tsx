import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Shippori_Mincho, Zen_Kaku_Gothic_New } from 'next/font/google'
import ApplyForm from './_components/ApplyForm'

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
  title: '契約セラピスト募集（業務委託） | Therapist Link',
  description:
    'Therapist Link の運営と業務委託契約を結ぶ「契約セラピスト」を募集しています。集客・お客様のご紹介・送迎・研修まで運営がサポート。配信での活動もプロデュースします。',
}

const supports = [
  {
    title: 'お客様をご紹介',
    desc: '集客は運営におまかせ。あなたに合ったお客様をご紹介するので、施術に集中できます。',
    icon: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6" />
        <path d="M16 4.5a3.5 3.5 0 0 1 0 7" />
        <path d="M18 14c2 .8 3.5 2.9 3.5 6" />
      </>
    ),
  },
  {
    title: '送迎つき',
    desc: '施術先までの移動は運営が送迎します。移動の負担や不安を減らして働けます。',
    icon: (
      <>
        <path d="M3 13l2-6h14l2 6" />
        <rect x="2" y="13" width="20" height="5" rx="1.5" />
        <circle cx="7" cy="18" r="1.8" />
        <circle cx="17" cy="18" r="1.8" />
      </>
    ),
  },
  {
    title: '研修でしっかり準備',
    desc: '施術（セラピー）の技術と、配信のやり方の両方を研修でお伝えします。未経験からでも始められます。',
    icon: (
      <>
        <path d="M2 8l10-5 10 5-10 5z" />
        <path d="M6 10v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
      </>
    ),
  },
  {
    title: '配信で収益化・集客',
    desc: '配信活動は運営がプロデュース。配信での収益化や、ファンづくりからの集客を一緒に進めます。',
    icon: (
      <>
        <rect x="3" y="5" width="18" height="12" rx="2" />
        <path d="M10 9l5 2-5 2z" />
        <path d="M8 21h8" />
      </>
    ),
  },
]

const compareRows = [
  { label: '契約', free: 'なし（掲載プランに加入）', partner: '運営と業務委託契約' },
  { label: '集客', free: '自分で行う', partner: '運営がお客様をご紹介' },
  { label: '料金設定', free: '自分で自由に設定', partner: '運営の料金体系に沿う' },
  { label: '売上の受け取り', free: 'お客様から直接', partner: '運営が管理し、後日まとめてお支払い' },
  { label: '送迎・研修', free: 'なし', partner: 'あり' },
  { label: '配信', free: '—', partner: '希望者は運営がプロデュース' },
  { label: '掲載料', free: '月額プラン', partner: '—' },
]

const faqs = [
  {
    q: '配信はしないといけませんか？',
    a: 'いいえ、配信は任意です。施術のみで活動することもできます。配信をやってみたい方には、研修から収益化・集客まで運営がサポートします。',
  },
  {
    q: '未経験でも応募できますか？',
    a: 'はい。施術（セラピー）の研修を用意しているので、未経験の方もご応募いただけます。',
  },
  {
    q: '報酬はどのように受け取りますか？',
    a: '料金体系と売上は運営が管理し、後日まとめてお支払いします。実績に応じて報酬アップもあります。詳しい条件は面談でご説明します。',
  },
  {
    q: '予約を断ることはできますか？',
    a: 'はい。セラピストの判断で予約をお断りすることができます。',
  },
  {
    q: '雇用契約ですか？',
    a: '雇用ではなく業務委託契約です。働く日や時間は、ご自身の都合に合わせてご相談いただけます。',
  },
]

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <span className={`font-serif italic text-base sm:text-lg ${light ? 'text-accent-300' : 'text-accent-500'}`}>
      {children}
    </span>
  )
}

export default function PartnerRecruitPage() {
  const h = `${mincho.className} font-extrabold`

  return (
    <main className={`${gothic.className} flex flex-col text-foreground`}>

      {/* ===== ヒーロー ===== */}
      <section className="relative overflow-hidden min-h-[560px] lg:min-h-[640px] flex items-center">
        <Image
          src="/images/banner-relax.jpg"
          alt="アロマオイルやタオルが並ぶリラクゼーションのテーブル"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[rgba(30,24,19,0.62)]" />
        <div className="relative max-w-7xl mx-auto w-full px-5 sm:px-10 lg:px-20 py-16 flex flex-col gap-6 lg:gap-8 text-background">
          <div className="flex items-center gap-3">
            <span className="w-8 lg:w-10 h-px bg-accent-300" />
            <Eyebrow light>Partner Therapist</Eyebrow>
          </div>
          <h1 className={`${h} text-[30px] sm:text-5xl lg:text-[56px] leading-[1.4] tracking-[0.02em]`}>
            集客も、送迎も、<br />運営にまかせて。
          </h1>
          <p className="text-[15px] sm:text-lg leading-loose text-background/85 max-w-[560px]">
            Therapist Link の運営と業務委託契約を結ぶ「契約セラピスト」を募集しています。
            お客様のご紹介から送迎・研修まで運営がサポート。あなたは施術に集中できます。
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 pt-1">
            <a
              href="#apply"
              className="inline-flex items-center justify-center px-10 py-[18px] bg-accent-500 text-white rounded-full font-bold sm:text-[17px] hover:bg-accent-600 transition"
            >
              応募フォームへ
            </a>
            <a href="#compare" className="text-center py-3 underline underline-offset-8 decoration-1 hover:text-accent-200 transition">
              掲載のみとの違いを見る
            </a>
          </div>
        </div>
      </section>

      {/* ===== サポート内容 ===== */}
      <section className="bg-[#f3ece2] px-5 sm:px-10 lg:px-20 py-18 lg:py-28">
        <div className="max-w-7xl mx-auto flex flex-col gap-9 lg:gap-14">
          <div className="flex flex-col gap-3 lg:gap-4">
            <Eyebrow>Support</Eyebrow>
            <h2 className={`${h} text-[28px] lg:text-[44px] leading-normal lg:leading-[1.4]`}>
              契約セラピストの、<br />4つのサポート。
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {supports.map((s, i) => (
              <div key={s.title} className="bg-white rounded-[20px] lg:rounded-3xl px-6 py-7 lg:px-7 lg:py-9 flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <span className="font-serif text-[32px] leading-none text-accent-500">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    {s.icon}
                  </svg>
                </div>
                <h3 className={`${mincho.className} font-bold text-xl lg:text-[22px] leading-normal`}>{s.title}</h3>
                <p className="text-sm leading-[1.9] text-gray-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 配信・報酬 ===== */}
      <section className="px-5 sm:px-10 lg:px-20 py-18 lg:py-28">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-6 lg:gap-10">
          <div className="rounded-3xl bg-accent-50 p-7 lg:p-12 flex flex-col gap-4">
            <Eyebrow>Streaming</Eyebrow>
            <h2 className={`${h} text-2xl lg:text-[34px] leading-normal`}>配信は、やってもやらなくてもOK。</h2>
            <p className="text-sm lg:text-[15px] leading-loose text-gray-600">
              配信に挑戦したい方には、企画から収益化・集客まで運営がプロデュースします。
              配信のやり方は研修でお伝えするので、はじめてでも大丈夫。もちろん、施術だけで活動することもできます。
            </p>
          </div>
          <div className="rounded-3xl bg-foreground text-background p-7 lg:p-12 flex flex-col gap-4">
            <Eyebrow light>Reward</Eyebrow>
            <h2 className={`${h} text-2xl lg:text-[34px] leading-normal`}>売上管理は運営が。<br />報酬アップもあり。</h2>
            <p className="text-sm lg:text-[15px] leading-loose text-background/75">
              料金体系と売上は運営が管理し、報酬は後日まとめてお支払いします。
              お金のやり取りをお客様と直接する必要はありません。実績に応じて報酬アップがあります。
            </p>
          </div>
        </div>
      </section>

      {/* ===== 掲載のみとの違い ===== */}
      <section id="compare" className="bg-[#f3ece2] px-5 sm:px-10 lg:px-20 py-18 lg:py-28 scroll-mt-16">
        <div className="max-w-[880px] mx-auto flex flex-col gap-8 lg:gap-12">
          <div className="flex flex-col gap-3 lg:gap-4 lg:items-center lg:text-center">
            <Eyebrow>Compare</Eyebrow>
            <h2 className={`${h} text-[28px] lg:text-[40px] leading-normal lg:leading-[1.4]`}>
              2つの働き方から選べます。
            </h2>
            <p className="text-sm lg:text-[15px] leading-loose text-gray-600">
              自分で掲載して自由に活動する「フリーセラピスト」と、運営と契約する「契約セラピスト」。
            </p>
          </div>
          <div className="overflow-x-auto rounded-3xl bg-white border border-[#ece4d9]">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="border-b border-[#ece4d9]">
                  <th className="w-[28%]" />
                  <th className="py-5 px-4 font-bold text-gray-500">フリーセラピスト</th>
                  <th className="py-5 px-4 font-bold text-accent-700 bg-accent-50">契約セラピスト</th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.label} className="border-b last:border-b-0 border-[#ece4d9]">
                    <th className="py-4 px-5 text-left font-bold">{r.label}</th>
                    <td className="py-4 px-4 text-center text-gray-600">{r.free}</td>
                    <td className="py-4 px-4 text-center font-medium bg-accent-50/60">{r.partner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-center text-gray-600">
            自分で掲載して活動したい方は
            <Link href="/recruit" className="underline underline-offset-4 hover:text-accent-600">フリーセラピストの募集ページ</Link>
            へ。
          </p>
        </div>
      </section>

      {/* ===== よくある質問 ===== */}
      <section className="px-5 sm:px-10 lg:px-20 py-18 lg:py-28">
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

      {/* ===== 応募フォーム ===== */}
      <section id="apply" className="bg-[#f3ece2] px-5 sm:px-10 lg:px-20 py-18 lg:py-28 scroll-mt-16">
        <div className="max-w-[760px] mx-auto flex flex-col gap-8 lg:gap-12">
          <div className="flex flex-col gap-3 lg:gap-4 items-center text-center">
            <Eyebrow>Entry</Eyebrow>
            <h2 className={`${h} text-[28px] lg:text-[40px] leading-normal lg:leading-[1.4]`}>応募フォーム</h2>
            <p className="text-sm lg:text-[15px] leading-loose text-gray-600">
              ご応募後、担当者からご連絡し、面談で詳しい条件をご説明します。
              <br className="hidden sm:inline" />
              18歳未満の方はご応募いただけません。
            </p>
          </div>
          <ApplyForm />
        </div>
      </section>

    </main>
  )
}
