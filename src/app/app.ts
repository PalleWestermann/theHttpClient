import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Datapage } from './pages/datapage/datapage';

@Component({
  selector: 'app-root',
  imports: [Datapage],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('theHttpClient');
}
