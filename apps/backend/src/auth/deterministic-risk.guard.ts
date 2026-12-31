import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';

@Injectable()
export class DeterministicRiskGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest();
    const token = (req.headers['x-admin-token'] ||
      req.headers['X-Admin-Token']) as string | undefined;
    const expected = process.env.ADMIN_TOKEN;
    if (!expected) throw new ForbiddenException('risk_admin_token_not_configured');
    if (!token || token !== expected)
      throw new ForbiddenException('risk_unauthorized');
    return true;
  }
}
