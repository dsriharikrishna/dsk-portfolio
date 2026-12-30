import type { LearningTopic } from '../types';

export const stacksQueuesTopic: LearningTopic = {
  id: 'dsa-stack-queues',
  title: 'Stacks, Monotonic Stack & Queues',
  status: 'Applied',
  updatedAt: 'Dec 2026',
  summary:
    'LIFO bracket matching, parallel min-tracking stacks, monotonic decreasing stacks, and O(1) head-index queues.',
  takeaways: [
    'Use a monotonic decreasing stack of indices to resolve next-warmer/next-greater elements in O(n) (Daily Temperatures).',
    'Implement a Queue with two stacks via lazy transfer only when outStack is empty (amortized O(1)).',
    'Avoid queue.shift() in BFS loops; advance a head index for O(1) dequeue.',
  ],
  problems: [
    {
      number: 16,
      title: 'Valid Parentheses',
      difficulty: 'Easy',
      pattern: 'Stack matching pairs',
      complexity: 'Time O(n) · Space O(n)',
      solutions: {
        js: `function isValid(s) {
  const stack = [];
  const matching = { ')': '(', ']': '[', '}': '{' };
  for (const ch of s) {
if (ch === '(' || ch === '[' || ch === '{') stack.push(ch);
else if (stack.length === 0 || stack.pop() !== matching[ch]) return false;
  }
  return stack.length === 0;
}`,
        python: `def isValid(s: str) -> bool:
stack = []
matching = {')': '(', ']': '[', '}': '{'}
for ch in s:
    if ch in '([{':
        stack.append(ch)
    elif not stack or stack.pop() != matching[ch]:
        return False
return len(stack) == 0`,
        java: `public boolean isValid(String s) {
Deque<Character> stack = new ArrayDeque<>();
Map<Character, Character> matching = Map.of(')', '(', ']', '[', '}', '{');
for (char ch : s.toCharArray()) {
    if (ch == '(' || ch == '[' || ch == '{') stack.push(ch);
    else if (stack.isEmpty() || stack.pop() != matching.get(ch)) return false;
}
return stack.isEmpty();
}`,
      },
    },
    {
      number: 17,
      title: 'Valid Parentheses — Minimum Removals',
      difficulty: 'Medium',
      pattern: 'Index stack + cleanup',
      complexity: 'Time O(n) · Space O(n)',
      solutions: {
        js: `function minRemoveToMakeValid(s) {
  const chars = s.split('');
  const openIndices = [];
  for (let i = 0; i < chars.length; i++) {
if (chars[i] === '(') openIndices.push(i);
else if (chars[i] === ')') {
  if (openIndices.length > 0) openIndices.pop();
  else chars[i] = '';
}
  }
  for (const index of openIndices) chars[index] = '';
  return chars.join('');
}`,
        python: `def minRemoveToMakeValid(s: str) -> str:
chars = list(s)
open_indices = []
for i, ch in enumerate(chars):
    if ch == '(':
        open_indices.append(i)
    elif ch == ')':
        if open_indices:
            open_indices.pop()
        else:
            chars[i] = ''
for idx in open_indices:
    chars[idx] = ''
return ''.join(chars)`,
        java: `public String minRemoveToMakeValid(String s) {
StringBuilder sb = new StringBuilder(s);
Deque<Integer> open = new ArrayDeque<>();
for (int i = 0; i < sb.length(); i++) {
    if (sb.charAt(i) == '(') open.push(i);
    else if (sb.charAt(i) == ')') {
        if (!open.isEmpty()) open.pop();
        else sb.setCharAt(i, '*');
    }
}
while (!open.isEmpty()) sb.setCharAt(open.pop(), '*');
return sb.toString().replace("*", "");
}`,
      },
    },
    {
      number: 18,
      title: 'Daily Temperatures',
      difficulty: 'Medium',
      pattern: 'Monotonic decreasing stack',
      complexity: 'Time O(n) · Space O(n)',
      solutions: {
        js: `function dailyTemperatures(temperatures) {
  const answer = new Array(temperatures.length).fill(0);
  const pending = [];
  for (let i = 0; i < temperatures.length; i++) {
while (pending.length > 0 && temperatures[i] > temperatures[pending[pending.length - 1]]) {
  const earlier = pending.pop();
  answer[earlier] = i - earlier;
}
pending.push(i);
  }
  return answer;
}`,
        python: `def dailyTemperatures(temperatures: list[int]) -> list[int]:
ans = [0] * len(temperatures)
pending = []
for i, temp in enumerate(temperatures):
    while pending and temp > temperatures[pending[-1]]:
        earlier = pending.pop()
        ans[earlier] = i - earlier
    pending.append(i)
return ans`,
        java: `public int[] dailyTemperatures(int[] temperatures) {
int[] ans = new int[temperatures.length];
Deque<Integer> pending = new ArrayDeque<>();
for (int i = 0; i < temperatures.length; i++) {
    while (!pending.isEmpty() && temperatures[i] > temperatures[pending.peek()]) {
        int earlier = pending.pop();
        ans[earlier] = i - earlier;
    }
    pending.push(i);
}
return ans;
}`,
      },
    },
    {
      number: 19,
      title: 'Implement Queue Using Stacks',
      difficulty: 'Easy',
      pattern: 'Two stacks + lazy transfer',
      complexity: 'Amortized O(1) · Space O(n)',
      solutions: {
        js: `class MyQueue {
  constructor() { this.inStack = []; this.outStack = []; }
  push(x) { this.inStack.push(x); }
  pop() { this.transfer(); return this.outStack.pop(); }
  peek() { this.transfer(); return this.outStack[this.outStack.length - 1]; }
  empty() { return this.inStack.length === 0 && this.outStack.length === 0; }
  transfer() {
if (this.outStack.length === 0) {
  while (this.inStack.length > 0) this.outStack.push(this.inStack.pop());
}
  }
}`,
        python: `class MyQueue:
def __init__(self):
    self.in_stack, self.out_stack = [], []
def push(self, x: int) -> None:
    self.in_stack.append(x)
def pop(self) -> int:
    self._transfer()
    return self.out_stack.pop()
def peek(self) -> int:
    self._transfer()
    return self.out_stack[-1]
def empty(self) -> bool:
    return not self.in_stack and not self.out_stack
def _transfer(self) -> None:
    if not self.out_stack:
        while self.in_stack:
            self.out_stack.append(self.in_stack.pop())`,
        java: `class MyQueue {
private Deque<Integer> in = new ArrayDeque<>(), out = new ArrayDeque<>();
public void push(int x) { in.push(x); }
public int pop() { transfer(); return out.pop(); }
public int peek() { transfer(); return out.peek(); }
public boolean empty() { return in.isEmpty() && out.isEmpty(); }
private void transfer() {
    if (out.isEmpty()) while (!in.isEmpty()) out.push(in.pop());
}
}`,
      },
    },
    {
      number: 20,
      title: 'Min Stack',
      difficulty: 'Medium',
      pattern: 'Parallel min-tracking stack',
      complexity: 'Time O(1) · Space O(n)',
      solutions: {
        js: `class MinStack {
  constructor() { this.values = []; this.minimums = []; }
  push(val) {
this.values.push(val);
this.minimums.push(this.minimums.length === 0 ? val : Math.min(val, this.getMin()));
  }
  pop() { this.values.pop(); this.minimums.pop(); }
  top() { return this.values[this.values.length - 1]; }
  getMin() { return this.minimums[this.minimums.length - 1]; }
}`,
        python: `class MinStack:
def __init__(self):
    self.values, self.minimums = [], []
def push(self, val: int) -> None:
    self.values.append(val)
    self.minimums.append(val if not self.minimums else min(val, self.minimums[-1]))
def pop(self) -> None:
    self.values.pop()
    self.minimums.pop()
def top(self) -> int:
    return self.values[-1]
def getMin(self) -> int:
    return self.minimums[-1]`,
        java: `class MinStack {
private Deque<Integer> values = new ArrayDeque<>(), mins = new ArrayDeque<>();
public void push(int val) {
    values.push(val);
    mins.push(mins.isEmpty() ? val : Math.min(val, mins.peek()));
}
public void pop() { values.pop(); mins.pop(); }
public int top() { return values.peek(); }
public int getMin() { return mins.peek(); }
}`,
      },
    },
  ],
};
