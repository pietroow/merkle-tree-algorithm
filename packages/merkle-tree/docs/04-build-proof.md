# Step 4: Build The Proof

## Goal

Implement `getProof(index)` to generate a Merkle proof for any leaf at the given index.

## What Was Implemented

- `getProof(index)` method that returns an array of proof objects
- Each proof object contains `{ data, left }` where:
  - `data`: the sibling node's hash/value
  - `left`: boolean indicating if sibling is on the left

## Proof Structure

A Merkle proof is the minimal set of sibling hashes needed to recompute the root from a specific leaf.

```javascript
[
  { data: "siblingHash1", left: false },  // sibling is on the right
  { data: "siblingHash2", left: true },   // sibling is on the left
  // ... more siblings up to root
]
```

## Algorithm

1. Start at the leaf's index in the leaves array
2. For each layer until we reach the root:
   - Determine if current node is left (even index) or right (odd index)
   - If sibling exists, push `{ data: siblingData, left: isRightNode }`
   - Build the next layer by combining pairs (same as getRoot)
   - Update index: `idx = Math.floor(idx / 2)`
3. Return the proof array

## Example

For tree with leaves `['A', 'B', 'C', 'D']`, proof for leaf `C` (index 2):

```
            Root
           /    \
    Hash(A+B)   Hash(C+D)    <-- need Hash(A+B), it's on the left
        /  \      /  \
       A    B    C    D      <-- need D, it's on the right
```

Proof for C:
```javascript
[
  { data: 'D', left: false },      // D is right sibling of C
  { data: 'Hash(A+B)', left: true } // Hash(A+B) is left sibling of Hash(C+D)
]
```

## Odd Leaves Case

When a node has no sibling (carried up from odd layer), no proof entry is added for that layer.

## Test File

`packages/merkle-tree/test/step-04.build-proof.spec.js`

Run with: `npm run test:merkle:step4`

## Notes

- The proof is verified by recomputing the path from leaf to root
- Proof size is O(log n) where n is the number of leaves
- The `left` boolean tells the verifier which side to place each sibling during recomputation
