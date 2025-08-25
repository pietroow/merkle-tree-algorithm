const axios = require('axios');
const niceList = require('../utils/niceList.json');
const MerkleTree = require('../utils/MerkleTree');

const serverUrl = 'http://localhost:1225';

async function main() {
  // TODO: how do we prove to the server we're on the nice list?
  var me = "Mr. Marty Fahey";

  const merkleTree = new MerkleTree(niceList);
  const proof = merkleTree.getProof(niceList.indexOf(me));

  const { data: gift } = await axios.post(`${serverUrl}/gift`, {
    // TODO: add request body parameters here!
    name: me,
    proof: proof
  });

  console.log({ gift });
}

main();