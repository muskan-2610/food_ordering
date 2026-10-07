const fs = require('fs');
const content = fs.readFileSync('C:/Users/skmj2/.gemini/antigravity-ide/brain/d02b73ee-f3c3-4491-941d-ece77e7cdd42/.system_generated/steps/42/output.txt', 'utf8');
const lines = content.split('\n');

const prodDetails = lines.findIndex(l => l.includes('#51:8529'));
const descSection = lines.findIndex(l => l.includes('#51:8637'));
const relatedProds = lines.findIndex(l => l.includes('#51:8679'));
const endDetails = lines.findIndex(l => l.includes('#51:8855'));

function dump(title, start, end) {
  console.log(`\n=================== ${title} ===================`);
  for (let i = start; i < end; i++) {
    console.log(lines[i]);
  }
}

dump('1. PRODUCT DETAILS', prodDetails, descSection);
dump('2. DESCRIPTION SECTION & TABS', descSection, relatedProds);
dump('3. RELATED PRODUCTS', relatedProds, endDetails);
