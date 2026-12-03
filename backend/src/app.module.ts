import { Module } from "@nestjs/common"
import { HealthModule } from "./modules/health/health.module"
import { AiModule } from "./modules/ai/ai.module"
@Module({ imports: [HealthModule, AiModule] })
export class AppModule {}
