---
title: The road to ESM and Vite
slug: the-road-to-esm-and-vite
---

## JavaScript used to be small

JavaScript started out pretty small. The server produced HTML, and the client simply received it and displayed it. JavaScript was used only here and there, for interactions like button clicks and links. There was no module system either. When you needed a script, you wrote it inline in a `<script>` tag or loaded a script file.

### Real code I saw in PHP as an intern 🥵

Late last year I interned somewhere for about three weeks, and the place was buried in legacy code (PHP + vanilla JS + jQuery + CSS). A single script file ran past 3,000 lines, and developing and debugging were really hard. Scripts like these were scattered across the top, middle, and bottom of the file. Code references didn't work, so I couldn't even click through to follow them.

```HTML
<script src="jquery.js"></script>
<!-- ... -->

<script src="jquery-ui.js"></script>
<script src="main-header.js"></script>
<script src="user-profile.js"></script>
<!-- ... -->

<script src="footer-logic.js"></script>
<script src="analytics.js"></script>
<script src="global-utils.js"></script>
<!-- ... -->
```
### The trouble with global scope

Say we have a file like this.

```html
<!DOCTYPE html> 
<html lang="ko"> 
  <title>Bundler deep dive 💝</title>
  <head> 
    <script src="script-1.js"></script> 
    <script src="script-2.js"></script> 
    <script src="console-log.js"></script> 
  </head> 
</html>
```

`script-1.js` assigns 1 to `a`.
```js
// script-1.js
var a = 1;
```

Another file declares a variable with the same name.
```js
// script-2.js
var a = 2;
```

`console-log.js` has no idea what happened before it, and when it logs `a`, it gets 2.
```js
// console-log.js
console.log(a); // 2
```

What if we change the order of the scripts?

```html
<!DOCTYPE html> 
<html lang="en"> 
  <title>Bundler deep dive 👍</title>
  <head> 
    <script src="script-1.js"></script> 
    <script src="console-log.js"></script> 
    <script src="script-2.js"></script> 
  </head> 
</html>
```

Now `console-log.js` prints 1.
```js
// console-log.js
console.log(a); // 1
```

That's because the browser runs regular scripts synchronously, so the result depends on the order in which they are declared. One variable is confusing enough. What happens as the project grows and the variables pile up?

![Total chaos](/posts/2026-02-08/party.jpg)


>Why is there no error when several variables with the same name are declared with var?

Before running a script, the JavaScript engine creates a **global execution context**, and with it the **global object (window)**. Variables declared with var are registered there in advance with the value `undefined`. The actual value is assigned later, when the code runs. That's why these variables live in the scope of the global object.

When the engine then meets `var a = 2`, it checks the global object window first. If `window.a` already exists, it skips initialization and only assigns the value.

> So when did people start to need a module system?

Before let and const, people limited scope with function scope, using IIFEs (immediately invoked function expressions).

The let and const keywords, which solve the global scope problem, arrived relatively recently (?) in ES6 (2015). That made me wonder: **didn't developers feel the need for a module system long before that?**

I asked Gemini, and it pointed to the arrival of Node.js in 2009.

>Wait, so the need for modules actually started on the server? Then to understand the history of JavaScript modules, I should look at Node.js first? But I thought nobody used JavaScript on the server back then.

That's what went through my head. I had only ever read about progress on the client side, like the rise of Ajax and SPAs, so the server had never crossed my mind.

### What things were like when Node.js arrived

Digging further, I learned that the need for a module system was raised first on the server side, which required more JavaScript and many more modules. A module convention called CommonJS was already being actively discussed before Node.js appeared in 2009, and Node.js adopted it as its standard.

Meanwhile, Ajax became popular after Google showed it off with Google Maps in 2005, and the sheer amount of JavaScript running in the browser grew. But browsers of the time ran JavaScript too slowly to handle such complex web apps, so in 2008 Google released the V8 engine. Node.js chose V8 as its JavaScript engine.

## CommonJS

In 2009, Kris Kowal described the problems of the time like this.

- There is no module system. Nothing for isolating scope or managing dependencies.
- There is no standard library. No file system API, no I/O streams, not even a basic type for binary data.
- There are no standard interfaces for things like web servers or databases.
- There is no package management system.

Kevin Dangoor argued that **we need to set a standard!** if server-side JavaScript was to go any further, and gathered people to work on it. The discussion took place in this Google Group: https://groups.google.com/g/commonjs?pli=1 If you page through it, you can see the name change from ServerJS to CommonJS at some point.


### How it works

In CommonJS, a module is a single file. <br/>
You attach the values you want to expose to an object called `exports`.

```js
// math.js
module.exports.multiply = (a, b) => a * b; 
```

`require('./math.js')` finds the `math.js` file, runs it once, and returns that file's `module.exports`.

```js
const math = require('./math.js'); 

console.log(math.multiply(2, 3)); // 6
```

Another trait of these modules is that they run synchronously.


### The problem with running synchronously

On a server, file system access is fast, so it's fine for modules to load synchronously. In the browser it's a different story. Scripts have to come over the network, and that takes far too long. While the necessary modules are being fetched, the browser can only sit and wait.

## AMD (Asynchronous Module Definition)

So more and more people called for an asynchronous module system, and AMD appeared.

AMD's define below is a bit more complex than CommonJS with its simple `require` and `exports`. That's because you have to list the modules you need, and then run a callback once they have all been fetched.

```js
define("alpha", ["require", "exports", "beta"], function (require, exports, beta) { /* module contents */ });
```

### AMD goes its own way

I found the actual mailing list thread where CommonJS and AMD parted ways. Some even called it arrogant: *"You only think about the server, so why did you rename it CommonJS?"*

https://groups.google.com/g/commonjs/c/lqCWO8tMp48/m/gRqjWVP4364J

- **The CommonJS side:** We want to create a standard that works well on the server. The browser is a problem that better technology will solve later.

- **The AMD side:** We have to run large apps in the asynchronous environment of the browser right now. The server approach is too slow there, and hard to debug.

- **Kris Kowal (core CommonJS member):** These two are not an evolution of one another. They're so different that it amounts to starting over. Trying to merge them only creates confusion, so AMD should stop using the CommonJS name and become independent.

Libraries that adopted the AMD spec followed, such as RequireJS. But AMD was inconvenient, and many developers moved to Browserify, which let them write code in the Node.js style.

https://codeofrob.com/entries/why-i-stopped-using-amd.html

- It looks like someone threw up on my JavaScript.
- As the project grows, the RequireJS config reaches hundreds of lines and the docs become too convoluted to read.
- You have to check "does this library support AMD?" every single time. If it doesn't, you need a separate `shim` config, which is really tedious and error-prone.

## ESM becomes the JavaScript standard

In 2015, ECMA published the **ESM (ECMAScript Modules)** specification. Instead of unofficial conventions like `require` and `define`, we could now use `import` and `export`, officially built into JavaScript.

## Bundlers

Bundlers do more than bundle. Along with combining files into one, they bring many conveniences, such as compression and support for older browsers. Let's look at what sets each one apart.

### Webpack

#### Builds are relatively slow

Webpack registers a starting point, such as `index.js`, in `webpack.config.js`. Even when we run `npm run dev`, it begins by working out how modules depend on each other and drawing a dependency graph. With more than 1,000 JavaScript files, it has to track down every one of them to build that graph, so builds are relatively slow.

#### Static files can be part of your JavaScript

Webpack has loaders that interpret files like CSS and images. Up until Browserify, CSS was included in the HTML `<head>` tag like this.

```html
<link rel="stylesheet" href="style.css">
```

Webpack provides loaders such as `css-loader`, so CSS and images can be treated as modules too.

```js
// main.js 
import './style.css';

function component() { 
  const element = document.createElement('div');   
  element.classList.add('hello'); 
}
```

#### Very flexible, but complicated to configure

Webpack is backed by a strong ecosystem, and there are plenty of plugins to choose from.

```js
module.exports = {
  // ... output and other settings
  module: {
    rules: [
      {
        test: /\.css$/, // when you find a file ending in .css
        use: ['style-loader', 'css-loader'], // use these tools on it
      },
      {
        test: /\.(png|jpg|gif)$/, // when you find an image file
        type: 'asset/resource', // work out the path and move it to the output folder
      },
    ],
  },
};
```

Add HtmlWebpackPlugin as below, and it injects the built JS file into the HTML and generates `dist/index.html`.

```js
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  // ... omitted
  plugins: [
    new HtmlWebpackPlugin({
      template: './src/index.html', // take my original HTML file
      filename: 'index.html',       // and create a new index.html in dist
    }),
  ],
};
```

Vite takes care of this for you, but with Webpack you have to set up css-loader and plugins like HtmlWebpackPlugin yourself. You pick the parts and assemble them, so you get a lot of freedom at the cost of complicated configuration.

### Rollup

Rollup produces clean output. To prevent conflicts between files, Webpack wraps each module in a function. Rollup instead just renames things that clash, to `name_1` and `name_2`, and produces a small bundle that reads like one long piece of code.

For large applications, though, the configuration gets complicated. Rollup is optimized for neatly merging JavaScript modules, while large apps also contain CSS, images, and many other assets, so they need extra and more complex setup.

### esbuild

Webpack and Rollup are written in JavaScript (Node.js). esbuild is written in Go, which makes it 10 to 100 times faster. It uses goroutines, a feature of Go, to work across several cores at once, and its own built-in transpiler can convert modern syntax without Babel.

However, its code splitting and CSS handling are still lacking, and it doesn't yet fully support ES5 and earlier syntax.

### Vite

Vite is a modern build tool that leaves bundling to Rollup and provides its own development server.

#### 1. Native ESM

Vite starts its dev server without bundling. Modern browsers understand ESM (`import/export`) directly, so only when the browser meets `import './App.js'` does it request that file from the server. You might think that's too late, but compared with Webpack, which has to combine 10,000 files before the server starts, it gets the server up much faster.

#### 2. HMR and 304 Not Modified

The difference is even clearer with HMR (Hot Module Replacement). When a developer changes one line, Webpack has to rebuild the bundle because of the changed file, while Vite only needs the modified file to be requested again. And when a previously requested file is requested again, the Vite server checks it and, if nothing has changed, sends a lightweight 304 Not Modified response. That saves bandwidth.

#### 3. Pre-bundling

Vite also pre-bundles dependencies with esbuild. Browsers don't understand CommonJS syntax such as require(), so pre-bundling converts CommonJS to ESM.

There's another problem. Libraries are published as many separate files to allow tree shaking, which means the browser has to fetch every dependent file over HTTP. While the dev server is running, Vite uses esbuild to merge them into a single ESM file and reduce the number of network requests.

#### 4. Bundling with Rollup for production

Vite doesn't rely on native ESM all the way to production. However good HTTP/2 multiplexing has become, receiving a few optimized chunks is still faster. So for production, Vite bundles with Rollup for performance.


# References

- https://d2.naver.com/helloworld/12864
- https://arstechnica.com/information-technology/2009/12/commonjs-effort-sets-javascript-on-path-for-world-domination/
- https://groups.google.com/g/commonjs?pli=1
- [CommonJS](http://commonjs.org/)
- https://yceffort.kr/2023/05/what-is-commonjs
- https://codeofrob.com/entries/why-i-stopped-using-amd.html
- https://frontend-fundamentals.com/bundling/bundler.html
- https://vite.dev/guide/why.html
