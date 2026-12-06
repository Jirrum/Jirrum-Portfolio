export default (Alpine) => {
  // The footer's email button: copies the address and says "Copied!" for a moment.
  Alpine.data('copyEmail', (email) => ({
    email,
    copied: false,
    async copy() {
      await navigator.clipboard.writeText(this.email);
      this.copied = true;
      setTimeout(() => (this.copied = false), 1500);
    },
  }));

  // Highlights the sidebar link of the section being read.
  Alpine.data('scrollSpy', () => ({
    active: '',
    pinned: null,
    sections: [],

    init() {
      this.sections = [...this.$el.querySelectorAll('article section[id]')];

      const update = () => {
        if (this.pinned) {
          this.active = this.pinned;
          return;
        }
        // The current section is the last one whose top has passed the reading line.
        const line = window.innerHeight * 0.25;
        let current = this.sections[0]?.id ?? '';
        for (const section of this.sections) {
          if (section.getBoundingClientRect().top <= line) current = section.id;
        }
        // Short final sections never reach the line, so the last one wins at the page bottom.
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        if (atBottom && this.sections.length) current = this.sections.at(-1).id;
        this.active = current;
      };

      window.addEventListener('scroll', update, { passive: true });
      // A clicked link stays highlighted until the visitor scrolls by hand.
      ['wheel', 'touchmove', 'keydown'].forEach((type) =>
        window.addEventListener(type, () => (this.pinned = null), { passive: true }),
      );
      update();
    },

    select(id) {
      this.pinned = id;
      this.active = id;
    },
  }));

  // Copy button on a lesson's code box: copies the text of the box's <code>.
  Alpine.data('copyCode', () => ({
    copied: false,
    async copy() {
      await navigator.clipboard.writeText(this.$root.querySelector('code').textContent);
      this.copied = true;
      setTimeout(() => (this.copied = false), 1500);
    },
  }));

  // A lesson's ingredients checklist: remembers the ticks per lesson in this browser,
  // and counts them so the page can say "All set" once everything is gathered.
  Alpine.data('ingredients', (lesson) => ({
    total: 0,
    count: 0,

    init() {
      const key = `ingredients:${lesson}`;
      const boxes = [...this.$el.querySelectorAll('input[type="checkbox"]')];
      // Saved by the item's text, not its position, so editing the list never ticks the wrong item.
      const name = (box) => box.closest('label').textContent.trim();
      this.total = boxes.length;

      let saved = [];
      try {
        saved = JSON.parse(localStorage.getItem(key)) ?? [];
      } catch {}
      boxes.forEach((box) => (box.checked = saved.includes(name(box))));
      this.count = boxes.filter((box) => box.checked).length;

      this.$el.addEventListener('change', () => {
        const ticked = boxes.filter((box) => box.checked);
        this.count = ticked.length;
        try {
          localStorage.setItem(key, JSON.stringify(ticked.map(name)));
        } catch {}
      });
    },
  }));

  // Reveal [data-reveal] elements as they scroll into view, and hide them again once they
  // drop back below the screen, so they reveal again on the next scroll down (styles in global.css).
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        } else if (entry.boundingClientRect.top > 0) {
          // Only hide cards that left through the bottom; ones scrolled past the top stay visible.
          entry.target.classList.remove('is-visible');
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  );
  document.documentElement.classList.add('js-reveal');
  document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
};
