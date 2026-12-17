---
title: The Dutch flag algorithm
slug: dutch-flag-algorithm
---


Here's a fun algorithm with a fun name: the Dutch flag. Try solving the problem [here](https://leetcode.com/problems/sort-colors/?envType=problem-list-v2&envId=rab78cw1) first.

## Sort Colors

Given an array `nums` with `n` objects colored red, white, or blue, sort them **[in-place](https://en.wikipedia.org/wiki/In-place_algorithm)** so that objects of the same color are adjacent, with the colors in the order red, white, and blue.

We will use the integers `0`, `1`, and `2` to represent the color red, white, and blue, respectively.
You must solve this problem without using the library's sort function.

**Example 1:**

- **Input:** nums = `[2,0,2,1,1,0]`
- **Output:** `[0,0,1,1,2,2]`

**Example 2:**

- **Input:** nums = `[2,0,1]`
- **Output:** `[0,1,2]`

**Constraints:**

- `n == nums.length`
- `1 <= n <= 300`

#### The problem in short

Sort an array like `[2, 0, 2, 1, 1, 0]` into 0, 1, 2 order without using a library sort. Can we do it in just one pass of a for loop?

#### My first solution

It got the right answer, but it went through the array twice.

```ts
function sortColors(nums: number[]) {
  let zero = 0, one = 0, two = 0;

  for (const num of nums) {
    if (num === 0) zero++;
    if (num === 1) one++;
    if (num === 2) two++;
  }

  let i = 0;
  while (zero--) nums[i++] = 0;
  while (one--) nums[i++] = 1;
  while (two--) nums[i++] = 2;
};
```

## What is the Dutch flag algorithm?

Apparently it got its name because the colors match the Dutch flag.

The algorithm uses three variables: low, mid, and high. It's easier to understand if you think of them as **boundaries between sections** rather than as single points, the way you would with two pointers.

- 0~low: the section for 0s
- low~mid: the section for 1s
- mid~high: the section for 2s

The mid pointer starts at 0 and moves through the loop.

If `nums[mid]` is 0, swap it with `mid[low]`, which settles the value at the low index as 0. Now that low is settled, move it up one with `low++`, and move mid up one as well to look at the next index. This way, we can be sure that everything before low is 0.

If `nums[mid]` is 1, it's already in the mid section, so just do `mid++`.

If `nums[mid]` is 2, swap `nums[high]` and `nums[mid]`. But this time we can't be sure what number came over from high. So we don't do `mid++`, and check that position once more.

Once mid is greater than high, we've already been through the whole array, so we return the answer.

#### The solution

```ts
function sortColors(nums: number[]) {
  let low = 0, mid = 0, high = nums.length - 1;

  while (mid <= high) {
    if (nums[mid] === 0) {
      [nums[mid], nums[low]] = [nums[low], nums[mid]];
      mid++; // mid is always greater than or equal to low.
      low++;
    } else if (nums[mid] === 1) {
      mid++; // No swap needed
    } else {
      [nums[mid], nums[high]] = [nums[high], nums[mid]];
      high--; // Only narrow high, then loop again to recheck mid
    }
  }
};
```
