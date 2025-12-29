import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { User } from '../../../../core/domain/entities/user.entity';
import { UserRepositoryImpl } from '../../../../core/infrastructure/repositories/user.repository.impl';
import { GetUsersUseCase } from '../../../../core/application/use-cases/get-users.usecase';
import { CreateUserUseCase } from '../../../../core/application/use-cases/create-user.usecase';
import { UpdateUserUseCase } from '../../../../core/application/use-cases/update-user.usecase';
import { DeleteUserUseCase } from '../../../../core/application/use-cases/delete-user.usecase';
import { ChangeUserStatusUseCase } from '../../../../core/application/use-cases/change-user-status.usecase';

type FilterType = 'ALL' | 'ACTIVE' | 'INACTIVE';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css']
})
export class UserListComponent implements OnInit {

  users: User[] = [];
  filteredUsers: User[] = [];

  showForm = false;
  selectedUser: User | null = null;
  filter: FilterType = 'ALL';

  private getUsers!: GetUsersUseCase;
  private createUser!: CreateUserUseCase;
  private updateUser!: UpdateUserUseCase;
  private deleteUser!: DeleteUserUseCase;
  private changeStatus!: ChangeUserStatusUseCase;

  constructor(private repository: UserRepositoryImpl) {}

  ngOnInit(): void {
    this.getUsers = new GetUsersUseCase(this.repository);
    this.createUser = new CreateUserUseCase(this.repository);
    this.updateUser = new UpdateUserUseCase(this.repository);
    this.deleteUser = new DeleteUserUseCase(this.repository);
    this.changeStatus = new ChangeUserStatusUseCase(this.repository);
    this.loadUsers();
  }

  loadUsers() {
    this.getUsers.execute().then(users => {
      this.users = users;
      this.applyFilter();
    });
  }

  applyFilter() {
    if (this.filter === 'ACTIVE') {
      this.filteredUsers = this.users.filter(u => u.active);
    } else if (this.filter === 'INACTIVE') {
      this.filteredUsers = this.users.filter(u => !u.active);
    } else {
      this.filteredUsers = [...this.users];
    }
  }

  setFilter(filter: FilterType) {
    this.filter = filter;
    this.applyFilter();
  }

  openCreateForm() {
  this.selectedUser = {
    id: '',
    name: '',
    email: '',
    phone: '',
    avatar: '',
    role: 'USER',
    active: true
  };
  this.showForm = true;
  }

  editUser(user: User) {
    this.selectedUser = { ...user };
    this.showForm = true;
  }

  saveUser() {
  if (!this.selectedUser) return;

  if (
    !this.selectedUser.name ||
    !this.selectedUser.email ||
    !this.selectedUser.phone
  ) {
    alert('Complete todos los campos obligatorios');
    return;
  }

  if (!/^[0-9]+$/.test(this.selectedUser.phone)) {
    alert('El teléfono solo debe contener números');
    return;
  }

  if (this.selectedUser.id) {
    this.updateUser.execute(this.selectedUser).then(() => {
      this.loadUsers();
      this.cancel();
    });
  } else {
    const newUser: User = {
      ...this.selectedUser,
      id: Date.now().toString()
    };

    this.createUser.execute(newUser).then(() => {
      this.loadUsers();
      this.cancel();
    });
  }
}

deleteUserById(user: User) {
  const confirmDelete = confirm(
    `¿Demostrar eliminación del usuario "${user.name}"?`
  );

  if (!confirmDelete) return;

  this.deleteUser.execute(user.id).then(() => {
    this.loadUsers();
  });
}

  toggleStatus(user: User) {
    // Asegúrate de que el caso de uso reciba el ID y el nuevo estado
    this.changeStatus.execute(user.id, !user.active).then(() => {
      // Actualizamos localmente para que la UI reaccione
      user.active = !user.active; 
      this.applyFilter();
    }).catch(err => console.error("Error al cambiar estado", err));
  }

  cancel() {
    this.showForm = false;
    this.selectedUser = null;
  }
}
