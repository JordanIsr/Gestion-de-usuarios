import { UserRepository } from '../../domain/repositories/user.repository';
import { User } from '../../domain/entities/user.entity';

export class GetUsersUseCase {
  constructor(private repository: UserRepository) {}

  execute(): Promise<User[]> {
    return this.repository.getAll();
  }
}
