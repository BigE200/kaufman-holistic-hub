import { ComponentType } from 'react';
import findingFmd, { meta as findingFmdMeta } from './posts/finding-functional-medicine-doctor';

export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  category: string;
  tags: string[];
  date: string;
  readMinutes: number;
  author: string;
  pillar?: boolean;
}

export interface Post extends PostMeta {
  Component: ComponentType;
}

// Authoritative, in-repo content registry. Add new posts here.
export const posts: Post[] = [
  { ...findingFmdMeta, Component: findingFmd },
].sort((a, b) => (a.date < b.date ? 1 : -1));

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getPostSlugs(): string[] {
  return posts.map((p) => p.slug);
}
