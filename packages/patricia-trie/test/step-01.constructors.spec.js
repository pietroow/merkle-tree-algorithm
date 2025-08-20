const { assert } = require('chai');
const Trie = require('../src/Trie');
const TrieNode = require('../src/TrieNode');

describe('TrieNode', () => {
    it('should store a key', () => {
        const node = new TrieNode('a');
        assert.equal(node.key, 'a', 'expected the constructor argument to be stored as the `key` property value');
    });

    it('should have an object `children`', () => {
        const node = new TrieNode();
        assert.equal(typeof node.children, 'object', 'expected a property `children` to be an object on TrieNode');
    });

    it('should have a property `isWord` defaulting to false', () => {
        const node = new TrieNode();
        assert.equal(node.isWord, false, 'expected a property `isWord` to be false by default');
    });
});

describe('Trie', () => {
    it('should have a root trie node', () => {
        const trie = new Trie();
        assert(trie.root instanceof TrieNode, 'expected Trie to have a property `root` which is an instance of TrieNode');
    });

    it('should have a root with null key', () => {
        const trie = new Trie();
        assert.equal(trie.root.key, null, 'expected the root node to have a null key');
    });
});
