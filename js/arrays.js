// PS: JavaScript Basics — 7.2 Array problems (1–15)
import { section } from "./console-mirror.js";

// 1. Sum of Array Elements (Easy)
export function sumArray(numbers) {
  let sum = 0;
  for (const n of numbers) sum += n;
  return sum;
}

// 2. Maximum Value (Easy)
export function maxInArray(numbers) {
  if (numbers.length === 0) return null;
  let max = numbers[0];
  for (const n of numbers) {
    if (n > max) max = n;
  }
  return max;
}

// 3. Count Even Numbers (Easy)
export function countEvens(numbers) {
  let count = 0;
  for (const n of numbers) {
    if (n % 2 === 0) count++;
  }
  return count;
}

// 4. Reverse Array (Easy) — without arr.reverse()
export function reverseArray(arr) {
  const result = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
  }
  return result;
}

// 5. Find Element Index (Easy) — without indexOf
export function indexOfElement(arr, value) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === value) return i;
  }
  return -1;
}

// 6. Filter Positive Numbers (Medium)
export function getPositiveNumbers(numbers) {
  return numbers.filter((n) => n > 0);
}

// 7. Remove Duplicates (Medium) — keeps first occurrence
export function uniqueValues(arr) {
  const seen = new Set();
  const result = [];
  for (const item of arr) {
    if (!seen.has(item)) {
      seen.add(item);
      result.push(item);
    }
  }
  return result;
}

// 8. Rotate Array to the Right (Medium)
export function rotateRight(arr, k) {
  if (arr.length === 0) return [];
  const shift = k % arr.length;
  if (shift === 0) return [...arr];
  return [...arr.slice(-shift), ...arr.slice(0, -shift)];
}

// 9. Second Largest Number (Medium)
export function secondLargest(numbers) {
  let first = -Infinity;
  let second = -Infinity;
  for (const n of numbers) {
    if (n > first) {
      second = first;
      first = n;
    } else if (n < first && n > second) {
      second = n;
    }
  }
  return second === -Infinity ? null : second;
}

// 10. Merge & Sort Two Arrays (Medium)
export function mergeAndSort(a, b) {
  return [...a, ...b].sort((x, y) => x - y);
}

// 11. Word Length Statistics (Medium)
export function wordLengths(words) {
  return words.map((word) => word.length);
}

// 12. Check if Array is Sorted Ascending (Medium)
export function isSortedAscending(numbers) {
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < numbers[i - 1]) return false;
  }
  return true;
}

// 13. Two-Sum Pair (Hard) — O(n) with a Set
export function hasPairWithSum(numbers, target) {
  const seen = new Set();
  for (const n of numbers) {
    if (seen.has(target - n)) return true;
    seen.add(n);
  }
  return false;
}

// 14. Flatten One Level (Hard) — without flat()
export function flattenOnce(arr) {
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item)) {
      for (const inner of item) result.push(inner);
    } else {
      result.push(item);
    }
  }
  return result;
}

// 15. Group By Parity (Hard)
export function groupByParity(numbers) {
  const groups = { even: [], odd: [] };
  for (const n of numbers) {
    if (n % 2 === 0) groups.even.push(n);
    else groups.odd.push(n);
  }
  return groups;
}

// ---------- Tests: compare actual result with the expected one ----------
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

export function runArrayTests() {
  const tests = [
    ["sumArray([1,2,3,4])", sumArray([1, 2, 3, 4]), 10],
    ["sumArray([])", sumArray([]), 0],
    ["maxInArray([3,10,5])", maxInArray([3, 10, 5]), 10],
    ["maxInArray([])", maxInArray([]), null],
    ["countEvens([1,2,3,4,6])", countEvens([1, 2, 3, 4, 6]), 3],
    ["countEvens([1,3,5])", countEvens([1, 3, 5]), 0],
    ["reverseArray([1,2,3])", reverseArray([1, 2, 3]), [3, 2, 1]],
    ['reverseArray(["a","b"])', reverseArray(["a", "b"]), ["b", "a"]],
    ['indexOfElement(["a","b","c"],"b")', indexOfElement(["a", "b", "c"], "b"), 1],
    ["indexOfElement([10,20,30],5)", indexOfElement([10, 20, 30], 5), -1],
    ["getPositiveNumbers([-3,0,2,5,-1])", getPositiveNumbers([-3, 0, 2, 5, -1]), [2, 5]],
    ["getPositiveNumbers([-1,-2])", getPositiveNumbers([-1, -2]), []],
    ["uniqueValues([1,2,2,3,1])", uniqueValues([1, 2, 2, 3, 1]), [1, 2, 3]],
    ['uniqueValues(["a","a","b"])', uniqueValues(["a", "a", "b"]), ["a", "b"]],
    ["rotateRight([1,2,3,4],1)", rotateRight([1, 2, 3, 4], 1), [4, 1, 2, 3]],
    ["rotateRight([1,2,3,4],2)", rotateRight([1, 2, 3, 4], 2), [3, 4, 1, 2]],
    ["rotateRight([1,2,3],0)", rotateRight([1, 2, 3], 0), [1, 2, 3]],
    ["secondLargest([10,5,20])", secondLargest([10, 5, 20]), 10],
    ["secondLargest([3,3,3])", secondLargest([3, 3, 3]), null],
    ["secondLargest([1])", secondLargest([1]), null],
    ["mergeAndSort([3,1],[4,2])", mergeAndSort([3, 1], [4, 2]), [1, 2, 3, 4]],
    ["mergeAndSort([],[5,1])", mergeAndSort([], [5, 1]), [1, 5]],
    ['wordLengths(["apple","hi","JS"])', wordLengths(["apple", "hi", "JS"]), [5, 2, 2]],
    ["wordLengths([])", wordLengths([]), []],
    ["isSortedAscending([1,2,2,3])", isSortedAscending([1, 2, 2, 3]), true],
    ["isSortedAscending([3,2,1])", isSortedAscending([3, 2, 1]), false],
    ["isSortedAscending([])", isSortedAscending([]), true],
    ["hasPairWithSum([1,2,3,9],8)", hasPairWithSum([1, 2, 3, 9], 8), false],
    ["hasPairWithSum([1,2,4,4],8)", hasPairWithSum([1, 2, 4, 4], 8), true],
    ["flattenOnce([1,[2,3],4])", flattenOnce([1, [2, 3], 4]), [1, 2, 3, 4]],
    ["flattenOnce([[1,2],[3],4])", flattenOnce([[1, 2], [3], 4]), [1, 2, 3, 4]],
    ["flattenOnce([1,2,3])", flattenOnce([1, 2, 3]), [1, 2, 3]],
    ["groupByParity([1,2,3,4,5])", groupByParity([1, 2, 3, 4, 5]), { even: [2, 4], odd: [1, 3, 5] }],
  ];

  section("Array problems — tests");
  let passed = 0;
  for (const [label, actual, expected] of tests) {
    const ok = same(actual, expected);
    if (ok) passed++;
    (ok ? console.log : console.error)(
      `${ok ? "✔" : "✘"} ${label} → ${JSON.stringify(actual)}`
    );
  }
  console.log(`Passed ${passed} / ${tests.length}`);
  return { passed, total: tests.length };
}
