import { Component, inject } from '@angular/core';
import { PostService } from '../services/post';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-news',
  imports: [CommonModule, RouterLink],
  templateUrl: './news.html',
  styleUrl: './news.css',
})
export class News {
  private postService = inject(PostService);

  posts$ = this.postService.getPosts();
}
