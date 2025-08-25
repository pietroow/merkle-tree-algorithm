# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Test Commands

```bash
npm install          # Install dependencies
npm test             # Run all tests (Merkle Tree + Patricia Trie)
```

### Merkle Tree Tests

```bash
npm run test:merkle        # Run all Merkle Tree tests
npm run test:merkle:step1  # Test step 1: Combine Two Leaves
npm run test:merkle:step2  # Test step 2: Multiple Layers
npm run test:merkle:step3  # Test step 3: Odd Leaves
npm run test:merkle:step4  # Test step 4: Build Proof
npm run test:merkle:step5  # Test step 5: Verify Proof
```

To run a specific Merkle Tree test file directly:
```bash
npx mocha "packages/merkle-tree/test/step-01*.spec.js"
```

### Patricia Trie Tests

```bash
npm run test:trie        # Run all Patricia Trie tests
npm run test:trie:step1  # Test step 1: Constructors
npm run test:trie:step2  # Test step 2: Insert
npm run test:trie:step3  # Test step 3: Insert Branching
npm run test:trie:step4  # Test step 4: Contains
```

To run a specific Patricia Trie test file directly:
```bash
npx mocha "packages/patricia-trie/test/step-01*.spec.js"
```

### Gift List Use Case

```bash
npm run use-case:server   # Start the verifier server (port 1225)
npm run use-case:client   # Run the prover client
npm run use-case:example  # Run standalone example
```

## Architecture

This is a monorepo containing multiple data structure implementations in Node.js using CommonJS modules. The test framework is Mocha with Chai assertions.

### Project Structure

```
packages/
  merkle-tree/       # Merkle Tree implementation
  patricia-trie/     # Patricia Trie implementation
  use-case/          # Gift List - real-world Merkle proof demo
```

Each package follows a consistent structure:
- `src/` - Source code
- `test/` - Test files (step-XX.*.spec.js)
- `docs/` - Documentation for each step
- `index.js` - Package entry point

### Merkle Tree (`packages/merkle-tree/`)

#### Core Components

- **MerkleTree class** (`src/MerkleTree.js`): Takes leaves array and a concat function. Methods:
  - `getRoot()`: Computes the Merkle root recursively via `_rootOfLayer()`
  - `getProof(index)`: Returns array of `{ data, left }` objects for proof verification

- **verifyProof function** (`src/verifyProof.js`): Verifies a proof by walking up from the leaf to compute the root

#### Entry Points

- `index.js` exports MerkleTree class
- `verify.js` exports verifyProof function

#### Odd Leaf Rule

When a layer has an odd number of nodes, the last unpaired node is **carried up unchanged** (not duplicated as in Bitcoin). This affects both `_rootOfLayer()` and `getProof()`.

#### Test Utilities

`test/testUtil.js` provides:
- `sha256(data)`: Creates SHA-256 hash
- `concatHash(left, right)`: Concatenates and hashes two buffers
- `concatLetters(left, right)`: Returns `Hash(${left} + ${right})` for readable tests
- `hashProof(node, proof)`: Computes root from a proof (test helper)

### Patricia Trie (`packages/patricia-trie/`)

#### Core Components

- **Trie class** (`src/Trie.js`): Main trie data structure. Methods:
  - `insert(word)`: Adds a word to the trie
  - `contains(word)`: Checks if a word exists in the trie

- **TrieNode class** (`src/TrieNode.js`): Individual node with properties:
  - `key`: The letter stored in this node
  - `children`: Object containing child nodes keyed by letter
  - `isWord`: Boolean indicating if this node completes a word

#### Entry Point

- `index.js` exports `{ Trie, TrieNode }`

### Gift List Use Case (`packages/use-case/`)

A real-world demonstration of Merkle proofs for membership verification.

#### Architecture

- **Server** (`server/index.js`): Express server on port 1225. Holds only the Merkle root, verifies proofs via POST `/gift`
- **Client** (`client/index.js`): Generates Merkle proof for a name and sends to server
- **Utils**:
  - `MerkleTree.js`: Keccak256-based implementation (Ethereum-style)
  - `verifyProof.js`: Proof verification function
  - `niceList.json`: 1000 test names
  - `example.js`: Standalone demo script

#### Flow

1. Server builds Merkle Tree from `niceList.json`, stores only root
2. Client finds their name's index, generates proof
3. Client sends `{ name, proof }` to server
4. Server verifies proof against root, responds with result

### Root Entry Point

The root `index.js` exports all data structures for convenient access:
```javascript
const { MerkleTree, verifyProof, Trie, TrieNode } = require('data-structures-algorithms');
```
