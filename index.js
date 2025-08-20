// Root entry point - exports all data structures
const MerkleTree = require('./packages/merkle-tree');
const { Trie, TrieNode } = require('./packages/patricia-trie');
const verifyProof = require('./packages/merkle-tree/verify');

module.exports = {
  MerkleTree,
  verifyProof,
  Trie,
  TrieNode
};
