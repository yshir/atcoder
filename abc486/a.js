const input = require('fs').readFileSync(0, 'utf8').trim().split('\n');
const [N] = input[0].split(' ').map(Number);
const S = input[1];

const ans = [];
for (let i = 0; i < N; i++) {
  if (S[i] === 'A') ans.push('Alpha');
  if (S[i] === 'B') ans.push('Bravo');
  if (S[i] === 'C') ans.push('Charlie');
}
console.log(ans.join(' '));
