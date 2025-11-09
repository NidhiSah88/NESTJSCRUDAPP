import { CanActivate, ExecutionContext, Injectable, ForbiddenException } from '@nestjs/common';
import { rolePermissions, users } from './data';

export function PermissionsGuard(permission: string): any {
  @Injectable()
  class Guard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
      const request = context.switchToHttp().getRequest();
      const userId = Number(request.headers['authorization']);
      const user = users.find(u => u.id === userId);
      if (!user) throw new ForbiddenException('Invalid user ID');

      const userPerms = user.roles.flatMap(r => {
        const role = rolePermissions.find(role => role.code === r);
        return role?.permissions || [];
      });

      if (!userPerms.includes(permission)) {
        throw new ForbiddenException('Not allowed to perform action due to insufficient permissions.');
      }
      return true;
    }
  }
  return Guard;
}




