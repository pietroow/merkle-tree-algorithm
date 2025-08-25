# Data Structures & Algorithms

A collection of data structure implementations in Node.js with comprehensive tests and documentation for each step. This monorepo contains:

- **Merkle Tree** - Cryptographic data structure for efficient verification
- **Patricia Trie** - Prefix tree for efficient string storage and retrieval
- **Gift List Use Case** - Real-world Merkle proof demonstration (client/server)

---

## Installation

```bash
npm install
```

## Running All Tests

```bash
npm test
```

---

## Merkle Tree

### Overview

A Merkle Tree implementation in 5 progressive steps:

1. **Combine Two Leaves** - Basic root computation from two leaves
2. **Multiple Layers** - Handle trees with 1, 2, 4, 8 leaves (powers of 2)
3. **Odd Leaves** - Support any number of leaves with carry-up rule
4. **Build Proof** - Generate Merkle proofs for any leaf
5. **Verify Proof** - Verify proofs against a known root

### Running Merkle Tree Tests

Run all Merkle Tree tests:
```bash
npm run test:merkle
```

Run tests for a specific step:
```bash
npm run test:merkle:step1  # Combine Two Leaves
npm run test:merkle:step2  # Multiple Layers
npm run test:merkle:step3  # Odd Leaves
npm run test:merkle:step4  # Build Proof
npm run test:merkle:step5  # Verify Proof
```

### Usage

```javascript
const { MerkleTree, verifyProof } = require('data-structures-algorithms');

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
const isValid = verifyProof(proof, 'C', root, concat);
console.log(isValid); // true
```

### Proof Structure

The `getProof()` method returns an array of objects:

```javascript
[
  { data: "siblingHash", left: boolean },
  // ...
]
```

- `data`: The sibling node's value/hash
- `left`: `true` if the sibling is on the left, `false` if on the right

### Odd Leaf Carry Rule

When a layer has an odd number of nodes, the last unpaired node is **carried up unchanged** to the next layer. This differs from Bitcoin's approach of duplicating the last node.

Example with 3 leaves `['A', 'B', 'C']`:

```
      Hash(Hash(A + B) + C)
            /         \
      Hash(A + B)      C   <-- carried up unchanged
        /    \
       A      B
```

### Documentation

- [Step 1: Combine Two Leaves](packages/merkle-tree/docs/01-combine-two-leaves.md)
- [Step 2: Multiple Layers](packages/merkle-tree/docs/02-multiple-layers.md)
- [Step 3: Odd Leaves](packages/merkle-tree/docs/03-odd-leaves.md)
- [Step 4: Build Proof](packages/merkle-tree/docs/04-build-proof.md)
- [Step 5: Verify Proof](packages/merkle-tree/docs/05-verify-proof.md)

---

## Patricia Trie

### Overview

A Patricia Trie (Prefix Tree) implementation in 4 progressive steps:

1. **Constructors** - TrieNode and Trie class setup
2. **Insert** - Add words to the trie
3. **Insert Branching** - Handle multiple words with shared prefixes
4. **Contains** - Check if a word exists in the trie

### Running Patricia Trie Tests

Run all Patricia Trie tests:
```bash
npm run test:trie
```

Run tests for a specific step:
```bash
npm run test:trie:step1  # Constructors
npm run test:trie:step2  # Insert
npm run test:trie:step3  # Insert Branching
npm run test:trie:step4  # Contains
```

### Usage

```javascript
const { Trie } = require('data-structures-algorithms');

// Create a trie
const trie = new Trie();

// Insert words
trie.insert('happy');
trie.insert('healthy');
trie.insert('help');

// Check if words exist
console.log(trie.contains('happy'));    // true
console.log(trie.contains('healthy'));  // true
console.log(trie.contains('health'));   // false (only 'healthy' was inserted)
console.log(trie.contains('hello'));    // false
```

### Tree Structure Example

For words HELLO and HELP:

```
     [   ]  <- Root (key: null)
       |
     [ H ]
       |
     [ E ]
       |
     [ L ]
      / \
   [ L ] [ P ]  <- 'P' has isWord: true (HELP)
     |
   [ O ]        <- 'O' has isWord: true (HELLO)
```

### Documentation

- [Step 1: Constructors](packages/patricia-trie/docs/01-constructors.md)
- [Step 2: Insert](packages/patricia-trie/docs/02-insert.md)
- [Step 3: Insert Branching](packages/patricia-trie/docs/03-insert-branching.md)
- [Step 4: Contains](packages/patricia-trie/docs/04-contains.md)

---

## Gift List Use Case

A real-world demonstration of Merkle proofs using a client/server architecture.

### Scenario

- **Server** (Verifier): Holds only the Merkle root of a "Nice List" (1000 names)
- **Client** (Prover): Proves they're on the list using a Merkle proof
- The server can verify membership without storing the entire list

### Running the Use Case

```bash
# Terminal 1: Start the server (port 1225)
npm run use-case:server

# Terminal 2: Run the client
npm run use-case:client

# Or run the standalone example
npm run use-case:example
```

### Key Concepts Demonstrated

- **Efficient Verification**: Server stores only a 32-byte root, not 1000 names
- **Privacy Preserving**: Server never needs to see the full list
- **Logarithmic Proof Size**: Only ~10 hashes needed for 1000 names

### Documentation

- [Gift List README](packages/use-case/README.md)

---

## Project Structure

```
data-structures-algorithms/
  packages/
    merkle-tree/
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
    patricia-trie/
      src/
        Trie.js             # Main Trie class
        TrieNode.js         # TrieNode class
      test/
        step-01.constructors.spec.js
        step-02.insert.spec.js
        step-03.insert-branching.spec.js
        step-04.contains.spec.js
      docs/
        01-constructors.md
        02-insert.md
        03-insert-branching.md
        04-contains.md
      index.js              # Exports Trie and TrieNode
    use-case/
      client/
        index.js            # Prover - generates and sends Merkle proof
      server/
        index.js            # Verifier - validates proofs against root
      utils/
        MerkleTree.js       # Keccak256-based Merkle Tree
        verifyProof.js      # Proof verification
        niceList.json       # 1000 names for testing
        example.js          # Standalone demo
      README.md
  index.js                  # Root entry point - exports all data structures
  package.json
  README.md
  CLAUDE.md
  .gitignore
  LICENSE
```

## License

MIT
