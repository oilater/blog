---
title: Why does Emotion blow up in the App Router?
slug: why-emotion-breaks-in-app-router
---

![Emotion thumbnail: a Korean judge saying "No. I'm not changing it. I have no intention of changing it. Now go home."[lcp]](/posts/2026-01-21/emotion-thumbnail.webp)

A few months ago, I migrated my portfolio from React to Next.

Most of the components that used Emotion started throwing errors. Oddly enough, adding `'use client'` made the errors go away, but I ended up in a situation where every single component needed `'use client'`. At that point there's no reason to use Next at all. So I dropped Emotion and switched to Vanilla-Extract.

Emotion worked fine with SSR (Server Side Rendering) before Next 13. So why does using it in the App Router without `'use client'` cause errors?

## A little background
### How SSR (Server Side Rendering) works

The biggest limitation of SSR before Next.js 13 was that **components get called twice, once on the server and once on the client**. Even after the server runs a component and sends the resulting HTML, the browser still has to go through hydration: it calls the component again and attaches events and state to the existing DOM. So components that already ran on the server are also included in the JavaScript bundle and run again on the client.

### How RSC (React Server Components) works

RSC (React Server Components) split where components run into server and client. Server components are called only on the server, which sends a lightweight RSC Payload and HTML. Client components go through the same hydration process as before. **That's why even components marked `'use client'` are still server-side rendered by default.**

## Emotion with SSR

First, let's look at how Emotion was able to run in an SSR environment.

1. The server calls `<App />`, the top-level component, with renderToString.

```javascript
const html = renderToString(<App />);
// html = '<button class="css-abc123">Click</button>'
```

2. The components inside App, such as Button, get called.

```jsx
const Button = styled.button`color: red;`;

function App() {
  return <Button>Click</Button>;
}
```

3. Each time a styled component is evaluated during renderToString, Emotion generates its styles and registers them in a cache.

```javascript
collectedStyles = {
  'css-abc123': 'color: red;'
}
```

4. Once the HTML is complete, `extractCritical(html)` extracts the CSS that's actually in use. It also returns a modified version of the HTML, adjusted so that the server's HTML matches what Emotion will produce when it runs again on the client as closely as possible.

```javascript
const { html: criticalHtml, css, ids } = extractCritical(html)
```

5. The extracted CSS is sent along with the HTML.

```tsx showLineNumbers {4,6}
const fullHtml = `
  <html>
    <head>
	  <style data-emotion="css ${ids.join(' ')}">
        ${css}
      </style>
    </head>
    <body>${criticalHtml}</body>
  </html>
`;
```

6. The client also downloads the full JS bundle, which includes the Emotion library. It then calls `hydrate(ids)`, handing Emotion the same ids that were extracted on the server. This puts the styles the server already inserted into the cache, so they don't get inserted twice.

```tsx
import { hydrate } from '@emotion/css'

hydrate(ids)
```

To sum up, the styles are already in a `<style>` tag in the `<head>`, so the browser applies them right away. Then the Emotion runtime is initialized during hydration, ready to handle dynamic style changes such as a button's `hover`.

## Why Emotion doesn't work in server components

With RSC, server components run only on the server, and their JavaScript is never sent to the client. The server uses the result of running them to build the RSC Payload, which contains the data needed to reconstruct the React tree.

- Page information and the expected output
- The fallback to show while in a `<Suspense>` state
- All props passed from server components to client components

The client interprets the RSC Payload, merges it with the existing React tree, and updates the DOM where needed. On the first page load, though, React hasn't been initialized yet, so the server generates HTML and sends that too. After that, when we do something like navigate, we receive only the RSC Payload. If you watch the network tab while moving between pages, you can actually see files like `_rsc=1r34m`.

```
// Only the React tree structure is here. There's no CSS-related data.
// It holds only serialized data, so functions like Emotion's styled can't be included.
0:{"b":"6cQe1V7CgVBLUCgp_BZws",
"f":[[["",{"children":["__PAGE__",{},
"$undefined","$undefined","$undefined",3]},
"$undefined","$undefined",true,3],null,[null,null],true]],"S":false}
```

**The RSC Payload carries no information about styles.** So there's no way for the Emotion styles collected on the server to reach the client.

The more fundamental reason is that **a server component's JavaScript is never sent to the client.** With traditional SSR, components rendered during hydration, and Emotion got to run along with them. With RSC, the client doesn't even have the server component's JavaScript file, so Emotion never gets a chance to run.

Then couldn't we use extractCritical, like we saw with SSR, to apply the styles on the server before sending the page? That crossed my mind too. But when you use `<Suspense fallback={}>` in the App Router, the HTML is streamed in pieces. `extractCritical` extracts styles after the entire HTML is complete, so **the two are structurally incompatible.** And even if you could send the initial styles, dynamic styling still wouldn't work.

### The GitHub issue discussions at the time

Looking through the GitHub issues, I found that MUI was using Emotion as its internal styling engine at the time. The Emotion team said that Next.js had gone ahead with the version 13 update without properly communicating with library authors, and that Styled-Components was in much the same situation as Emotion.

>Next.js rushed the release of their docs without consulting library authors. The mentioned Styled-Components "support" looks almost exactly the same as the Emotion support can look like (see the comment [here](https://github.com/emotion-js/emotion/issues/2928#issuecomment-1293012737)). There is no special API in SC that integrates with RSC in any special way.

The Emotion team also posted some code as an alternative that lets you keep the Root Layout as a server component, but it was only a workaround. It applies just the initial styles, and everything else you style still needs `'use client'`.

https://github.com/emotion-js/emotion/issues/2928#issuecomment-1293012737

>We may want to add an explicit API for this but this works today:
```tsx
// app/emotion.tsx
"use client";
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import { useServerInsertedHTML } from "next/navigation";
import { useState } from "react";

export default function RootStyleRegistry({
  children,
}: {
  children: JSX.Element;
}) {
  const [cache] = useState(() => {
    const cache = createCache({ key: "css" });
    cache.compat = true;
    return cache;
  });

  useServerInsertedHTML(() => {
    return (
      <style
        data-emotion={`${cache.key} ${Object.keys(cache.inserted).join(" ")}`}
        dangerouslySetInnerHTML={{
          __html: Object.values(cache.inserted).join(" "),
        }}
      />
    );
  });

  return <CacheProvider value={cache}>{children}</CacheProvider>;
}

// app/layout.tsx
import RootStyleRegistry from "./emotion";

// The layout doesn't have "use client", but everywhere else ends up needing it
export default function RootLayout({ children }: { children: JSX.Element }) {
  return (
    <html>
      <head></head>
      <body>
        <RootStyleRegistry>{children}</RootStyleRegistry>
      </body>
    </html>
  );
}

// app/page.tsx
/** @jsxImportSource @emotion/react */
"use client";

export default function Page() {
  return <div css={{ color: "green" }}>something</div>;
}
```

## Conclusion

I was curious about how vanilla-extract works, which we use at my company, and while looking into it I started wondering, "So why can't you use Emotion in Next?" That's how this post came about.

Back when I first ran into it, I just thought, "*Ugh, I guess Emotion isn't compatible with Next*" and moved on. This time I kept thinking and digging, and I learned a lot from it.

So in Next, **use build-time CSS** like vanilla-extract or panda CSS. Build-time CSS is extracted into static CSS files when you build, so it needs no JavaScript at runtime. It works in server components without any trouble.

## References

https://emotion.sh/docs/ssr#extractcritical
https://github.com/emotion-js/emotion/issues/2928#issuecomment-1408650306
https://github.com/emotion-js/emotion/issues/2978
https://nextjs.org/learn/dashboard-app/streaming
https://roy-jung.github.io/250323-react-server-components/
