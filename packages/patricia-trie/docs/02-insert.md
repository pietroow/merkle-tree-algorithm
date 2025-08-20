# Step 2: Insert

## Goal

Implement the `insert(word)` method to add words to the trie.

## What Was Implemented

- `insert(word)` method on the `Trie` class
- Creates nodes for each character
- Links nodes via the `children` property
- Marks the final node with `isWord = true`

## How It Works

For `trie.insert('HEY')`:

```
[   ]  -> {key: null, children: {H: *}, isWord: false}
  |
[ H ]  -> {key: 'H', children: {E: *}, isWord: false}
  |
[ E ]  -> {key: 'E', children: {Y: *}, isWord: false}
  |
[ Y ]  -> {key: 'Y', children: {}, isWord: true}
```

## Algorithm

```javascript
insert(word) {
    let current = this.root;

    for (let i = 0; i < word.length; i++) {
        const letter = word[i];

        // Create node if it doesn't exist
        if (!current.children[letter]) {
            current.children[letter] = new TrieNode(letter);
        }

        // Move to the next node
        current = current.children[letter];
    }

    // Mark the last node as end of word
    current.isWord = true;
}
```

## Test File

`packages/patricia-trie/test/step-02.insert.spec.js`

Run with: `npm run test:trie:step2`

## Notes

- Only the final character node has `isWord = true`
- Intermediate nodes remain `isWord = false`
- This step handles single word insertion; branching comes in Step 3
