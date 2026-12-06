export default (Alpine) => {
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
};
