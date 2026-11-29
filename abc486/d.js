const input = require('fs').readFileSync(0, 'utf8').trim().split('\n');
const [N] = input[0].split(' ').map(Number);

const L = [];
const P = [];

for (let i = 0; i < N; i++) {
  const [l, p] = input[i + 1].split(' ').map(Number);
  L[i] = l;
  P[i] = p;
}

if (L[N - 1] > N) {
  console.log(-1);
  return;
}

const LEVEL = L[N - 1];

const INF = 10n ** 18n;

const dp = [];
for (let i = 0; i <= N; i++) {
  dp[i] = [];
  for (let j = 0; j <= LEVEL; j++) {
    dp[i][j] = INF;
  }
}
dp[0][1] = 0n;

const min = (a, b) => (a < b ? a : b);

for (let i = 0; i < N; i++) {
  const ni = i + 1;
  for (let j = 0; j <= LEVEL; j++) {
    // no kill
    {
      const nj = j;
      dp[ni][nj] = min(dp[ni][nj], dp[i][j]);
    }
    // kill
    {
      const nj = j + 1;
      if (j >= L[i] && nj <= LEVEL) {
        dp[ni][nj] = min(dp[ni][nj], dp[i][j] + BigInt(P[i]));
      }
    }
  }
}

if (dp[N][LEVEL] >= INF) {
  console.log(-1);
} else {
  console.log((dp[N][LEVEL] + BigInt(P[N - 1])).toString());
}
