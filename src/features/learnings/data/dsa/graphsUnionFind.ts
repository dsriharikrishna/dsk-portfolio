import type { LearningTopic } from '../types';

export const graphsUnionFindTopic: LearningTopic = {
  id: 'dsa-graphs-union-find',
  title: 'Graphs, Flood Fill & Topological Sort',
  status: 'Building',
  updatedAt: 'Dec 2026',
  summary:
    'Grid DFS/BFS, multi-source BFS, Union-Find with path compression, and Kahn’s topological sort.',
  takeaways: [
    'Enqueue all initial sources together for multi-source BFS (Rotting Oranges).',
    'Register cloned nodes in a Map before recursing into neighbors to handle cycles (Clone Graph).',
    'Track indegrees in Kahn’s algorithm to detect cycles in prerequisite graphs (Course Schedule).',
  ],
  problems: [
    {
      number: 45,
      title: 'Number of Islands',
      difficulty: 'Medium',
      pattern: 'Grid flood-fill DFS',
      complexity: 'Time O(m·n) · Space O(m·n)',
      solutions: {
        js: `function numIslands(grid) {
  if (!grid.length) return 0;
  const rows = grid.length, cols = grid[0].length;
  function sink(r, c) {
if (r < 0 || c < 0 || r >= rows || c >= cols || grid[r][c] !== '1') return;
grid[r][c] = '0';
sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1);
  }
  let islands = 0;
  for (let r = 0; r < rows; r++) {
for (let c = 0; c < cols; c++) if (grid[r][c] === '1') { islands++; sink(r, c); }
  }
  return islands;
}`,
        python: `def numIslands(grid: list[list[str]]) -> int:
if not grid:
    return 0
rows, cols = len(grid), len(grid[0])
def sink(r: int, c: int) -> None:
    if r < 0 or c < 0 or r >= rows or c >= cols or grid[r][c] != '1':
        return
    grid[r][c] = '0'
    sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1)
islands = 0
for r in range(rows):
    for c in range(cols):
        if grid[r][c] == '1':
            islands += 1
            sink(r, c)
return islands`,
        java: `public int numIslands(char[][] grid) {
int islands = 0;
for (int r = 0; r < grid.length; r++) {
    for (int c = 0; c < grid[0].length; c++) {
        if (grid[r][c] == '1') { islands++; sink(grid, r, c); }
    }
}
return islands;
}
private void sink(char[][] g, int r, int c) {
if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != '1') return;
g[r][c] = '0';
sink(g, r + 1, c); sink(g, r - 1, c); sink(g, r, c + 1); sink(g, r, c - 1);
}`,
      },
    },
    {
      number: 46,
      title: 'Rotting Oranges',
      difficulty: 'Medium',
      pattern: 'Multi-source BFS',
      complexity: 'Time O(m·n) · Space O(m·n)',
      solutions: {
        js: `function orangesRotting(grid) {
  const rows = grid.length, cols = grid[0].length, queue = [];
  let fresh = 0, minutes = 0, head = 0;
  for (let r = 0; r < rows; r++) {
for (let c = 0; c < cols; c++) {
  if (grid[r][c] === 2) queue.push([r, c]);
  else if (grid[r][c] === 1) fresh++;
}
  }
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  while (head < queue.length && fresh > 0) {
const size = queue.length - head;
for (let i = 0; i < size; i++) {
  const [r, c] = queue[head++];
  for (const [dr, dc] of dirs) {
    const nr = r + dr, nc = c + dc;
    if (nr >= 0 && nc >= 0 && nr < rows && nc < cols && grid[nr][nc] === 1) {
      grid[nr][nc] = 2; fresh--; queue.push([nr, nc]);
    }
  }
}
minutes++;
  }
  return fresh === 0 ? minutes : -1;
}`,
        python: `from collections import deque
def orangesRotting(grid: list[list[int]]) -> int:
rows, cols = len(grid), len(grid[0])
q, fresh = deque(), 0
for r in range(rows):
    for c in range(cols):
        if grid[r][c] == 2: q.append((r, c))
        elif grid[r][c] == 1: fresh += 1
minutes = 0
while q and fresh > 0:
    for _ in range(len(q)):
        r, c = q.popleft()
        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                grid[nr][nc] = 2
                fresh -= 1
                q.append((nr, nc))
    minutes += 1
return minutes if fresh == 0 else -1`,
        java: `public int orangesRotting(int[][] grid) {
int rows = grid.length, cols = grid[0].length, fresh = 0, minutes = 0;
Queue<int[]> q = new ArrayDeque<>();
for (int r = 0; r < rows; r++)
    for (int c = 0; c < cols; c++)
        if (grid[r][c] == 2) q.offer(new int[]{r, c});
        else if (grid[r][c] == 1) fresh++;
int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
while (!q.isEmpty() && fresh > 0) {
    for (int i = q.size(); i > 0; i--) {
        int[] cur = q.poll();
        for (int[] d : dirs) {
            int nr = cur[0] + d[0], nc = cur[1] + d[1];
            if (nr >= 0 && nc >= 0 && nr < rows && nc < cols && grid[nr][nc] == 1) {
                grid[nr][nc] = 2; fresh--; q.offer(new int[]{nr, nc});
            }
        }
    }
    minutes++;
}
return fresh == 0 ? minutes : -1;
}`,
      },
    },
    {
      number: 47,
      title: 'Clone Graph',
      difficulty: 'Medium',
      pattern: 'DFS + visited clone Map',
      complexity: 'Time O(V + E) · Space O(V)',
      solutions: {
        js: `function cloneGraph(node) {
  if (node === null) return null;
  const cloneOf = new Map();
  function clone(orig) {
if (cloneOf.has(orig)) return cloneOf.get(orig);
const copy = { val: orig.val, neighbors: [] };
cloneOf.set(orig, copy);
for (const n of orig.neighbors) copy.neighbors.push(clone(n));
return copy;
  }
  return clone(node);
}`,
        python: `def cloneGraph(node):
if not node:
    return None
clone_of = {}
def clone(orig):
    if orig in clone_of:
        return clone_of[orig]
    copy = Node(orig.val)
    clone_of[orig] = copy
    copy.neighbors = [clone(n) for n in orig.neighbors]
    return copy
return clone(node)`,
        java: `public Node cloneGraph(Node node) {
if (node == null) return null;
return clone(node, new HashMap<>());
}
private Node clone(Node orig, Map<Node, Node> map) {
if (map.containsKey(orig)) return map.get(orig);
Node copy = new Node(orig.val);
map.put(orig, copy);
for (Node n : orig.neighbors) copy.neighbors.add(clone(n, map));
return copy;
}`,
      },
    },
    {
      number: 48,
      title: 'Number of Connected Components',
      difficulty: 'Medium',
      pattern: 'Union-Find + path compression',
      complexity: 'Time O((V + E)·α(V))',
      solutions: {
        js: `function countComponents(n, edges) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const rank = new Array(n).fill(1);
  function find(x) {
while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; }
return x;
  }
  let components = n;
  for (const [a, b] of edges) {
let rA = find(a), rB = find(b);
if (rA === rB) continue;
if (rank[rA] < rank[rB]) [rA, rB] = [rB, rA];
parent[rB] = rA; rank[rA] += rank[rB]; components--;
  }
  return components;
}`,
        python: `def countComponents(n: int, edges: list[list[int]]) -> int:
parent = list(range(n))
rank = [1] * n
def find(x: int) -> int:
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x
components = n
for a, b in edges:
    ra, rb = find(a), find(b)
    if ra == rb: continue
    if rank[ra] < rank[rb]: ra, rb = rb, ra
    parent[rb] = ra
    rank[ra] += rank[rb]
    components -= 1
return components`,
        java: `public int countComponents(int n, int[][] edges) {
int[] parent = new int[n], rank = new int[n];
for (int i = 0; i < n; i++) { parent[i] = i; rank[i] = 1; }
int components = n;
for (int[] e : edges) {
    int ra = find(parent, e[0]), rb = find(parent, e[1]);
    if (ra == rb) continue;
    if (rank[ra] < rank[rb]) { int t = ra; ra = rb; rb = t; }
    parent[rb] = ra; rank[ra] += rank[rb]; components--;
}
return components;
}
private int find(int[] p, int x) {
while (p[x] != x) { p[x] = p[p[x]]; x = p[x]; }
return x;
}`,
      },
    },
    {
      number: 49,
      title: 'Course Schedule',
      difficulty: 'Medium',
      pattern: "Kahn's topological sort",
      complexity: 'Time O(V + E) · Space O(V + E)',
      solutions: {
        js: `function canFinish(numCourses, prerequisites) {
  const next = Array.from({ length: numCourses }, () => []);
  const indegree = new Array(numCourses).fill(0);
  for (const [c, p] of prerequisites) { next[p].push(c); indegree[c]++; }
  const ready = [];
  for (let c = 0; c < numCourses; c++) if (indegree[c] === 0) ready.push(c);
  let head = 0, completed = 0;
  while (head < ready.length) {
const c = ready[head++]; completed++;
for (const dep of next[c]) if (--indegree[dep] === 0) ready.push(dep);
  }
  return completed === numCourses;
}`,
        python: `from collections import deque
def canFinish(numCourses: int, prerequisites: list[list[int]]) -> bool:
adj = [[] for _ in range(numCourses)]
indeg = [0] * numCourses
for c, p in prerequisites:
    adj[p].append(c)
    indeg[c] += 1
q = deque(i for i in range(numCourses) if indeg[i] == 0)
completed = 0
while q:
    c = q.popleft()
    completed += 1
    for dep in adj[c]:
        indeg[dep] -= 1
        if indeg[dep] == 0:
            q.append(dep)
return completed == numCourses`,
        java: `public boolean canFinish(int numCourses, int[][] prerequisites) {
List<Integer>[] adj = new List[numCourses];
for (int i = 0; i < numCourses; i++) adj[i] = new ArrayList<>();
int[] indeg = new int[numCourses];
for (int[] p : prerequisites) { adj[p[1]].add(p[0]); indeg[p[0]]++; }
Queue<Integer> q = new ArrayDeque<>();
for (int i = 0; i < numCourses; i++) if (indeg[i] == 0) q.offer(i);
int completed = 0;
while (!q.isEmpty()) {
    int c = q.poll(); completed++;
    for (int dep : adj[c]) if (--indeg[dep] == 0) q.offer(dep);
}
return completed == numCourses;
}`,
      },
    },
    {
      number: 50,
      title: 'Implement Trie (Prefix Tree)',
      difficulty: 'Medium',
      pattern: 'Character tree + isEnd',
      complexity: 'Time O(L) per op',
      solutions: {
        js: `class TrieNode {
  constructor() { this.children = new Map(); this.isEnd = false; }
}
class Trie {
  constructor() { this.root = new TrieNode(); }
  insert(word) {
let node = this.root;
for (const ch of word) {
  if (!node.children.has(ch)) node.children.set(ch, new TrieNode());
  node = node.children.get(ch);
}
node.isEnd = true;
  }
  search(word) { const n = this.find(word); return n !== null && n.isEnd; }
  startsWith(prefix) { return this.find(prefix) !== null; }
  find(text) {
let node = this.root;
for (const ch of text) {
  if (!node.children.has(ch)) return null;
  node = node.children.get(ch);
}
return node;
  }
}`,
        python: `class TrieNode:
def __init__(self):
    self.children = {}
    self.is_end = False

class Trie:
def __init__(self):
    self.root = TrieNode()
def insert(self, word: str) -> None:
    node = self.root
    for ch in word:
        node = node.children.setdefault(ch, TrieNode())
    node.is_end = True
def search(self, word: str) -> bool:
    n = self._find(word)
    return n is not None and n.is_end
def startsWith(self, prefix: str) -> bool:
    return self._find(prefix) is not None
def _find(self, text: str):
    node = self.root
    for ch in text:
        if ch not in node.children: return None
        node = node.children[ch]
    return node`,
        java: `class Trie {
private static class Node {
    Node[] children = new Node[26];
    boolean isEnd;
}
private final Node root = new Node();
public void insert(String word) {
    Node node = root;
    for (char ch : word.toCharArray()) {
        int i = ch - 'a';
        if (node.children[i] == null) node.children[i] = new Node();
        node = node.children[i];
    }
    node.isEnd = true;
}
public boolean search(String word) { Node n = find(word); return n != null && n.isEnd; }
public boolean startsWith(String prefix) { return find(prefix) != null; }
private Node find(String s) {
    Node node = root;
    for (char ch : s.toCharArray()) {
        node = node.children[ch - 'a'];
        if (node == null) return null;
    }
    return node;
}
}`,
      },
    },
  ],
};
