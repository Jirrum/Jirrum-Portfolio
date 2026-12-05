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
};