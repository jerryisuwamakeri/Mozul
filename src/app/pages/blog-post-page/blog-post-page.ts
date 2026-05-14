import { Component, OnInit, inject, signal, HostListener } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NavbarComponent } from '../../components/navbar/navbar';
import { FooterComponent } from '../../components/footer/footer';
import { BlogService } from '../../services/blog.service';
import { BlogPost } from '../../models/blog-post.model';
import { DatePipe } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { LucideAngularModule, Twitter, Linkedin, Facebook, Link2, Share2, MessageCircle } from 'lucide-angular';

@Component({
  selector: 'app-blog-post-page',
  imports: [RouterLink, NavbarComponent, FooterComponent, DatePipe, LucideAngularModule],
  templateUrl: './blog-post-page.html',
  styleUrl: './blog-post-page.scss',
})
export class BlogPostPageComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private blog = inject(BlogService);
  private sanitizer = inject(DomSanitizer);

  readonly Twitter = Twitter;
  readonly Linkedin = Linkedin;
  readonly Facebook = Facebook;
  readonly Link2 = Link2;
  readonly Share2 = Share2;
  readonly MessageCircle = MessageCircle;

  post = signal<BlogPost | undefined>(undefined);
  safeContent = signal<SafeHtml>('');
  copied = signal(false);

  @HostListener('contextmenu', ['$event'])
  onRightClick(event: MouseEvent) {
    event.preventDefault();
    return false;
  }

  ngOnInit() {
    const slug = this.route.snapshot.paramMap.get('slug') ?? '';
    this.blog.getBySlug(slug).subscribe(found => {
      this.post.set(found);
      this.safeContent.set(this.sanitizer.bypassSecurityTrustHtml(found.content));
    });
  }

  get pageUrl() {
    return typeof window !== 'undefined' ? window.location.href : '';
  }

  shareTwitter() {
    const p = this.post();
    if (!p) return;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(p.title)}&url=${encodeURIComponent(this.pageUrl)}&via=mozulafrica`;
    window.open(url, '_blank', 'width=600,height=400');
  }

  shareLinkedIn() {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(this.pageUrl)}`;
    window.open(url, '_blank', 'width=600,height=500');
  }

  shareFacebook() {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(this.pageUrl)}`;
    window.open(url, '_blank', 'width=600,height=400');
  }

  shareWhatsApp() {
    const p = this.post();
    if (!p) return;
    const url = `https://wa.me/?text=${encodeURIComponent(p.title + ' ' + this.pageUrl)}`;
    window.open(url, '_blank');
  }

  copyLink() {
    navigator.clipboard.writeText(this.pageUrl).then(() => {
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    });
  }
}
