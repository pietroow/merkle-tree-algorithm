# Step 5: Verify Proof

## Goal

Implement `verifyProof()` function to verify that a Merkle proof is valid for a given leaf and root.

## What Was Implemented

- `verifyProof(proof, node, root, concat)` function in `src/verifyProof.js`
- Exported via `verify.js` at the root level for test compatibility

## Function Signature

```javascript
function verifyProof(proof, node, root, concat) -> boolean
```

Parameters:
- `proof`: Array of `{ data, left }` objects from `getProof()`
- `node`: The leaf value to verify
- `root`: The expected Merkle root
- `concat`: The same concat function used to build the tree

Returns:
- `true` if the proof is valid (computed root matches expected root)
- `false` otherwise

## Algorithm

1. Start with `res = node` (the leaf we're verifying)
2. For each proof element:
   - If `left` is true: `res = concat(proof[i].data, res)`
   - If `left` is false: `res = concat(res, proof[i].data)`
3. Return `res === root`

## Visual Example

Verifying leaf `C` in tree `['A', 'B', 'C', 'D']`:

```
Proof: [
  { data: 'D', left: false },
  { data: 'Hash(A+B)', left: true }
]

Step 1: res = 'C'
Step 2: proof[0].left = false, so res = concat('C', 'D') = 'Hash(C + D)'
Step 3: proof[1].left = true, so res = concat('Hash(A+B)', 'Hash(C + D)')
        = 'Hash(Hash(A + B) + Hash(C + D))'
Step 4: Compare with root -> true!
```

## Security Considerations

The verification catches:
- **Wrong node**: Different leaf won't produce correct root
- **Wrong root**: Tampered root won't match computed value
- **Flipped positions**: Wrong `left` flag produces different hash
- **Edited hashes**: Any changed proof data breaks the chain

## Test File

`packages/merkle-tree/test/step-05.verify-proof.spec.js`

Run with: `npm run test:merkle:step5`

## Notes

- The concat function must be the same one used to build the tree
- For cryptographic security, use a proper hash function (SHA-256)
- Verification is O(log n) - same as proof size
- This completes the Merkle tree implementation!
