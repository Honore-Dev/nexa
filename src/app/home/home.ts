import { Post } from './../models/post';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PostCard } from '../post-card/post-card';
@Component({
  imports: [RouterLink, PostCard],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  userName:string="Honore";
  isOnline:boolean=true;
  posts:Post[]=[
    {id:1, author:"Amina", content:"Super week-end à Kribi. Merci pour les photos !", likes:12, liked:false, time:"il y a 2 h"},
    {id:2, author:"Didier", content:"Mon premier projet Angular fonctionne enfin.", likes:24, liked:false, time:"il y a 5 h"},
    {id:3, author:"Sandra", content:"Une bonne adresse pour réviser en groupe à Douala ?", likes:7, liked:false, time:"hier"}
  ];
  totalLikes() {
    let total = 0;
    for (const post of this.posts) {
      total += post.likes;
    }
    return total;
  }
}
