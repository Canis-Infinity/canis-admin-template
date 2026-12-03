import { cp } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import { spawn } from "node:child_process"
const root = new URL("../", import.meta.url)
await cp(new URL("public/", root), new URL(".next/standalone/public/", root), {
  recursive: true,
})
await cp(
  new URL(".next/static/", root),
  new URL(".next/standalone/.next/static/", root),
  { recursive: true }
)
const portIndex = process.argv.indexOf("--port")
const port =
  portIndex >= 0 ? process.argv[portIndex + 1] : (process.env.PORT ?? "3000")
if (!/^\d+$/.test(port ?? "") || Number(port) < 1 || Number(port) > 65535)
  throw new Error("Invalid port")
const child = spawn(
  process.execPath,
  [fileURLToPath(new URL(".next/standalone/server.js", root))],
  { stdio: "inherit", env: { ...process.env, PORT: port, HOSTNAME: "0.0.0.0" } }
)
for (const signal of ["SIGINT", "SIGTERM"])
  process.on(signal, () => child.kill(signal))
child.on("exit", (code) => {
  process.exitCode = code ?? 1
})
child.on("error", (error) => {
  console.error(error.message)
  process.exitCode = 1
})
