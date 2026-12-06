// The courses (called paths in the code), in the order they appear on the site.
// A lesson joins a path through the `path` field in its front matter.
// topic is the plain name on the course card; icon and color style its picture.
export const paths = [
  { id: 'web', topic: 'HTML, Tailwind and Alpine.js', icon: 'heroicons:code-bracket', color: 'sky', title: 'Start cooking', text: 'Build your first web page, from a blank file to something that reacts.' },
  { id: 'laravel', topic: 'Laravel and PHP', icon: 'heroicons:server-stack', color: 'rose', title: 'The kitchen behind the scenes', text: 'Meet Laravel and build a small menu app with pages, a database and forms.' },
  { id: 'chatbot', topic: 'Python and Gemini', icon: 'heroicons:chat-bubble-left-right', color: 'violet', title: 'Talk to your guests', text: 'Build a chatbot in Python, from a simple bot to a real AI one powered by Google’s Gemini.' },
  { id: 'electronics', topic: 'Arduino', icon: 'heroicons:cpu-chip', color: 'amber', title: 'Cook with electricity', text: 'Make lights blink, read buttons and dials, and build your own kitchen timer with an Arduino.' },
  { id: 'data', topic: 'Google Sheets', icon: 'heroicons:table-cells', color: 'emerald', title: 'Count the groceries', text: 'Use Google Sheets to organise numbers, make charts, look things up and clean up messy data.' },
] as const;

export type PathId = (typeof paths)[number]['id'];
