// create-user.usecase.ts
import { UserRepository } from '../../domain/repositories/user.repository';
import { User } from '../../domain/entities/user.entity';

export class CreateUserUseCase {
  constructor(private repository: UserRepository) {}

  execute(user: User): Promise<void> {
    return this.repository.create(user);
  }
}
