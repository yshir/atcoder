const input = require('fs').readFileSync(0, 'utf8').trim().split('\n');
const [N, M] = input[0].split(' ').map(Number);
const A = input[1].split(' ').map(Number);

for (let i = 0; i < M; i++) {
  const [x, y] = input[i + 2].split(' ').map(Number);

  for (let j = 0; j < N; j++) {
    if (x === A[j]) {
      A[j] = y;
      break;
    }
  }
}

A.sort((a, b) => a - b);
console.log(A.join(' '));
