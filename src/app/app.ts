import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Pertemuan3 } from './pertemuan3/pertemuan3';
import { Pertemuan4 } from './pertemuan4/pertemuan4';
import { Pertemuan6 } from './pertemuan6/pertemuan6';
import { Parent } from './pertemuan7/parent/parent';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, Pertemuan3, Pertemuan4, Pertemuan6, Parent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
