# React 19.2 suspense boundary SSR issue

## Overview

This repo reproduces a React 19.2 suspense boundary SSR issue in Next.js [facebook/react issue #35460](https://github.com/facebook/react/issues/35460).
You'll see suspense boundaries containing large HTML content that can't possibly throw/suspend, yet the fallback is rendered in the server HTML.

Run the dev server and open `http://localhost:3000` (app router) or `https://localhost:3000/pages` (pages router) with devtools open.
You can see the server HTML in the network tab of the GET request or with JavaScript disabled.

Versions affected:

- Next.js: 16.2.1-canary.4, 15.5.14
- React: 19.2.4, 19.2.0 (not 18.3.1, 19.1.5)

# Root Cause

React 19.2 introduces a new outlining feature where suspense boundaries with content >12800 bytes will render the fallback for streaming purposes.

Related React PRs:
- [facebook/react pull #33027](https://github.com/facebook/react/pull/33027)
- [facebook/react pull #33029](https://github.com/facebook/react/pull/33029)

The 12800 number is the default, but can be configured with the `progressiveChunkSize` option on `renderToReadableStream` ([docs](https://react.dev/reference/react-dom/server/renderToReadableStream)). The workaround is to set `progressiveChunkSize: Infinity`.

# React or Next.js issue?

Unfortunately, the React team hasn't commented on whether the behavior is intended or not, but at least pure React users are able to use the above described workaround.

Would it make sense for Next.js to expose a way to configure this option?
