---
title: Merge intervals
slug: merge-intervals
---

In the last post, we looked at the problems you run into when you touch an array's reference, and how to solve them with a shallow copy. On the flip side, some problems are easier to solve if you take advantage of references. Let's work through one together.

## Merge Intervals

Given an array of intervals, merge all the overlapping ones and return an array of intervals that don't overlap.

**Example 1**

```
Input: [[1,3],[2,6],[8,10],[15,18]]
Output: [[1,6],[8,10],[15,18]]
```

`[1,3]` and `[2,6]` overlap, so merge them into `[1,6]`.

**Example 2**

```
Input: [[1,4],[4,5]]
Output: [[1,5]]
```

`[1,4]` and `[4,5]` touch at 4, so merge them into `[1,5]`.

**Example 3**

```
Input: [[4,7],[1,4]]
Output: [[1,7]]
```

`[4,7]` and `[1,4]` touch at 4, so merge them into `[1,7]`.

#### Constraints

- For intervals `[start, end]`, if a start and an end have the same value, they count as overlapping.
- The input array isn't guaranteed to be sorted.
- `0 <= start <= end <= 10,000`

#### Try 1

This was my first idea.

1. Make one big strip of memory (an array) of size 10000 and initialize it with 0s.
2. Loop through `intervals` and mark the array from step 1 with 1s, then work out where the 1s start and stop and push those to the result array.

It passed the test cases, but an input like `[[1, 4], [5, 6]` is hard to handle. The answer should be `[[1, 4], [5, 6]` as is, but it outputs `[1, 6]`. I tried adding another array to keep track of the starting points, but it was still hard to solve when the input wasn't sorted.

#### The time complexity of `sort()`

I needed a different way to determine the starting points. Sorting first seemed better, but what's the time complexity of JavaScript's `sort()`?

Since the input array can be 10,000 long, I figured I had to solve it in O(NlogN) at most. I roughly knew the time complexity of the built-in sort but wasn't sure, so I looked it up: it uses TimSort, which guarantees O(NlogN). TimSort starts from the premise that *"an array has parts that are already sorted"* and combines merge sort and insertion sort to optimize the time complexity.

`logN` means how many times you have to multiply 2 to get N. When `N = 10,000`, NlogN is 130,000, and even when `N = 1,000,000` it's 20,000,000, so using `sort()` is fine.

#### Strategy

- Sort the intervals by start.
- Compare the end of the last interval in result with the start of the current interval. This means the first interval has to be put in result beforehand.
- If the current start is larger, add the interval to result as a new array.
- If the current start is smaller, compare the end of the last interval with the end of the current one and update it to the larger value.

```ts
function merge(intervals: number[][]): number[][] {
  intervals.sort((a, b) => a[0] - b[0]);

  const result = [intervals[0]];

  for (let i = 1; i < intervals.length; i++) {
    const [start, end] = intervals[i];
    const last = result[result.length - 1];

    if (start > last[1]) {
      result.push(intervals[i]);
    } else {
      last[1] = Math.max(last[1], end);
    }
  }

  return result;
}
```

As you can see, modifying the last array in result through its reference makes this easy to solve.
