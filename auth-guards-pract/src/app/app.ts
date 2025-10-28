import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { authGuard } from './auth-guard';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule],
  standalone:true,
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('auth-guards-pract');
}
