import { getCollection, type CollectionEntry } from 'astro:content';
import { paths } from '../data/docs';

export type Lesson = CollectionEntry<'lessons'>;
export type Course = Awaited<ReturnType<typeof getPaths>>[number];

// "web/first-website" -> "web", the folder the lesson lives in.
export const courseOf = (lesson: Lesson) => lesson.id.split('/')[0];

// Every course with its lessons in order. Courses with no lessons yet are left out.
// A lesson in a folder that isn't a course stops the build, the way a schema error does.
export async function getPaths() {
  const lessons = await getCollection('lessons');
  const ids: string[] = paths.map((p) => p.id);
  const stray = lessons.find((l) => !ids.includes(courseOf(l)));
  if (stray) throw new Error(`Lesson "${stray.id}" is in a folder that isn't a course. Use one of: ${ids.join(', ')}.`);

  return paths
    .map((path) => ({
      ...path,
      lessons: lessons.filter((l) => courseOf(l) === path.id).sort((a, b) => a.data.order - b.data.order),
    }))
    .filter((path) => path.lessons.length > 0);
}

export const courseHref = (id: string) => `/courses/${id}/`;
export const lessonHref = (id: string) => `/courses/${id}/`; // the id already holds the course folder

// 1 -> "01", for the numbers in the sidebar.
export const pad = (n: number) => String(n).padStart(2, '0');

// Adds up a course's lesson times ("25 minutes") into "2 hr 15 min".
export function totalTime(lessons: Lesson[]) {
  const minutes = lessons.reduce((sum, l) => sum + (parseInt(l.data.time) || 0), 0);
  const h = Math.floor(minutes / 60), m = minutes % 60;
  return [h && `${h} hr`, m && `${m} min`].filter(Boolean).join(' ');
}
