import type { LearningTopic } from '../types';

export const linkedListsTopic: LearningTopic = {
  id: 'dsa-linked-lists',
  title: 'Linked Lists & Fast/Slow Pointers',
  status: 'Applied',
  updatedAt: 'Nov 2026',
  summary:
    "In-place pointer reversal, dummy head splicing, and Floyd's tortoise-and-hare cycle detection.",
  takeaways: [
    'Always save current.next before reversing pointers; use a dummy head to avoid head edge cases.',
    'Use fast/slow pointers to detect cycles in O(1) space or find the midpoint for Reorder List.',
    'Switch lists on null to find Linked List Intersection in O(n + m) time and O(1) space.',
  ],
  problems: [
    {
      number: 21,
      title: 'Linked List Cycle',
      difficulty: 'Easy',
      pattern: "Floyd's tortoise & hare",
      complexity: 'Time O(n) · Space O(1)',
      solutions: {
        js: `function hasCycle(head) {
  let slow = head, fast = head;
  while (fast !== null && fast.next !== null) {
slow = slow.next;
fast = fast.next.next;
if (slow === fast) return true;
  }
  return false;
}`,
        python: `def hasCycle(head) -> bool:
slow = fast = head
while fast and fast.next:
    slow = slow.next
    fast = fast.next.next
    if slow is fast:
        return True
return False`,
        java: `public boolean hasCycle(ListNode head) {
ListNode slow = head, fast = head;
while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow == fast) return true;
}
return false;
}`,
      },
    },
    {
      number: 22,
      title: 'Reverse Linked List',
      difficulty: 'Easy',
      pattern: 'Iterative pointer reversal',
      complexity: 'Time O(n) · Space O(1)',
      solutions: {
        js: `function reverseList(head) {
  let previous = null, current = head;
  while (current !== null) {
const next = current.next;
current.next = previous;
previous = current;
current = next;
  }
  return previous;
}`,
        python: `def reverseList(head):
prev, curr = None, head
while curr:
    nxt = curr.next
    curr.next = prev
    prev = curr
    curr = nxt
return prev`,
        java: `public ListNode reverseList(ListNode head) {
ListNode prev = null, curr = head;
while (curr != null) {
    ListNode next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
}
return prev;
}`,
      },
    },
    {
      number: 23,
      title: 'Merge Two Sorted Lists',
      difficulty: 'Easy',
      pattern: 'Dummy head + splicing',
      complexity: 'Time O(n + m) · Space O(1)',
      solutions: {
        js: `function mergeTwoLists(list1, list2) {
  const dummy = { val: 0, next: null };
  let tail = dummy, a = list1, b = list2;
  while (a !== null && b !== null) {
if (a.val <= b.val) { tail.next = a; a = a.next; }
else { tail.next = b; b = b.next; }
tail = tail.next;
  }
  tail.next = a !== null ? a : b;
  return dummy.next;
}`,
        python: `def mergeTwoLists(list1, list2):
dummy = ListNode(0)
tail = dummy
while list1 and list2:
    if list1.val <= list2.val:
        tail.next, list1 = list1, list1.next
    else:
        tail.next, list2 = list2, list2.next
    tail = tail.next
tail.next = list1 or list2
return dummy.next`,
        java: `public ListNode mergeTwoLists(ListNode a, ListNode b) {
ListNode dummy = new ListNode(0), tail = dummy;
while (a != null && b != null) {
    if (a.val <= b.val) { tail.next = a; a = a.next; }
    else { tail.next = b; b = b.next; }
    tail = tail.next;
}
tail.next = a != null ? a : b;
return dummy.next;
}`,
      },
    },
    {
      number: 24,
      title: 'Remove Nth Node From End of List',
      difficulty: 'Medium',
      pattern: 'Two pointers + dummy head',
      complexity: 'Time O(n) · Space O(1)',
      solutions: {
        js: `function removeNthFromEnd(head, n) {
  const dummy = { val: 0, next: head };
  let fast = dummy, slow = dummy;
  for (let step = 0; step < n; step++) fast = fast.next;
  while (fast.next !== null) { fast = fast.next; slow = slow.next; }
  slow.next = slow.next.next;
  return dummy.next;
}`,
        python: `def removeNthFromEnd(head, n: int):
dummy = ListNode(0, head)
fast = slow = dummy
for _ in range(n):
    fast = fast.next
while fast.next:
    fast = fast.next
    slow = slow.next
slow.next = slow.next.next
return dummy.next`,
        java: `public ListNode removeNthFromEnd(ListNode head, int n) {
ListNode dummy = new ListNode(0, head);
ListNode fast = dummy, slow = dummy;
for (int i = 0; i < n; i++) fast = fast.next;
while (fast.next != null) { fast = fast.next; slow = slow.next; }
slow.next = slow.next.next;
return dummy.next;
}`,
      },
    },
    {
      number: 25,
      title: 'Reorder List',
      difficulty: 'Medium',
      pattern: 'Midpoint + reverse + interleave',
      complexity: 'Time O(n) · Space O(1)',
      solutions: {
        js: `function reorderList(head) {
  if (!head || !head.next) return;
  let slow = head, fast = head;
  while (fast.next && fast.next.next) { slow = slow.next; fast = fast.next.next; }
  let second = slow.next, prev = null;
  slow.next = null;
  while (second) { const nxt = second.next; second.next = prev; prev = second; second = nxt; }
  let first = head; second = prev;
  while (second) {
const fNext = first.next, sNext = second.next;
first.next = second; second.next = fNext;
first = fNext; second = sNext;
  }
}`,
        python: `def reorderList(head) -> None:
if not head or not head.next:
    return
slow = fast = head
while fast.next and fast.next.next:
    slow, fast = slow.next, fast.next.next
second, slow.next, prev = slow.next, None, None
while second:
    nxt = second.next
    second.next = prev
    prev, second = second, nxt
first, second = head, prev
while second:
    f_next, s_next = first.next, second.next
    first.next, second.next = second, f_next
    first, second = f_next, s_next`,
        java: `public void reorderList(ListNode head) {
if (head == null || head.next == null) return;
ListNode slow = head, fast = head;
while (fast.next != null && fast.next.next != null) { slow = slow.next; fast = fast.next.next; }
ListNode second = slow.next, prev = null;
slow.next = null;
while (second != null) { ListNode nxt = second.next; second.next = prev; prev = second; second = nxt; }
ListNode first = head; second = prev;
while (second != null) {
    ListNode fNext = first.next, sNext = second.next;
    first.next = second; second.next = fNext;
    first = fNext; second = sNext;
}
}`,
      },
    },
    {
      number: 26,
      title: 'Copy List with Random Pointer',
      difficulty: 'Medium',
      pattern: 'Node-to-clone Map',
      complexity: 'Time O(n) · Space O(n)',
      solutions: {
        js: `function copyRandomList(head) {
  const cloneOf = new Map();
  let curr = head;
  while (curr !== null) {
cloneOf.set(curr, { val: curr.val, next: null, random: null });
curr = curr.next;
  }
  curr = head;
  while (curr !== null) {
const clone = cloneOf.get(curr);
clone.next = curr.next === null ? null : cloneOf.get(curr.next);
clone.random = curr.random === null ? null : cloneOf.get(curr.random);
curr = curr.next;
  }
  return head === null ? null : cloneOf.get(head);
}`,
        python: `def copyRandomList(head):
if not head:
    return None
clone_of = {}
curr = head
while curr:
    clone_of[curr] = Node(curr.val)
    curr = curr.next
curr = head
while curr:
    clone_of[curr].next = clone_of.get(curr.next)
    clone_of[curr].random = clone_of.get(curr.random)
    curr = curr.next
return clone_of[head]`,
        java: `public Node copyRandomList(Node head) {
if (head == null) return null;
Map<Node, Node> cloneOf = new HashMap<>();
for (Node c = head; c != null; c = c.next) cloneOf.put(c, new Node(c.val));
for (Node c = head; c != null; c = c.next) {
    cloneOf.get(c).next = cloneOf.get(c.next);
    cloneOf.get(c).random = cloneOf.get(c.random);
}
return cloneOf.get(head);
}`,
      },
    },
    {
      number: 27,
      title: 'Add Two Numbers',
      difficulty: 'Medium',
      pattern: 'Digit-by-digit + carry',
      complexity: 'Time O(max(n, m))',
      solutions: {
        js: `function addTwoNumbers(l1, l2) {
  const dummy = { val: 0, next: null };
  let tail = dummy, carry = 0, a = l1, b = l2;
  while (a !== null || b !== null || carry !== 0) {
const sum = (a ? a.val : 0) + (b ? b.val : 0) + carry;
carry = Math.floor(sum / 10);
tail.next = { val: sum % 10, next: null };
tail = tail.next;
if (a) a = a.next;
if (b) b = b.next;
  }
  return dummy.next;
}`,
        python: `def addTwoNumbers(l1, l2):
dummy = tail = ListNode(0)
carry = 0
while l1 or l2 or carry:
    s = (l1.val if l1 else 0) + (l2.val if l2 else 0) + carry
    carry, val = divmod(s, 10)
    tail.next = ListNode(val)
    tail = tail.next
    l1 = l1.next if l1 else None
    l2 = l2.next if l2 else None
return dummy.next`,
        java: `public ListNode addTwoNumbers(ListNode l1, ListNode l2) {
ListNode dummy = new ListNode(0), tail = dummy;
int carry = 0;
while (l1 != null || l2 != null || carry != 0) {
    int sum = (l1 != null ? l1.val : 0) + (l2 != null ? l2.val : 0) + carry;
    carry = sum / 10;
    tail.next = new ListNode(sum % 10);
    tail = tail.next;
    if (l1 != null) l1 = l1.next;
    if (l2 != null) l2 = l2.next;
}
return dummy.next;
}`,
      },
    },
    {
      number: 28,
      title: 'Linked List Intersection',
      difficulty: 'Easy',
      pattern: 'Two pointers list-switching',
      complexity: 'Time O(n + m) · Space O(1)',
      solutions: {
        js: `function getIntersectionNode(headA, headB) {
  if (!headA || !headB) return null;
  let a = headA, b = headB;
  while (a !== b) {
a = a === null ? headB : a.next;
b = b === null ? headA : b.next;
  }
  return a;
}`,
        python: `def getIntersectionNode(headA, headB):
if not headA or not headB:
    return None
a, b = headA, headB
while a is not b:
    a = headB if a is None else a.next
    b = headA if b is None else b.next
return a`,
        java: `public ListNode getIntersectionNode(ListNode headA, ListNode headB) {
if (headA == null || headB == null) return null;
ListNode a = headA, b = headB;
while (a != b) {
    a = (a == null) ? headB : a.next;
    b = (b == null) ? headA : b.next;
}
return a;
}`,
      },
    },
    {
      number: 66,
      title: 'Merge K Sorted Lists',
      difficulty: 'Hard',
      pattern: 'Divide & conquer pairwise merge',
      complexity: 'Time O(N log k) · Space O(log k)',
      solutions: {
        js: `function mergeKLists(lists) {
  function mergeTwo(a, b) {
const dummy = { val: 0, next: null };
let tail = dummy;
while (a && b) {
  if (a.val <= b.val) { tail.next = a; a = a.next; }
  else { tail.next = b; b = b.next; }
  tail = tail.next;
}
tail.next = a || b;
return dummy.next;
  }
  function mergeRange(low, high) {
if (low > high) return null;
if (low === high) return lists[low];
const mid = (low + high) >> 1;
return mergeTwo(mergeRange(low, mid), mergeRange(mid + 1, high));
  }
  return lists.length === 0 ? null : mergeRange(0, lists.length - 1);
}`,
        python: `def mergeKLists(lists):
def merge_two(a, b):
    dummy = tail = ListNode(0)
    while a and b:
        if a.val <= b.val:
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next
def merge_range(lo, hi):
    if lo > hi: return None
    if lo == hi: return lists[lo]
    mid = (lo + hi) >> 1
    return merge_two(merge_range(lo, mid), merge_range(mid + 1, hi))
return merge_range(0, len(lists) - 1) if lists else None`,
        java: `public ListNode mergeKLists(ListNode[] lists) {
if (lists.length == 0) return null;
return mergeRange(lists, 0, lists.length - 1);
}
private ListNode mergeRange(ListNode[] lists, int lo, int hi) {
if (lo > hi) return null;
if (lo == hi) return lists[lo];
int mid = (lo + hi) >>> 1;
return mergeTwo(mergeRange(lists, lo, mid), mergeRange(lists, mid + 1, hi));
}`,
      },
    },
  ],
};
