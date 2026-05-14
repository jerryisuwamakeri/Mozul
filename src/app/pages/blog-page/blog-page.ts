import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../components/navbar/navbar';
import { FooterComponent } from '../../components/footer/footer';
import { BlogService } from '../../services/blog.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-blog-page',
  imports: [RouterLink, NavbarComponent, FooterComponent, DatePipe],
  templateUrl: './blog-page.html',
  styleUrl: './blog-page.scss',
})
export class BlogPageComponent implements OnInit {
  private blog = inject(BlogService);
  posts = this.blog.posts;

  ngOnInit() {
    this.blog.loadPublished();
  }
}
