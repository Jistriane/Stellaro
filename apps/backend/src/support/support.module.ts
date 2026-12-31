import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { SupportController } from './support.controller';
import { SupportService } from './support.service';
import { SupportRepository } from './support.repository';
import { DeterministicSupportService } from './deterministic-support.service';

@Module({
  imports: [PrismaModule],
  controllers: [SupportController],
  providers: [SupportService, SupportRepository, DeterministicSupportService],
  exports: [SupportService, SupportRepository, DeterministicSupportService],
})
export class SupportModule {}
