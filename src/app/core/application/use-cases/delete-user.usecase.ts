import { UserRepository } from '../../domain/repositories/user.repository';

export class DeleteUserUseCase {
  constructor(private repository: UserRepository) {}

  execute(userId: string): Promise<void> {
    return this.repository.delete(userId);
  }
}
