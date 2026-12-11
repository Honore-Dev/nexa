import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Login } from './login/login';
import { Home } from './home/home';
import { PostCard } from './post-card/post-card';

@Component({
  imports: [ RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('nexa');
}
