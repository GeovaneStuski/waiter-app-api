import { UserRole } from 'src/app/modules/user/domain/entities/user-role.enum';

export interface AuthTokenPayload {
  sub: string;
  role: UserRole;
}
