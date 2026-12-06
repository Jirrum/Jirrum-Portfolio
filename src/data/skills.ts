export type Group = {
  title?: string; // small uppercase heading; leave out for a plain list
  tools: string[];
  more?: boolean; // adds a dashed "and more" chip
};

export type Color = 'blue' | 'violet' | 'emerald' | 'amber' | 'pink' | 'orange' | 'red' | 'cyan' | 'lime' | 'sky';

export type Skill = {
  id: string; // anchor, e.g. /skills#fullstack
  title: string;
  icon: string; // Heroicons name, or a local icon from src/icons
  color: Color; // icon and glow colour on hover
  size: 'full' | 'half' | 'third'; // width on large screens
  featured?: boolean; // blue gradient and glow
  description?: string;
  groups: Group[];
};

export const skills: Skill[] = [
  {
    id: 'fullstack',
    title: 'Fullstack Engineer',
    icon: 'heroicons:code-bracket',
    color: 'blue',
    size: 'full',
    featured: true,
    groups: [
      { title: 'Languages', tools: ['HTML', 'CSS', 'SCSS', 'JavaScript', 'Python', 'PHP', 'SQL', 'Bash'] },
      {
        title: 'Frameworks',
        tools: ['Laravel', 'SvelteKit', 'Express.js', 'Tailwind CSS', 'Alpine.js', 'Blade Templates'],
      },
      { title: 'Runtime and tooling', tools: ['Node.js', 'Vite', 'XAMPP', 'Herd', 'Git', 'GitHub', 'VS Code'] },
      { title: 'Data and cloud', tools: ['MySQL', 'Firebase', 'Amazon S3', 'Laravel Cloud'] },
    ],
  },
  {
    id: 'ai-chatbot',
    title: 'AI Chatbot Developer',
    icon: 'heroicons:chat-bubble-left',
    color: 'violet',
    size: 'half',
    description: 'Built conversational bots for support, learning, and task automation using NLP and ML APIs.',
    groups: [{ tools: ['Python', 'Node.js', 'Hugging Face', 'OpenAI API', 'Gemini API'] }],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    icon: 'heroicons:chart-bar',
    color: 'emerald',
    size: 'half',
    groups: [
      { title: 'Analysis', tools: ['Google Sheets', 'SQL', 'Python'] },
      { title: 'Notebooks', tools: ['Google Colab'], more: true },
    ],
  },
  {
    id: 'electronics-iot',
    title: 'Electronics & IoT',
    icon: 'heroicons:cpu-chip',
    color: 'amber',
    size: 'full',
    description: 'Engineered smart systems and automated solutions using microcontrollers and edge AI.',
    groups: [
      { title: 'Language', tools: ['C++'] },
      { title: 'Boards', tools: ['ESP32', 'ESP8266', 'Arduino Uno R3'] },
      {
        title: 'Components',
        tools: ['HC-SR04', 'Servo', 'Motor Driver', 'LCD', '320 x 240 LCD TFT Touch', 'Ai-Thinker VC-02'],
        more: true,
      },
      { title: 'Design and simulation', tools: ['KiCad', 'Tinkercad'] },
    ],
  },
  {
    id: '3d-artist',
    title: '3D Artist',
    icon: 'heroicons:cube',
    color: 'pink',
    size: 'third',
    groups: [{ tools: ['Blender', 'SOLIDWORKS', 'Fusion 360', 'Planner 5D'] }],
  },
  {
    id: 'graphics-design',
    title: 'Graphics and Design',
    icon: 'heroicons:pencil',
    color: 'orange',
    size: 'third',
    groups: [{ tools: ['Adobe', 'Corel', 'Figma'] }],
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    icon: 'heroicons:video-camera',
    color: 'red',
    size: 'third',
    groups: [{ tools: ['CapCut'] }],
  },
  {
    id: 'desktop-software',
    title: 'Desktop Software',
    icon: 'heroicons:computer-desktop',
    color: 'cyan',
    size: 'third',
    groups: [{ tools: ['Electron.js', 'Rust', 'Turing'] }],
  },
  {
    id: 'problem-solving',
    title: 'Problem Solving',
    icon: 'target',
    color: 'lime',
    size: 'third',
    groups: [{ tools: ['LeetCode', 'Human Benchmark'] }],
  },
  {
    id: 'productivity',
    title: 'Productivity',
    icon: 'heroicons:document-text',
    color: 'sky',
    size: 'third',
    groups: [{ tools: ['Google Docs', 'Obsidian', 'Jirrum Academy'] }],
  },
];

// Tools in one skill, and unique tools across all of them (Python appears three times but counts once).
export const toolCount = (skill: Skill) => skill.groups.reduce((sum, g) => sum + g.tools.length, 0);
export const totalTools = new Set(skills.flatMap((s) => s.groups.flatMap((g) => g.tools))).size;
