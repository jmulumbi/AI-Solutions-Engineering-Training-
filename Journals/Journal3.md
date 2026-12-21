# Week 1 · Day 3 — Arrays and Array Methods

> **Study date:** Wednesday, 16 December 2026  
> **Programme:** JavaScript Foundations  
> **Topic:** Arrays and array methods  
> **Time spent:** Approximately 4–5 hours across two days  
> **Self-assessment:** 3.5/5 understanding

---

## 1. Learning objectives

By the end of this session, I worked toward being able to:

- Choose the right array method for a task: `map`, `filter`, `find`, `reduce`, `sort`, `some`, and `every`.
- Predict what each method returns, including cases where a callback returns `undefined`.
- Identify which array methods mutate the original array and which do not.
- Use `reduce` to build a summary object from a list of records.

## 2. Key concepts

### Array methods

| Method | What it does | Return value | Mutates original array? |
|---|---|---|---|
| `map()` | Transforms each element | A new array of callback results | No |
| `filter()` | Keeps elements that pass a condition | A new array | No |
| `find()` | Finds the first element that passes a condition | The matching element, or `undefined` | No |
| `reduce()` | Combines elements into one accumulated result | The accumulator's final value | No |
| `sort()` | Sorts the elements | The same array, sorted in place | **Yes** |
| `slice()` | Copies a selected portion | A new array | No |
| `push()` | Adds an element to the end | The new array length | **Yes** |
| `reverse()` | Reverses the array in place | The same array, reversed | **Yes** |
| `splice()` | Adds, removes, or replaces elements | An array of removed elements | **Yes** |

### Important observations

- An arrow function with an expression body returns that expression implicitly.
- An arrow function with a block body (`{}`) needs an explicit `return`.
- `sort()` without a comparison function sorts values as strings, not numerically.
- `reduce()` should generally be given an initial value so it can handle empty arrays and produce a predictable accumulator type.
- `filter()` creates a new array, so sorting the filtered result does not mutate the original input array.

## 3. Part A — Predicting method behaviour

I predicted the outputs before running the examples, then compared my predictions with the terminal output.

| Example | Actual output | What it demonstrates |
|---|---|---|
| `[1, 2, 3].map(n => n * 2)` | `[2, 4, 6]` | The callback returns a transformed value for every element. |
| `[1, 2, 3].map(n => { n * 2 })` | `[undefined, undefined, undefined]` | A callback with braces and no `return` returns `undefined`. `map()` still creates an array with the same number of elements. |
| `[5, 1, 10].sort()` | `[1, 10, 5]` | Default sorting compares string representations, so `"10"` comes before `"5"`. |
| `[1, 2, 3, 4].filter(n => n % 2)` | `[1, 3]` | The remainder is truthy for odd numbers (`1` and `3`) and falsy for even numbers (`0` and `0`). |
| `[1, 2, 3].reduce((sum, n) => sum + n)` | `6` | `reduce()` combines the elements into one value. |
| `[].reduce((sum, n) => sum + n)` | `TypeError` | Without an initial value, an empty array has no first element to use as the accumulator. |
| `a.slice().sort()` compared with `a.sort()` | `true false [1, 2, 3]` for the identity checks and final `a` | `slice()` creates a copy; `sort()` mutates the array it is called on. |

### Explanations of the mismatches

- **The `filter()` example:** `n % 2` returns `1`, `0`, `1`, and `0` for the values `1`, `2`, `3`, and `4`. In JavaScript, `1` is truthy and `0` is falsy, so only `1` and `3` remain.
- **The empty `reduce()` example:** without an initial value, `reduce()` tries to use the first array element as the accumulator. An empty array has no first element, so JavaScript throws a `TypeError`. With an initial value of `0`, the result for an empty array is `0`.
- **The callback with braces:** the callback does not explicitly return `n * 2`. Its result is therefore `undefined` for every element, producing `[undefined, undefined, undefined]`.

## 4. Part B — Ticket-processing functions

I used a small support-ticket dataset to practise filtering, counting, averaging, and sorting records.

### Dataset

```js
const tickets = [
  { id: 1, category: "network", priority: 1, status: "open",   hoursOpen: 30 },
  { id: 2, category: "billing", priority: 3, status: "closed", hoursOpen: 5 },
  { id: 3, category: "network", priority: 2, status: "open",   hoursOpen: 12 },
  { id: 4, category: "access",  priority: 4, status: "open",   hoursOpen: 48 },
  { id: 5, category: "billing", priority: 1, status: "open",   hoursOpen: 3 },
  { id: 6, category: "access",  priority: 2, status: "closed", hoursOpen: 20 },
];
```

### Functions implemented

1. **`openTickets(tickets)`** — returns only tickets whose status is `"open"`.
2. **`countByCategory(tickets)`** — uses `reduce()` to return an object containing the number of tickets in each category.
3. **`averageHoursOpen(tickets)`** — calculates the average `hoursOpen` value.
4. **`oldestOpen(tickets, n)`** — returns up to `n` open tickets, ordered from the longest-open to the shortest-open.

### Testing and input immutability

I used one-line test cases with expected results and checked whether the original input remained unchanged. The immutability check used a JSON snapshot before and after each function call.

The terminal output showed successful matching results for the displayed `openTickets`, `countByCategory`, and `oldestOpen` cases. The original ticket data was reported as unchanged for each function.

One test exposed a bug in `averageHoursOpen([])`: the actual result was `NaN`, while the expected result in the test was the string `"Invalid Object Used"`. This showed that my empty-input behaviour was not defined consistently.

**Important follow-up:** I still need to choose and document the intended return value for an empty input, update the function and its test to match, and rerun the complete test suite. I should not treat the function as fully verified until the output shows a passing test.

### Testing lesson

The test runner used a JSON comparison because arrays and objects are reference values. Comparing two separately created arrays or objects with `===` checks whether they are the same object, not whether their contents are equivalent. `JSON.stringify()` converts JSON-compatible values into strings, allowing a simple content comparison for the test data used here.

The loop:

```js
for (const [input, expected] of tests)
```

iterates through the test cases. Each test case is a pair, and destructuring assigns its first item to `input` and its second item to `expected`.

The unchanged check compares the input's JSON representation before and after the function call. If the representations match, the check provides evidence that the function did not change the input data represented in that JSON snapshot.

## 5. Knowledge check

### 1. What does `map()` return, and what happens if the callback has braces but no `return`?

`map()` returns a **new array**. It calls the callback once for each element in the original array and places each callback result in the new array.

If the callback uses braces but does not include a `return` statement, the callback returns `undefined`. For example:

```js
const result = [1, 2, 3].map(n => {
  n * 2;
});

console.log(result);
// [undefined, undefined, undefined]
```

The result is not an empty array. It has the same number of elements as the input array, but every element is `undefined`.

### 2. Why does `[5, 1, 10].sort()` give `[1, 10, 5]`?

By default, `sort()` converts the elements to strings and sorts them lexicographically, comparing their UTF-16 code units. It does not automatically sort numbers by numeric value.

The string `"10"` comes before `"5"` because the first character, `"1"`, comes before `"5"`. To sort numbers in ascending numeric order, use a comparison function:

```js
[5, 1, 10].sort((a, b) => a - b);
// [1, 5, 10]
```

### 3. Which of `sort`, `filter`, `slice`, and `push` change the original array?

- `sort()` changes the original array by sorting it in place.
- `push()` changes the original array by adding an element to the end.
- `filter()` does not change the original array; it returns a new array containing the elements that pass the condition.
- `slice()` does not change the original array; it returns a shallow copy of the selected portion.

### 4. Why does `[].reduce((a, b) => a + b)` throw, and how can it be prevented?

It throws a `TypeError` because `reduce()` has no initial accumulator value and the array is empty. JavaScript cannot use the first element as the accumulator because there is no first element.

Pass an initial value as the second argument to `reduce()`:

```js
[].reduce((a, b) => a + b, 0);
// 0
```

The initial value gives `reduce()` an accumulator even when the array is empty.

### 5. When would you use `find()` instead of `filter()`?

Use `find()` when you need the **first element** that satisfies a condition. It returns that single element. If no element matches, it returns `undefined`.

Use `filter()` when you need **all elements** that satisfy a condition. It always returns an array. If no elements match, it returns an empty array (`[]`).

For example:

```js
const numbers = [1, 2, 3, 4];

numbers.find(n => n > 2);
// 3

numbers.filter(n => n > 2);
// [3, 4]

numbers.find(n => n > 10);
// undefined

numbers.filter(n => n > 10);
// []
```

## 6. AI-assisted review

I asked an AI tool to rewrite `countByCategory()` using a plain `for` loop and compare the readability of the two approaches.

My view was that the `for` loop was more readable to me at this stage. The AI also acknowledged that the loop can be easier to follow for someone still learning, while `reduce()` is more compact once its accumulator pattern is familiar.

**My takeaway:** I should be able to read and understand `reduce()` even if I prefer a `for` loop when writing code. Both versions should be run against the same input to confirm that they produce identical results.

**Verification note:** I need to make sure the journal or code repository contains evidence that both implementations were run against the same dataset.

## 7. What I learned

- `map()` creates a new array, and a callback without a return statement can fill that array with `undefined`.
- Default `sort()` behaviour is string-based, so numeric sorting requires a comparison function.
- `filter()` can be combined with other methods without mutating the original array.
- `reduce()` can produce a single value or an object, depending on the accumulator and initial value.
- An initial value is important for predictable `reduce()` behaviour, particularly with empty arrays.
- `find()` and `filter()` solve different problems: one returns the first match, while the other returns all matches.
- Tests need to cover edge cases, not only typical inputs.
- A test output containing a failed comparison must be investigated rather than overlooked.

## 8. What I built

I implemented four functions for processing a list of support tickets:

- `openTickets()`
- `countByCategory()`
- `averageHoursOpen()`
- `oldestOpen()`

I also worked with one-line test cases and a JSON-based check for whether the original input data changed.

## 9. Where I struggled

My main difficulty was not always explaining the behaviour of methods that I could use in code. I also needed to improve how I handled empty inputs and how I interpreted test output.

The `averageHoursOpen([])` test highlighted this clearly: the actual output was `NaN`, and the test failed. I initially focused on removing redundant defensive checks but also removed the meaningful empty-array check. This reinforced the importance of distinguishing unnecessary checks from checks that define valid edge-case behaviour.

I also used AI to help write the testing framework. I wrote the functions and the `console.log()` tests, but I could not initially explain the JSON comparison and parts of the test loop. I identified testing fundamentals as an area to revisit.

## 10. What I can do independently

Based on the work completed, I can:

- Use `map()` to transform array elements.
- Use `filter()` to select records that meet a condition.
- Use `reduce()` to build a category-count object.
- Combine filtering and sorting to retrieve the oldest open tickets.
- Recognise that `sort()` and `push()` mutate an array, while `filter()` and `slice()` return new arrays.
- Read terminal output and use test results to identify at least some mismatches.

## 11. What I still need to improve

- Explain `find()` completely, including its return value when no match exists.
- Define consistent return behaviour for empty inputs.
- Design and run tests for edge cases such as `n = 0`, `n` larger than the number of open tickets, and negative `n`.
- Explain the test runner without relying on AI.
- Read every line of terminal output and investigate every failed test.
- Verify that two alternative implementations have been run against the same data before comparing their outputs.

## 12. Git and evidence

The following commits were recorded during the Day 3 work:

```text
27d78c8 Method Functions Practice Completed
9150739 Javascript Method Testing COmpleted
b6061f7 Starting Javascript Methods Practice
cae2bac Added map,sort,and filter methods resources
96a56fe Array concat and push methods
30a4766 Added Array folder with contents
```

The repository history also includes earlier JavaScript practice and journal commits.

**Evidence recorded:** terminal output was pasted, including the array-method examples, ticket-function results, and the failed empty-array average test.

**Still to verify or complete:**

- [ ] Decide and document the return value of `averageHoursOpen([])`.
- [ ] Fix the empty-array behaviour and show a passing test.
- [ ] Confirm the additional edge tests are present and actually run.
- [ ] Explain the JSON comparison, destructuring loop, and unchanged check in my own words.
- [ ] Confirm that the `for` loop and `reduce()` versions of `countByCategory()` were run on the same data.
- [ ] Add the Day 3 journal link to the README.
- [ ] Commit the completed journal and push the final changes.

## 13. Reflection

Day 3 showed me that writing a function that works for the normal case is not the same as fully understanding or testing it. I made progress with array methods and built the required ticket-processing functions, but I still need to be more disciplined about edge cases, return types, and reading test output.

I am becoming more comfortable with JavaScript methods, especially `filter()`, `sort()`, and `reduce()`. My next priority is to make sure I can explain the code I write, including any testing code that I use AI to help create.

The main lesson from this session is that **a passing happy-path test is not enough**. I need to test empty inputs and unusual arguments, inspect failures, and understand why the code behaves as it does.

---

## 14. Day 3 tracker

| Area | Status |
|---|---|
| Concept learning | Complete |
| Practical coding | Functions implemented; empty-array average test still needs resolution |
| Optional exercises | Skipped |
| Mini-project | Skipped |
| Knowledge check | Revised; `find()` explanation completed in this journal |
| GitHub contribution | Commits recorded; final journal commit and README link to verify |
| Understanding | Self-rating: **3.5/5** |
| Time spent | **Approximately 4–5 hours across two days** |

### Next-session priorities

1. Close the remaining Day 3 testing and edge-case work.
2. Practise Node's built-in `assert` and `node:test`.
3. Continue building the habit of explaining code and test output independently.
