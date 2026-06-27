export interface BlogPostVideo {
  id: string;
  title: string;
  youtubeVideoId: string;
  date: string;
  duration: string;
  category: string;
  description: string;
  thumbnail: string;
  featured?: boolean;
}

export const environment = {
  production: false,
  contactEmail: 'operations@exploducator.com',
  subscribeReceiverEmail: 'newsletter@exploducator.com',
  socialLinks: {
    linkedin: 'https://www.linkedin.com/company/exploducator/',
    twitter: 'https://x.com/Exploducator',
    instagram: 'https://www.instagram.com/exploducator'
  },
  youtubeChannel: {
    name: 'Exploducator Official Vlogs',
    handle: '@Exploducator',
    url: 'https://www.youtube.com',
    subscribers: '12.4K+ Educators'
  },
  blogVideos: [
    {
      id: 'v1',
      title: 'Why Universities Need Exclusive Regional Partners in India',
      youtubeVideoId: 'iG9CE55wbtY', // Sir Ken Robinson educational benchmark video ID
      date: 'June 22, 2026',
      duration: '18:45',
      category: 'University Strategy',
      description: 'Aneesh Nair breaks down why traditional agency networks fail and how exclusive 1-on-1 regional representation creates lasting student pipelines.',
      thumbnail: 'https://img.youtube.com/vi/iG9CE55wbtY/hqdefault.jpg',
      featured: true
    },
    {
      id: 'v2',
      title: 'Spotlight: Our Partnership with University of South Wales',
      youtubeVideoId: '7K5eI1_B58A',
      date: 'June 10, 2026',
      duration: '14:20',
      category: 'Partner Showcase',
      description: 'Exploring articulation agreements, student mobility corridors, and academic excellence with leadership from University of South Wales (Prifysgol De Cymru).',
      thumbnail: 'https://img.youtube.com/vi/7K5eI1_B58A/hqdefault.jpg',
      featured: false
    },
    {
      id: 'v3',
      title: 'The Future of Transnational Education & Articulation MOUs',
      youtubeVideoId: 's_L01b45YjE',
      date: 'May 28, 2026',
      duration: '22:15',
      category: 'Vlog & Insights',
      description: 'Behind the scenes at our annual higher education conclave unpacking dual degrees and cross-border research frameworks.',
      thumbnail: 'https://img.youtube.com/vi/s_L01b45YjE/hqdefault.jpg',
      featured: false
    },
    {
      id: 'v4',
      title: 'Building Feeder School Networks: A Data-Driven Approach',
      youtubeVideoId: 'h11u3vtcpaY',
      date: 'May 14, 2026',
      duration: '16:50',
      category: 'Recruitment',
      description: 'How we connect global brand identities directly with premier schools and institutions across South Asia.',
      thumbnail: 'https://img.youtube.com/vi/h11u3vtcpaY/hqdefault.jpg',
      featured: false
    },
    {
      id: 'v5',
      title: 'Education Leadership Summit 2026: Highlights & Takeaways',
      youtubeVideoId: 'b4632h41b2w',
      date: 'April 30, 2026',
      duration: '12:10',
      category: 'Summits',
      description: 'Keynotes, panel discussions, and networking moments with over 500 university chancellors and education policymakers.',
      thumbnail: 'https://img.youtube.com/vi/b4632h41b2w/hqdefault.jpg',
      featured: false
    },
    {
      id: 'v6',
      title: 'Ethical Student Counseling: Exploducator Academy L3 Framework',
      youtubeVideoId: 'dQw4w9WgXcQ',
      date: 'April 15, 2026',
      duration: '25:00',
      category: 'Academy',
      description: 'A deep dive into standardizing international recruitment ethics and ensuring long-term student success abroad.',
      thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg',
      featured: false
    }
  ] as BlogPostVideo[]
};
