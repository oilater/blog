---
title: Building Sprinters, our in-house issue tracker
slug: building-sprinters-issue-tracker
---

Work slowed down, and I suddenly had some time on my hands.
I felt like the office freeloader, wondering "so what do I do now?", and ended up building the in-house issue tracker I'd been wishing for. (Honestly, a win.)

## 1. What was wrong with how we tracked issues

We used to manage issues in Slack. Whenever something came up, our product planner posted it in the channel. Separately, the Files tab was a jumble of specs and assorted issues with nothing to tell them apart.

![[lcp]Managing issues in Slack](/posts/2026-07-19/sprinters-1-slack.webp)

As a developer, when a thread notification arrived, I couldn't tell which issue it was about. If an issue required checking the spec, I had to open the Files tab and scroll through the list to find it. And we kept repeating the same exchanges: "Is this in progress?", "Is it on staging yet?", "Let me know when it's live!"

![Slack thread notification](/posts/2026-07-19/sprinters-2-slack.webp)

The team had tried services like Jira and Linear, but had stopped using them for these reasons.

- Jira: too many features, too complicated, and the bill of over $100 was a burden.
- Linear: we hit the limit on the number of issues.

Building our own tracker sounded like fun. I figured quite a few startups must share the same frustrations. So I set a goal: a service with only the essential features and a pleasant UX, offered as SaaS. Kind of a budget Linear... I named it **Sprinters**, as in **the people who make sprints**.

## 2. Making the case

Our planner isn't an employee of the company, but works in the same shared office. I'd heard their reaction to the idea was, why build one when there are well-known SaaS products already? I asked for a moment of their time anyway, explained the team's situation, and showed a prototype I'd put together in about a day.

![Prototype screen](/posts/2026-07-19/sprinters-3-prototype.webp)

Looking a little more convinced than before, haha, they said they'd give it a try if I built it. At that point it was only a kanban board for issues, with no concept of sprints, so they asked me to add sprint management.

## 3. Making it better

I'm the kind of person who figures things out along the way, so I didn't plan for much up front. But I kept asking myself, "How could I offer this as SaaS?" and added features one by one. Building something while wrestling with questions like that turned out to be a great experience in itself. These are the things I cared about most.

### 3-1. Give people autonomy

##### 3-1-1. No space exists by default

First, I needed the concept of a **workspace**. Anyone should be able to create their own, and even a team's workspace starts with one person. If the tool were only for our company, none of this would be necessary. You'd assume the workspace already exists and start with the kanban board.

> I widened my perspective by asking our planner directly which features were needed, thinking back on my experience with Jira, and looking around Linear, which the company had used before. Sprinters organizes issues as **workspace > project > sprint > issue**, and I came to see why collaboration tools use this structure.

I also added an onboarding flow so people could get set up easily.

![Onboarding flow](/posts/2026-07-19/sprinters-4-onboarding.webp)

##### 3-1-2. It has to be customizable

Another example is the Slack integration. When a backlog item is created in a project, a Slack bot posts the issue to the channel and tags the requester and the assignee.

![Backlog notification from the Slack bot](/posts/2026-07-19/sprinters-5-slack.webp)


In practice, though, discussions usually happen in threads. So I had status changes posted as thread replies rather than in the channel.

![Slack thread reply](/posts/2026-07-19/sprinters-6-slack.webp)

Some teams may not want a notification at **Design Completed** or **In Progress**. So each project can choose how it's notified for each issue status.

![Notification settings per status](/posts/2026-07-19/sprinters-7-notification.webp)

Planners can also create backlog items ahead of time, and a Slack notification for every one of them would clutter the channel. I decided it was better to notify only when an issue is added to the current sprint. Issue statuses and labels should be editable too... As I kept improving things with general use in mind, the values in env and the hardcoded bits gradually disappeared.

### 3-2. Offer good UX and UI

It's so easy to whip something up these days, but it tends to have that cheap AI look. So I went through the copy sentence by sentence and polished it. I don't know much about design, but I looked things up and studied.

#### 3-2-1. Why does it look tacky when I make it?

The most frustrating part was that even a tiny button looked somehow tacky when I made it, while Linear's looked classy ;;

At first I poked around Linear with dev tools, and then I found a link to a Figma file that replicates the Linear design system. I handed it to Claude, and together we worked out the design tokens.

![Design tokens worked out with Claude](/posts/2026-07-19/sprinters-8-claude.webp)

I learned that just as the web is made up of layers, design uses layers to create a sense of depth. It was far more detailed than I had imagined.

- Use HCL and adjust lightness and chroma to create the steps of your color tokens.
- Instead of a 1px border on a button, a hairline border of about 0.5px with a shallow shadow cast downward looks more refined.
- Just as an object farther from the floor casts a wider, softer shadow, increase offsetY and blur together the higher an element should appear to float.
- Use only font weights 400 and 500, and express importance through size and color.
- Use spacing in multiples of 4 to separate the layout visually.

The prototype, meanwhile, looked clean, yet something was off.

![Prototype screen](/posts/2026-07-19/sprinters-3-prototype.webp)

1. The sprint at the top, labeled **2주차 배포** (Week 2 release), is meant to contain issues. But shown as a card, it feels separate from the issues below it.

2. There's no need to show the service logo here. With no sidebar, space at the top is precious. The logo belongs on the landing page. A header like `workspace > project` is better, because it makes users feel they've entered their own space.


"What should the brand color be used for?" "When should a button look like a chip?" It was my first time thinking about questions like these. I used to believe design systems existed to reduce duplicate components and speed up development. I came to feel that, more fundamentally, they exist to give users a consistent, good experience.

### 3-3. Improve performance

This was my first time doing server development, so I planned with Claude and expanded the features little by little. But once I deployed it, it was painfully slow. The Performance tab showed several problems, and the biggest was the time spent waiting for the server. So I settled into a cycle of **measure, improve, measure again**.

Most of it came from checks. Is this user authenticated? Are they a member of this workspace? Do they belong to this project? Verifying all that meant five round trips between the server and the database for every request. I used Cloudflare's Smart Placement to move the server closer to the database, but then `index.html` was also being fetched from APAC instead of the edge, which was slow too.

#### 3-3-1. Counting server-to-DB round trips

Locally, network latency is practically 0ms, so you can't measure transfer time. But you can count how many round trips a single request takes. To cut the unnecessary ones, I reused the ID from the JWT we already had, merged separate lookups into subqueries, and had the edge server respond directly to everything except API requests. That removed most of the bottleneck, and I could start running Lighthouse in earnest.

#### 3-3-2. Shrinking the bundle

However well you optimize the network, a large initial bundle is still a bottleneck. One cause of mine was a Provider at the very top of the app. Wrapping the app in a TooltipProvider that includes a heavy library meant that even screens without tooltips had to wait for it. I split that out with lazy loading.

`zod` was a similar story. I had set the project up as a monorepo for convenience, with the types, constants, and zod schemas shared by the backend and frontend gathered in `packages/shared` and exported through a barrel file. As a result, importing a single constant dragged the whole zod schema module into the initial bundle. I moved the constants and helpers into a separate file with no zod dependency, and the initial bundle got smaller.

#### 3-3-3. Inline CSS and sensible Cache-Control

CSS is also a render-blocking resource. The CSS for the entire app was only about 11KB uncompressed. At that size I saw no benefit in a separate file, so I inlined it in `index.html` and eliminated the request altogether. Inlining it in the HTML isn't a bad trade, because with `Cache-Control: no-cache` the browser only revalidates on each request, and as long as `index.html` hasn't changed, it gets a lightweight 304 response with no body from the edge.

It was fun to get hands-on with several caching layers for the first time, from HTTP caching to TanStack Query. I also learned that accurate measurements require an incognito tab. My score was stuck in the 70s no matter what I improved, and I couldn't figure out why. It turned out the React Developer Tools extension was injecting scripts and skewing the results. Now the performance score comes out at 99 to 100, with every metric comfortably in the Good range.

#### ✨ A quick book plug

"Frontend Performance Optimization Deep Dive", the book I worked hard on as a beta reader, is finally out! It's by Yongchan Kim, a lead developer at Naver Financial. It felt really long when I was reading it, and in print it runs to around 1,700 pages. I spent nearly two months on it and pulled all-nighters like it was nothing, haha, but it helped me so much that I felt I'd gained more than three years of experience. It was published only as an e-book, yet the author had one-of-a-kind printed copies made for the beta readers! Thank you! (It's going to be a family heirloom.)

![Frontend Performance Optimization Deep Dive](/posts/2026-07-19/sprinters-9-deep-dive.webp)


![Printed copy for beta readers](/posts/2026-07-19/sprinters-10-beta-reader.webp)

You can buy it here: [Frontend Performance Optimization Deep Dive (e-book, in Korean)](https://wikibook.co.kr/frontend-optimization/). If you're a frontend developer who reads Korean, I highly recommend it!! It's aimed at intermediate to senior developers with three or more years of experience, but it's a huge help even in your first or second year.

## 4. Results

Back to the main story... This is what it looks like now (shown with my local environment). Everyone on the team has joined and uses it actively, not only for our core business but for new projects too!

![Light mode](/posts/2026-07-19/sprinters-11-light.webp)

![Dark mode](/posts/2026-07-19/sprinters-12-dark.webp)



A fellow frontend developer suggested an onboarding session so everyone could learn Sprinters together, so we packed a meeting room and held one. Some of our interns had never used a collaboration tool before, so I was glad we did it.

![Slack integration screen](/posts/2026-07-19/sprinters-13-slack.webp)

A colleague I'm close with told me it was really well made and praised my drive 😀 Seeing the team next door use something I built makes me very proud!

## 5. Wrapping up

I enjoy making small improvements to code. But now that the amount of code grows so quickly, that doesn't seem to mean much anymore, especially at a startup, where speed matters more than perfect code. Noticing something that actually bothers me, thinking about how to fix it, building it, and using it together with others turned out to be more fun and rewarding than I expected. I also learned a lot along the way.

At the same time, I have doubts about being a developer. I've moved from one small startup to another, and while I do my work well enough, I don't really feel that I'm contributing something. Even with the issue tracker, managing statuses and communicating got easier, but I don't feel I made a real contribution. I remember a line from [a video on "A Sense of Work" by Suyong Cho, the designer who was Naver's youngest executive and later CEO of Kakao](https://www.youtube.com/watch?v=FLoUGGq38lA): **"The moment you admit that what you do isn't all that great, a new world opens up."** I should watch it again. Developer or not, I want to become someone who truly contributes to the company. And I want to keep at this for a long time and become someone with real expertise in one technology.
