import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-c2',
  imports: [CommonModule],
  templateUrl: './c2.html',
  styleUrl: './c2.scss',
})
export class C2 {
  @Input() dataPass!: { name: string; email: string };
  @Output() selectedData = new EventEmitter<string>();

  onClick() {
    this.selectedData.emit(this.dataPass.email);
  }
}
