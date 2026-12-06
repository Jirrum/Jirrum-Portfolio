import { getCollection, type CollectionEntry } from 'astro:content';
import { paths } from '../data/docs';

export type Lesson = CollectionEntry<'lessons'>;

// Every path with its lessons in order. Paths with no lessons yet are left out.
export async function getPaths() {
  const lessons = await getCollection('lessons');
  return paths
    .map((path) => ({
      ...path,
      lessons: lessons.filter((l) => l.data.path === path.id).sort((a, b) => a.data.order - b.data.order),
    }))
    .filter((path) => path.lessons.length > 0);
}

export const lessonHref = (id: string) => `/courses/${id}/`;

// 1 -> "01", for the numbers in the sidebar.
export const pad = (n: number) => String(n).padStart(2, '0');
