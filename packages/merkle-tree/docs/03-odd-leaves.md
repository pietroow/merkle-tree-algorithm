# Step 3: Odd Leaves

## Goal

Handle trees with an odd number of leaves by carrying unpaired nodes up to the next layer unchanged.

## What Was Implemented

- Modified `_rootOfLayer()` to detect when a node has no right sibling
- Unpaired nodes are pushed to the next layer without modification
- Supports any number of leaves (3, 5, 7, etc.)

## Odd Leaf Rule

When a layer has an odd number of nodes, the last node has no pair. Instead of duplicating it or padding, we **carry it up unchanged** to the next layer.

## Tree Diagrams

For 3 leaves `['A', 'B', 'C']`:

```
        Hash(Hash(A + B) + C)
              /         \
        Hash(A + B)      C  <-- carried up unchanged
          /    \
         A      B
```

For 5 leaves `['A', 'B', 'C', 'D', 'E']`:

```
            Hash(Hash(Hash(A + B) + Hash(C + D)) + E)
                        /                    \
            Hash(Hash(A+B) + Hash(C+D))       E  <-- carried up
                   /          \
            Hash(A+B)      Hash(C+D)
              /   \          /   \
             A     B        C     D
```

For 7 leaves `['A', 'B', 'C', 'D', 'E', 'F', 'G']`:

```
               Hash(Hash(Hash(A+B) + Hash(C+D)) + Hash(Hash(E+F) + G))
                           /                              \
              Hash(Hash(A+B) + Hash(C+D))        Hash(Hash(E+F) + G)
                     /       \                         /       \
               Hash(A+B)   Hash(C+D)            Hash(E+F)      G  <-- carried
                /   \       /   \                /   \
               A     B     C     D              E     F
```

## Test File

`packages/merkle-tree/test/step-03.odd-leaves.spec.js`

Run with: `npm run test:merkle:step3`

## Notes

- This approach differs from Bitcoin's Merkle tree, which duplicates the last node
- Carrying up unchanged is simpler and avoids potential security issues with duplicate hashes
- The concat function is never called with a single argument
