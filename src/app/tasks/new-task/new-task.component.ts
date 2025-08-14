import {
  Component,
  Input,
  ViewChild,
  ElementRef,
  AfterViewInit,
  EventEmitter,
  Output,
  inject,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-new-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.css',
})
export class NewTaskComponent implements AfterViewInit {
  @ViewChild('addNewTaskDialog') dialogRef!: ElementRef<HTMLDialogElement>;

  ngAfterViewInit() {
    this.dialogRef.nativeElement.showModal();
  }

  enteredTitle = '';
  enteredSummary = '';
  enteredDueDate = '';
  private tasksService = inject(TasksService);

  @Input({ required: true }) isAddingTask!: boolean;
  @Input({ required: true }) userId!: string;
  @Output() close = new EventEmitter<void>();

  onCancel() {
    this.dialogRef.nativeElement.close();

    this.close.emit(); // Notifica o pai para atualizar openDialog
  }

  onSubmit() {
    this.tasksService.addTask(
      {
        title: this.enteredTitle,
        summary: this.enteredSummary,
        dueDate: this.enteredDueDate,
      },
      this.userId
    );
    this.close.emit();
  }
}
