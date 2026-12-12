# Changes and explanation

- The competition card already looked like a button and was focusable, but only handled clicks. Enter and Space now trigger the same action and focus is visible.
- The gallery moves focus into its modal, keeps Tab within its controls and restores focus when it closes. Arrow-key navigation and Escape are retained.
- Image URLs are rooted at /images so a trailing slash on a route does not point at a nonexistent nested image folder. Gallery route casing is consistent.
- Netlify's rewrite lets a browser refresh a client-side page; React alone cannot configure the host's HTTP routing.
- Removed duplicate exported website files. The Vite source is the maintained implementation. Team identity replaces Vite starter metadata.

Demonstrate the keyboard flow and a direct /gallery refresh. Explain the website as a React content site using team-supplied material, not a backend platform or authorship of the team's vehicle. These maintenance changes used coding-assistant help.
