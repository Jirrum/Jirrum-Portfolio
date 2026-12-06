import { getCollection, type CollectionEntry } from 'astro:content';
import { courses } from '../data/courses';

export type Lesson = CollectionEntry<'lessons'>;
export type Course = Awaited<ReturnType<typeof getCourses>>[number];

// "web/first-website" -> "web", the folder the lesson lives in.
const courseOf = (lesson: Lesson) => lesson.id.split('/')[0];

// Every course with its lessons in order. Courses with no lessons yet are left out.
// A lesson in a folder that isn't a course stops the build, the way a schema error does.
export async function getCourses() {
  const lessons = await getCollection('lessons');
  const ids: string[] = courses.map((course) => course.id);
  const stray = lessons.find((lesson) => !ids.includes(courseOf(lesson)));
  if (stray) throw new Error(`Lesson "${stray.id}" is in a folder that isn't a course. Use one of: ${ids.join(', ')}.`);

  return courses
    .map((course) => ({
      ...course,
      lessons: lessons.filter((lesson) => courseOf(lesson) === course.id).sort((a, b) => a.data.order - b.data.order),
    }))
    .filter((course) => course.lessons.length > 0);
}

// The address of a course ("web") or a lesson ("web/first-website"): ids are paths.
export const courseUrl = (id: string) => `/courses/${id}/`;

// 1 -> "01", for the numbers in the sidebar.
export const pad = (n: number) => String(n).padStart(2, '0');

// Adds up a course's lesson minutes into "2 hr 15 min".
export function totalTime(lessons: Lesson[]) {
  const minutes = lessons.reduce((sum, lesson) => sum + lesson.data.minutes, 0);
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return [h && `${h} hr`, m && `${m} min`].filter(Boolean).join(' ');
}
