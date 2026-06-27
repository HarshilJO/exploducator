import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { RevealComponent } from '../../shared/components/reveal/reveal.component';
import { environment, BlogPostVideo } from '../../../environments/environment';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, PageHeroComponent, RevealComponent],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.scss'
})
export class BlogComponent implements OnInit {
  channel = environment.youtubeChannel;
  allVideos: BlogPostVideo[] = [];
  filteredVideos: BlogPostVideo[] = [];
  featuredVideo?: BlogPostVideo;
  
  categories: string[] = ['All', 'University Strategy', 'Partner Showcase', 'Vlog & Insights', 'Recruitment', 'Summits', 'Academy'];
  activeCategory = 'All';

  activePlayerModal: BlogPostVideo | null = null;
  safeVideoUrl: SafeResourceUrl | null = null;

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit(): void {
    this.allVideos = environment.blogVideos;
    this.featuredVideo = this.allVideos.find(v => v.featured) || this.allVideos[0];
    this.filterByCategory('All');
  }

  filterByCategory(cat: string): void {
    this.activeCategory = cat;
    if (cat === 'All') {
      this.filteredVideos = this.allVideos;
    } else {
      this.filteredVideos = this.allVideos.filter(v => v.category === cat);
    }
  }

  playVideo(video: BlogPostVideo): void {
    this.activePlayerModal = video;
    const embedUrl = `https://www.youtube-nocookie.com/embed/${video.youtubeVideoId}?autoplay=1&rel=0`;
    this.safeVideoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);
  }

  closeModal(): void {
    this.activePlayerModal = null;
    this.safeVideoUrl = null;
  }
}
