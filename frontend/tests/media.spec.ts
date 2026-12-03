import { test, expect } from "@playwright/test"

test("media demos play real local video and audio and fit mobile", async ({
  page,
}) => {
  const errors: string[] = []
  page.on("pageerror", (error) => errors.push(error.message))
  await page.goto("/components/media-player")
  const video = page.locator("video")
  await expect
    .poll(() => video.evaluate((el: HTMLVideoElement) => el.readyState))
    .toBeGreaterThan(0)
  const player = page.locator('[data-slot="media-player"]').first()
  await player.locator('[data-slot="media-player-play-button"]').click()
  await expect
    .poll(() => video.evaluate((el: HTMLVideoElement) => el.currentTime))
    .toBeGreaterThan(0)
  await player.locator('[data-slot="media-player-play-button"]').click()
  await expect
    .poll(() => video.evaluate((el: HTMLVideoElement) => el.paused))
    .toBe(true)
  const audio = page.locator("audio")
  await player.getByRole("button", { name: "1x", exact: true }).click()
  await page.getByRole("menuitem", { name: "1.5x", exact: true }).click()
  await expect
    .poll(() => video.evaluate((el: HTMLVideoElement) => el.playbackRate))
    .toBe(1.5)
  await page
    .locator('[data-slot="media-player"]')
    .nth(1)
    .locator('[data-slot="media-player-play-button"]')
    .click()
  await expect
    .poll(() => audio.evaluate((el: HTMLAudioElement) => el.currentTime))
    .toBeGreaterThan(0)
  await page
    .locator('[data-slot="media-player"]')
    .nth(1)
    .locator('[data-slot="media-player-play-button"]')
    .click()
  await page.getByRole("button", { name: "深色", exact: true }).click()
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.screenshot({
    path: "test-results/media-desktop.png",
    fullPage: true,
  })
  await page.setViewportSize({ width: 390, height: 844 })
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBeTruthy()
  await page.screenshot({
    path: "test-results/media-mobile.png",
    fullPage: true,
  })
  expect(errors).toEqual([])
})

test("carousels navigate with buttons and keyboard and load local images", async ({
  page,
}) => {
  await page.goto("/components/carousel")
  const cards = page.getByRole("region", { name: "風景卡片輪播" })
  await expect(cards.getByRole("button", { name: "上一張" })).toBeDisabled()
  await cards.getByRole("button", { name: "下一張" }).click()
  await expect(cards.getByRole("button", { name: "下一張" })).toBeDisabled()
  await cards.getByRole("button", { name: "上一張" }).focus()
  await page.keyboard.press("ArrowLeft")
  await expect(cards.getByRole("button", { name: "上一張" })).toBeDisabled()
  for (const img of await page.locator("[data-slot=carousel] img").all()) {
    await expect
      .poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth))
      .toBeGreaterThan(0)
  }
  await page.screenshot({
    path: "test-results/carousel-desktop.png",
    fullPage: true,
  })
  await page.setViewportSize({ width: 390, height: 844 })
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBeTruthy()
  await cards.getByRole("button", { name: "下一張" }).click()
  await expect(cards.getByRole("button", { name: "上一張" })).toBeEnabled()
  await page.screenshot({
    path: "test-results/carousel-mobile.png",
    fullPage: true,
  })
})
