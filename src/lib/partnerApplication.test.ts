import { describe, expect, it } from 'vitest'
import { validatePartnerApplication } from './partnerApplication'
import { buildPartnerApplicationHtml } from './mail'

const valid = {
  name: '山田 花子',
  age: '25',
  email: 'test@example.com',
  phone: '090-1234-5678',
  area: '札幌市中央区',
  experience: '3年',
  streaming: 'maybe',
  message: '',
  agree: true,
}

describe('validatePartnerApplication', () => {
  it('正しい入力を受け付ける', () => {
    const r = validatePartnerApplication(valid)
    expect(r.ok).toBe(true)
    if (r.ok) expect(r.value.age).toBe(25)
  })

  it('18歳未満は受け付けない', () => {
    expect(validatePartnerApplication({ ...valid, age: '17' })).toEqual({
      ok: false,
      reason: '18歳未満の方はご応募いただけません',
    })
  })

  it('規約に同意していないと受け付けない', () => {
    expect(validatePartnerApplication({ ...valid, agree: false }).ok).toBe(false)
  })

  it('不正なメール・電話・配信選択を受け付けない', () => {
    expect(validatePartnerApplication({ ...valid, email: 'abc' }).ok).toBe(false)
    expect(validatePartnerApplication({ ...valid, phone: 'abc' }).ok).toBe(false)
    expect(validatePartnerApplication({ ...valid, streaming: 'other' }).ok).toBe(false)
  })

  it('body が null でも例外にならない', () => {
    expect(validatePartnerApplication(null).ok).toBe(false)
  })
})

describe('buildPartnerApplicationHtml', () => {
  it('入力値をエスケープして埋め込む', () => {
    const r = validatePartnerApplication({ ...valid, name: '<script>x</script>', message: '<img>\n2行目' })
    if (!r.ok) throw new Error(r.reason)
    const html = buildPartnerApplicationHtml(r.value)
    expect(html).not.toContain('<script>')
    expect(html).not.toContain('<img>')
    expect(html).toContain('<br>2行目')
    expect(html).toContain('興味はあるが未定')
  })
})
