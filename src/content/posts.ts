import { ComponentType } from 'react';
import findingFmd, { meta as findingFmdMeta } from './posts/finding-functional-medicine-doctor';
import fmVsConventional, { meta as fmVsConventionalMeta } from './posts/functional-vs-conventional-medicine';
import mmjCard, { meta as mmjCardMeta } from './posts/how-to-get-medical-marijuana-card';
import cannabisPain, { meta as cannabisPainMeta } from './posts/cannabis-and-chronic-pain-evidence-2026';
import periVsMeno, { meta as periVsMenoMeta } from './posts/perimenopause-vs-menopause';
import glp1, { meta as glp1Meta } from './posts/glp-1-functional-medicine-perspective';
import sleep, { meta as sleepMeta } from './posts/cant-sleep-through-the-night';
import leakyGut, { meta as leakyGutMeta } from './posts/leaky-gut-symptoms-and-healing';
import lowT, { meta as lowTMeta } from './posts/low-testosterone-symptoms-in-men';
import cbdThc, { meta as cbdThcMeta } from './posts/cbd-vs-thc-for-anxiety';
import artemis, { meta as artemisMeta } from './posts/time-under-temperature-artemis-t-shape-2';
import bioAge, { meta as bioAgeMeta } from './posts/biological-age-test-longevity-blood-panel';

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
  /** Written for clinicians: marks the audience as clinicians and hides the patient next-step box. */
  clinician?: boolean;
}

export interface Post extends PostMeta {
  Component: ComponentType;
}

// Authoritative, in-repo content registry. Add new posts here.
export const posts: Post[] = [
  { ...findingFmdMeta, Component: findingFmd },
  { ...fmVsConventionalMeta, Component: fmVsConventional },
  { ...mmjCardMeta, Component: mmjCard },
  { ...cannabisPainMeta, Component: cannabisPain },
  { ...periVsMenoMeta, Component: periVsMeno },
  { ...glp1Meta, Component: glp1 },
  { ...sleepMeta, Component: sleep },
  { ...leakyGutMeta, Component: leakyGut },
  { ...lowTMeta, Component: lowT },
  { ...cbdThcMeta, Component: cbdThc },
  { ...bioAgeMeta, Component: bioAge },
  { ...artemisMeta, Component: artemis },
].sort((a, b) => (a.date < b.date ? 1 : -1));

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getPostSlugs(): string[] {
  return posts.map((p) => p.slug);
}
