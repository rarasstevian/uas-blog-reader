import { Routes } from '@angular/router';
import { Home } from './home/home';
import { News } from './news/news';
import { NewsDetail } from './news-detail/news-detail';
import { AddNews } from './add-news/add-news';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home',
  },
  {
    path: 'home',
    component: Home,
  },
  {
    path: 'posts',
    component: News,
  },
  {
    path: 'posts/:id',
    component: NewsDetail,
  },
  {
    path: 'post/add',
    component: AddNews,
  },
];
