// change-user-status.usecase.ts
import { UserRepository } from '../../domain/repositories/user.repository';

export class ChangeUserStatusUseCase {
  constructor(private repository: UserRepository) {}

  execute(id: string, active: boolean): Promise<void> {
    return this.repository.changeStatus(id, active);
  }
}
