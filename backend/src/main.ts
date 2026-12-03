import "reflect-metadata"
import { NestFactory } from "@nestjs/core"
import { AppModule } from "./app.module"
import { loadEnvironment } from "./config/environment"
async function bootstrap() {
  const env = loadEnvironment()
  const app = await NestFactory.create(AppModule)
  app.setGlobalPrefix("api")
  app.enableShutdownHooks()
  await app.listen(env.PORT, "0.0.0.0")
}
void bootstrap().catch(() => {
  console.error(
    "Backend startup failed. Check environment configuration and port availability."
  )
  process.exitCode = 1
})
