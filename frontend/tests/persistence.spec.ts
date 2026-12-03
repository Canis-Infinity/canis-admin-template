import { test, expect } from "@playwright/test"

test("role CRUD, member assignment and effective permissions stay consistent across pages and tabs", async ({
  page,
  context,
}) => {
  await page.goto("/permissions")
  await page.getByRole("button", { name: "新增角色", exact: true }).click()
  let dialog = page.getByRole("dialog", { name: "新增角色" })
  await dialog.getByRole("button", { name: "儲存角色" }).click()
  await expect(dialog.getByText("請輸入角色名稱")).toBeVisible()
  await dialog.getByLabel("角色名稱").fill("專案編輯者")
  await dialog.getByRole("button", { name: "儲存角色" }).click()
  await expect(dialog.getByText("角色名稱已存在。")).toBeVisible()
  await dialog.getByLabel("角色名稱").fill("稽核專員")
  await dialog.getByLabel("角色說明").fill("查看使用者與報表")
  await dialog
    .getByRole("checkbox", { name: "使用者：檢視", exact: true })
    .check()
  await dialog
    .getByRole("checkbox", { name: "報表：檢視", exact: true })
    .check()
  await dialog.getByRole("button", { name: "儲存角色" }).click()
  await page.reload()
  await expect(
    page.getByRole("button", { name: "編輯 稽核專員", exact: true })
  ).toBeVisible()
  await page.goto("/users")
  await page.getByRole("button", { name: "編輯 李佳蓉", exact: true }).click()
  dialog = page.getByRole("dialog", { name: "編輯使用者" })
  await dialog
    .getByRole("checkbox", { name: "專案編輯者", exact: true })
    .uncheck()
  await dialog.getByRole("checkbox", { name: "稽核專員", exact: true }).check()
  await dialog.getByRole("button", { name: "儲存變更", exact: true }).click()
  await page.reload()
  await page.getByRole("button", { name: "檢視 李佳蓉", exact: true }).click()
  await expect(
    page.getByRole("dialog").getByLabel("使用者：檢視", { exact: true })
  ).toBeVisible()
  await expect(
    page.getByRole("dialog").getByLabel("報表：檢視", { exact: true })
  ).toBeVisible()
  await page.keyboard.press("Escape")
  const other = await context.newPage()
  await other.goto("/users")
  await page.goto("/permissions")
  await page.getByRole("button", { name: "刪除 稽核專員", exact: true }).click()
  await expect(
    page.getByRole("alertdialog").getByRole("button", { name: "確認刪除角色" })
  ).toBeDisabled()
  await page.getByRole("button", { name: "取消", exact: true }).click()
  await page.getByRole("button", { name: "編輯 稽核專員", exact: true }).click()
  dialog = page.getByRole("dialog", { name: "編輯角色" })
  await dialog.getByLabel("角色名稱").fill("稽核主管")
  await dialog
    .getByRole("checkbox", { name: "使用者：編輯", exact: true })
    .check()
  await dialog.getByRole("button", { name: "儲存角色" }).click()
  await expect(
    other.getByRole("row").filter({ hasText: "member2@example.com" })
  ).toContainText("稽核主管")
  await other.getByRole("button", { name: "編輯 李佳蓉", exact: true }).click()
  await other
    .getByRole("dialog")
    .getByRole("checkbox", { name: "稽核主管" })
    .uncheck()
  await other
    .getByRole("dialog")
    .getByRole("checkbox", { name: "唯讀檢視者" })
    .check()
  await other
    .getByRole("dialog")
    .getByRole("button", { name: "儲存變更" })
    .click()
  await page.getByRole("button", { name: "刪除 稽核主管", exact: true }).click()
  await page.getByRole("button", { name: "確認刪除角色" }).click()
  await expect(
    page.getByRole("button", { name: "編輯 稽核主管", exact: true })
  ).toBeHidden()
  await expect(
    page.getByRole("button", { name: "刪除 系統管理員", exact: true })
  ).toBeDisabled()
  await other.getByRole("button", { name: "刪除 王小明", exact: true }).click()
  await other.getByRole("button", { name: "確認刪除", exact: true }).click()
  await expect(
    other.getByText("至少需要一位啟用的系統管理員", { exact: true })
  ).toBeVisible()
  await expect(other.getByRole("alertdialog")).toBeVisible()
  await page.setViewportSize({ width: 390, height: 844 })
  await page.getByRole("button", { name: "新增角色", exact: true }).click()
  await expect(page.getByRole("dialog", { name: "新增角色" })).toHaveCSS(
    "opacity",
    "1"
  )
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBeTruthy()
  await page.screenshot({
    path: "test-results/roles-create-mobile.png",
    fullPage: true,
  })
})

test("task CRUD and batch changes persist and update dashboard totals", async ({
  page,
}) => {
  await page.goto("/components/data-table")
  await page.getByRole("button", { name: "新增作業" }).click()
  let dialog = page.getByRole("dialog", { name: "新增作業" })
  await dialog.getByLabel("作業名稱", { exact: true }).fill("準備驗收文件")
  await dialog.getByLabel("負責人", { exact: true }).fill("李佳蓉")
  await dialog.getByRole("button", { name: "儲存作業" }).click()
  await page.reload()
  await expect(
    page.getByRole("cell", { name: "準備驗收文件", exact: true })
  ).toBeVisible()
  await page.getByRole("button", { name: "TASK-049 操作" }).click()
  await page.getByRole("menuitem", { name: "編輯作業" }).click()
  dialog = page.getByRole("dialog", { name: "編輯作業" })
  await dialog.getByLabel("作業名稱", { exact: true }).fill("準備驗收清單")
  await dialog.getByRole("button", { name: "儲存作業" }).click()
  await page
    .getByRole("checkbox", { name: "選取 TASK-049", exact: true })
    .check()
  await page.getByRole("button", { name: "標記完成" }).click()
  await expect(
    page.getByRole("row").filter({ hasText: "TASK-049" })
  ).toContainText("已完成")
  const download = page.waitForEvent("download")
  await page.getByRole("button", { name: "匯出作業" }).click()
  expect((await download).suggestedFilename()).toBe("tasks.json")
  await page.goto("/dashboard")
  await expect(page.getByLabel("已完成作業", { exact: true })).toHaveText("17")
  await page.goto("/components/data-table")
  await page.getByRole("button", { name: "TASK-049 操作" }).click()
  await page.getByRole("menuitem", { name: "刪除作業" }).click()
  await page.getByRole("button", { name: "確認刪除作業" }).click()
  await page.reload()
  await expect(
    page.getByRole("cell", { name: "準備驗收清單", exact: true })
  ).toBeHidden()
})

test("profiles, preferences, files and dialog changes survive reload", async ({
  page,
}) => {
  await page.goto("/components/forms")
  await page.getByLabel("顯示名稱").fill("保存的名稱")
  await page.getByLabel("個人簡介").fill("跨頁共用設定")
  await page.getByRole("button", { name: "儲存變更" }).click()
  await page.goto("/settings")
  await expect(page.getByLabel("顯示名稱")).toHaveValue("保存的名稱")
  await page.goto("/components/gallery")
  await page.getByRole("button", { name: "完成一項" }).click()
  await page.getByRole("switch", { name: "每週摘要" }).uncheck()
  await page.reload()
  await expect(page.getByRole("progressbar")).toHaveAttribute(
    "aria-valuenow",
    "66"
  )
  await expect(page.getByRole("switch", { name: "每週摘要" })).not.toBeChecked()
  await page.goto("/components/inputs")
  await page.getByPlaceholder("輸入標籤…").fill("持久化")
  await page.getByPlaceholder("輸入標籤…").press("Enter")
  await expect(page.locator('input[type="file"]')).toBeEnabled()
  await page.locator('input[type="file"]').setInputFiles({
    name: "sample.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from("%PDF-1.4 demo"),
  })
  await expect(
    page.getByRole("button", { name: "下載 sample.pdf" })
  ).toBeVisible()
  await page.reload()
  await expect(page.getByText("持久化", { exact: true })).toBeVisible()
  await expect(
    page.getByRole("button", { name: "下載 sample.pdf" })
  ).toBeVisible()
  await page.getByRole("button", { name: "移除 sample.pdf" }).click()
  await expect(
    page.getByRole("button", { name: "下載 sample.pdf" })
  ).toBeHidden()
  await page.reload()
  await expect(
    page.getByRole("button", { name: "下載 sample.pdf" })
  ).toBeHidden()
  await page.goto("/components/feedback")
  await page.getByRole("button", { name: "編輯名稱" }).click()
  await page.getByLabel("名稱", { exact: true }).fill("營運工作空間")
  await page.getByRole("button", { name: "完成", exact: true }).click()
  await page.reload()
  await expect(page.getByText("目前名稱：營運工作空間")).toBeVisible()
  await page.getByRole("button", { name: "刪除確認範例" }).click()
  await page.getByRole("button", { name: "確認刪除", exact: true }).click()
  await page.reload()
  await expect(page.getByText("目前沒有示範記錄")).toBeVisible()
  await page.getByRole("button", { name: "新增示範記錄" }).click()
  await expect(page.getByText("示範記錄：工作空間設定草稿")).toBeVisible()
})

test("corrupt storage is not overwritten and recovery requires confirmation", async ({
  page,
}) => {
  await page.goto("/users")
  await page.evaluate(() =>
    localStorage.setItem("admin-studio:access:v1", "broken-json")
  )
  await page.reload()
  await expect(page.locator("main").getByRole("alert")).toContainText(
    "資料格式不相容或已損毀"
  )
  expect(
    await page.evaluate(() => localStorage.getItem("admin-studio:access:v1"))
  ).toBe("broken-json")
  await page.goto("/settings")
  const download = page.waitForEvent("download")
  await page.getByRole("button", { name: "匯出本機備份" }).click()
  expect((await download).suggestedFilename()).toBe("admin-demo-backup.json")
  await page.getByRole("button", { name: "重設示範資料" }).click()
  await page.getByRole("button", { name: "取消", exact: true }).click()
  expect(
    await page.evaluate(() => localStorage.getItem("admin-studio:access:v1"))
  ).toBe("broken-json")
  await page.getByRole("button", { name: "重設示範資料" }).click()
  await page.getByRole("button", { name: "確認重設", exact: true }).click()
  await expect(
    page.getByText("示範資料已還原。", { exact: true })
  ).toBeVisible()
  await page.goto("/users")
  await expect(page.getByRole("status")).toHaveText("共 12 位成員")
  await expect(page.locator("main").getByRole("alert")).toHaveCount(0)
})

test("quota failures do not report a successful save or close the user editor", async ({
  page,
}) => {
  await page.goto("/users")
  await page.evaluate(() => {
    Storage.prototype.setItem = function () {
      throw new DOMException("儲存空間已滿", "QuotaExceededError")
    }
  })
  await page.getByRole("button", { name: "編輯 李佳蓉", exact: true }).click()
  const dialog = page.getByRole("dialog", { name: "編輯使用者" })
  await dialog.getByLabel("姓名", { exact: true }).fill("不應保存的名稱")
  await dialog.getByRole("button", { name: "儲存變更", exact: true }).click()
  await expect(dialog.getByRole("alert")).toContainText("儲存空間已滿")
  await expect(dialog).toBeVisible()
  await dialog.getByRole("button", { name: "取消", exact: true }).click()
  await page.reload()
  await expect(
    page.getByRole("button", { name: "編輯 李佳蓉", exact: true })
  ).toBeVisible()
})

test("grid edits and basic table status changes remain after reload", async ({
  page,
}) => {
  await page.goto("/components/data-grid")
  const grid = page.getByRole("grid", { name: "可編輯示範資料" })
  await grid
    .locator('[data-row-id="ITEM-001"][data-column-id="name"]')
    .dblclick()
  await grid.getByRole("textbox").fill("持久化網格資料")
  await grid.getByRole("textbox").press("Enter")
  await expect(grid.getByText("持久化網格資料", { exact: true })).toBeVisible()
  await page.reload()
  await expect(grid.getByText("持久化網格資料", { exact: true })).toBeVisible()
  await page.goto("/components/tables")
  await page.getByRole("button", { name: "TASK-001 操作" }).click()
  await page.getByRole("menuitemradio", { name: "處理中", exact: true }).click()
  await page.reload()
  await expect(
    page.getByRole("row").filter({ hasText: "TASK-001" })
  ).toContainText("處理中")
  await page.getByRole("button", { name: "深色", exact: true }).click()
  await page.screenshot({
    path: "test-results/basic-table-dark.png",
    fullPage: true,
  })
  await page.getByRole("button", { name: "TASK-001 操作" }).click()
  await expect(
    page.getByRole("menuitemradio", { name: "處理中", exact: true })
  ).toHaveAttribute("aria-checked", "true")
  await page.keyboard.press("Escape")
  await expect(
    page.getByRole("button", { name: "TASK-001 操作" })
  ).toBeFocused()
  await page.setViewportSize({ width: 390, height: 844 })
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBeTruthy()
  await page.screenshot({
    path: "test-results/basic-table-mobile.png",
    fullPage: true,
  })
})
