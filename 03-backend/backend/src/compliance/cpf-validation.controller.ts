import { Body, Controller, Post } from '@nestjs/common';
import { CpfValidationService } from './cpf-validation.service';

@Controller('compliance/cpf')
export class CpfValidationController {
  constructor(private readonly cpfValidation: CpfValidationService) {}

  @Post('validate')
  async validate(@Body() body: { cpf: string }) {
    return this.cpfValidation.validateCpf(body?.cpf ?? '');
  }

  @Post('validate-session')
  async validateAndCreateSession(
    @Body() body: { userId: string; credentialId: string; cpf: string },
  ) {
    return this.cpfValidation.validateAndCreateSession(
      body?.userId ?? '',
      body?.credentialId ?? '',
      body?.cpf ?? '',
    );
  }
}
