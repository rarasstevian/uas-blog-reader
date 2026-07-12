import { Component, inject } from '@angular/core';
import { PostService } from '../services/post';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-news-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './news-detail.html',
  styleUrl: './news-detail.css',
})
export class NewsDetail {
  private postService = inject(PostService);
  private route = inject(ActivatedRoute);

  id$ = Number(this.route.snapshot.paramMap.get('id'));

  post$ = this.postService.getPostById(this.id$);
}
