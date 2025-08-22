import { Component, computed, inject, output, signal } from '@angular/core';
import { TableModule } from 'primeng/table';
import { UserService } from 'src/app/services/user.service';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-user-list-component',
  imports: [TableModule, ButtonModule, IconFieldModule, InputIconModule, InputTextModule],
  templateUrl: './user-list-component.html',
  styleUrl: './user-list-component.css'
})
export class UserListComponent {

  userService = inject(UserService);
  users = this.userService.usersList;
  selectedUser = output<number>();

  viewDetail(id:number){
    this.selectedUser.emit(id);
  }


  // buscador
  searchQuery = signal<string>('');

  filteredUsers = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();
    if (!query) return this.users();
    return this.users().filter(user =>
      user.name.toLowerCase().includes(query)
    );
  });

  searchUser(query: string) {
    this.searchQuery.set(query);
  }
}
