import {
  Component,
  Input,
  input,
  computed,
  EventEmitter,
  Output,
  output,
} from '@angular/core';

import { type User } from '../../typings/user.interface';

@Component({
  selector: 'app-user',
  standalone: false,
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
})
export class UserComponent {
  // @Input({ required: true }) id!: string;
  // @Input({ required: true }) avatar!: string;
  // @Input({ required: true }) name!: string;
  @Input({ required: true }) user!: User;
  @Input({ required: true }) selected!: boolean;

  @Output() onSelectUser = new EventEmitter<string>();
  // onSelectUser = output<string>();

  // readonly cannot be changed inside the component
  // input() and computed() are reactive primitives in Angular
  // input() is used to define inputs for the component
  //     avatar = input.required<string>();
  //     name = input.required<string>();

  get imagePath() {
    return 'assets/users/' + this.user.avatar;
  }

  // computed() is used to create a derived value based on other inputs
  //     imagePath = computed(() => `assets/users/${this.avatar()}`);

  selectUser() {
    this.onSelectUser.emit(this.user.id);
  }
}
