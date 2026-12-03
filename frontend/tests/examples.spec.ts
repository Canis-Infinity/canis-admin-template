import { test, expect } from "@playwright/test"
test("data table filters, selection, columns, page size and official pagination", async ({
  page,
}) => {
  await page.goto("/components/data-table")
  const selectAll = page.getByRole("checkbox", { name: "選取本頁全部" })
  await expect(selectAll).toHaveAttribute("aria-checked", "false")
  await page
    .getByRole("checkbox", { name: "選取 TASK-001", exact: true })
    .check()
  await page
    .getByRole("checkbox", { name: "選取 TASK-002", exact: true })
    .check()
  await expect(selectAll).toHaveAttribute("aria-checked", "mixed")
  await expect(selectAll.locator(".lucide-minus")).toBeVisible()
  await expect(selectAll.locator(".lucide-check")).toBeHidden()
  await selectAll.click()
  await expect(selectAll).toHaveAttribute("aria-checked", "true")
  await expect(selectAll.locator(".lucide-check")).toBeVisible()
  await expect(selectAll.locator(".lucide-minus")).toBeHidden()
  await selectAll.click()
  await expect(selectAll).toHaveAttribute("aria-checked", "false")
  await expect(page.getByRole("status")).toContainText("已選取 0 筆")
  await selectAll.check()
  await expect(page.getByRole("status")).toContainText("已選取 5 筆")
  await page.getByRole("link", { name: "第 2 頁", exact: true }).click()
  await expect(
    page.getByRole("cell", { name: "TASK-006", exact: true })
  ).toBeVisible()
  await page.getByRole("button", { name: "顯示欄位" }).click()
  await page.getByRole("menuitemcheckbox", { name: "負責人" }).click()
  await page.keyboard.press("Escape")
  await expect(
    page.getByRole("columnheader", { name: "負責人" })
  ).not.toBeVisible()
  await page.getByLabel("搜尋作業名稱").fill("網站")
  await expect(page.locator("tbody tr")).toHaveCount(5)
  await expect(page.getByRole("status")).toContainText("共 8 筆")
  await page.getByRole("combobox", { name: "狀態篩選" }).click()
  await page.getByRole("option", { name: "已完成", exact: true }).click()
  await expect(
    page.getByRole("cell", { name: "沒有符合條件的資料。" })
  ).toBeVisible()
  await page.getByRole("button", { name: "清除篩選" }).click()
  await page.getByRole("combobox", { name: "每頁筆數" }).click()
  await page.getByRole("option", { name: "每頁 10 筆" }).click()
  await expect(page.locator("tbody tr")).toHaveCount(10)
  await page.getByRole("button", { name: "TASK-001 操作" }).click()
  await page.getByRole("menuitem", { name: "查看明細" }).click()
  await expect(page.getByRole("dialog")).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(page.locator('[data-slot="pagination"]')).toBeVisible()
})
test("data grid renders, scrolls and edits without stale virtual rows", async ({
  page,
}) => {
  const errors: string[] = []
  page.on("pageerror", (e) => errors.push(e.message))
  await page.goto("/components/data-grid")
  const grid = page.getByRole("grid", { name: "可編輯示範資料" })
  await expect(grid).toBeVisible()
  await expect(grid.getByText("ITEM-001", { exact: true })).toBeVisible()
  await grid
    .locator('[data-row-id="ITEM-001"][data-column-id="name"]')
    .dblclick()
  const editor = grid.getByRole("textbox")
  await editor.fill("更新的示範項目")
  await editor.press("Enter")
  await expect(grid.getByText("更新的示範項目", { exact: true })).toBeVisible()
  await page.getByRole("button", { name: "復原編輯" }).click()
  await expect(grid.getByText("示範項目 1", { exact: true })).toBeVisible()
  await grid.evaluate((e) => {
    e.scrollTop = e.scrollHeight
  })
  await expect(grid.getByText("ITEM-300", { exact: true })).toBeVisible()
  expect(
    await grid.locator('[data-slot="data-grid-row"]').count()
  ).toBeLessThan(100)
  await grid.evaluate((e) => {
    e.scrollTop = 0
  })
  await expect(grid.getByText("ITEM-001", { exact: true })).toBeVisible()
  expect(errors).toEqual([])
})
test("gallery inputs and overlay examples are interactive", async ({
  page,
}) => {
  await page.goto("/components/gallery")
  await page.getByRole("button", { name: "完成一項" }).click()
  await expect(page.getByRole("progressbar")).toHaveAttribute(
    "aria-valuenow",
    "66"
  )
  await page.goto("/components/inputs")
  await page.getByRole("combobox", { name: "所屬部門" }).fill("資訊")
  await page.getByRole("option", { name: "資訊服務" }).click()
  await page.getByPlaceholder("輸入標籤…").fill("測試")
  await page.getByPlaceholder("輸入標籤…").press("Enter")
  await expect(page.getByText("測試", { exact: true })).toBeVisible()
  await page.getByRole("textbox", { name: "六位數驗證碼" }).fill("123456")
  await expect(page.getByRole("status")).toContainText("已輸入 6 位數")
  await page.locator("input[type=file]").setInputFiles({
    name: "sample.png",
    mimeType: "image/png",
    buffer: Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRZkAAAAASUVORK5CYII=",
      "base64"
    ),
  })
  await expect(page.getByText("sample.png", { exact: true })).toBeVisible()
  await expect(page.getByRole("img", { name: "sample.png" })).toBeVisible()
  await page.getByRole("button", { name: "移除 sample.png" }).click()
  await expect(page.getByText("sample.png", { exact: true })).not.toBeVisible()
  await page.goto("/components/feedback")
  await page.getByRole("button", { name: "開啟詳細資料" }).click()
  await expect(page.getByRole("dialog")).toBeVisible()
  await page.keyboard.press("Escape")
  await page.getByRole("link", { name: "第 12 頁", exact: true }).click()
  await expect(page.getByRole("status")).toContainText("目前第 12 頁")
  await expect(page.getByRole("link", { name: "下一頁" })).toHaveAttribute(
    "aria-disabled",
    "true"
  )
})
test("expanded examples remain within mobile width", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  for (const route of [
    "gallery",
    "data-table",
    "data-grid",
    "inputs",
    "feedback",
  ]) {
    await page.goto(`/components/${route}`)
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible()
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth
      ),
      route
    ).toBeTruthy()
  }
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto("/components/gallery")
  await page.getByRole("button", { name: "深色", exact: true }).click()
  await page.screenshot({
    path: "test-results/gallery-dark.png",
    fullPage: true,
  })
  await page.goto("/components/data-table")
  await page.screenshot({
    path: "test-results/data-table-dark.png",
    fullPage: true,
  })
})

test("official chart examples render all seven chart types", async ({
  page,
}) => {
  const errors: string[] = []
  page.on("pageerror", (error) => errors.push(error.message))
  await page.goto("/components/charts")
  for (const title of [
    "圓餅圖",
    "甜甜圈圖",
    "雷達圖",
    "放射狀長條圖",
    "折線圖",
  ])
    await expect(page.getByText(title, { exact: true })).toBeVisible()
  await expect(
    page.locator('[data-slot="chart"] svg.recharts-surface')
  ).toHaveCount(7)
  await expect(page.locator(".recharts-pie-sector").first()).toBeVisible()
  await page.locator(".recharts-pie-sector").first().hover()
  await expect(
    page
      .locator(".recharts-tooltip-wrapper")
      .filter({ hasText: "Chrome" })
      .first()
  ).toBeVisible()
  await page.getByRole("button", { name: "深色", exact: true }).click()
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.screenshot({
    path: "test-results/charts-expanded-dark.png",
    fullPage: true,
  })
  await page.setViewportSize({ width: 390, height: 844 })
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBeTruthy()
  expect(errors).toEqual([])
})

test("QR code stays square and aligned; Drawer opens and closes on mobile", async ({
  page,
}) => {
  await page.goto("/components/gallery")
  const qr = page.getByRole("img", { name: "shadcn 官方文件 QR Code" })
  await expect(qr.locator("svg")).toBeVisible()
  const bounds = await qr.evaluate((element) => {
    const outer = element.getBoundingClientRect()
    const inner = element.querySelector("svg")!.getBoundingClientRect()
    return {
      width: inner.width,
      height: inner.height,
      x: inner.x - outer.x,
      y: inner.y - outer.y,
      outerWidth: outer.width,
      outerHeight: outer.height,
    }
  })
  expect(bounds).toEqual({
    width: 160,
    height: 160,
    x: 0,
    y: 0,
    outerWidth: 160,
    outerHeight: 160,
  })
  await page.screenshot({ path: "test-results/qr-aligned.png", fullPage: true })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("/components/feedback")
  const trigger = page.getByRole("button", { name: "開啟 Drawer" })
  await trigger.click()
  const drawer = page.getByRole("dialog", { name: "本週作業摘要" })
  await expect(drawer).toBeVisible()
  await expect(
    drawer.getByText("已完成 16 件作業，另有 32 件待處理。")
  ).toBeVisible()
  await page.screenshot({
    path: "test-results/drawer-mobile.png",
    fullPage: true,
  })
  await drawer.getByRole("button", { name: "關閉抽屜" }).click()
  await expect(drawer).toBeHidden()
  await expect(trigger).toBeFocused()
  await trigger.click()
  await page.keyboard.press("Escape")
  await expect(drawer).toBeHidden()
})

test("user mock data filters and paginates; permissions remain a local demo", async ({
  page,
}) => {
  await page.goto("/users")
  await page.screenshot({ path: "test-results/users-demo.png", fullPage: true })
  await expect(page.getByRole("status")).toHaveText("共 12 位成員")
  await page.getByRole("link", { name: "第 2 頁", exact: true }).click()
  await expect(page.getByText("黃雅婷", { exact: true })).toBeVisible()
  await page.getByLabel("搜尋使用者").fill("member12@example.com")
  await expect(page.getByText("鄭詠心", { exact: true })).toBeVisible()
  await page.getByLabel("搜尋使用者").fill("不存在的使用者")
  await expect(page.getByText("沒有符合條件的使用者。")).toBeVisible()
  await page.goto("/permissions")
  await expect(page.getByRole("checkbox")).toHaveCount(0)
  await page.screenshot({
    path: "test-results/permissions-demo.png",
    fullPage: true,
  })
  await page
    .getByRole("button", { name: "編輯 專案編輯者", exact: true })
    .click()
  const dialog = page.getByRole("dialog", { name: "編輯角色" })
  const editableAll = dialog.getByRole("checkbox", {
    name: "全部權限",
    exact: true,
  })
  await expect(editableAll).toHaveAttribute("aria-checked", "mixed")
  await expect(editableAll.locator(".lucide-minus")).toBeVisible()
  await editableAll.click()
  await dialog.getByRole("button", { name: "儲存角色" }).click()
  await page.reload()
  await page
    .getByRole("button", { name: "編輯 專案編輯者", exact: true })
    .click()
  await expect(editableAll).toHaveAttribute("aria-checked", "true")
  await dialog
    .getByRole("checkbox", { name: "使用者：檢視", exact: true })
    .uncheck()
  await dialog.getByRole("button", { name: "取消", exact: true }).click()
  await page
    .getByRole("button", { name: "檢視 專案編輯者", exact: true })
    .click()
  const details = page.getByRole("dialog", { name: "專案編輯者", exact: true })
  await expect(details.getByText("20 項權限")).toBeVisible()
  await expect(details.getByRole("checkbox")).toHaveCount(0)
  await details.getByRole("button", { name: "關閉", exact: true }).click()
  await page
    .getByRole("button", { name: "檢視 唯讀檢視者", exact: true })
    .click()
  await expect(
    page.getByRole("dialog").getByLabel("使用者：檢視", { exact: true })
  ).toBeVisible()
  await page.setViewportSize({ width: 390, height: 844 })
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBeTruthy()
})
