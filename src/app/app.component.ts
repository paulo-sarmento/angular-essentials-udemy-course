import { Component } from '@angular/core';

import { type User } from '../typings/user.interface';
import { DUMMY_USERS } from './dummy-users';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  users = DUMMY_USERS;
  selectedUser?: User;

  selectedUserId(userId: string) {
    this.selectedUser = this.users.find((user) => user.id === userId);
  }
}
