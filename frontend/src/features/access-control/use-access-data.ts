"use client"
import { useDemoData } from "@/hooks/use-demo-data"
import {
  accessSchema,
  initialAccess,
  userSchema,
  roleValuesSchema,
  type UserValues,
  type RoleValues,
  type AccessData,
} from "./model"
export function useAccessData() {
  const store = useDemoData(
    "admin-studio:access:v1",
    accessSchema,
    initialAccess
  )
  function transact(change: (data: AccessData) => AccessData) {
    return store.setData(change)
  }
  function saveUser(input: UserValues, id?: string) {
    return transact((data) => {
      const values = userSchema.parse(input)
      if (
        data.users.some(
          (user) =>
            user.id !== id &&
            user.email.toLowerCase() === values.email.toLowerCase()
        )
      )
        throw new Error("此電子郵件已存在，請使用其他電子郵件。")
      if (id && !data.users.some((user) => user.id === id))
        throw new Error("使用者已被移除，請重新整理列表。")
      if (
        values.roleIds.some(
          (roleId) => !data.roles.some((role) => role.id === roleId)
        )
      )
        throw new Error("選取的角色已不存在，請重新選擇。")
      const nextId = `USR-${String(Math.max(0, ...data.users.map((user) => Number(user.id.replace("USR-", "")) || 0)) + 1).padStart(3, "0")}`
      return {
        ...data,
        users: id
          ? data.users.map((user) =>
              user.id === id ? { ...values, id } : user
            )
          : [{ ...values, id: nextId }, ...data.users],
      }
    })
  }
  function deleteUser(id: string) {
    return transact((data) => ({
      ...data,
      users: data.users.filter((user) => user.id !== id),
    }))
  }
  function saveRole(input: RoleValues, id?: string) {
    return transact((data) => {
      const values = roleValuesSchema.parse(input)
      if (
        data.roles.some(
          (role) =>
            role.id !== id &&
            role.name.toLowerCase() === values.name.toLowerCase()
        )
      )
        throw new Error("角色名稱已存在。")
      const existing = data.roles.find((role) => role.id === id)
      if (id && !existing) throw new Error("角色已不存在，請重新整理列表。")
      if (existing?.system) throw new Error("系統保留角色不可修改。")
      return {
        ...data,
        roles: id
          ? data.roles.map((role) =>
              role.id === id ? { ...role, ...values } : role
            )
          : [
              ...data.roles,
              { ...values, id: crypto.randomUUID(), system: false },
            ],
      }
    })
  }
  function deleteRole(id: string) {
    return transact((data) => {
      if (data.roles.find((role) => role.id === id)?.system)
        throw new Error("系統保留角色不可刪除。")
      if (data.users.some((user) => user.roleIds.includes(id)))
        throw new Error("角色仍有使用者，請先至使用者頁重新指派角色。")
      return { ...data, roles: data.roles.filter((role) => role.id !== id) }
    })
  }
  return { ...store, saveUser, deleteUser, saveRole, deleteRole }
}
