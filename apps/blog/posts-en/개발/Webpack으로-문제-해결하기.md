---
title: Solving problems with Webpack
slug: solving-problems-with-webpack
---
Why do we need bundlers?

This time, let's look at the problems you run into when you import a library without any framework or build tool, and solve them by setting up Webpack ourselves.

I followed this video, https://www.youtube.com/watch?v=5IG4UmULyoA, and went as far as setting up loaders and plugins. I've added extra explanations wherever I thought you might have questions.

## Creating the problem

1. First, open a project folder and create `src/index.js`.

```js
// src/index.js
console.log('Hello World');
```

2. Now create `public/index.html` and load the script above.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <script src="../src/index.js"></script>
  </head>
  <body>
  </body>
</html>
```

3. Run `npm init -y` to create a `package.json` file that will manage our library dependencies, then add lodash with the command below.

```
npm install lodash
```

4. Use lodash's camelCase in the `src/index.js` from earlier, and log the result to the browser console.

```js
// src/index.js
import { camelCase } from 'lodash';

console.log(camelCase('Hello World'));
```

We get an error saying an import statement can't be used outside a module.

```
Uncaught SyntaxError: Cannot use import statement outside a module (at index.js:1:1)
```

That's because the browser treats `<script src="../src/index.js"></script>` as a regular script, but we used `import`, which is ESM syntax. Browsers do understand module syntax, but you have to add `type="module"` to the script to tell them it's a module script.

So does adding `type="module"` fix it?

```
index.html:1 Uncaught TypeError: Failed to resolve module specifier "lodash". Relative references must start with either "/", "./", or "../".
```

This error is saying, "All you wrote is `import ... from 'lodash'`, so I don't know where to get it. Give me an exact path, like `./`."

## How Node.js finds library files

Node.js can find lodash by searching node_modules through the file system. It looks for `node_modules` in the current folder, and if it isn't there, it goes up to the parent folder and searches `node_modules` there. This continues until it reaches the root `/` directory. Once it finds lodash, it reads the `package.json` inside, finds the entry point listed under "main", `lodash.js`, and runs it.

Let's take a look at `node_modules/lodash/package.json`.

```json
{
  "name": "lodash",
  "version": "4.17.23",
  "description": "Lodash modular utilities.",
  "keywords": "modules, stdlib, util",
  "homepage": "https://lodash.com/",
  "repository": "lodash/lodash",
  "icon": "https://lodash.com/icon.svg",
  "license": "MIT",
  "main": "lodash.js", // entry point
  "author": "John-David Dalton <john.david.dalton@gmail.com>",
  "contributors": [
    "John-David Dalton <john.david.dalton@gmail.com>",
    "Mathias Bynens <mathias@qiwi.be>"
  ],
  "scripts": { 
    "test": "echo \"See https://travis-ci.org/lodash-archive/lodash-cli for testing details.\"" 
  }
}
```

## Why doesn't it work in the browser?

For starters, browsers don't know how to read `package.json`. They only understand URLs, and they fetch a file by sending a GET request to its address. So for that code to run without an error, you have to write a CDN address, like this.

```js
import _ from 'https://cdn.jsdelivr.net/npm/lodash@4.17.21/+esm';
```

Or you can use an import map. With this in place, the browser can understand `import _ from 'lodash'`.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>

    <script type="importmap">
    {
      "imports": {
        "lodash": "https://cdn.jsdelivr.net/npm/lodash@4.17.21/+esm"
      }
    }
    </script>

    <script type="module" src="../src/index.js"></script>
</head>
<body>
</body>
</html>
```

## Installing Webpack

Webpack can solve this problem for us. Install it with the command below.

```bash
npm install --save-dev webpack webpack-cli
```

Add a script named `"build"` to `package.json`. Now `npm run build` runs webpack. If you get an error, try adding `"type": "module"` to `package.json`.

```json
"script": {
  "build": "webpack"
}
```

### What happens when you run npm run build

When you enter `npm run build`, webpack analyzes the code in `index.js`, the main entry point, and compiles it into `dist/main.js`, production code that the browser can read.

You can set the mode as shown below.
With `production`, webpack compresses the code internally with a tool like UglifyJS or Terser to improve performance.

```json
"scripts": { 
  "build": "webpack --mode production", 
  "dev": "webpack --mode development" 
}
```

Let's look at the compiled code. The ES6 arrow functions are still there, which tells us it hasn't been transpiled (the process of converting ES6 code into an older version of JavaScript for browsers that don't support modern syntax).

```js
(()=>{var n={543(n,t,r){var e;n=r.nmd(n),function(){var u,i="Expected a function",o="__lodash_hash_undefined__",f="__lodash_placeholder__",a=32,c=128,l=1/0,s=9007199254740991,h=NaN,p=4294967295,v
```

Now back to `public/index.html`. Instead of `src/index.js`, let's have it load `dist/index.js`, the script built by webpack.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <script src="../dist/main.js"></script>
  </head>
  <body>
  </body>
</html>
```

Now it logs to the console just fine, with no errors.

```
helloWorld
```

We've bundled our first module! 🎉

### A quick look at webpack.config.js

In `webpack.config.js`, you can specify how webpack behaves. Let's go over the important parts.

#### entry

This defines the entry point of the application.

```js
module.exports = {
  entry: './src/index.js',
}
```

You can also write it as an object to define multiple entry points. This is used for **code splitting**, where code is loaded only in the places that actually need it.

```js
module.exports = {
  entry: {
	foo: 'foo.js',
	bar: 'bar.js',
  }
}
```

#### output

output specifies the file where the compiled JavaScript is saved. The default is `main.js`, as we saw above, but you can change it to another name. For the file location, you can use a Node.js utility like path to generate consistent path names. If you use CommonJS require syntax as below, rename the file to `webpack.config.cjs`.

```js
const path = require('path');

module.exports = {
  entry: './src/index.js',
  output: {
	filename: 'awesome.js',
	path: path.resolve(__dirname, 'dist'),
  }
}
```

#### Trying out loaders

Now let's add a `src/style.scss` file. `$text` is SCSS syntax.

```scss
$text: orange;
$bg: black;

body { 
  color: $text; 
  background-color: $bg; 
}
```

Then import it in `src/index.js`.

```js
// src/index.js
import './style.scss';
import { camelCase } from 'lodash';

console.log(camelCase('hello world'));
```

We get an error: "no loaders are configured to process this file."

What's a loader? It's a way to preprocess files. Webpack supports all sorts of loaders, for TypeScript, Markdown, CSS, and more.

> https://webpack.js.org/loaders/style-loader/

In our case, we need to install three packages: css-loader, sas-loader, and style-loader.

```bash
npm install --save-dev css-loader style-loader sass-loader
```

Let's install sass too.

```bash
npm install -D sass`
```

Next, we need to add the module property to the webpack config. You use a regular expression to set which file types the loaders apply to, then define the loaders to use. They convert SCSS to CSS, and CSS to JavaScript, so that it can be injected into the HTML.

```js
const path = require('path');

module.exports = {
  entry: './src/index.js',
  output: {
	filename: 'awesome.js',
	path: path.resolve(__dirname, 'dist'),
  },
  module: {
  rules: [
	{
	  test: /\.scss$/,
	  use: [
		'style-loader',
		'css-loader',
		'sass-loader',
	  ]
	}
 ]
};
```

#### But if it's CSS, why not leave it alone? Why bother converting it to JS?

**To bring all dependencies together.** Once CSS is converted to JS, you can simply write `import './style.scss'` when you use a particular component or page, instead of adding a `<link>` tag to the HTML every time.

### Trying out plugins

At this point, I'm starting to see just how convenient Vite is.

In webpack, loaders do most of the preprocessing, but you can also use the plugin system to work with the webpack compiler directly. Plugins can take part in the entire compilation lifecycle. Let's try `webpack-bundle-analyzer`, which tells you exactly how big your JavaScript bundle is and which dependencies contribute to its size.

```bash
npm install --save-dev webpack-bundle-analyzer
```

Setup is simple. Create a plugins array in the config and instantiate the plugin.

```js
const path = require('path');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');

module.exports = {
  entry: './src/index.js',
  output: {
    filename: 'awesome.js',
    path: path.resolve(__dirname, 'dist'),
  },
  module: {
    rules: [
      {
        test: /\.scss$/,
        use: [
          'style-loader',
          'css-loader',
          'sass-loader',
        ]
      }
    ]
  },
  plugins: [
    new BundleAnalyzerPlugin()
  ]
}
```

Now when you build, you get a visualization of the bundle size. By the way, in Next.js, `next-bundle-analyzer` is a convenient option.

### Setting up the webpack dev server

Until now, we've had to type `npm run build` after every change, which is a hassle. Webpack also lets you set up a local development server that detects changes and recompiles automatically. You can configure compression and hot modules (HOC) as well.

```bash
npm install --save-dev webpack-dev-server
```

Add this below plugins.

```js
devServer: {
  static: path.join(__dirname, 'public'),
  port: 9000
}
```

Then set up `package.json` as below and run `npm run dev`.

```json
"scripts": {
  "dev": "webpack serve",
},
```

Now it rebuilds automatically whenever you change something.

### Wrapping up

I'd read plenty of posts about how fiddly Webpack is to configure, and once I tried it myself, I missed Vite. Still, setting up loaders, plugins, and the rest by hand made me a little more comfortable with Webpack. Its downside is long build times, and a variety of bundlers and build tools have emerged to solve that.
