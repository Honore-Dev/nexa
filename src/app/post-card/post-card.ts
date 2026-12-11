import { Post } from './../models/post';
import { Component } from '@angular/core';
import { input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-post-card',
  styleUrl: './post-card.css',
  templateUrl: './post-card.html',
})
export class PostCard {
  post = input.required<Post>();
}
