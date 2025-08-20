# Step 3: Insert Branching

## Goal

Extend the `insert` method to handle multiple words that share common prefixes.

## What Was Implemented

The same `insert` method now correctly handles branching when multiple words share prefixes.

## How Branching Works

For the words HELIPAD, HELLO, and HERMIT:

```
            [   ]
              |
            [ H ]
              |
            [ E ]
           /     \
        [ L ]   [ R ]
        /   \       \
     [ I ] [ L ]   [ M ]
       |     |       |
     [ P ] [ O ]   [ I ]
       |             |
     [ A ]         [ T ]
       |
     [ D ]
```

The `E` node has two children: `L` (for HELIPAD/HELLO) and `R` (for HERMIT).

The first `L` node also has two children: `I` (for HELIPAD) and `L` (for HELLO).

## Data Structure at E Node

```javascript
{
    key: "E",
    isWord: false,
    children: {
        'L': lNode,  // Path to HELIPAD and HELLO
        'R': rNode   // Path to HERMIT
    }
}
```

## Word Markers

Three nodes have `isWord = true`:
- `D` (end of HELIPAD)
- `O` (end of HELLO)
- `T` (end of HERMIT)

## Test File

`packages/patricia-trie/test/step-03.insert-branching.spec.js`

Run with: `npm run test:trie:step3`

## Notes

- The insert algorithm naturally handles branching
- When a letter already exists as a child, we reuse that node
- When a letter doesn't exist, we create a new branch
- Overlapping words (like HELP and HELPER) both get marked correctly
