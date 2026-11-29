const input = require('fs').readFileSync(0, 'utf8').trim().split('\n');
const [N, K] = input[0].split(' ').map(Number);
const S = input[1];

let ans = 0;
for (let i = 0; i < K; i++) {
  let flg = false;
  for (let j = i; j < N; j += K) {
    if (S[j] === 'o') {
      if (!flg) {
        flg = true;
        ans++;
      }
    } else {
      flg = false;
    }
  }
}
console.log(ans);
