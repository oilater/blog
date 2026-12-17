---
title: Copy-on-write through algorithms
slug: copy-on-write-through-algorithms
---

Today I want to share some tips I picked up while solving the Medium problems in LeetCode's Grind 75, along with why **shallow copies** matter.

## 39. Combination Sum

[See the problem](https://leetcode.com/problems/combination-sum/description/?envType=problem-list-v2&envId=rab78cw1)

You're given a `candidates` array and a `target` number. The task is to output an array of every set of numbers from the array that adds up to `target`. Elements can be repeated. Let's look at some examples.

**Example 1:**

- **Input:** candidates = `[2,3,6,7]`, target = 7
- **Output:** `[[2,2,3],[7]]`
- **Explanation:**  2 and 3 are candidates, and 2 + 2 + 3 = 7. Note that 2 can be used multiple times. 7 is a candidate, and 7 = 7. These are the only two combinations.

**Example 2:**

- **Input:** candidates = `[2,3,5]`, target = 8
- **Output:** `[[2,2,2,2],[2,3,3],[3,5]]`

**Example 3:**

- **Input:** candidates = `[2]`, target = 1
- **Output:** `[]`

**Constraints:**

- `1 <= candidates.length <= 30`
- `2 <= candidates[i] <= 40`
- All elements of `candidates` are **distinct**.
- `1 <= target <= 40`

#### Strategy

When you solve a recursion problem, the first thing to ask is `"What's the logic that needs to repeat?"` That keeps your thinking flat, so you only have to consider what needs doing right now.

For this problem, we can think about it like this.

>**After picking a number, what can we do? (the part that repeats)**
>- Add the same number again, or
>- Add a different number


>**When should we stop picking the next number? (the base case)**
>- If the sum equals target, add it to the result array and stop
>- If the sum is greater than target, there's no need to look further, so stop


#### What's wrong with the code below?

This is the code I wrote first. I thought the algorithm was right, but the output was full of empty arrays, like `[[], [], []]`.

```ts showLineNumbers {7, 21, 25}
function combinationSum(candidates: number[], target: number): number[][] {
  const res = [];

  function recursion(temp: number[], curIndex: number) {
    const currentSum = temp.reduce((acc, cur) => acc + cur, 0);
    if (currentSum === target) {
      res.push(temp);
      return;
    } 
    else if (currentSum > target) {
      return;
    }

    // No need to pick numbers we've already passed, so start from curIndex
    for (let nextIndex = curIndex; nextIndex < candidates.length; nextIndex++) {
      // Try adding a number to temp
      temp.push(candidates[nextIndex]);
      // Check whether it's an answer
      recursion(temp, nextIndex);
      // If not, take the number out
      temp.pop();
    }
  }
  recursion([], 0);
  return res;
};
```

The problem was that calling `temp.pop()` to take a number out in the for loop at the bottom also emptied the temp already in res. I hadn't broken the reference, so I got an unexpected side effect.

So when pushing to res, you need to make a new array with a shallow copy and push that instead.

```ts
if (sum === target) {
  res.push([...temp]); // or res.push(temp.slice())
}
```

#### Improving performance

Right now, every call runs `reduce` to get currentSum. Let's improve that by adding `currentSum` as a parameter of the recursive function.

```ts
function combinationSum(candidates: number[], target: number): number[][] {
  const res = [];

  function recursion(temp: number[], currentIndex: number, currentSum: number) {
    if (currentSum === target) {
      res.push([...temp]);
      return;
    }
    if (currentSum > target) return;

    for (let nextIndex = currentIndex; nextIndex < candidates.length; nextIndex++) {
      temp.push(candidates[nextIndex]);
      recursion(temp, nextIndex, currentSum + candidates[nextIndex]);
      temp.pop();
    }
  }

  recursion([], 0, 0);
  return res;
};
```

#### Initializing a 2D array

I once made a similar mistake with references when initializing a 2D array.

```ts
const matrix = Array(10).fill(Array(10).fill(false))
```

I thought this would create a separate array for each row, but every row ends up referencing the same memory address.

```ts
const matrix = Array.from({ length: 10 }, () => Array(10).fill(false));
```

You're better off using `Array.from` like this, or initializing it with a for loop.

#### Wrapping up

At work I usually just use map, so I rarely run into this kind of problem. But that's what I like about algorithms: they put you in all sorts of situations like this.
