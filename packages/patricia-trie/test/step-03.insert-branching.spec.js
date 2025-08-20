const { assert } = require('chai');
const Trie = require('../src/Trie');

describe('Trie insert branching', () => {
    describe('with multiple words sharing prefixes', () => {
        let trie;
        beforeEach(() => {
            trie = new Trie();
            trie.insert('HELIPAD');
            trie.insert('HELLO');
            trie.insert('HERMIT');
        });

        it('should have a single H node at root level', () => {
            const children = Object.keys(trie.root.children);
            assert.equal(children.length, 1, 'expected root to have exactly one child');
            assert.equal(children[0], 'H', 'expected the only child to be H');
        });

        it('should branch at E into L and R', () => {
            const eNode = trie.root.children['H'].children['E'];
            const eChildren = Object.keys(eNode.children);
            assert.equal(eChildren.length, 2, 'expected E node to have two children');
            assert(eNode.children['L'], 'expected E node to have L child');
            assert(eNode.children['R'], 'expected E node to have R child');
        });

        it('should branch at first L into I and L', () => {
            const lNode = trie.root.children['H'].children['E'].children['L'];
            const lChildren = Object.keys(lNode.children);
            assert.equal(lChildren.length, 2, 'expected first L node to have two children');
            assert(lNode.children['I'], 'expected L node to have I child (for HELIPAD)');
            assert(lNode.children['L'], 'expected L node to have L child (for HELLO)');
        });

        it('should mark HELLO as a complete word', () => {
            const oNode = trie.root.children['H'].children['E'].children['L'].children['L'].children['O'];
            assert.equal(oNode.isWord, true, 'expected HELLO to be marked as a word');
        });

        it('should mark HELIPAD as a complete word', () => {
            const dNode = trie.root.children['H'].children['E'].children['L'].children['I'].children['P'].children['A'].children['D'];
            assert.equal(dNode.isWord, true, 'expected HELIPAD to be marked as a word');
        });

        it('should mark HERMIT as a complete word', () => {
            const tNode = trie.root.children['H'].children['E'].children['R'].children['M'].children['I'].children['T'];
            assert.equal(tNode.isWord, true, 'expected HERMIT to be marked as a word');
        });

        it('should not mark intermediate nodes as words', () => {
            const hNode = trie.root.children['H'];
            const eNode = hNode.children['E'];
            const lNode = eNode.children['L'];

            assert.equal(hNode.isWord, false, 'H should not be marked as a word');
            assert.equal(eNode.isWord, false, 'HE should not be marked as a word');
            assert.equal(lNode.isWord, false, 'HEL should not be marked as a word');
        });
    });

    describe('with overlapping words', () => {
        let trie;
        beforeEach(() => {
            trie = new Trie();
            trie.insert('HELP');
            trie.insert('HELPER');
        });

        it('should mark HELP as a word even though HELPER extends it', () => {
            const pNode = trie.root.children['H'].children['E'].children['L'].children['P'];
            assert.equal(pNode.isWord, true, 'expected HELP to be marked as a word');
        });

        it('should also mark HELPER as a word', () => {
            const rNode = trie.root.children['H'].children['E'].children['L'].children['P'].children['E'].children['R'];
            assert.equal(rNode.isWord, true, 'expected HELPER to be marked as a word');
        });
    });
});
