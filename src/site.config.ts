/**
 * Who's behind the lab. Shown in the hero byline and the footer.
 * Replace the placeholders; any field left empty ('') is simply not shown.
 */
export const author = {
  name: 'Tawhid Maruf',
  /** One specific line about what you make. Keep it short. */
  bio: 'Born curious. Builds things to find out what happens.',
  /** Optional photo or avatar in /public, e.g. '/avatar.jpg' (square, at least 96x96). */
  avatar: '/avatar.png',
  /** Shown in this order. Remove any you don't use. */
  links: [
    // { label: 'GitHub', href: 'https://github.com/your-handle' },
    // { label: 'X', href: 'https://x.com/your-handle' },
    // { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-handle' },
    // { label: 'Email', href: 'mailto:you@example.com' },
  ] as { label: string; href: string }[],
};
