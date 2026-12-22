# react-staggerlane

Reveal cards in sequence when a section enters the viewport. Keyboard focus cancels the animation immediately so the focused control stays visible.

## Install from GitHub

```sh
npm install git+https://github.com/kalai7788/react-staggerlane.git
```

## Example

```jsx
import { StaggerLane } from 'react-staggerlane';

export function Features() {
  return <StaggerLane step={70} duration={400} distance={18}>
    <article>Plan the route</article>
    <article>Invite friends</article>
    <article>Share the itinerary</article>
  </StaggerLane>;
}
```

## Integration notes

Timing uses milliseconds and distance uses CSS pixels. The maximum start delay is 900 ms. Use once={false} to replay on entry or change replayKey after replacing the direct children. Reduced motion skips the effect. Without Web Animations the content stays visible.

## Development

React 18+ · ESM · TypeScript declarations included. Run `npm install` and `npm test` on Node 22.

MIT · [Kalaiyarasu](https://github.com/kalai7788)
