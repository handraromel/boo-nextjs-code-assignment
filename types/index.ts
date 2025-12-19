// User types
export interface User {
  id: string;
  name: string;
  avatar: string;
  personalityType: string;
  zodiacSign: string;
  enneagramType: string;
  isVerified?: boolean;
  coins?: number;
}

// Universe/Category types
export interface Universe {
  id: string;
  name: string;
  slug: string;
  soulsCount: string;
}

// Question types
export interface Question {
  id: string;
  category: string;
  title: string;
  date: string;
  likesCount: number;
  commentsCount: number;
}

// Comment/Post types
export interface Post {
  id: string;
  user: User;
  content: string;
  likesCount: number;
  commentsCount: number;
  hasImage?: boolean;
  imageUrl?: string;
  createdAt: string;
  awards?: string[];
}

// Related Post types
export interface RelatedPost {
  id: string;
  category: string;
  title: string;
  date: string;
  likesCount: number;
  commentsCount: number;
}

// Country types
export interface Country {
  code: string;
  name: string;
  flag: string;
}

// Navigation types
export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon: string;
}
