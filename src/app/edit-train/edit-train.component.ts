// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-edit-train',
//   imports: [],
//   templateUrl: './edit-train.component.html',
//   styleUrl: './edit-train.component.css'
// })
// export class EditTrainComponent {

// }


import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-train',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-train.component.html',
})
export class EditTrainComponent {
  @Input() train: any;
  @Output() save = new EventEmitter<any>();
  @Output() cancel = new EventEmitter<void>();

  trainCopy: any = {};
  showConfirmPreview: boolean = false;

  ngOnInit() {
    // ✅ Use shallow copy to retain id for PUT request
    this.trainCopy = { ...this.train };
  }

  onSave() {
    // ✅ Show confirmation preview before saving
    this.showConfirmPreview = true;
  }

  confirmSave() {
    // ✅ Emit trainCopy with id
    this.save.emit(this.trainCopy);
    this.showConfirmPreview = false;
  }

  cancelPreview() {
    this.showConfirmPreview = false;
  }

  onCancel() {
    this.cancel.emit();
  }
}

