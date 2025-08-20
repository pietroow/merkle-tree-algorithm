const { assert } = require('chai');
const Trie = require('../src/Trie');

describe('Trie contains', () => {
    describe('with a single word', () => {
        let trie;
        beforeEach(() => {
            trie = new Trie();
            trie.insert('hey');
        });

        it('should detect words that are contained', () => {
            assert(trie.contains('hey'), 'expected the trie to contain `hey`');
        });

        it('should not detect words that are not contained', () => {
            assert(!trie.contains('hello'), 'expected the trie to not contain `hello`');
            assert(!trie.contains('hi'), 'expected the trie to not contain `hi`');
        });

        it('should not detect partial matches', () => {
            assert(!trie.contains('he'), 'expected the trie to not contain `he` (partial match)');
            assert(!trie.contains('h'), 'expected the trie to not contain `h` (partial match)');
        });

        it('should not detect words longer than stored', () => {
            assert(!trie.contains('heya'), 'expected the trie to not contain `heya`');
            assert(!trie.contains('heyy'), 'expected the trie to not contain `heyy`');
        });
    });

    describe('with multiple words', () => {
        let trie;
        beforeEach(() => {
            trie = new Trie();
            trie.insert('happy');
            trie.insert('healthy');
        });

        it('should find all inserted words', () => {
            assert(trie.contains('happy'), 'expected the trie to contain `happy`');
            assert(trie.contains('healthy'), 'expected the trie to contain `healthy`');
        });

        it('should not find partial words that were not inserted', () => {
            assert(!trie.contains('health'), 'expected the trie to not contain `health` (only `healthy` was inserted)');
            assert(!trie.contains('happ'), 'expected the trie to not contain `happ`');
        });

        it('should not find completely different words', () => {
            assert(!trie.contains('whimsical'), 'expected the trie to not contain `whimsical`');
            assert(!trie.contains('sad'), 'expected the trie to not contain `sad`');
        });
    });
});
