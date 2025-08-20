class MerkleTree {
    constructor(leaves, concat) {
        this.leaves = leaves;
        this.concat = concat;
    }

    getRoot() {
        return this._rootOfLayer(this.leaves);
    }

    _rootOfLayer(layer) {
        if (layer.length <= 1) {
            return layer[0] ?? "";
        }

        var nextLayer = [];
        for (var i = 0; i < layer.length; i += 2) {
            let left = layer[i];

            if (i + 1 >= layer.length) {
                nextLayer.push(left);
            } else {
                const right = layer[i + 1];
                nextLayer.push(this.concat(left, right));
            }
        }
        return this._rootOfLayer(nextLayer);
    }

    getProof(index) {
        let layer = this.leaves;
        let idx = index;
        const proof = [];

        while (layer.length > 1) {
            const isRightNode = idx % 2 === 1;
            const siblingIndex = isRightNode ? idx - 1 : idx + 1;

            if (layer.length > siblingIndex) {
                proof.push({ data: layer[siblingIndex], left: isRightNode });
            }

            var nextLayer = [];
            for (let i = 0; i < layer.length; i += 2) {
                const left = layer[i];

                // odd rule: carry-up the last unpaired node unchanged
                if (i + 1 >= layer.length) {
                    nextLayer.push(left);
                } else {
                    const right = layer[i + 1];
                    nextLayer.push(this.concat(left, right));
                }
            }

            layer = nextLayer;
            idx = Math.floor(idx / 2);
        }
        return proof;
    }
}

module.exports = MerkleTree;
