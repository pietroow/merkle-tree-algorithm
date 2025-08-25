# Gift List - Merkle Tree Use Case

A real-world demonstration of Merkle Trees for proving membership in a list without revealing the entire list.

## Overview

This use case simulates a "Nice List" (like Santa's list) where:
- The **Server** (verifier) holds only the Merkle root of the list
- The **Client** (prover) proves they're on the list using a Merkle proof
- No need to send or store the entire list on the server

## Setup

From the project root directory:

```bash
npm install
```

## Running the Use Case

### Option 1: Using npm scripts (from project root)

```bash
# Terminal 1: Start the server
npm run use-case:server

# Terminal 2: Run the client
npm run use-case:client
```

### Option 2: Running directly (from this directory)

```bash
# Terminal 1: Start the server
node server/index.js

# Terminal 2: Run the client
node client/index.js
```

### Option 3: Run the example script

```bash
# From project root
npm run use-case:example

# Or from this directory
node utils/example.js
```

## Project Structure

```
use-case/
  client/
    index.js          # Prover - sends name + Merkle proof to server
  server/
    index.js          # Verifier - validates proof against Merkle root
  utils/
    MerkleTree.js     # Merkle Tree with Keccak256 hashing
    verifyProof.js    # Proof verification function
    niceList.json     # List of 1000 names
    example.js        # Standalone demo script
```

## How It Works

### 1. Server Setup
The server builds a Merkle Tree from `niceList.json` and stores only the root:

```javascript
const merkleTree = new MerkleTree(niceList);
const MERKLE_ROOT = merkleTree.getRoot();
```

### 2. Client Proof Generation
The client generates a proof for their name:

```javascript
const proof = merkleTree.getProof(niceList.indexOf(name));
```

### 3. Server Verification
The server verifies the proof without needing the full list:

```javascript
const isInTheList = verifyProof(proof, name, MERKLE_ROOT);
```

## Key Concepts Demonstrated

- **Efficient Verification**: Server only stores a 32-byte root, not 1000 names
- **Privacy Preserving**: Server never sees the full list
- **Tamper Proof**: Any modification to the list changes the root
- **Logarithmic Proof Size**: Proof is O(log n) - only ~10 hashes for 1000 names

## Customization

### Add yourself to the list
Edit `utils/niceList.json` to add your name, then update the client:

```javascript
var me = "Your Name Here";
```

### Try a name not on the list
Change the name in `client/index.js` to someone not in `niceList.json` and see the rejection.

## Technical Details

- **Hash Function**: Keccak256 (Ethereum-style)
- **Server Port**: 1225 (Christmas!)
- **Proof Format**: Array of `{ data: hex, left: boolean }`
