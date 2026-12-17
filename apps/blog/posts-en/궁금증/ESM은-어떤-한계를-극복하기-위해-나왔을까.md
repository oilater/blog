---
title: What problems was ESM created to solve?
slug: what-problems-esm-solves
---

Before studying Rollup in earnest, I used my last post to trace the path from the global scope problem through CommonJS and AMD to ESM. Even so, I felt I didn't understand ESM well enough, and I wanted to know in more detail what problems import/export actually came along to solve.

## What's the real limitation of IIFEs?

Is it just that wrapping everything each time is tedious and makes the code messy?

People say IIFEs (immediately invoked function expressions) were used for encapsulation, to get around the global scope problem of the var keyword. But what exactly was wrong with this approach?

```js
// a.js
var myModule = (function() {
  var privateVar = "private variable";

  return {
    publicMethod: function() {
      console.log(privateVar);
    }
  };
})();

myModule.publicMethod(); // Output: private variable
```

### 1. The module still ends up on the global object.

The module itself is still registered on the global object, so it can be overwritten at any time, as below. Variables like privateVar are hidden inside the module, but the module's own variable name still gets registered on window.

```js
// b.js
var myModule = null;
```

### 2. You still can't control the order of dependencies. 🌟

Even with IIFEs, the relationships between modules depend on the order in which the `<script>` tags are declared in the HTML. This gets complicated as soon as the project grows even a little, so it's hard to call it a module system. Developers have no choice but to keep the dependencies in their heads.

## Solving the dependency order problem

>**Code that manages dependencies runs in the browser, and it downloads and executes each of the dependency files specified in each file.**

That's a mouthful. Simply put, module dependencies are now declared in code rather than by the order of `<script>` tags. This was mainly the approach of AMD (Asynchronous Module Definition) libraries like RequireJS.
Let's look at some RequireJS code to understand it.

define is a function that defines a module.

```js
// mathlib/sum.js
define([], function() {
  return function(a, b, c) {
    return a + b + c;
  };
});
```


The code below says that to run the `cusotm-module` module, you need the `mathlib/sum` module listed in the array.

```js
// cusotm-module.js
define(['mathlib/sum'], function(sum) {
  return { sum };
});
```

The function returned by the `mathlib/sum` module is passed in as the callback's argument, and we use it under the name sum. This is how you define a module that depends on an external one.

```js
define(['mathlib/sum'], function(sum) {
  
  var total = sum(1, 2, 3);
  
  return { 
    add10ToSum: total + 10
  };
});
```

## What AMD couldn't solve

As the name suggests, AMD (Asynchronous Module Definition) came from the need to load modules asynchronously. CommonJS worked well on the server, but if the browser fetches modules (script files) from a server synchronously, users are left waiting in front of a white screen the whole time.

**By default, `<script>` blocks the HTML parser.** Nothing is painted while the script downloads, so users see a white screen. With RequireJS, you put only the `require.js` script in your HTML, and the other modules you need, like `A.js` and `B.js`, are inserted as dynamic scripts through `document.createElement('script')`.

This made me wonder: if it's async, how can it keep the dependency order? Dynamic scripts behave as `async=true` by default, and with async, whichever script downloads first runs first. So that alone can't control the order of dependencies. But **AMD keeps the module locked inside define's callback**, and holds off on running it until the whole dependency map is complete. That's how it could request scripts asynchronously and still run them in dependency order.

### The network waterfall

When scripts load asynchronously, as in AMD, the HTML itself renders without trouble. But one script depends on another and loads it, then waits for that script to load yet another... and you get a network waterfall. Even if the first screen is painted quickly, the browser is busy, so TBT (Total Blocking Time) and INP (Interaction to Next Paint) can become bottlenecks. In the end, the time it takes for the code to run properly is the same, synchronous or not.


## So what did ESM solve?

Wouldn't ES6 import leave this problem unsolved too? After all, you still load a script, then load the scripts it depends on, over and over. In truth, this was solved by bundlers more than by ESM. But ESM provided the blueprint that let bundlers offer more powerful optimizations.

### Static analysis became possible

With AMD, dependencies had to be worked out at runtime. The ES6 module system made static analysis possible. When the browser is reading HTML and meets `<script type="module">`, it doesn't run it right away. It first sweeps through all the import statements. This is also why import can only be used at the top level of a file. Then it downloads the files it needs in parallel, and once the dependency map is complete, it runs the code in one go. This ties in with tree shaking in bundlers.

### Solving the scope problem

As we saw, IIFEs limited variables to function scope, but the module variable still had to be declared globally, and the dependency order was confusing too. ES modules encapsulate variables and functions, while `export` and `import` let modules refer to the variables and functions they need from each other, without any global variables.

>Once you have the ability to export and import variables between modules, it makes it a lot easier to break up your code into small chunks that can work independently of each other. Then you can combine and recombine these chunks, kind of like Lego blocks, to create all different kinds of applications from the same set of modules. - ES modules: A cartoon deep-dive


In the next post, I'll look at how ES modules work in detail, and how Rollup, which Vite uses for production builds, combines and tree-shakes these small modules.

## References

https://wikidocs.net/156289
https://hacks.mozilla.org/2018/03/es-modules-a-cartoon-deep-dive/
