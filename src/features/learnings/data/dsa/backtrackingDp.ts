import type { LearningTopic } from '../types';

export const backtrackingDpTopic: LearningTopic = {
  id: 'dsa-backtracking-dp',
  title: 'Backtracking & Dynamic Programming',
  status: 'Building',
  updatedAt: 'Dec 2026',
  summary:
    'Include/exclude recursion with state restoration, rolling 1D DP, and 2D prefix/grid DP.',
  takeaways: [
    'Copy the current path ([...path]) when recording subsets/combinations and pop() after recursing.',
    'Compress 1D DP to two rolling variables when transitions only depend on the last two states (Climbing Stairs, House Robber).',
    'Track both currentMax and currentMin when negative numbers can flip products (Maximum Product Subarray).',
  ],
  problems: [
    {
      number: 51,
      title: 'Word Search',
      difficulty: 'Medium',
      pattern: 'Grid backtracking + restore',
      complexity: 'Time O(m·n·4^L) · Space O(L)',
      solutions: {
        js: `function exist(board, word) {
  const rows = board.length, cols = board[0].length;
  function search(r, c, i) {
if (i === word.length) return true;
if (r < 0 || c < 0 || r >= rows || c >= cols || board[r][c] !== word[i]) return false;
const orig = board[r][c];
board[r][c] = '#';
const found = search(r+1,c,i+1) || search(r-1,c,i+1) || search(r,c+1,i+1) || search(r,c-1,i+1);
board[r][c] = orig;
return found;
  }
  for (let r = 0; r < rows; r++)
for (let c = 0; c < cols; c++) if (search(r, c, 0)) return true;
  return false;
}`,
        python: `def exist(board: list[list[str]], word: str) -> bool:
rows, cols = len(board), len(board[0])
def search(r: int, c: int, i: int) -> bool:
    if i == len(word): return True
    if r < 0 or c < 0 or r >= rows or c >= cols or board[r][c] != word[i]: return False
    orig, board[r][c] = board[r][c], '#'
    found = search(r+1,c,i+1) or search(r-1,c,i+1) or search(r,c+1,i+1) or search(r,c-1,i+1)
    board[r][c] = orig
    return found
return any(search(r, c, 0) for r in range(rows) for c in range(cols))`,
        java: `public boolean exist(char[][] board, String word) {
for (int r = 0; r < board.length; r++)
    for (int c = 0; c < board[0].length; c++)
        if (search(board, word, r, c, 0)) return true;
return false;
}
private boolean search(char[][] b, String w, int r, int c, int i) {
if (i == w.length()) return true;
if (r < 0 || c < 0 || r >= b.length || c >= b[0].length || b[r][c] != w.charAt(i)) return false;
char orig = b[r][c]; b[r][c] = '#';
boolean found = search(b,w,r+1,c,i+1) || search(b,w,r-1,c,i+1) || search(b,w,r,c+1,i+1) || search(b,w,r,c-1,i+1);
b[r][c] = orig;
return found;
}`,
      },
    },
    {
      number: 52,
      title: 'Subsets',
      difficulty: 'Medium',
      pattern: 'Backtracking include/exclude',
      complexity: 'Time O(n·2^n) · Space O(n)',
      solutions: {
        js: `function subsets(nums) {
  const result = [], path = [];
  function backtrack(start) {
result.push([...path]);
for (let i = start; i < nums.length; i++) {
  path.push(nums[i]);
  backtrack(i + 1);
  path.pop();
}
  }
  backtrack(0);
  return result;
}`,
        python: `def subsets(nums: list[int]) -> list[list[int]]:
res, path = [], []
def backtrack(start: int) -> None:
    res.append(path[:])
    for i in range(start, len(nums)):
        path.append(nums[i])
        backtrack(i + 1)
        path.pop()
backtrack(0)
return res`,
        java: `public List<List<Integer>> subsets(int[] nums) {
List<List<Integer>> res = new ArrayList<>();
backtrack(nums, 0, new ArrayList<>(), res);
return res;
}
private void backtrack(int[] nums, int start, List<Integer> path, List<List<Integer>> res) {
res.add(new ArrayList<>(path));
for (int i = start; i < nums.length; i++) {
    path.add(nums[i]);
    backtrack(nums, i + 1, path, res);
    path.remove(path.size() - 1);
}
}`,
      },
    },
    {
      number: 53,
      title: 'Combination Sum',
      difficulty: 'Medium',
      pattern: 'Backtracking with reuse',
      complexity: 'Time O(n^(T/min))',
      solutions: {
        js: `function combinationSum(candidates, target) {
  const result = [], path = [];
  function backtrack(start, remaining) {
if (remaining === 0) { result.push([...path]); return; }
for (let i = start; i < candidates.length; i++) {
  if (candidates[i] > remaining) continue;
  path.push(candidates[i]);
  backtrack(i, remaining - candidates[i]);
  path.pop();
}
  }
  backtrack(0, target);
  return result;
}`,
        python: `def combinationSum(candidates: list[int], target: int) -> list[list[int]]:
res, path = [], []
def backtrack(start: int, rem: int) -> None:
    if rem == 0:
        res.append(path[:])
        return
    for i in range(start, len(candidates)):
        if candidates[i] <= rem:
            path.append(candidates[i])
            backtrack(i, rem - candidates[i])
            path.pop()
backtrack(0, target)
return res`,
        java: `public List<List<Integer>> combinationSum(int[] candidates, int target) {
List<List<Integer>> res = new ArrayList<>();
backtrack(candidates, 0, target, new ArrayList<>(), res);
return res;
}
private void backtrack(int[] c, int start, int rem, List<Integer> path, List<List<Integer>> res) {
if (rem == 0) { res.add(new ArrayList<>(path)); return; }
for (int i = start; i < c.length; i++) {
    if (c[i] <= rem) {
        path.add(c[i]);
        backtrack(c, i, rem - c[i], path, res);
        path.remove(path.size() - 1);
    }
}
}`,
      },
    },
    {
      number: 55,
      title: 'Coin Change',
      difficulty: 'Medium',
      pattern: 'Bottom-up 1D DP',
      complexity: 'Time O(amount·coins) · Space O(amount)',
      solutions: {
        js: `function coinChange(coins, amount) {
  const best = new Array(amount + 1).fill(Infinity);
  best[0] = 0;
  for (let total = 1; total <= amount; total++) {
for (const coin of coins) {
  if (coin <= total && best[total - coin] + 1 < best[total]) {
    best[total] = best[total - coin] + 1;
  }
}
  }
  return best[amount] === Infinity ? -1 : best[amount];
}`,
        python: `def coinChange(coins: list[int], amount: int) -> int:
best = [float('inf')] * (amount + 1)
best[0] = 0
for total in range(1, amount + 1):
    for coin in coins:
        if coin <= total:
            best[total] = min(best[total], best[total - coin] + 1)
return -1 if best[amount] == float('inf') else best[amount]`,
        java: `public int coinChange(int[] coins, int amount) {
int[] best = new int[amount + 1];
Arrays.fill(best, amount + 1);
best[0] = 0;
for (int t = 1; t <= amount; t++) {
    for (int coin : coins) {
        if (coin <= t) best[t] = Math.min(best[t], best[t - coin] + 1);
    }
}
return best[amount] > amount ? -1 : best[amount];
}`,
      },
    },
    {
      number: 56,
      title: 'Climbing Stairs',
      difficulty: 'Easy',
      pattern: 'Rolling Fibonacci DP',
      complexity: 'Time O(n) · Space O(1)',
      solutions: {
        js: `function climbStairs(n) {
  let oneBack = 1, twoBack = 1;
  for (let step = 2; step <= n; step++) {
const ways = oneBack + twoBack;
twoBack = oneBack;
oneBack = ways;
  }
  return oneBack;
}`,
        python: `def climbStairs(n: int) -> int:
one_back = two_back = 1
for _ in range(2, n + 1):
    one_back, two_back = one_back + two_back, one_back
return one_back`,
        java: `public int climbStairs(int n) {
int oneBack = 1, twoBack = 1;
for (int step = 2; step <= n; step++) {
    int ways = oneBack + twoBack;
    twoBack = oneBack;
    oneBack = ways;
}
return oneBack;
}`,
      },
    },
    {
      number: 59,
      title: 'Longest Increasing Subsequence',
      difficulty: 'Medium',
      pattern: 'Tails array + binary search',
      complexity: 'Time O(n log n) · Space O(n)',
      solutions: {
        js: `function lengthOfLIS(nums) {
  const tails = [];
  for (const value of nums) {
let low = 0, high = tails.length;
while (low < high) {
  const mid = (low + high) >> 1;
  if (tails[mid] < value) low = mid + 1;
  else high = mid;
}
tails[low] = value;
  }
  return tails.length;
}`,
        python: `from bisect import bisect_left
def lengthOfLIS(nums: list[int]) -> int:
tails = []
for v in nums:
    i = bisect_left(tails, v)
    if i == len(tails): tails.append(v)
    else: tails[i] = v
return len(tails)`,
        java: `public int lengthOfLIS(int[] nums) {
int[] tails = new int[nums.length];
int size = 0;
for (int v : nums) {
    int lo = 0, hi = size;
    while (lo < hi) {
        int mid = (lo + hi) >>> 1;
        if (tails[mid] < v) lo = mid + 1;
        else hi = mid;
    }
    tails[lo] = v;
    if (lo == size) size++;
}
return size;
}`,
      },
    },
    {
      number: 60,
      title: 'Longest Common Subsequence',
      difficulty: 'Medium',
      pattern: '2D prefix DP',
      complexity: 'Time O(m·n) · Space O(m·n)',
      solutions: {
        js: `function longestCommonSubsequence(text1, text2) {
  const rows = text1.length + 1, cols = text2.length + 1;
  const dp = Array.from({ length: rows }, () => new Array(cols).fill(0));
  for (let i = 1; i < rows; i++) {
for (let j = 1; j < cols; j++) {
  dp[i][j] = text1[i - 1] === text2[j - 1]
    ? dp[i - 1][j - 1] + 1
    : Math.max(dp[i - 1][j], dp[i][j - 1]);
}
  }
  return dp[rows - 1][cols - 1];
}`,
        python: `def longestCommonSubsequence(text1: str, text2: str) -> int:
m, n = len(text1), len(text2)
dp = [[0] * (n + 1) for _ in range(m + 1)]
for i in range(1, m + 1):
    for j in range(1, n + 1):
        if text1[i - 1] == text2[j - 1]:
            dp[i][j] = dp[i - 1][j - 1] + 1
        else:
            dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
return dp[m][n]`,
        java: `public int longestCommonSubsequence(String text1, String text2) {
int m = text1.length(), n = text2.length();
int[][] dp = new int[m + 1][n + 1];
for (int i = 1; i <= m; i++) {
    for (int j = 1; j <= n; j++) {
        dp[i][j] = text1.charAt(i - 1) == text2.charAt(j - 1)
            ? dp[i - 1][j - 1] + 1
            : Math.max(dp[i - 1][j], dp[i][j - 1]);
    }
}
return dp[m][n];
}`,
      },
    },
    {
      number: 64,
      title: 'Maximum Product Subarray',
      difficulty: 'Medium',
      pattern: 'Track min & max products',
      complexity: 'Time O(n) · Space O(1)',
      solutions: {
        js: `function maxProduct(nums) {
  let currentMax = nums[0], currentMin = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
const value = nums[i];
if (value < 0) [currentMax, currentMin] = [currentMin, currentMax];
currentMax = Math.max(value, currentMax * value);
currentMin = Math.min(value, currentMin * value);
best = Math.max(best, currentMax);
  }
  return best;
}`,
        python: `def maxProduct(nums: list[int]) -> int:
cur_max = cur_min = best = nums[0]
for v in nums[1:]:
    if v < 0:
        cur_max, cur_min = cur_min, cur_max
    cur_max = max(v, cur_max * v)
    cur_min = min(v, cur_min * v)
    best = max(best, cur_max)
return best`,
        java: `public int maxProduct(int[] nums) {
int curMax = nums[0], curMin = nums[0], best = nums[0];
for (int i = 1; i < nums.length; i++) {
    int v = nums[i];
    if (v < 0) { int t = curMax; curMax = curMin; curMin = t; }
    curMax = Math.max(v, curMax * v);
    curMin = Math.min(v, curMin * v);
    best = Math.max(best, curMax);
}
return best;
}`,
      },
    },
  ],
};
