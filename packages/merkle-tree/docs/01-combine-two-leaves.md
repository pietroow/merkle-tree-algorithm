# Step 1: Combine Two Leaves

## Goal

Implement the basic MerkleTree class that can combine exactly two leaves into a single root hash.

## What Was Implemented

- `MerkleTree` class with constructor accepting `leaves` array and `concat` function
- `getRoot()` method that combines two leaves using the provided concat function

## Tree Diagram

```
      Root
       |
    concat
     /   \
   A       B
```

For leaves `['A', 'B']` with concat function `(a, b) => Hash(${a} + ${b})`:

```
    Hash(A + B)
       /   \
      A     B
```

## Test File

`packages/merkle-tree/test/step-01.combine-two-leaves.spec.js`

Run with: `npm run test:merkle:step1`

## Notes

- The `concat` function is injected via the constructor, allowing for:
  - Simple string concatenation for debugging/visualization
  - Cryptographic hash functions (e.g., SHA-256) for production use
- This step only handles exactly 2 leaves; more complex cases come in later steps
