import { test, expect, type Page } from '@playwright/test'
const choices = {
  on: '上面',
  under: '下面',
  'to the left of': '左边',
  'to the right of': '右边',
} as const
async function complete(page: Page, missFirst: boolean) {
  const seen = new Set<string>()
  for (let i = 0; i < 4; i++) {
    const sentence = await page.locator('h2').innerText()
    const target = Object.entries(choices).find(
      ([word]) => sentence === `Put the suitcase ${word} the bench.`,
    )
    if (!target) throw Error(sentence)
    seen.add(sentence)
    const button = (label: string) => page.getByRole('button', { name: '放到长椅' + label })
    const next = page.getByRole('button', { name: i === 3 ? '查看结果' : '下一题' })
    await expect(next).toBeDisabled()
    if (i === 0 && missFirst) {
      await button(target[1] === '上面' ? '下面' : '上面').click()
      await expect(page.getByRole('status')).toContainText('再试一次')
      await expect(next).toBeDisabled()
    }
    await button(target[1]).press('Enter')
    await expect(page.getByRole('status')).toContainText('位置正确')
    await expect(button(target[1])).toBeDisabled()
    await next.click()
  }
  expect(seen.size).toBe(4)
}
for (const width of [320, 390, 768, 1440]) {
  test(`V03 + V04 · ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 })
    if (width === 320) await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    const noOverflow = async () =>
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      )
    await noOverflow()
    for (const word of Object.keys(choices)) {
      await page.getByRole('button', { name: new RegExp('^' + word) }).click()
      await expect(page.locator('h2')).toHaveText(`The ball is ${word} the desk.`)
    }
    await page.getByRole('button', { name: '中文释义' }).click()
    await expect(page.getByText('在上面', { exact: true })).toBeHidden()
    await page.getByText('换个场景练一练').click()
    await noOverflow()
    for (const anchor of await page.getByRole('button', { name: /放到长椅/ }).all()) {
      const rect = await anchor.boundingBox()
      expect(rect?.width).toBeGreaterThanOrEqual(44)
      expect(rect?.height).toBeGreaterThanOrEqual(44)
    }
    await complete(page, true)
    await expect(page.getByText('3 / 4', { exact: true })).toBeVisible()
    await page.getByText('再练一轮').click()
    await complete(page, false)
    await expect(page.getByText('4 / 4', { exact: true })).toBeVisible()
    await page.getByText('返回书房').click()
    await expect(page.getByText('球在哪里？')).toBeVisible()
  })
}
