import { Injectable, Logger } from '@nestjs/common';
import * as crypto from 'crypto';
import { PrismaService } from '../prisma/prisma.service';

export interface CpfValidationResult {
  valid: boolean;
  cpfDigits?: string;
  error?: 'invalid_length' | 'invalid_sequence' | 'invalid_check_digit';
}

export interface ValidateAndCreateSessionResult {
  ok: boolean;
  cpfValid: boolean;
  session?: any;
  error?: string;
}

/**
 * Validação sintática de CPF off-chain (dados sintéticos).
 *
 * Implementa o algoritmo oficial de validação do CPF brasileiro
 * (dígitos verificadores) sem qualquer chamada a API externa.
 * Adequado para ambientes Testnet/stub sem custo de API paga.
 */
@Injectable()
export class CpfValidationService {
  private readonly logger = new Logger(CpfValidationService.name);

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Valida um CPF sintaticamente (off-chain, sem API externa).
   */
  async validateCpf(cpf: string): Promise<CpfValidationResult> {
    const digits = (cpf || '').replace(/\D/g, '');

    if (digits.length !== 11) {
      return { valid: false, error: 'invalid_length' };
    }

    // Rejeita sequências com todos os dígitos iguais
    if (/^(\d)\1{10}$/.test(digits)) {
      return { valid: false, error: 'invalid_sequence' };
    }

    // Primeiro dígito verificador
    let sum = 0;
    for (let i = 0; i < 9; i++) {
      sum += parseInt(digits[i], 10) * (10 - i);
    }
    const digit1 = sum % 11 < 2 ? 0 : 11 - (sum % 11);

    if (parseInt(digits[9], 10) !== digit1) {
      return { valid: false, error: 'invalid_check_digit' };
    }

    // Segundo dígito verificador
    sum = 0;
    for (let i = 0; i < 10; i++) {
      sum += parseInt(digits[i], 10) * (11 - i);
    }
    const digit2 = sum % 11 < 2 ? 0 : 11 - (sum % 11);

    if (parseInt(digits[10], 10) !== digit2) {
      return { valid: false, error: 'invalid_check_digit' };
    }

    return { valid: true, cpfDigits: digits };
  }

  /**
   * Valida CPF e, se válido, cria uma sessão Passkey para o usuário.
   * Retorna ok=false quando o CPF é inválido ou o passkey não existe.
   */
  async validateAndCreateSession(
    userId: string,
    credentialId: string,
    cpf: string,
  ): Promise<ValidateAndCreateSessionResult> {
    const cpfResult = await this.validateCpf(cpf);

    if (!cpfResult.valid) {
      this.logger.warn(`CPF inválido para user ${userId}: ${cpfResult.error}`);
      return {
        ok: false,
        cpfValid: false,
        error: cpfResult.error,
      };
    }

    const passkey = await this.prisma.passkey.findUnique({
      where: { credentialId },
    });

    if (!passkey || passkey.userId !== userId) {
      this.logger.warn(`Passkey inválida para user ${userId}: ${credentialId}`);
      return {
        ok: false,
        cpfValid: true,
        error: 'invalid_passkey',
      };
    }

    // Gera keypair temporária de sessão (semelhante a PasskeySessionService)
    const sessionKeyPair = this.generateSessionKeyPair();
    const now = new Date();
    const session = {
      id: crypto.randomUUID(),
      userId,
      publicKey: sessionKeyPair.publicKey,
      config: {
        duration: 3600,
        maxAmount: '1000',
        allowedOperations: ['payment', 'swap', 'manage_offer'],
        allowedDestinations: ['*'],
        biometricRefresh: true,
      },
      createdAt: now,
      expiresAt: new Date(now.getTime() + 3600 * 1000),
      operationsCount: 0,
    };

    await this.prisma.passkey.update({
      where: { credentialId },
      data: { signCount: { increment: 1 } },
    });

    this.logger.log(
      `Sessão criada para user ${userId} após validação de CPF ${cpfResult.cpfDigits}`,
    );

    return { ok: true, cpfValid: true, session };
  }

  private generateSessionKeyPair(): {
    publicKey: string;
    privateKey: string;
  } {
    const keyPair = crypto.generateKeyPairSync('ed25519', {
      publicKeyEncoding: { type: 'spki', format: 'pem' },
      privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
    });
    return {
      publicKey: keyPair.publicKey,
      privateKey: keyPair.privateKey,
    };
  }
}
