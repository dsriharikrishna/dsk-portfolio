import type { LearningTopic } from '../types';

export const treesBstTopic: LearningTopic = {
  id: 'dsa-trees-bst',
  title: 'Trees, BST, DFS & BFS',
  status: 'Applied',
  updatedAt: 'Nov 2026',
  summary:
    'Bottom-up height/diameter recursion, level-order BFS snapshots, and BST bound propagation.',
  takeaways: [
    'Pass valid (lowerBound, upperBound) intervals downward when validating a BST.',
    'Snapshot queue.length - head at the start of each BFS round to separate tree levels.',
    'Use inorder traversal with an explicit stack to find Kth Smallest in a BST early.',
  ],
  problems: [
    {
      number: 29,
      title: 'Binary Tree Inorder Traversal',
      difficulty: 'Easy',
      pattern: 'Iterative DFS + stack',
      complexity: 'Time O(n) · Space O(h)',
      solutions: {
        js: `function inorderTraversal(root) {
  const values = [], stack = [];
  let current = root;
  while (current !== null || stack.length > 0) {
while (current !== null) { stack.push(current); current = current.left; }
current = stack.pop();
values.push(current.val);
current = current.right;
  }
  return values;
}`,
        python: `def inorderTraversal(root) -> list[int]:
values, stack, curr = [], [], root
while curr or stack:
    while curr:
        stack.append(curr)
        curr = curr.left
    curr = stack.pop()
    values.append(curr.val)
    curr = curr.right
return values`,
        java: `public List<Integer> inorderTraversal(TreeNode root) {
List<Integer> values = new ArrayList<>();
Deque<TreeNode> stack = new ArrayDeque<>();
TreeNode curr = root;
while (curr != null || !stack.isEmpty()) {
    while (curr != null) { stack.push(curr); curr = curr.left; }
    curr = stack.pop();
    values.add(curr.val);
    curr = curr.right;
}
return values;
}`,
      },
    },
    {
      number: 30,
      title: 'Maximum Depth of Binary Tree',
      difficulty: 'Easy',
      pattern: 'Recursive height',
      complexity: 'Time O(n) · Space O(h)',
      solutions: {
        js: `function maxDepth(root) {
  if (root === null) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`,
        python: `def maxDepth(root) -> int:
if not root:
    return 0
return 1 + max(maxDepth(root.left), maxDepth(root.right))`,
        java: `public int maxDepth(TreeNode root) {
if (root == null) return 0;
return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`,
      },
    },
    {
      number: 31,
      title: 'Invert Binary Tree',
      difficulty: 'Easy',
      pattern: 'Recursive child swap',
      complexity: 'Time O(n) · Space O(h)',
      solutions: {
        js: `function invertTree(root) {
  if (root === null) return null;
  const left = invertTree(root.left);
  const right = invertTree(root.right);
  root.left = right;
  root.right = left;
  return root;
}`,
        python: `def invertTree(root):
if not root:
    return None
root.left, root.right = invertTree(root.right), invertTree(root.left)
return root`,
        java: `public TreeNode invertTree(TreeNode root) {
if (root == null) return null;
TreeNode left = invertTree(root.left);
TreeNode right = invertTree(root.right);
root.left = right;
root.right = left;
return root;
}`,
      },
    },
    {
      number: 35,
      title: 'Binary Tree Level Order Traversal',
      difficulty: 'Medium',
      pattern: 'BFS level-size snapshot',
      complexity: 'Time O(n) · Space O(n)',
      solutions: {
        js: `function levelOrder(root) {
  if (root === null) return [];
  const levels = [], queue = [root];
  let head = 0;
  while (head < queue.length) {
const size = queue.length - head, level = [];
for (let i = 0; i < size; i++) {
  const node = queue[head++];
  level.push(node.val);
  if (node.left) queue.push(node.left);
  if (node.right) queue.push(node.right);
}
levels.push(level);
  }
  return levels;
}`,
        python: `from collections import deque
def levelOrder(root) -> list[list[int]]:
if not root:
    return []
levels, q = [], deque([root])
while q:
    level = []
    for _ in range(len(q)):
        node = q.popleft()
        level.append(node.val)
        if node.left: q.append(node.left)
        if node.right: q.append(node.right)
    levels.append(level)
return levels`,
        java: `public List<List<Integer>> levelOrder(TreeNode root) {
List<List<Integer>> levels = new ArrayList<>();
if (root == null) return levels;
Queue<TreeNode> q = new ArrayDeque<>();
q.offer(root);
while (!q.isEmpty()) {
    int size = q.size();
    List<Integer> level = new ArrayList<>();
    for (int i = 0; i < size; i++) {
        TreeNode node = q.poll();
        level.add(node.val);
        if (node.left != null) q.offer(node.left);
        if (node.right != null) q.offer(node.right);
    }
    levels.add(level);
}
return levels;
}`,
      },
    },
    {
      number: 38,
      title: 'Validate Binary Search Tree',
      difficulty: 'Medium',
      pattern: 'Lower/upper bound DFS',
      complexity: 'Time O(n) · Space O(h)',
      solutions: {
        js: `function isValidBST(root) {
  function validate(node, lo, hi) {
if (node === null) return true;
if (node.val <= lo || node.val >= hi) return false;
return validate(node.left, lo, node.val) && validate(node.right, node.val, hi);
  }
  return validate(root, -Infinity, Infinity);
}`,
        python: `def isValidBST(root) -> bool:
def validate(node, lo, hi) -> bool:
    if not node:
        return True
    if not (lo < node.val < hi):
        return False
    return validate(node.left, lo, node.val) and validate(node.right, node.val, hi)
return validate(root, float('-inf'), float('inf'))`,
        java: `public boolean isValidBST(TreeNode root) {
return validate(root, Long.MIN_VALUE, Long.MAX_VALUE);
}
private boolean validate(TreeNode node, long lo, long hi) {
if (node == null) return true;
if (node.val <= lo || node.val >= hi) return false;
return validate(node.left, lo, node.val) && validate(node.right, node.val, hi);
}`,
      },
    },
    {
      number: 40,
      title: 'Lowest Common Ancestor of a BST',
      difficulty: 'Medium',
      pattern: 'BST ordering descent',
      complexity: 'Time O(h) · Space O(1)',
      solutions: {
        js: `function lowestCommonAncestor(root, p, q) {
  let curr = root;
  while (curr !== null) {
if (p.val < curr.val && q.val < curr.val) curr = curr.left;
else if (p.val > curr.val && q.val > curr.val) curr = curr.right;
else return curr;
  }
  return null;
}`,
        python: `def lowestCommonAncestor(root, p, q):
curr = root
while curr:
    if p.val < curr.val and q.val < curr.val:
        curr = curr.left
    elif p.val > curr.val and q.val > curr.val:
        curr = curr.right
    else:
        return curr
return None`,
        java: `public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
TreeNode curr = root;
while (curr != null) {
    if (p.val < curr.val && q.val < curr.val) curr = curr.left;
    else if (p.val > curr.val && q.val > curr.val) curr = curr.right;
    else return curr;
}
return null;
}`,
      },
    },
    {
      number: 42,
      title: 'Serialize and Deserialize Binary Tree',
      difficulty: 'Hard',
      pattern: 'Preorder + null markers',
      complexity: 'Time O(n) · Space O(n)',
      solutions: {
        js: `function serialize(root) {
  const parts = [];
  function encode(node) {
if (!node) { parts.push('#'); return; }
parts.push(String(node.val));
encode(node.left);
encode(node.right);
  }
  encode(root);
  return parts.join(',');
}
function deserialize(data) {
  const tokens = data.split(',');
  let i = 0;
  function decode() {
const t = tokens[i++];
if (t === '#') return null;
return { val: Number(t), left: decode(), right: decode() };
  }
  return decode();
}`,
        python: `def serialize(root) -> str:
parts = []
def encode(node):
    if not node:
        parts.append('#')
        return
    parts.append(str(node.val))
    encode(node.left)
    encode(node.right)
encode(root)
return ','.join(parts)

def deserialize(data: str):
tokens = iter(data.split(','))
def decode():
    t = next(tokens)
    if t == '#':
        return None
    return TreeNode(int(t), decode(), decode())
return decode()`,
        java: `public String serialize(TreeNode root) {
StringBuilder sb = new StringBuilder();
encode(root, sb);
return sb.toString();
}
private void encode(TreeNode node, StringBuilder sb) {
if (node == null) { sb.append("#,"); return; }
sb.append(node.val).append(',');
encode(node.left, sb);
encode(node.right, sb);
}
public TreeNode deserialize(String data) {
Queue<String> q = new ArrayDeque<>(Arrays.asList(data.split(",")));
return decode(q);
}
private TreeNode decode(Queue<String> q) {
String t = q.poll();
if ("#".equals(t)) return null;
return new TreeNode(Integer.parseInt(t), decode(q), decode(q));
}`,
      },
    },
    {
      number: 44,
      title: 'Binary Tree Maximum Path Sum',
      difficulty: 'Hard',
      pattern: 'Post-order max gain',
      complexity: 'Time O(n) · Space O(h)',
      solutions: {
        js: `function maxPathSum(root) {
  let best = -Infinity;
  function maxGain(node) {
if (node === null) return 0;
const left = Math.max(0, maxGain(node.left));
const right = Math.max(0, maxGain(node.right));
best = Math.max(best, node.val + left + right);
return node.val + Math.max(left, right);
  }
  maxGain(root);
  return best;
}`,
        python: `def maxPathSum(root) -> int:
best = float('-inf')
def max_gain(node) -> int:
    nonlocal best
    if not node:
        return 0
    left = max(0, max_gain(node.left))
    right = max(0, max_gain(node.right))
    best = max(best, node.val + left + right)
    return node.val + max(left, right)
max_gain(root)
return best`,
        java: `private int best = Integer.MIN_VALUE;
public int maxPathSum(TreeNode root) {
maxGain(root);
return best;
}
private int maxGain(TreeNode node) {
if (node == null) return 0;
int left = Math.max(0, maxGain(node.left));
int right = Math.max(0, maxGain(node.right));
best = Math.max(best, node.val + left + right);
return node.val + Math.max(left, right);
}`,
      },
    },
  ],
};
