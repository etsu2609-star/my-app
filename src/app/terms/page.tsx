export default function TermsPage() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-2xl font-bold mb-2">利用規約</h1>
      <p className="text-sm text-gray-400 mb-12">
        最終更新日：2026年12月11日
      </p>

      <div className="flex flex-col gap-12 text-sm leading-relaxed">

        <Section title="第1条　総則">
          <p>
            本規約は、Therapist Link Many Backs（以下「本サービス」）の運営者（以下「運営」）が提供するセラピスト検索・マッチングプラットフォームの利用に関する条件を定めるものです。会員登録をもって、本規約に同意いただいたものとみなします。
          </p>
        </Section>

        <Section title="第2条　定義">
          <p className="text-gray-700">本規約において、次の用語は以下の意味で使用します。</p>
          <dl className="flex flex-col gap-3 p-4 bg-gray-50 rounded-xl text-gray-700">
            {[
              ['契約セラピスト', '運営と業務委託契約を結び、本サービスで活動するセラピスト'],
              ['フリーセラピスト', '運営と業務委託契約を結ばず、自身で本サービスに掲載して活動するセラピスト'],
              ['ユーザー', 'セラピストの施術を利用するために本サービスに登録したお客様'],
              ['会員', '契約セラピスト・フリーセラピスト・ユーザーの総称'],
            ].map(([term, desc]) => (
              <div key={term}>
                <dt className="font-medium">「{term}」</dt>
                <dd className="text-gray-600">{desc}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="第3条　会員制について">
          <p>本サービスは完全会員制です。ユーザーとして初めてご利用の際は、入会金および下記の会員情報のご登録をお願いいたします。</p>
          <div className="mt-4 p-4 bg-gray-50 rounded-xl">
            <p className="font-medium mb-2">【必須登録項目】</p>
            <ul className="flex flex-col gap-1 text-gray-600">
              {['電話番号', 'お名前', '年齢', 'ご職業', '主なご利用エリア'].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-gray-400 rounded-full shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section title="第4条　ご利用条件">
          <NumberedList
            items={[
              '18歳未満の方はご利用いただけません。',
              '当サービスでは医療法に基づく医療行為は一切提供しておりません。',
              '現在治療中の疾患・持病・施術をご遠慮いただきたい部位がございましたら、事前にセラピストへお申し付けください。',
              '強圧マッサージのご要望など一部の施術内容につきましては、セラピストの判断によりお断りする場合がございます。',
              'ご利用後の体調変化につきまして、本サービスは責任および返金対応を負いかねます。',
            ]}
          />
        </Section>

        <Section title="第5条　ご登録・ご利用をお断りする場合">
          <p className="mb-4 text-gray-700">
            社会秩序および本サービスのルールを遵守いただけない方のご登録・ご利用は固くお断りいたします。具体的には下記に該当する方が対象となります。
          </p>
          <div className="p-4 bg-gray-50 rounded-xl">
            <BulletList
              items={[
                '反社会的勢力（暴力団・暴力団関係者等）に該当する方、またはそれに準ずる言動・行動をされる方',
                '同業者、または同業他社の情報収集を目的とする方',
                'セラピストのスカウト・引き抜きを目的とする方',
                '性風俗的なサービスを求める方',
                '自慰行為をされる方',
                '泥酔状態の方',
                '刺青のある方',
                '薬物使用者',
              ]}
            />
          </div>
          <p className="mt-4 text-gray-700">
            上記のうち、反社会的勢力・同業者・スカウト目的でのご登録であることが判明した場合は、判明した時点で退会処分といたします。
          </p>
        </Section>

        <Section title="第6条　撮影・盗撮の禁止">
          <p className="text-gray-700">
            カメラ・スマートフォン等による撮影・盗撮は厳禁です。該当する行為が確認された場合は即時施術を中止し、退店をお願いいたします。事後に発覚した場合は会員資格を剥奪のうえ、然るべき対処を講じます。
          </p>
        </Section>

        <Section title="第7条　ご予約・キャンセルについて">
          <NumberedList
            items={[
              'セラピストは、自身の判断によりご予約をお断りする場合があります。',
              '契約セラピストのご予約をキャンセルされた場合、キャンセル料として予約料金の100％を申し受けます。',
              '契約セラピストのご予約を連絡なくキャンセル（無断キャンセル）された場合は、キャンセル料を申し受けるとともに、直ちに退会処分といたします。',
              'フリーセラピストのご予約のキャンセルにつきましては、各フリーセラピストが定める条件に従うものとします。',
            ]}
          />
        </Section>

        <Section title="第8条　フリーセラピストとユーザー間のトラブル">
          <p className="text-gray-700">
            フリーセラピストとユーザーとの間で生じたトラブル（施術内容・料金・キャンセル等を含みます）につきましては、当事者間で解決していただくものとし、本サービスは一切の責任を負いません。ただし、運営が必要と判断した場合は、当事者に対して警告または退会処分を行う場合があります。
          </p>
        </Section>

        <Section title="第9条　アカウントの停止・退会処分">
          <p className="text-gray-700">
            運営は、会員が本規約に違反した場合、またはその他運営が不適切と判断した場合、運営の裁量により、事前の通知なく当該会員のアカウントを停止し、または退会処分とすることができます。なお、停止・退会処分の理由についてはお答えいたしかねます。
          </p>
        </Section>

        <Section title="第10条　個人情報の取り扱い">
          <p className="text-gray-700">
            本サービスは、ご登録いただいた個人情報を、サービス提供・会員管理・連絡対応の目的にのみ使用します。法令に基づく場合を除き、第三者への提供は行いません。詳細はプライバシーポリシーをご確認ください。
          </p>
        </Section>

        <Section title="第11条　禁止事項">
          <p className="mb-4 text-gray-700">会員は以下の行為を行ってはなりません。</p>
          <BulletList
            items={[
              '虚偽の情報による会員登録',
              '他の会員への迷惑行為・ハラスメント',
              'セラピストへの不当な要求・強要',
              '本サービスを通じた営業・勧誘・スカウト活動',
              'サービスの運営を妨害する行為',
              '本規約に違反するその他の行為',
            ]}
          />
        </Section>

        <Section title="第12条　サービスの変更・停止">
          <p className="text-gray-700">
            本サービスは、システムメンテナンス・天災・その他やむを得ない事情により、予告なくサービスの全部または一部を変更・停止する場合があります。これにより生じた損害について、本サービスは責任を負いません。
          </p>
        </Section>

        <Section title="第13条　規約の変更">
          <p className="text-gray-700">
            本サービスは、必要に応じて本規約を変更することがあります。変更後の規約はサービス上に掲載した時点で効力を生じ、会員はその内容に同意したものとみなします。
          </p>
        </Section>

        <Section title="第14条　準拠法・管轄裁判所">
          <p className="text-gray-700">
            本規約は日本法に準拠します。本サービスに関する紛争については、札幌地方裁判所を第一審の専属的合意管轄裁判所とします。
          </p>
        </Section>

        <p className="text-gray-400 text-xs pt-4 border-t">
          Therapist Link 運営事務局
        </p>
      </div>
    </main>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-semibold text-base border-l-2 border-accent-500 pl-3">
        {title}
      </h2>
      {children}
    </section>
  )
}

function NumberedList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3 text-gray-700">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="shrink-0 text-gray-400">{i + 1}.</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2 text-gray-600">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <span className="w-1 h-1 bg-gray-400 rounded-full shrink-0 mt-2" />
          {item}
        </li>
      ))}
    </ul>
  )
}
