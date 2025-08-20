# Step 1: Constructors

## Goal

Implement the constructor functions for both the `Trie` and `TrieNode` classes.

## What Was Implemented

### TrieNode Class

Each `TrieNode` instance has three properties:

| Property | Type | Description |
|----------|------|-------------|
| `key` | string | The letter stored in this node |
| `children` | object | Contains child nodes, keyed by letter |
| `isWord` | boolean | Whether this node completes a word (default: `false`) |

### Trie Class

Each `Trie` instance has a single property:

| Property | Type | Description |
|----------|------|-------------|
| `root` | TrieNode | Root node with `null` key |

## Tree Diagram

A simple trie storing the word "HEY":

```
     [   ]  <- Root Node (key: null)
       |
     [ H ]  <- First Node
       |
     [ E ]  <- Second Node
       |
     [ Y ]  <- Third Node (isWord: true)
```

## Test File

`packages/patricia-trie/test/step-01.constructors.spec.js`

Run with: `npm run test:trie:step1`

## Notes

- The root node always has a `null` key to indicate it's the top parent
- The `children` object uses letters as keys for O(1) child lookup
- `isWord` defaults to `false` and is only set to `true` for word-ending nodes
