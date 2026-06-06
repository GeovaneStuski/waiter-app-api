import { SetMetadata } from '@nestjs/common';
import { UserRole } from 'src/app/modules/user/domain/entities/user-role.enum';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);
