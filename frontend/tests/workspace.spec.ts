import { test, expect } from "@playwright/test"
test("navigation, themes and responsive menu", async ({ page }) => {
  await page.goto("/dashboard")
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "工作總覽"
  )
  await page.getByRole("button", { name: "深色", exact: true }).click()
  await expect(page.locator("html")).toHaveClass(/dark/)
  await page.reload()
  await expect(page.locator("html")).toHaveClass(/dark/)
  await page.getByRole("button", { name: "收合側邊欄" }).click()
  await expect(page.getByRole("button", { name: "展開側邊欄" })).toBeVisible()
  await page.setViewportSize({ width: 390, height: 844 })
  await page.getByRole("button", { name: "開啟導覽選單" }).click()
  const dialog = page.getByRole("dialog")
  await expect(dialog).toBeVisible()
  await dialog.getByRole("button", { name: "系統管理" }).click()
  await dialog.getByRole("link", { name: "字典檔設定" }).click()
  await expect(dialog).not.toBeVisible()
  await expect(
    page.getByRole("heading", { name: "字典檔設定", exact: true })
  ).toBeVisible()
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth
    )
  ).toBeTruthy()
})
test("JSON dictionary validation, persistence, immutable key and deletion", async ({
  page,
}) => {
  await page.goto("/dictionaries")
  await page.getByLabel("鍵值", { exact: false }).fill("test_settings")
  await page.getByLabel("分類", { exact: true }).fill("測試分類")
  await page.getByLabel("說明", { exact: true }).fill("測試設定")
  await page.getByLabel("JSON 內容").fill("{invalid}")
  await page.getByRole("button", { name: "儲存設定" }).click()
  await expect(page.locator("main").getByRole("alert")).toContainText(
    "有效 JSON"
  )
  await page.getByLabel("JSON 內容").fill('{"enabled":true}')
  await page.getByRole("button", { name: "格式化 JSON" }).click()
  await page.getByRole("button", { name: "儲存設定" }).click()
  await expect(page.getByLabel("鍵值", { exact: false })).toBeDisabled()
  await page.reload()
  await page.getByRole("button", { name: /測試設定 test_settings/ }).click()
  await expect(page.getByLabel("JSON 內容")).toHaveValue(/"enabled": true/)
  await page.getByLabel("說明", { exact: true }).fill("更新設定")
  await page.getByRole("button", { name: "儲存設定" }).click()
  await page.getByRole("button", { name: "新增設定", exact: true }).click()
  await page.getByLabel("鍵值", { exact: false }).fill("test_settings")
  await page.getByLabel("分類", { exact: true }).fill("測試分類")
  await page.getByLabel("說明", { exact: true }).fill("重複設定")
  await page.getByLabel("JSON 內容").fill("[]")
  await page.getByRole("button", { name: "儲存設定" }).click()
  await expect(page.locator("main").getByRole("alert")).toContainText(
    "鍵值已存在"
  )
  await page.getByRole("button", { name: /更新設定 test_settings/ }).click()
  await page.getByRole("button", { name: "捨棄變更" }).click()
  await page.getByRole("button", { name: "刪除此設定" }).click()
  await page.getByRole("button", { name: "確認刪除" }).click()
  await expect(
    page.getByRole("button", { name: /更新設定 test_settings/ })
  ).not.toBeVisible()
})
test("error boundary retries, 404 and loading preview", async ({ page }) => {
  await page.goto("/states")
  await page.getByRole("button", { name: "測試錯誤復原" }).click()
  await expect(
    page.getByRole("heading", { name: "系統暫時出了點狀況" })
  ).toBeVisible()
  await page.getByRole("button", { name: "重新嘗試" }).click()
  await expect(page.getByRole("button", { name: "測試錯誤復原" })).toBeVisible()
  await page.goto("/states/loading")
  await expect(page.getByRole("status", { name: "頁面載入中" })).toBeVisible()
  const response = await page.goto("/this-page-does-not-exist")
  expect(response?.status()).toBe(404)
  await expect(
    page.getByRole("heading", { name: "這個頁面不在這裡" })
  ).toBeVisible()
})
test("metadata, manifest, icons and offline fallback", async ({
  page,
  context,
  request,
}) => {
  await page.goto("/dashboard")
  await expect(page).toHaveTitle("工作總覽 · Admin Studio")
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/
  )
  const manifest = await (await request.get("/manifest.webmanifest")).json()
  expect(manifest.display).toBe("standalone")
  for (const icon of manifest.icons)
    expect((await request.get(icon.src)).ok()).toBeTruthy()
  expect((await request.get("/robots.txt")).status()).toBe(200)
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready
    if (!navigator.serviceWorker.controller)
      await new Promise<void>((resolve) =>
        navigator.serviceWorker.addEventListener(
          "controllerchange",
          () => resolve(),
          { once: true }
        )
      )
  })
  await context.setOffline(true)
  await page.goto("/dashboard")
  await expect(
    page.getByRole("heading", { name: "目前無法連線" })
  ).toBeVisible()
  await context.setOffline(false)
  await page.getByRole("link", { name: "重新連線" }).click()
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "工作總覽"
  )
})

test("consistent content width and readable dark-theme previews", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  let expectedWidth = 0
  for (const path of [
    "/dashboard",
    "/dictionaries",
    "/settings",
    "/states",
    "/users",
  ]) {
    await page.goto(path)
    const box = await page.locator("#main-content").boundingBox()
    expect(box).not.toBeNull()
    if (!expectedWidth) expectedWidth = box!.width
    expect(box!.width).toBe(expectedWidth)
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth
      )
    ).toBeTruthy()
  }
  await page.goto("/dashboard")
  await page.getByRole("button", { name: "深色", exact: true }).click()
  await page.waitForTimeout(5000) // Let the native chart entrance animation finish for visual review.
  await page.screenshot({
    path: "test-results/dashboard-dark.png",
    fullPage: true,
  })
  await page.goto("/dictionaries")
  await page.getByRole("button", { name: /網站基本資訊 site_settings/ }).click()
  await page.screenshot({
    path: "test-results/dictionaries-dark.png",
    fullPage: true,
  })
  await page.getByRole("button", { name: "淺色", exact: true }).click()
  await page.screenshot({
    path: "test-results/dictionaries-light.png",
    fullPage: true,
  })
  await page.emulateMedia({ reducedMotion: "reduce" })
  expect(
    await page
      .locator('[data-slot="sidebar-container"]')
      .evaluate((element) => getComputedStyle(element).transitionProperty)
  ).toBe("none")
})

test("account templates validate without sending credentials", async ({
  page,
}) => {
  const writes: string[] = []
  page.on("request", (request) => {
    if (request.method() === "POST") writes.push(request.url())
  })
  await page.goto("/register")
  await page.getByLabel("姓名", { exact: true }).fill("測試使用者")
  await page.getByLabel("電子郵件", { exact: true }).fill("demo@example.com")
  await page.getByLabel("密碼", { exact: true }).fill("example123")
  await page.getByLabel("確認密碼", { exact: true }).fill("different123")
  await page.getByRole("button", { name: "建立帳號", exact: true }).click()
  await expect(page.locator("main").getByRole("alert")).toContainText(
    "密碼不一致"
  )
  await page.getByLabel("確認密碼", { exact: true }).fill("example123")
  await page.getByRole("button", { name: "建立帳號", exact: true }).click()
  await expect(page.getByRole("status")).toContainText("尚未建立帳號")
  await page.goto("/login")
  await page.getByLabel("電子郵件", { exact: true }).fill("demo@example.com")
  await page.getByLabel("密碼", { exact: true }).fill("example123")
  await page.getByRole("button", { name: "登入", exact: true }).click()
  await expect(page.getByRole("status")).toContainText("尚未建立帳號或登入")
  await page.getByRole("link", { name: "忘記密碼？" }).click()
  await expect(
    page.getByRole("heading", { name: "忘記密碼", exact: true })
  ).toBeVisible()
  await page.getByLabel("電子郵件", { exact: true }).fill("demo@example.com")
  await page.getByRole("button", { name: "傳送重設連結" }).click()
  await expect(page.getByRole("status")).toContainText("尚未寄送")
  expect(writes).toEqual([])
})

test("component examples have working filters, pagination and controls", async ({
  page,
}) => {
  await page.goto("/components/tables")
  await expect(page.getByRole("table")).toBeVisible()
  await page.getByRole("link", { name: "下一頁" }).click()
  await expect(
    page.getByRole("cell", { name: "TASK-006", exact: true })
  ).toBeVisible()
  await page.getByLabel("搜尋作業").fill("網站")
  await expect(
    page.getByRole("cell", { name: "TASK-001", exact: true })
  ).toBeVisible()
  await expect(page.getByRole("link", { name: "下一頁" })).toHaveAttribute(
    "aria-disabled",
    "true"
  )
  await page.getByLabel("搜尋作業").fill("no-match")
  await expect(
    page.getByRole("cell", { name: "沒有符合條件的作業。" })
  ).toBeVisible()
  await page.getByLabel("搜尋作業").fill("")
  await page.getByRole("button", { name: "編號" }).click()
  await expect(page.locator("tbody tr").first()).toContainText("TASK-008")
  await page.getByRole("link", { name: "圖表", exact: true }).click()
  await expect(page.locator('[data-slot="chart"]')).toHaveCount(7)
  await expect(page.locator(".recharts-surface").first()).toBeVisible()
  await page.getByRole("link", { name: "表單與元件", exact: true }).click()
  await page.getByLabel("顯示名稱").fill("")
  await page.getByRole("button", { name: "儲存變更" }).click()
  await expect(page.locator("main").getByRole("alert")).toContainText(
    "顯示名稱"
  )
  await page.getByLabel("顯示名稱").fill("範例")
  await page.getByLabel("電子郵件").fill("example@example.com")
  await page.getByRole("button", { name: "儲存變更" }).click()
  await expect(
    page.getByText("個人資料已儲存於本機。", { exact: true })
  ).toBeVisible()
  await page.getByRole("tab", { name: "提示與互動" }).click()
  await page.getByRole("button", { name: "開啟對話框" }).click()
  await expect(page.getByRole("dialog", { name: "操作確認範例" })).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(
    page.getByRole("dialog", { name: "操作確認範例" })
  ).not.toBeVisible()
  await page.getByRole("button", { name: "是否支援深色模式？" }).click()
  await expect(
    page.getByText("所有範例共用主題變數", { exact: false })
  ).toBeVisible()
})

test("secondary navigation and mobile examples use standard controls", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  for (const path of [
    "/dashboard",
    "/states/500",
    "/components/charts",
    "/components/tables",
    "/components/forms",
    "/login",
    "/register",
    "/forgot-password",
  ]) {
    await page.goto(path)
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth
      ),
      path
    ).toBeTruthy()
  }
  await page.goto("/states/500")
  const back = page.getByRole("link", { name: "返回頁面狀態" })
  await expect(back).toHaveAttribute("data-slot", "button")
  await expect(back).not.toHaveClass(/text-primary/)
  await page.screenshot({
    path: "test-results/state-mobile.png",
    fullPage: true,
  })
  await page.goto("/login")
  await page.screenshot({
    path: "test-results/login-mobile.png",
    fullPage: true,
  })
})
