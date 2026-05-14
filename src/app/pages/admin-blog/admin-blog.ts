import { Component, signal, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../components/navbar/navbar';
import { FooterComponent } from '../../components/footer/footer';
import { BlogService } from '../../services/blog.service';
import { AuthService } from '../../services/auth.service';
import { BlogPost } from '../../models/blog-post.model';
import { DatePipe } from '@angular/common';

type AdminView = 'list' | 'editor';

@Component({
  selector: 'app-admin-blog',
  imports: [FormsModule, RouterLink, NavbarComponent, FooterComponent, DatePipe],
  templateUrl: './admin-blog.html',
  styleUrl: './admin-blog.scss',
})
export class AdminBlogComponent implements OnInit {
  private blog = inject(BlogService);
  private authService = inject(AuthService);

  view = signal<AdminView>('list');
  posts = this.blog.posts;

  editingId = signal<string | null>(null);

  form = signal({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    author: 'Mozul Africa',
    coverImage: '',
    tags: '',
    published: false,
  });

  ngOnInit() {
    this.blog.loadAll();
  }

  newPost() {
    this.editingId.set(null);
    this.form.set({ title: '', slug: '', excerpt: '', content: '', author: 'Mozul Africa', coverImage: '', tags: '', published: false });
    this.view.set('editor');
  }

  editPost(post: BlogPost) {
    this.editingId.set(post.id);
    this.form.set({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      author: post.author,
      coverImage: post.coverImage,
      tags: Array.isArray(post.tags) ? post.tags.join(', ') : '',
      published: post.published,
    });
    this.view.set('editor');
  }

  savePost() {
    const f = this.form();
    if (!f.title.trim()) return;
    const data: Partial<BlogPost> = {
      title: f.title.trim(),
      slug: f.slug.trim() || this.blog.generateSlug(f.title),
      excerpt: f.excerpt.trim(),
      content: f.content,
      author: f.author || 'Mozul Africa',
      coverImage: f.coverImage.trim(),
      tags: f.tags.split(',').map((t: string) => t.trim()).filter(Boolean),
      published: f.published,
    };
    const id = this.editingId();
    if (id) {
      this.blog.update(id, data).subscribe(() => {
        this.blog.loadAll();
        this.view.set('list');
      });
    } else {
      this.blog.create(data).subscribe(() => {
        this.blog.loadAll();
        this.view.set('list');
      });
    }
  }

  deletePost(id: string) {
    if (confirm('Delete this post?')) {
      this.blog.delete(id).subscribe(() => {
        this.blog.loadAll();
      });
    }
  }

  cancelEditor() {
    this.view.set('list');
  }

  logout() { this.authService.logout(); }

  autoSlug() {
    const f = this.form();
    if (!this.editingId()) {
      this.form.update(v => ({ ...v, slug: this.blog.generateSlug(f.title) }));
    }
  }

  updateForm(key: string, value: any) {
    this.form.update(v => ({ ...v, [key]: value }));
  }
}
