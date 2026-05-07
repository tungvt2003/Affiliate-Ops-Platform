import { Module } from '@nestjs/common';
import { AuditLogsModule } from '../audit-logs/audit-logs.module';
import { CreatorsController } from './creators.controller';
import { CreatorsService } from './creators.service';

@Module({
  imports: [AuditLogsModule],
  controllers: [CreatorsController],
  providers: [CreatorsService]
})
export class CreatorsModule {}
