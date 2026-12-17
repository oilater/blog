---
title: What Rollup does when you run npm run build
slug: what-rollup-does-on-npm-run-build
---
## What is Rollup?

>**Compile small pieces of code into something larger and more complex**

Rollup is a bundler that ties small pieces of code together into one big one. Developers write code comfortably in ESM, and Rollup gathers the scattered files into a bundle. It's known in particular for producing clean output through tree shaking. Before we look at Rollup's build process, let's briefly go over how ESM works.

## ES Modules

ESM loads files asynchronously. In CommonJS, when running code hits `require()`, the file is read and executed right there. ESM instead works in three phases: **Construction, Instantiation, and Evaluation**.

#### Construction

When a loader, such as the browser or `node.js`, loads `a.js`, it doesn't run the code right away. It first scans for `import` statements and immediately downloads `b.js`. It repeats the same process in `b.js` until it has collected every dependency.

#### Instantiation

Next, each module is instantiated. Say module A uses the `sayHi` function from module B. The engine sets aside space in memory for `sayHi`, then wires it up so that both module A and module B can refer to it. This is called a **live binding**. Because they're connected by reference rather than by value, when the value changes in module B, module A sees the change too.
#### Evaluation

Code runs starting from the deepest part of the dependency graph. This fills in the memory set aside earlier with actual values, so the modules above can use them.

## What happens inside Rollup

First of all, you can see the output Rollup generates in the [Rollup Repl](https://rollupjs.org/repl/?version=4.59.0&shareable=eyJleGFtcGxlIjpudWxsLCJtb2R1bGVzIjpbeyJjb2RlIjoiLy8gVFJFRS1TSEFLSU5HXG5pbXBvcnQgeyBjdWJlIH0gZnJvbSAnLi9tYXRocy5qcyc7XG5cbmNvbnNvbGUubG9nKGN1YmUoNSkpOyAvLyAxMjUiLCJpc0VudHJ5Ijp0cnVlLCJuYW1lIjoibWFpbi5qcyJ9LHsiY29kZSI6Ii8vIG1hdGhzLmpzXG5cbi8vIFRoaXMgZnVuY3Rpb24gaXNuJ3QgdXNlZCBhbnl3aGVyZSwgc29cbi8vIFJvbGx1cCBleGNsdWRlcyBpdCBmcm9tIHRoZSBidW5kbGUuLi5cbmV4cG9ydCBjb25zdCBzcXVhcmUgPSB4ID0-IHggKiB4O1xuXG4vLyBUaGlzIGZ1bmN0aW9uIGdldHMgaW5jbHVkZWRcbi8vIHJld3JpdGUgdGhpcyBhcyBgc3F1YXJlKHgpICogeGBcbi8vIGFuZCBzZWUgd2hhdCBoYXBwZW5zIVxuZXhwb3J0IGNvbnN0IGN1YmUgPSBzcXVhcmUoeCkgKiB4O1xuXG4vLyBUaGlzIFwic2lkZSBlZmZlY3RcIiBjcmVhdGVzIGEgZ2xvYmFsXG4vLyB2YXJpYWJsZSBhbmQgd2lsbCBub3QgYmUgcmVtb3ZlZC5cbndpbmRvdy5lZmZlY3QxID0gJ2NyZWF0ZWQnO1xuXG5jb25zdCBpbmNsdWRlRWZmZWN0ID0gZmFsc2U7XG5pZiAoaW5jbHVkZUVmZmVjdCkge1xuXHQvLyBPbiB0aGUgb3RoZXIgaGFuZCwgdGhpcyBpcyBuZXZlclxuXHQvLyBleGVjdXRlZCBhbmQgdGh1cyByZW1vdmVkLlxuXHR3aW5kb3cuZWZmZWN0MSA9ICdub3QgY3JlYXRlZCc7XG59IiwiaXNFbnRyeSI6ZmFsc2UsIm5hbWUiOiJtYXRocy5qcyJ9XSwib3B0aW9ucyI6eyJvdXRwdXQiOnsiZm9ybWF0IjoiZXMifSwidHJlZXNoYWtlIjp0cnVlfX0=).

Now let's follow the source code and see what happens inside Rollup when we run `npm run build`.

### Normalize

First, the `rollup.config.js` written by the developer is passed to `rollup()`, Rollup's main function, and processed.

```ts
// src/rollup/rollup.ts

export default function rollup(rawInputOptions: RollupOptions): Promise<RollupBuild> {
  return rollupInternal(rawInputOptions, null);
}
```

Functions like `getProcessedInputOptions()` and `normalizeInputOptions()` handle the `plugins` and options here.

### Build Phase

A Rollup build goes through three phases: `LOAD_AND_PARSE`, `ANALYZE`, and `GENERATE`.

```ts
// Simplified
async build(): Promise<void> {
	// LOAD_AND_PARSE: draw the module graph and create the AST
	await this.generateModuleGraph();
	
	// ANALYZE: sort the modules and tree-shake
	this.phase = BuildPhase.ANALYSE;
	this.sortAndBindModules();
	this.includeStatements(); // Tree shaking happens here. It picks the statements to include in the bundle.
	
	// GENERATE: create the bundle files
	this.phase = BuildPhase.GENERATE;
}
```

#### generateModuleGraph

The first phase, `generateModuleGraph()`, creates the AST. To begin, the entry points we set as `input` are added to the moduleLoader.

```ts
// Graph.ts

await this.moduleLoader.addEntryModules(normalizeEntryModules(this.options.input), true));
```

Follow ModuleLoader along and you come across a function called `setSource()`, which is where AST creation begins. Methods like `addImport()` and `addExport()` are passed along with it through `astContext`, so that AST nodes can register information such as `import` and `export` themselves.

```ts
// Module.ts

const astBuffer = await parseAsync(code, false, this.options.jsx !== false);
this.ast = convertProgram(astBuffer, programParent, this.scope);
```

>**How Rollup creates the AST**
>
>Rollup uses **SWC** to create the AST. SWC is a Rust-based compiler, and it's much faster than Babel, which is written in JavaScript. You download it from npm just the same, but it ships a binary for each platform, so it compiles fast at the engine level.
>
>Rollup calls SWC from Node.js through [NAPI-RS](https://napi.rs/), which connects Rust and TypeScript, then converts the binary Buffer it returns into AST node objects in TypeScript.


#### sortAndBindModules

The second phase decides the order in which modules run, based on their dependencies. The code here isn't all that complex, and it's fun to read. Let's walk through it with examples.

1. dependencies holds the modules referenced by static import. They're analyzed recursively right away.

```ts
for (const dependency of module.dependencies) {
  handleSyncLoadedModule(dependency, module);
}
```

2. Dynamic imports are split into two cases. With `top-level-await`, the module has to be waited for anyway, so it recurses just as it does for static imports. Otherwise, the modules are collected in the dynamicImports Set and handled later.
```ts
for (const { node: { resolution, scope } } of module.dynamicImports) {
  if (resolution instanceof Module) {
    if (scope.context.usesTopLevelAwait) {
      handleSyncLoadedModule(resolution, module);
    } else {
      dynamicImports.add(resolution);
    }
  }
}
```

Here's what `top-level-await` looks like. The `lazy.js` module has to be waited for anyway, so the recursive call happens at the same level as synchronous loading.

```ts
// main.js

const data = await import('./lazy.js');
```

Once all the dependencies have been added this way, the current module is added.

```ts
orderedModules.push(module);
```

Then dynamicImports are processed.

```ts
for (const currentEntry of dynamicImports) {
  if (!parents.has(currentEntry)) {
    parents.set(currentEntry, null);
    analyseModule(currentEntry);
  }
}
```

You can see that Rollup's build process is nearly the same as ESM's construction and instantiation phases from earlier. The difference is that Rollup goes through it to create bundle files, while ESM does it at runtime, every time. I bet the V8 engine has C++ code that implements this process too.

#### includeStatements

includeStatements is where tree shaking takes place.
##### Selecting files

First, among the files connected to the entry module, those with side effects are marked for inclusion in the bundle.

```ts
// Graph.ts 
// Inside includeStatements
export function markModuleAndImpureDependenciesAsExecuted(baseModule: Module): void {
  baseModule.isExecuted = true; // The entry module is always checked for tree shaking
  const modules = [baseModule]; // Put it in an array to use as a queue
  const visitedModules = new Set<string>(); // Avoid duplicates

  for (const module of modules) {
    for (const dependency of [...module.dependencies, ...module.implicitlyLoadedBefore]) { // Go through the module's dependencies
      if (
        !(dependency instanceof ExternalModule) && // it isn't an external module,
        !dependency.isExecuted && // hasn't been marked for checking yet,
        (dependency.info.moduleSideEffects || module.implicitlyLoadedBefore.has(dependency)) && // has side effects or logically has to run first,
        !visitedModules.has(dependency.id) // and hasn't been visited
      ) {
        dependency.isExecuted = true; // Mark it for checking
        visitedModules.add(dependency.id);
        modules.push(dependency); // Add it to the queue of items to check (BFS)
      }
    }
  }
}
``` 

#### Selecting statements

Once the files are marked, Rollup goes through them line by line and picks the statements to include.

Rollup's `treeshake` option is `true` by default. If you set it to false yourself, `includeAllInBundle()` runs instead.

```ts
if (this.options.treeshake) { // when treeshake: true
  let treeshakingPass = 1;
  this.newlyIncludedVariableInits.clear();
  do {
    this.needsTreeshakingPass = false; // Assume for now there's nothing to tree-shake
    for (const module of this.modules) {
      if (module.isExecuted) { // If it's marked (what we just looked at)
        module.hasTreeShakingPassStarted = true;
        if (module.info.moduleSideEffects === 'no-treeshake') {
          module.includeAllInBundle();
        } else {
          module.include(); // !
        }
        for (const entity of this.newlyIncludedVariableInits) {
          this.newlyIncludedVariableInits.delete(entity);
          entity.include(createInclusionContext(), false);
        }
      }
    }
	// ...
	
  } while (this.needsTreeshakingPass); // Repeat until there are no statements left to tree-shake
}
```

`module.include()` walks the AST, recursively finding statements with side effects and the variables those statements refer to, and includes them.

```ts
include(): void {
  // ...
  if (this.ast!.shouldBeIncluded(context)) this.ast!.include(context, false);
}
```

When tree shaking is done, every AST node has been settled as `include: true/false`.

The Generate phase then turns the nodes with `include: true` into files. Depending on the settings, it creates a single chunk, one chunk per module, automatically split chunks, and so on, but the code is complex.

## Wrapping up

Following the source code myself helped me understand the bundling process as a whole. I went through the code twice. The first time was really tough, because I hadn't seen much code this complex. The second time, I could skip the parts I didn't need to read, and the flow was easier to follow. Vite 8, currently in beta, has unified its development and production bundlers into the Rust-based Rolldown, so now I'm curious about Rolldown too.

Next, I'm planning to bundle a library with Rollup myself. In particular, I want to think about how to make it tree-shake better.

## References

- https://rollupjs.org/
- [Rollup Repl](https://rollupjs.org/repl/?version=4.59.0&shareable=eyJleGFtcGxlIjpudWxsLCJtb2R1bGVzIjpbeyJjb2RlIjoiLy8gVFJFRS1TSEFLSU5HXG5pbXBvcnQgeyBjdWJlIH0gZnJvbSAnLi9tYXRocy5qcyc7XG5cbmNvbnNvbGUubG9nKGN1YmUoNSkpOyAvLyAxMjUiLCJpc0VudHJ5Ijp0cnVlLCJuYW1lIjoibWFpbi5qcyJ9LHsiY29kZSI6Ii8vIG1hdGhzLmpzXG5cbi8vIFRoaXMgZnVuY3Rpb24gaXNuJ3QgdXNlZCBhbnl3aGVyZSwgc29cbi8vIFJvbGx1cCBleGNsdWRlcyBpdCBmcm9tIHRoZSBidW5kbGUuLi5cbmV4cG9ydCBjb25zdCBzcXVhcmUgPSB4ID0-IHggKiB4O1xuXG4vLyBUaGlzIGZ1bmN0aW9uIGdldHMgaW5jbHVkZWRcbi8vIHJld3JpdGUgdGhpcyBhcyBgc3F1YXJlKHgpICogeGBcbi8vIGFuZCBzZWUgd2hhdCBoYXBwZW5zIVxuZXhwb3J0IGNvbnN0IGN1YmUgPSBzcXVhcmUoeCkgKiB4O1xuXG4vLyBUaGlzIFwic2lkZSBlZmZlY3RcIiBjcmVhdGVzIGEgZ2xvYmFsXG4vLyB2YXJpYWJsZSBhbmQgd2lsbCBub3QgYmUgcmVtb3ZlZC5cbndpbmRvdy5lZmZlY3QxID0gJ2NyZWF0ZWQnO1xuXG5jb25zdCBpbmNsdWRlRWZmZWN0ID0gZmFsc2U7XG5pZiAoaW5jbHVkZUVmZmVjdCkge1xuXHQvLyBPbiB0aGUgb3RoZXIgaGFuZCwgdGhpcyBpcyBuZXZlclxuXHQvLyBleGVjdXRlZCBhbmQgdGh1cyByZW1vdmVkLlxuXHR3aW5kb3cuZWZmZWN0MSA9ICdub3QgY3JlYXRlZCc7XG59IiwiaXNFbnRyeSI6ZmFsc2UsIm5hbWUiOiJtYXRocy5qcyJ9XSwib3B0aW9ucyI6eyJvdXRwdXQiOnsiZm9ybWF0IjoiZXMifSwidHJlZXNoYWtlIjp0cnVlfX0=)
- https://github.com/rollup/rollup-starter-code-splitting
- https://github.com/rollup/rollup
- https://napi.rs/
- https://hacks.mozilla.org/2018/03/es-modules-a-cartoon-deep-dive/
