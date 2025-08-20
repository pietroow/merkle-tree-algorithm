const TrieNode = require('./TrieNode');

class Trie {
    constructor() {
        this.root = new TrieNode();
        this.root.key = null;
    }

    insert(word) {
        let current = this.root;

        for (let i = 0; i < word.length; i++) {
            const currLetter = word[i];

            if (!current.children[currLetter]) {
                current.children[currLetter] = new TrieNode(currLetter);
            }

            current = current.children[currLetter];
        }
        current.isWord = true;
    }

    contains(word) {
        let current = this.root;
        for (let i = 0; i < word.length; i++) {
            const currLetter = word[i];
            if (!current.children[currLetter]) {
                return false;
            }
            current = current.children[currLetter];
        }

        return current.isWord;
    }
}

module.exports = Trie;
