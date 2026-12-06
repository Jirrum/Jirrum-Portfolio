// Styles the lessons' Markdown. Sätteri parses it (astro.config.mjs); this plugin decides what
// the special parts look like.
//
// Code blocks: ```html index.html  -> dark box labelled "index.html" with a Copy button
//              ```text composer.json -> same box, no Copy button (for output and file contents)
//
// Lists:       top-level bullets -> card with ticks; numbered -> blue number circles
//
// Boxes (Sätteri's directive syntax):
//   :::analogy           amber "In the kitchen" box
//   :::taste             green "Taste test" box
//   :::own               blue "Make it your own" box
//   :::note[Title]       blue callout with a bold title
//   :::map[Left | Right] two-column table, from lines like "- left | right"
//
// A title in brackets replaces the default label: :::analogy[A pinch of salt]
import { defineMdastPlugin } from 'satteri';

// Classes for the text inside a box (paragraphs and lists), shared by every box.
const inner =
  '*:mt-2 *:text-[15px] *:leading-relaxed *:text-ink/80 [&>ul]:mt-3 [&>ul]:list-disc [&>ul]:space-y-1.5 [&>ul]:pl-5';

const boxes = {
  analogy: {
    label: 'In the kitchen',
    box: 'ring-1 ring-amber-300/70 dark:ring-amber-300/25',
    text: 'text-amber-700 dark:text-amber-300',
  },
  taste: {
    label: 'Taste test',
    box: 'ring-1 ring-emerald-300/70 dark:ring-emerald-300/25',
    text: 'text-emerald-700 dark:text-emerald-300',
  },
  own: { label: 'Make it your own', box: 'ring-1 ring-accent/30', text: 'text-accent' },
};

// An element: Sätteri renders a custom node with children as the tag in `data.hName`.
const el = (tag, className, children = []) => ({
  type: 'box',
  data: { hName: tag, hProperties: className ? { className } : {} },
  children,
});
const text = (value) => ({ type: 'text', value });

// The small blue tick in front of each item of a top-level bullet list.
const tick = () => ({
  type: 'box',
  data: {
    hName: 'svg',
    hProperties: {
      className: 'mt-1.5 h-3.5 w-3.5 shrink-0 text-accent',
      viewBox: '0 0 20 20',
      fill: 'none',
      'aria-hidden': 'true',
    },
  },
  children: [
    {
      type: 'box',
      data: {
        hName: 'path',
        hProperties: {
          d: 'M4 10l4 4 8-8',
          stroke: 'currentColor',
          'stroke-width': '1.8',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        },
      },
      children: [],
    },
  ],
});

// A list item's content: the words of a one-paragraph item, or its blocks when it has more.
const itemContent = (item) =>
  item.children.length === 1 && item.children[0].type === 'paragraph' ? item.children[0].children : item.children;

// Lists directly in the lesson (not inside a box): bullets become a card of ticks
// (like "What you learned"), numbered lists get blue number circles.
function lessonList(node) {
  if (node.ordered) {
    return el(
      'ol',
      'mt-6 space-y-3',
      node.children.map((item, i) =>
        el('li', 'flex items-start gap-3 text-[17px] leading-8 text-ink/80', [
          el(
            'span',
            'mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-semibold text-white',
            [text(String((node.start ?? 1) + i))],
          ),
          el('span', '', itemContent(item)),
        ]),
      ),
    );
  }
  return el(
    'ul',
    'mt-6 space-y-3 rounded-2xl bg-surface p-6 ring-1 ring-border',
    node.children.map((item) =>
      el('li', 'flex items-start gap-3 text-[15px] leading-relaxed text-ink', [
        tick(),
        el('span', '', itemContent(item)),
      ]),
    ),
  );
}

// A [title] arrives as the first child: a paragraph marked directiveLabel.
function takeLabel(node) {
  const first = node.children[0];
  if (first?.type === 'paragraph' && first.data?.directiveLabel) return [first.children, node.children.slice(1)];
  return [null, node.children];
}

// Splits "left | right" into the nodes before and after the first "|".
function splitRow(nodes) {
  const left = [];
  const right = [];
  let found = false;
  for (const n of nodes) {
    if (!found && n.type === 'text' && n.value.includes('|')) {
      const at = n.value.indexOf('|');
      const before = n.value.slice(0, at).trimEnd();
      const after = n.value.slice(at + 1).trimStart();
      if (before) left.push(text(before));
      if (after) right.push(text(after));
      found = true;
    } else {
      (found ? right : left).push(n);
    }
  }
  return found ? [left, right] : null;
}

function map(node) {
  const [label, body] = takeLabel(node);
  const headings = splitRow(label ?? []);
  if (!headings) throw new Error('Write the map headings like :::map[In the kitchen | On the website]');
  const list = body.find((c) => c.type === 'list');
  if (!list) throw new Error(':::map needs a list of "left | right" lines');

  const rows = list.children.map((item) => {
    const cells = splitRow(item.children[0]?.children ?? []);
    if (!cells)
      throw new Error(`Each :::map line needs a " | " between its two sides (under "${headings[0][0]?.value}")`);
    return el(
      'div',
      'grid grid-cols-1 gap-1 border-t border-border px-5 py-3.5 text-[15px] leading-relaxed sm:grid-cols-2 sm:gap-6',
      [el('span', 'font-medium text-ink', cells[0]), el('span', 'text-muted', cells[1])],
    );
  });

  return el('div', 'mt-6 overflow-hidden rounded-2xl ring-1 ring-border', [
    el('div', 'grid grid-cols-2 gap-6 bg-surface px-5 py-3 text-xs font-semibold tracking-wider text-muted uppercase', [
      el('span', '', headings[0]),
      el('span', '', headings[1]),
    ]),
    ...rows,
  ]);
}

function box(node) {
  const [label, body] = takeLabel(node);
  if (node.name === 'note') {
    if (!label) throw new Error(':::note needs a title, like :::note[Using Linux?]');
    return el('aside', `mt-12 rounded-2xl p-6 ring-1 ring-accent/30 ${inner}`, [
      el('p', 'mt-0! text-base! font-semibold text-ink!', label),
      ...body,
    ]);
  }
  const style = boxes[node.name];
  if (!style) throw new Error(`Unknown box :::${node.name}. Use analogy, taste, own, note or map.`);
  return el('aside', `mt-8 rounded-2xl p-6 ${style.box} ${inner}`, [
    el('p', `mt-0! text-xs! font-semibold tracking-wider uppercase ${style.text}`, label ?? [text(style.label)]),
    ...body,
  ]);
}

// A dark code box. The word after ``` is the language; anything after it is the label.
function codeBlock(node) {
  const lang = node.lang ?? '';
  const copyable = lang !== 'text';
  const label = node.meta || (copyable ? lang : 'output') || 'code';
  const header = [el('span', 'font-mono', [text(label)])];
  if (copyable) {
    header.push({
      type: 'box',
      data: {
        hName: 'button',
        hProperties: {
          type: 'button',
          'x-on:click': 'copy()',
          'aria-label': 'Copy this code',
          className:
            'rounded-md px-2 py-1 font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none',
        },
      },
      children: [
        {
          type: 'box',
          data: { hName: 'span', hProperties: { 'x-text': "copied ? 'Copied!' : 'Copy'", 'aria-live': 'polite' } },
          children: [text('Copy')],
        },
      ],
    });
  }
  const wrapper = el('div', 'mt-5 overflow-hidden rounded-2xl bg-[#1d1d1f] ring-1 ring-black/10 dark:ring-white/10', [
    el(
      'div',
      'flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2 text-xs text-white/60',
      header,
    ),
    el('pre', 'overflow-x-auto px-4 py-4 text-[13px] leading-relaxed text-white/90', [
      el('code', '', [text(node.value)]),
    ]),
  ]);
  if (copyable) wrapper.data.hProperties['x-data'] = 'copyCode';
  return wrapper;
}

// Puts back text the directive syntax swallowed, like "10:30" or "Note:this".
function restore(node, colons) {
  const label = node.children?.length ? node.children : [];
  return [text(colons + node.name), ...label];
}

// Two passes, in this order (see astro.config.mjs). Code goes first, so when a box is built
// around a code block, that block is already styled and simply moves into the box.
export const lessonCode = defineMdastPlugin({
  name: 'lesson-code',
  code(node, ctx) {
    ctx.replaceNode(node, codeBlock(node));
  },
  inlineCode(node, ctx) {
    ctx.replaceNode(
      node,
      el('code', 'rounded-md bg-surface px-1.5 py-0.5 font-mono text-[0.9em] text-ink ring-1 ring-border', [
        text(node.value),
      ]),
    );
  },
});

export const lessonBoxes = defineMdastPlugin({
  name: 'lesson-boxes',
  list(node, ctx) {
    // Lists inside a box or a map are handled by that box.
    if (ctx.parent(node)?.type === 'root') ctx.replaceNode(node, lessonList(node));
  },
  containerDirective(node, ctx) {
    ctx.replaceNode(node, node.name === 'map' ? map(node) : box(node));
  },
  leafDirective(node, ctx) {
    ctx.replaceNode(node, { type: 'paragraph', children: restore(node, '::') });
  },
  textDirective(node, ctx) {
    const [first, ...rest] = restore(node, ':');
    ctx.replaceNode(node, first);
    for (const n of rest.reverse()) ctx.insertAfter(node, n);
  },
});
