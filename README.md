# Merkle Tree Algorithm

A step-by-step implementation of a Merkle Tree in Node.js with comprehensive tests and documentation for each step.

## Overview

This repository implements a Merkle Tree in 5 progressive steps:

1. **Combine Two Leaves** - Basic root computation from two leaves
2. **Multiple Layers** - Handle trees with 1, 2, 4, 8 leaves (powers of 2)
3. **Odd Leaves** - Support any number of leaves with carry-up rule
4. **Build Proof** - Generate Merkle proofs for any leaf
5. **Verify Proof** - Verify proofs against a known root

## Installation

```bash
npm install
```

## Running Tests

Run all tests:
```bash
npm test
```

Run tests for a specific step:
```bash
npm run test:step1  # Combine Two Leaves
npm run test:step2  # Multiple Layers
npm run test:step3  # Odd Leaves
npm run test:step4  # Build Proof
npm run test:step5  # Verify Proof
```

## Usage

```javascript
const MerkleTree = require('merkle-tree-algorithm');
const verify = require('merkle-tree-algorithm/verify');

// Define a concat function (can use crypto hashes in production)
const concat = (a, b) => `Hash(${a} + ${b})`;

// Create a tree
const leaves = ['A', 'B', 'C', 'D'];
const tree = new MerkleTree(leaves, concat);

// Get the root
const root = tree.getRoot();
console.log(root); // "Hash(Hash(A + B) + Hash(C + D))"

// Generate a proof for leaf at index 2 ('C')
const proof = tree.getProof(2);

// Verify the proof
const isValid = verify(proof, 'C', root, concat);
console.log(isValid); // true
```

## Git Tags

Each step has a corresponding git tag for easy checkout:

```bash
git checkout step-01  # Combine Two Leaves
git checkout step-02  # Multiple Layers
git checkout step-03  # Odd Leaves
git checkout step-04  # Build Proof
git checkout step-05  # Verify Proof (final)
```

## Proof Structure

The `getProof()` method returns an array of objects:

```javascript
[
  { data: "siblingHash", left: boolean },
  // ...
]
```

- `data`: The sibling node's value/hash
- `left`: `true` if the sibling is on the left, `false` if on the right

## Odd Leaf Carry Rule

When a layer has an odd number of nodes, the last unpaired node is **carried up unchanged** to the next layer. This differs from Bitcoin's approach of duplicating the last node.

Example with 3 leaves `['A', 'B', 'C']`:

```
      Hash(Hash(A + B) + C)
            /         \
      Hash(A + B)      C   <-- carried up unchanged
        /    \
       A      B
```

## Documentation

Detailed documentation for each step is available in the `docs/` directory:

- [Step 1: Combine Two Leaves](docs/01-combine-two-leaves.md)
- [Step 2: Multiple Layers](docs/02-multiple-layers.md)
- [Step 3: Odd Leaves](docs/03-odd-leaves.md)
- [Step 4: Build Proof](docs/04-build-proof.md)
- [Step 5: Verify Proof](docs/05-verify-proof.md)

## Project Structure

```
merkle-tree-algorithm/
  src/
    MerkleTree.js       # Main MerkleTree class
    verifyProof.js      # Proof verification function
  test/
    step-01.combine-two-leaves.spec.js
    step-02.multiple-layers.spec.js
    step-03.odd-leaves.spec.js
    step-04.build-proof.spec.js
    step-05.verify-proof.spec.js
    testUtil.js         # Test utilities (sha256, concatHash, etc.)
  docs/
    01-combine-two-leaves.md
    02-multiple-layers.md
    03-odd-leaves.md
    04-build-proof.md
    05-verify-proof.md
  index.js              # Exports MerkleTree class
  verify.js             # Exports verifyProof function
  package.json
  README.md
  .gitignore
  LICENSE
```

## License

MIT
