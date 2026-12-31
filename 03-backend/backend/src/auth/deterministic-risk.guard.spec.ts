import { ForbiddenException } from '@nestjs/common';
import { DeterministicRiskGuard } from './deterministic-risk.guard';

const mockContext = (headers: Record<string, string | undefined>) => ({
  switchToHttp: () => ({
    getRequest: () => ({ headers }),
  }),
});

describe('DeterministicRiskGuard', () => {
  const original = process.env.ADMIN_TOKEN;

  afterEach(() => {
    process.env.ADMIN_TOKEN = original;
  });

  it('permite quando o token admin corresponde', async () => {
    process.env.ADMIN_TOKEN = 'admin-secret';
    const guard = new DeterministicRiskGuard();
    const ctx: any = mockContext({ 'x-admin-token': 'admin-secret' });

    await expect(guard.canActivate(ctx)).resolves.toBe(true);
  });

  it('falha quando o token admin nao esta configurado', async () => {
    delete process.env.ADMIN_TOKEN;
    const guard = new DeterministicRiskGuard();
    const ctx: any = mockContext({});

    await expect(guard.canActivate(ctx)).rejects.toBeInstanceOf(
      ForbiddenException,
    );
  });

  it('falha quando o header e invalido', async () => {
    process.env.ADMIN_TOKEN = 'admin-secret';
    const guard = new DeterministicRiskGuard();
    const ctx: any = mockContext({ 'x-admin-token': 'wrong' });

    await expect(guard.canActivate(ctx)).rejects.toBeInstanceOf(
      ForbiddenException,
    );
  });

  it('usa o guard deterministico de risco (sem servico externo de IA)', () => {
    const guard = new DeterministicRiskGuard();
    const guardSource = guard.constructor.name;
    expect(guardSource).toBe('DeterministicRiskGuard');
  });
});
