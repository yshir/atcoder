let line = 0;
const input = require('fs').readFileSync(0, 'utf8').trim().split('\n');
let [T] = input[line++].split(' ').map(Number);

while (T--) {
  const [N, M] = input[line++].split(' ').map(Number);
  const E = [];
  for (let i = 0; i < M; i++) {
    let [u, v, c] = input[line++].split(' ').map(Number);
    u--;
    v--;
    E.push([u, v, c]);
  }
  E.sort((a, b) => a[2] - b[2]);

  const max = (...a) => {
    let b = a[0];
    for (const c of a) if (b < c) b = c;
    return b;
  };

  // inline dp
  const dp = Array(N).fill(0n);
  for (let i = 0; i < M; i++) {
    const [u, v, c] = E[i];

    const que = new Map();
    const push = (u, v) => {
      que.set(v, max(que.get(v) || 0n, dp[v], dp[u] + BigInt(c)));
      que.set(u, max(que.get(u) || 0n, dp[u], dp[v] + BigInt(c)));
    };
    push(u, v);

    while (i < M - 1 && E[i + 1][2] === c) {
      const [nu, nv, _] = E[i + 1];
      push(nu, nv);
      i++;
    }

    for (const [qk, qv] of que) {
      dp[qk] = qv;
    }
  }

  let ans = 0n;
  for (const v of dp) {
    ans = max(ans, v);
  }
  console.log(ans.toString());
}
