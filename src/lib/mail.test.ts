import { describe, expect, it } from 'vitest'
import { buildAppointmentConfirmedHtml, escapeHtml } from './mail'

describe('escapeHtml', () => {
  it('HTMLの特殊文字をエスケープする', () => {
    expect(escapeHtml(`<a href="x">'&'</a>`)).toBe('&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;')
  })
})

describe('buildAppointmentConfirmedHtml', () => {
  const html = buildAppointmentConfirmedHtml({
    employeeName: '<b>山田</b>',
    userName: '<script>alert(1)</script>',
    startsAt: '2026-12-12T01:00:00Z',
    endsAt: '2026-12-12T01:30:00Z',
    note: '<img src=x onerror=alert(1)>\n2行目',
  })

  it('名前・備考をそのままHTMLとして埋め込まない', () => {
    expect(html).not.toContain('<script>')
    expect(html).not.toContain('<img')
    expect(html).not.toContain('<b>山田')
    expect(html).toContain('&lt;script&gt;')
  })

  it('日時を日本時間で表示し、備考の改行を<br>にする', () => {
    expect(html).toContain('10:00 〜 10:30')
    expect(html).toContain('<br>2行目')
  })
})
