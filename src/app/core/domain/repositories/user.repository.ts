// user.repository.ts
import { User } from '../entities/user.entity';

export abstract class UserRepository {
  abstract getAll(): Promise<User[]>;
  abstract create(user: User): Promise<void>;
  abstract update(user: User): Promise<void>;
  abstract delete(userId: string): Promise<void>;
  abstract changeStatus(id: string, active: boolean): Promise<void>;
}
