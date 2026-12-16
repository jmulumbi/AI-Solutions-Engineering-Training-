# Day 2 — JavaScript Fundamentals: Values, Types and Scope

**Date:** Wednesday, 16 December 2026  
**Programme:** AI Software Engineering Journey  
**Topic:** JavaScript Values, Types, Scope and Testing  
**Time spent:** Approximately 4 hours  
**Self-assessed day experience:** 3.5/5  
**Mentor-assessed understanding:** 3/5

---

## 1. Learning Objectives

Today's session focused on strengthening my understanding of JavaScript fundamentals and applying those concepts to a practical programming task.

The main areas covered were:

- JavaScript values and data types.
- The difference between loose and strict equality.
- Truthy and falsy values.
- Variable declarations and scope using `let`, `const` and `var`.
- Object references and mutation.
- Writing functions with a clearly defined responsibility.
- Validating inputs and testing edge cases.
- Verifying code behaviour using actual terminal output.

The objective was not simply to write a function that works, but to understand why it works and how to verify that it behaves correctly.

## 2. Core Concepts Learned

### 2.1 JavaScript Equality: `==` vs `===`

JavaScript has two commonly used equality operators.

**Loose equality (`==`)**

This operator compares values after performing type coercion where necessary.

For example:

```javascript
0 == ""
```

This evaluates to `true` because JavaScript converts the empty string into the number `0` before making the comparison.

**Strict equality (`===`)**

This operator compares both value and type without performing the same implicit type conversion.

For example:

```javascript
0 === ""
```

This evaluates to `false` because one value is a number and the other is a string.

An important lesson from today's session was that I should understand when JavaScript performs implicit conversions rather than relying on assumptions about how an expression should behave.

### 2.2 Truthy and Falsy Values

JavaScript evaluates values in Boolean contexts as either truthy or falsy.

Some important falsy values include:

- `false`
- `0`
- `-0`
- `0n`
- `""`
- `null`
- `undefined`
- `NaN`

Values such as `"0"` and `[]` are truthy, even though they may initially look like values that should be falsy.

This matters when writing conditional statements because a condition may behave differently from what I expect if I do not understand the value being evaluated.

### 2.3 `let`, `const` and `var`

Today's session reinforced the differences between JavaScript variable declarations.

**`let`**

- Allows reassignment.
- Is block-scoped.
- Cannot be redeclared in the same scope.

**`const`**

- Does not allow reassignment of the variable binding.
- Is block-scoped.
- Does not make an object or array immutable.

For example, an object declared with `const` can still have its properties changed. The variable cannot be reassigned to a different object, but the object itself can be mutated.

**`var`**

- Is function-scoped rather than block-scoped.
- Has different redeclaration and hoisting behaviour from `let` and `const`.

The main point I need to remember is that `const` prevents reassignment of the binding; it does not automatically make the value immutable.

### 2.4 Object References and Aliasing

One of the more important concepts I worked through today was how JavaScript handles objects.

When an object is assigned to another variable, JavaScript does not automatically create a separate copy of that object.

Both variables can refer to the same object in memory.

This means that if I modify the object through one variable, the change can also be observed through the other variable.

This is important when working with application state, function arguments and shared data because changing an object in one part of an application may affect another part of the application.

### 2.5 Functions and Single Responsibility

The practical exercise helped reinforce the importance of giving a function one clearly defined responsibility.

I initially approached the ticket-classification task in a way that handled more than the required operation.

After reviewing the requirements, I restructured the function so that it accepts one ticket and returns one classification.

This made the function easier to understand, test and reason about.

## 3. Practical Implementation

The practical task was to implement a JavaScript function called `classifyTicket(ticket)`.

The function should accept a single ticket and return one of the following lowercase strings:

- `"urgent"`
- `"normal"`
- `"low"`
- `"invalid"`

The exercise required me to validate the input and classify tickets according to their priority.

During implementation, I had to correct my guard condition and standardise the invalid return value.

I also worked on writing tests for different kinds of inputs, including:

- Valid priority values.
- Negative numbers.
- Floating-point numbers.
- Numeric edge cases.
- `NaN`.
- Invalid or unexpected values.

The terminal output showed that the initial set of 16 tests passed.

However, passing tests did not mean that the implementation was fully tested. The review identified several gaps in the test cases that I still need to address.

## 4. Testing and Verification

Today's exercise reinforced that testing is not just about checking a few normal examples.

A useful test suite should cover:

- Typical valid inputs.
- Invalid inputs.
- Boundary values.
- Missing properties.
- Unexpected data types.
- Null or otherwise unusable input.

The review identified some missing cases in my initial tests.

For example, I had tested priority `5` and priority `100`, but the test suite did not adequately cover the boundary values around the classification thresholds.

I still need to add tests for priorities `2`, `3`, `4` and `5`, as well as cases where the priority property is missing or the entire ticket is `null`.

There was also a typo in one test name: `Ugrent` instead of `Urgent`.

This showed me that test quality involves more than whether the tests pass. The test cases need to accurately represent the requirements and cover the situations where the function could fail.

### Understanding Test Evidence

I need to be careful to distinguish between:

- What I expect the code to do.
- What I believe the code is doing.
- What the tests and terminal output actually demonstrate.

I should verify the actual output rather than assuming that a successful-looking implementation is correct.

## 5. Challenges and Areas for Improvement

**Challenge 1: Understanding type coercion**

I initially predicted that `0 == ""` would evaluate to `false`.

I learned that JavaScript converts the empty string to the number `0` during loose equality comparison, making the expression evaluate to `true`.

**Challenge 2: Understanding object references**

I needed to work through why assigning an object to another variable does not create an independent copy.

I now understand that both variables can reference the same object, so a mutation through one reference can be visible through the other.

**Challenge 3: Writing correct guard conditions**

I had to correct a guard condition that did not evaluate the input in the way I intended.

This reinforced the importance of understanding the logic of a condition rather than assuming that the syntax is correct because it looks reasonable.

**Challenge 4: Designing comprehensive tests**

Although all 16 initial tests passed, the review identified missing boundary and invalid-input cases.

I need to become more deliberate about identifying the boundaries of a problem before deciding that a function is adequately tested.

**Challenge 5: Working efficiently**

I spent approximately four hours on the session, with a significant amount of time spent writing test cases.

I want to improve my speed, but I do not want to sacrifice understanding or test quality just to finish faster.

## 6. What I Can Now Do

Following today's session, I have practised and improved my ability to:

- Explain the difference between `==` and `===`.
- Identify common truthy and falsy values.
- Explain block scope and the behaviour of `let`.
- Explain why `const` does not make an object immutable.
- Describe how object references and aliasing work.
- Write a JavaScript function that accepts one object and returns a classification.
- Validate numeric inputs using appropriate checks.
- Write and run tests for normal and unusual inputs.
- Inspect actual terminal output to verify test results.
- Distinguish between unstaged and staged changes using `git diff` and `git diff --staged`.

## 7. What I Still Need to Practise

I need to demonstrate that I can independently:

1. Explain why `==` and `===` can produce different results.
2. Identify truthy and falsy values without guessing.
3. Explain how `const` behaves when used with objects and arrays.
4. Explain the difference between `let` and `var`, particularly their scope.
5. Trace object references and identify when two variables refer to the same object.
6. Design boundary tests before running the implementation.
7. Test missing properties and `null` inputs.
8. Explain the logic of my guard conditions.
9. Complete the knowledge check from memory rather than relying on notes.

I also need to finish the outstanding test revisions and confirm that the journal reflection has been committed to the repository.

## 8. Key Takeaways

Today's most important lesson is that knowing JavaScript syntax is not the same as understanding how JavaScript behaves.

Type coercion, truthiness, scope and object references can all affect the behaviour of an application in ways that are not immediately obvious.

I also learned that a test suite can pass while still being incomplete. Passing tests only provide evidence for the cases that were actually tested.

Going forward, I need to think more carefully about edge cases, verify behaviour and make sure I can explain the reasoning behind my code.

## 9. Personal Reflection

I spent approximately four hours on today's session and rated my experience at 3.5/5.

I made progress, but I also encountered areas where my understanding was not as strong as I initially thought.

One thing I am noticing throughout this programme is that I can sometimes write code or follow an implementation process without being able to explain every detail of why it works.

I want to change that.

My goal is to become an engineer who can independently break down a problem, develop a solution, test it, debug it and explain the decisions behind it.

I also want to use AI as a technical reviewer and learning partner rather than relying on it to produce solutions that I do not fully understand.

The four hours I spent today were useful, even though I did not complete every outstanding task. I would rather identify gaps in my understanding now and address them properly than move forward with a weak foundation.

**Overall assessment:** Good progress with JavaScript fundamentals. The practical function works against the initial test cases, but test coverage and conceptual understanding still need reinforcement.

---

**Day 2 Status:** In Progress — boundary and edge-case tests, the knowledge check, and confirmation of the journal commit remain outstanding.

**Next session:** Complete the outstanding Day 2 work, then continue building software engineering fundamentals.
