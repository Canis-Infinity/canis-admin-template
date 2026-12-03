import { test, expect } from "@playwright/test"

test("user CRUD validates inputs and updates only local demo data", async ({
  page,
}) => {
  await page.goto("/users")
  await page.getByRole("button", { name: "新增使用者", exact: true }).click()
  let dialog = page.getByRole("dialog", { name: "新增使用者" })
  await dialog.getByRole("button", { name: "新增", exact: true }).click()
  await expect(dialog.getByText("請輸入姓名", { exact: true })).toBeVisible()
  await dialog.getByLabel("姓名", { exact: true }).fill("測試成員")
  await dialog.getByLabel("電子郵件", { exact: true }).fill("invalid")
  await dialog.getByLabel("部門", { exact: true }).fill("測試部門")
  await dialog.getByRole("button", { name: "新增", exact: true }).click()
  await expect(
    dialog.getByText("請輸入有效的電子郵件", { exact: true })
  ).toBeVisible()
  await dialog
    .getByLabel("電子郵件", { exact: true })
    .fill("MEMBER1@example.com")
  await dialog.getByRole("button", { name: "新增", exact: true }).click()
  await expect(
    dialog.getByText("此電子郵件已存在，請使用其他電子郵件。")
  ).toBeVisible()
  await dialog.getByLabel("電子郵件", { exact: true }).fill("new@example.com")
  await dialog.getByRole("button", { name: "新增", exact: true }).click()
  await expect(dialog).toBeHidden()
  await expect(
    page.getByRole("cell", { name: "new@example.com", exact: true })
  ).toBeVisible()
  await page.getByRole("button", { name: "檢視 測試成員", exact: true }).click()
  dialog = page.getByRole("dialog", { name: "使用者詳細資料" })
  await expect(
    dialog.getByText("new@example.com", { exact: true })
  ).toBeVisible()
  await expect(dialog.getByText("USR-013", { exact: true })).toBeVisible()
  await expect(dialog).toHaveCSS("opacity", "1")
  await page.screenshot({
    path: "test-results/user-details-desktop.png",
    animations: "disabled",
  })
  await page.setViewportSize({ width: 390, height: 844 })
  await expect(dialog).toBeVisible()
  expect(
    await dialog.evaluate(
      (element) => element.scrollWidth <= element.clientWidth
    )
  ).toBeTruthy()
  await page.screenshot({ path: "test-results/user-details-mobile.png" })
  await page.setViewportSize({ width: 1280, height: 720 })

  await dialog.getByRole("button", { name: "關閉", exact: true }).click()
  await page.getByRole("button", { name: "編輯 測試成員", exact: true }).click()
  dialog = page.getByRole("dialog", { name: "編輯使用者" })
  await dialog.getByLabel("姓名", { exact: true }).fill("取消的變更")
  await dialog.getByRole("button", { name: "取消", exact: true }).click()
  await expect(
    page.getByRole("button", { name: "編輯 測試成員", exact: true })
  ).toBeVisible()
  await page.getByRole("button", { name: "編輯 測試成員", exact: true }).click()
  await dialog.getByLabel("姓名", { exact: true }).fill("更新成員")
  await dialog.getByRole("combobox", { name: "狀態", exact: true }).click()
  await page.getByRole("option", { name: "停用", exact: true }).click()
  await dialog.getByRole("button", { name: "儲存變更", exact: true }).click()
  await expect(
    page.getByRole("row").filter({ hasText: "new@example.com" })
  ).toContainText("停用")
  await page.getByRole("button", { name: "刪除 更新成員", exact: true }).click()
  const confirm = page.getByRole("alertdialog")
  await confirm.getByRole("button", { name: "取消", exact: true }).click()
  await expect(
    page.getByRole("cell", { name: "new@example.com", exact: true })
  ).toBeVisible()
  await page.getByRole("button", { name: "刪除 更新成員", exact: true }).click()
  await confirm.getByRole("button", { name: "確認刪除", exact: true }).click()
  await expect(
    page.getByRole("cell", { name: "new@example.com", exact: true })
  ).toBeHidden()
  await page.reload()
  await expect(page.getByRole("status")).toHaveText("共 12 位成員")
  await page.setViewportSize({ width: 390, height: 844 })
  await page.getByRole("button", { name: "新增使用者", exact: true }).click()
  await expect(page.getByRole("dialog", { name: "新增使用者" })).toBeVisible()
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBeTruthy()
  await expect(page.getByRole("dialog", { name: "新增使用者" })).toHaveCSS(
    "opacity",
    "1"
  )
  await page.screenshot({
    path: "test-results/user-create-mobile.png",
    fullPage: true,
  })
})
