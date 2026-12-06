// The courses (called paths in the code), in the order they appear on the site.
// A lesson joins a path through the `path` field in its front matter.
export const paths = [
  { id: 'web', title: 'Start cooking', text: 'Build your first web page, from a blank file to something that reacts.' },
  { id: 'laravel', title: 'The kitchen behind the scenes', text: 'Meet Laravel and build a small menu app with pages, a database and forms.' },
  { id: 'chatbot', title: 'Talk to your guests', text: 'Build a chatbot in Python, from a simple bot to a real AI one powered by Google’s Gemini.' },
  { id: 'electronics', title: 'Cook with electricity', text: 'Make lights blink, read buttons and dials, and build your own kitchen timer with an Arduino.' },
  { id: 'data', title: 'Count the groceries', text: 'Use Google Sheets to organise numbers, make charts, look things up and clean up messy data.' },
] as const;

export type PathId = (typeof paths)[number]['id'];
