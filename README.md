# Parents and Children — Demo

Small demo showing a Parent component that renders multiple Child components.

Usage

- Install dependencies:

```bash
npm install
```

- Start dev server:

```bash
npm run dev
```

Behavior

- Each `Child` receives a `header`, `content` and an `onAction` callback from the `Parent`.
- A `Child` has an input and an action button. Clicking the button emits the new content to the `Parent`.
- The `Parent` updates the corresponding child's content when it receives the event.
