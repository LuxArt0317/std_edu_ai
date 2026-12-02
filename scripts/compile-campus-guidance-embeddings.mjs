import {writeFile,rename} from 'node:fs/promises';
import {campusGuidanceIndex} from '../server/campusGuidance.js';
import {embedDiscoveryTexts,discoveryEmbeddingModel} from '../server/discoveryEmbeddings.js';

const index = campusGuidanceIndex();
const entries = {};
for (let offset = 0; offset < index.length; offset += 32) {
  const batch = index.slice(offset, offset + 32);
  const vectors = await embedDiscoveryTexts(batch.map(entry => entry.text));
  batch.forEach(({id,digest},i) => {
    entries[id] = {digest,vector:vectors[i].map(value=>Number(value.toFixed(5)))};
  });
}
const output = new URL('../server/campusGuidance.embeddings.json', import.meta.url);
const temp = new URL(output.href + '.tmp');
await writeFile(temp,JSON.stringify({model:discoveryEmbeddingModel,entries})+'\n');
await rename(temp,output);
console.log(JSON.stringify({embedded:Object.keys(entries).length}));
