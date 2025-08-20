# Step 2: Multiple Layers

## Goal

Extend `getRoot()` to handle trees with 1, 2, 4, or 8 leaves (powers of 2) by building multiple layers.

## What Was Implemented

- Updated `getRoot()` to recursively build layers
- Added `_rootOfLayer()` helper method to process each layer
- Pairwise combination of nodes until a single root remains

## Tree Diagram

For 4 leaves `['A', 'B', 'C', 'D']`:

```
          Hash(Hash(A + B) + Hash(C + D))
                    /              \
            Hash(A + B)        Hash(C + D)
              /    \              /    \
             A      B            C      D
```

For 8 leaves `['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']`:

```
                        Root
                       /    \
                      /      \
           Hash(AB+CD)        Hash(EF+GH)
              /    \              /    \
        Hash(A+B) Hash(C+D)  Hash(E+F) Hash(G+H)
          /  \      /  \       /  \      /  \
         A    B    C    D     E    F    G    H
```

## Algorithm

1. Start with the leaves array as the current layer
2. If only one node remains, return it as the root
3. Otherwise, combine adjacent pairs using `concat(left, right)`
4. Recurse with the new layer

## Test File

`packages/merkle-tree/test/step-02.multiple-layers.spec.js`

Run with: `npm run test:merkle:step2`

## Notes

- Base case: A single leaf is its own root
- This step assumes an even number of leaves (powers of 2)
- The concat function is applied bottom-up to build the tree
