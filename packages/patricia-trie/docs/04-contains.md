# Step 4: Contains

## Goal

Implement the `contains(word)` method to check if a word exists in the trie.

## What Was Implemented

- `contains(word)` method on the `Trie` class
- Returns `true` if the word was inserted
- Returns `false` for partial matches or non-existent words

## How It Works

```javascript
contains(word) {
    let current = this.root;

    // Walk through each letter
    for (let i = 0; i < word.length; i++) {
        const letter = word[i];

        // If path doesn't exist, word isn't in trie
        if (!current.children[letter]) {
            return false;
        }

        current = current.children[letter];
    }

    // Only return true if this node ends a word
    return current.isWord;
}
```

## Important: Partial Match Handling

If we insert "healthy" but not "health":

```javascript
trie.insert('healthy');

trie.contains('healthy'); // true
trie.contains('health');  // false (h-e-a-l-t-h exists but isWord = false)
```

The path for "health" exists (it's part of "healthy"), but since we never inserted "health" as a complete word, `isWord` is `false` at the `h` node.

## Examples

```javascript
const trie = new Trie();
trie.insert('happy');
trie.insert('healthy');

// Found
trie.contains('happy');    // true
trie.contains('healthy');  // true

// Not found - never inserted
trie.contains('health');   // false (partial match)
trie.contains('happ');     // false (partial match)
trie.contains('whimsical'); // false (different word)
```

## Test File

`packages/patricia-trie/test/step-04.contains.spec.js`

Run with: `npm run test:trie:step4`

## Notes

- The `isWord` flag is critical for distinguishing complete words from prefixes
- Time complexity is O(m) where m is the word length
- This is what makes tries efficient for prefix-based searches
