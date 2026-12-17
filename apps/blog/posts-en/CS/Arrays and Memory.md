---
title: An overview of arrays and memory
slug: arrays-and-memory
---

This post is based on a YouTube video about arrays and memory by CS Dojo, a YouTuber and former Google engineer. I originally translated the video into Korean, and this is the English version of that post, so the wording won't match the video exactly.

#### Why can't you add elements to the end of an array?

In C or Java, you write an array like this.

```c
int sampleArray[5] = {2, 4, 6, 8, 10};
```

Say you want to add `2, 3` to the end of this array. You can't. Let's look at why from the perspective of memory.

#### What is memory?

Broadly, a computer stores data in two ways. The first is memory (RAM), and the second is storage, such as a hard disk.

Storage is permanent, but memory isn't. When you turn off your MacBook, the data on the hard disk stays put, but the data in memory disappears. You've probably had the experience of writing a document and losing the whole thing. That happens because the text was in memory, not in storage. When you hit save, the text is written to storage as a file, so the computer remembers it.

Reading and writing files in storage is slow. Imagine having to get something out of a cabinet every time you need it. What a hassle. If you use it often, you'd rather just leave it on your desk. In the same way, reading and writing data in memory is very fast compared to storage. Once you're done with everything, you can save the data to storage to keep it permanently.

Memory and storage work with applications in a similar way. An application like Chrome lives in storage, and when you run it, it's loaded into memory so it can be accessed quickly. Run many applications at once and each is loaded into its own memory space in the same way. That's why your computer slows down when you load too many of them.

If you click the Apple logo at the top of your Mac's screen and open `About This Mac`, you can see the size of your memory, such as 16GB. Storage is much bigger than memory, something like 457GB. Now open Activity Monitor and click the Memory tab. You can see how much memory Chrome is using right now (456MB).

#### Memory in programming

Now let's see how this relates to programming.

```c
int a = 1;
```

When you compile and run the C code above, a variable a is created and the integer 1 is assigned to it. In fact, a is an identifier for a location in memory. The integer 1 is stored in memory, not in storage. That means a disappears too when the computer is turned off.

But how does this integer get stored in memory? To understand that, you need to know two concepts.

#### Bit

The first is that when an integer is stored in a computer, it's represented as 32 0s and 1s.

- The number 1: `00000000 00000000 00000000 00000001`
- The number 2: `00000000 00000000 00000000 00000010`

The same goes for 100, 200, or -223. An integer can be represented with 0s and 1s within those 32 places. Each of these 0s and 1s is called a **bit**.

#### Bytes

The second concept is that memory is a long tape of **bytes**.

What's a byte? It's a small unit of data made up of 8 bits, like `10010101` or `00100010`. You can picture memory as these 8-bit bytes stretched out like a long tape. We can store these small units of data in memory or fetch them from it. You can use as many cells as you want, whether that's 2 or 4.

The computer assigns an address to each byte, and each address is represented by a single integer: 120, 121, 122, 123, 124, 125. In other words, memory is addressed byte by byte. An address like 120 is decided by the operating system when it starts the application. If our application takes up the memory from 120 to 140, Chrome might take up 160 to 180.

There's one important thing to understand here. I picked 120 as an arbitrary address, but the way the addresses sit next to each other, 120, 121, 122, is exactly how it works in the real system in your computer.

#### An integer is 4 bytes

Let's go back. I said an integer is represented with 32 bits. (In some cases it can be 64 bits.) That means we need 4 bytes of space to store this integer in memory.

```c
int a = 1;
int b = 3;
```

Here, the number 1 (`00000000 00000000 00000000 00000001`) is stored at 120-123 in memory, and 3 (`00000000 00000000 00000000 00000011`) would be stored right next to it, at 124-127.

We've only covered integers, but decimals like 2.3, 5.6, and -2.8 and characters like 'a' and 'w' work on exactly the same principle, though the number of bytes they need differs.


#### How are the integers in an array stored?

Now let's look at how integers in an array, rather than a single integer, are stored in memory.

```ts
int a = 1;
int sampleArray[3] = {5, 3, 20};
```

![Memory drawn as a row of byte cells from address 120, with a taking the first 4 bytes and each element of sampleArray taking the next 4](/posts/2026-04-05/memory.webp)

1 is stored at 120-123, and 5, the first element of sampleArray, at 124-127, and so on in order.

So back to the original question: why can't we add 2 and 3 to this array?

To add 2 and 3, we need 8 bytes of space in total. Explaining this properly requires knowing more precisely how memory works, but let's take a quick look.

```ts
int a = 1;
int sampleArray[3] = {5, 3, 20};
int c = 4;
```

What if the last line of code were there? 4 would be stored at 136-139.

So if you want to add 2 numbers to the array, you have to create a whole new array of length 5 in an empty part of memory. You'd then copy the elements of the old array one by one and assign the additional ones. This is described as doing it dynamically. It's important, but it's okay if you don't know it yet.

If you want to add 3 more numbers to the new array, you'd have to go through the process of creating a new array all over again. In C, the function that handles this dynamic allocation is called `realloc`. This is one strategy for resizing an array. Creating a new array and getting rid of the old one isn't a great strategy, but it's actually used quite often.

This is where the resizable array strategy comes in. Instead of growing by just the amount you need when you run out of space, you double the length each time, 10 -> 20 -> 40 -> 80, to keep some room to spare. Many programming languages provide their own version of a resizable array, such as list in Python and ArrayList in Java. JavaScript arrays are resizable by default. Make sure you save what you learned today not only to your brain's memory but to its storage too! 😀
