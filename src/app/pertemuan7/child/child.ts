import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-child',
  styleUrl: './child.css',
  templateUrl: './child.html',
})
export class Child {
  @Input() nomorHalaman: number = 0;
  @Input() photoUrl: string = '';
  @Output() namaEvent = new EventEmitter<string>();

  showNama(nama: string) {
    this.namaEvent.emit(nama);
  }
}
