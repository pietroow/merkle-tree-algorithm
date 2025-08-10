function verifyProof(proof, node, root, concat) {
    var res = node;
    for (var i = 0; i < proof.length; i++) {
        res = proof[i].left ? concat(proof[i].data, res) : concat(res, proof[i].data);
    }
    return root === res;
}

module.exports = verifyProof;
