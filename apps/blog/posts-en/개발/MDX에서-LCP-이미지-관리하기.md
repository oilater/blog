---
title: An idea for marking the LCP image in MDX
slug: marking-the-lcp-image-in-mdx
---

One of the things I kept thinking about while building this blog was how to manage the **LCP image** separately from **images that can load later**.

## 📝 The problem

With the MDX library `next-mdx-remote`, you usually style markdown tag by tag, like this.

```tsx
export const components: MDXComponents = {
  ul: (props) => <ul className="markdown-ul" {...props} />,
  ol: (props) => <ol className="markdown-ol" {...props} />,
  li: (props) => <li className="markdown-li" {...props} />,
  img: (props: ImageProps) => <Image {...props} />, // next/image, detailed settings omitted
  // ...
}
```

**Whatever you set here applies to every element of that type.** That makes it hard to control a single image.

If I set `priority` here, every image loads earlier and they all compete for bandwidth. If I leave it out, the first visible image loads late and readers stare at a blank space.

## 🔥 Goals

So I set out to improve it with these points in mind.

1. Load the LCP image in the viewport quickly, but leave images outside the viewport alone.
	- How do I tell them apart, though...
2. Reduce dimensions and quality, but not so far that readers notice.
3. Get a Good score even on relatively slow mobile connections.

## 🔧 Test setup

To get as close as possible to what real users experience, I used the following settings.

- CPU: 4x slowdown
- Network: Slow 4G
- Incognito tab (I skipped this at first)
- Device: mobile

## ✏️ Measuring with the Performance tab

>The first measurement gave an LCP of 3.08 seconds.

The first problem that stood out was, as expected, **when the image started loading**. HTTP/2 supports multiplexing, so many resources can be requested at once. But images have a low load priority by default. Since I gave the browser no hints, the image started loading much later than the CSS and JS.

![First LCP measurement](/posts/2026-01-27/first-lcp.png)


## 🏞️ Separating the LCP image

### IntersectionObserver?

My first thought was, *"Should I use IntersectionObserver to detect whether an image is in the viewport?"* But that would mean turning the page itself into a client component, which makes LCP slower. The image download would have to wait until the browser had downloaded the JavaScript.

### Using the alt attribute

I got the idea while chatting with Claude.

```tsx
![Study cafe](/posts/2026-01-20/study-cafe.jpg)
```

This is how an image looks in a markdown file. `[Study cafe]` becomes the image's `alt` attribute. I realized I could add `[lcp]` to the alt text, then parse it in the image component and handle that image differently.

```tsx
// Parses the alt text
function parseAlt(alt: string) {
  const isLCP = alt.includes('[lcp]')
  const altText = alt.replace('[lcp]', '').trim()
  
  return { isLCP, alt: altText }
}
```

### Setting priority

Setting `priority` on next/image applies `loading='eager'` and adds `<link rel="preload">` to the `<head>`. With only that in place, the priority column in the Network tab showed `'Low -> High'`, so I explicitly set `fetchPriority` to high to make it `'High'` from the start.

```tsx showLineNumbers {6, 12, 15, 16}
export function MdxImage(props: ImageProps) {
  if (!props.src) return null;
  const width = Number(props.width) || IMG_DEFAULT_WIDTH;
  const height = Number(props.height) || IMG_DEFAULT_HEIGHT;
  
  const { isLCP, alt } = parseAlt(props.alt);
  
  return (
	<span className="markdown-img-wrapper">
	  <Image className="markdown-img"
	    src={props.src}
		alt={alt}
		width={width}
		height={height}
		priority={isLCP}
		fetchPriority={isLCP ? 'high' : 'auto'} // default: auto
		// other settings
	  />
	</span>
  );
}
```

When I measured again, LCP had dropped by more than 400ms, from 3.08s to 2.60s, and the graph in the Network section showed the image loading earlier. But it was still over 2.5 seconds, which meant **Needs Improvement**.

![Second LCP measurement](/posts/2026-01-27/need-improve-lcp.png)

### Next.js doesn't optimize everything for you

As the **Improve image delivery** warning at the bottom says, the image was unnecessarily large. Its dimensions were part of it, but when I saw that the file itself was hundreds of kilobytes, I realized my mistake.

With next/image, even if you supply a jpg, browsers that support avif or webp automatically download those formats instead. I had relied on that, and simply copied the photo from my phone straight into public. In the end, the image being sent has to be smaller to begin with. So I converted it to a smaller file at https://squoosh.app/.

![Third LCP measurement](/posts/2026-01-27/good-lcp.png)

That cut roughly another 700ms, from 2.60s to 1.89s, and brought it into the Good range.


## Adding a blur-up effect

Even with LCP in a healthy range, readers still see a blank space for a moment. So I applied `placeholder="blur"`. A blurry image appears first and then resolves into the real one. I love effects like this. It's good for the user experience, but it's also just fun, and I keep refreshing the page to watch it, haha.

The approach is to read a local image and convert it into a small Base64 string, so there is no network request at all. A library called sharp makes it easy to generate the blurred image.

```tsx
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

export async function getBlurDataURL(imagePath: string) {
  const path = path.join(process.cwd(), 'public', imagePath);
  const buffer = await fs.readFile(path);
  const blurBuffer = await sharp(buffer).resize(20).blur(1).toFormat('jpeg', { quality: 20 }).toBuffer();

  return `data:image/jpeg;base64,${blurBuffer.toString('base64')}`;
}
```

These are the settings for now, though I'd like to make the transition feel a bit more natural.

Then set `placeholder` and `blurDataURL` on the Image like this.

```tsx
// Example inside a component
const blurDataURL = getBlurDataURL('/images/japan-trip.webp');

return (
  <Image
    placeholder="blur"
    blurDataURL={blurDataURL}
  />
);
```

Now a low-quality blurred image shows until the real one is ready, and then it gets swapped out. That's a much better experience than showing a blank space.
