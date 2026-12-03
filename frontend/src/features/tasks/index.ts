"use client"
import { useDemoData } from "@/hooks/use-demo-data"
import { tasksSchema, initialTasks } from "./model"
export { taskSchema } from "./model"
export type { Task } from "./model"
export function useTasks() {
  return useDemoData("admin-studio:tasks:v1", tasksSchema, initialTasks)
}
