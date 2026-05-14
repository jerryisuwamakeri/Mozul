import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BlogPost } from '../models/blog-post.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class BlogService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  posts = signal<BlogPost[]>([]);

  loadPublished() {
    this.http.get<BlogPost[]>(`${this.apiUrl}/posts`).subscribe(posts => {
      this.posts.set(posts);
    });
  }

  loadAll() {
    this.http.get<BlogPost[]>(`${this.apiUrl}/admin/posts`).subscribe(posts => {
      this.posts.set(posts);
    });
  }

  getBySlug(slug: string) {
    return this.http.get<BlogPost>(`${this.apiUrl}/posts/${slug}`);
  }

  create(data: Partial<BlogPost>) {
    return this.http.post<BlogPost>(`${this.apiUrl}/admin/posts`, data);
  }

  update(id: string, data: Partial<BlogPost>) {
    return this.http.put<BlogPost>(`${this.apiUrl}/admin/posts/${id}`, data);
  }

  delete(id: string) {
    return this.http.delete(`${this.apiUrl}/admin/posts/${id}`);
  }

  generateSlug(title: string): string {
    return title.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim();
  }
}
