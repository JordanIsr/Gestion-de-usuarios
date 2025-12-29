import { Injectable } from '@angular/core';
import { UserRepository } from '../../domain/repositories/user.repository';
import { User } from '../../domain/entities/user.entity';

@Injectable({ providedIn: 'root' })
export class UserRepositoryImpl implements UserRepository {

 private users: User[] = [
  {
    id: '1',
    name: 'Administrador',
    email: 'admin@mail.com',
    phone: '0999999999',
    avatar: 'https://i.pravatar.cc/100?img=1',
    role: 'ADMIN',
    active: true
  },
  {
    id: '2',
    name: 'Usuario Demo',
    email: 'user@mail.com',
    phone: '0888888888',
    avatar: 'https://i.pravatar.cc/100?img=2',
    role: 'ADMIN',
    active: true
  }
];


  async getAll(): Promise<User[]> {
    return this.users;
  }

  async create(user: User): Promise<void> {
    this.users.push(user);
  }

  async update(user: User): Promise<void> {
    const index = this.users.findIndex(u => u.id === user.id);
    this.users[index] = user;
  }

  async delete(userId: string): Promise<void> {
  this.users = this.users.filter(u => u.id !== userId);
  return Promise.resolve();
}

  async changeStatus(id: string, active: boolean): Promise<void> {
    const user = this.users.find(u => u.id === id);
    if (user) user.active = active;
  }
}
