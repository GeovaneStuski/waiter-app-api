import { UserRole } from 'src/app/modules/user/domain/entities/user-role.enum';

export interface AuthenticatedUser {
  id: string;
  role: UserRole;
}
