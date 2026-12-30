import type { LearningTopic } from '../types';

export const binarySearchIntervalsHeapsTopic: LearningTopic = {
  id: 'dsa-binary-search-intervals-heaps',
  title: 'Binary Search, Intervals & Heaps',
  status: 'Exploring',
  updatedAt: 'Dec 2026',
  summary:
    'Sorted-half binary search, start-sorted interval sweeps, and two-heap streaming medians.',
  takeaways: [
    'In rotated sorted arrays, identify which half is sorted before deciding where target lies.',
    'Sort intervals by start time (or sweep separate starts/ends arrays) for Merge Intervals & Meeting Rooms II.',
    'Pair a max-heap (negated MinHeap) and min-heap to compute streaming medians in O(log n).',
  ],
  problems: [
    {
      number: 67,
      title: 'Median of Two Sorted Arrays',
      difficulty: 'Hard',
      pattern: 'Binary search partition',
      complexity: 'Time O(log(min(m, n))) · Space O(1)',
      solutions: {
        js: `function findMedianSortedArrays(nums1, nums2) {
  if (nums1.length > nums2.length) return findMedianSortedArrays(nums2, nums1);
  const m = nums1.length, n = nums2.length, half = (m + n + 1) >> 1;
  let low = 0, high = m;
  while (low <= high) {
const c1 = (low + high) >> 1, c2 = half - c1;
const l1 = c1 === 0 ? -Infinity : nums1[c1 - 1], r1 = c1 === m ? Infinity : nums1[c1];
const l2 = c2 === 0 ? -Infinity : nums2[c2 - 1], r2 = c2 === n ? Infinity : nums2[c2];
if (l1 <= r2 && l2 <= r1) {
  const maxL = Math.max(l1, l2);
  return (m + n) % 2 === 1 ? maxL : (maxL + Math.min(r1, r2)) / 2;
}
if (l1 > r2) high = c1 - 1;
else low = c1 + 1;
  }
  return 0;
}`,
        python: `def findMedianSortedArrays(nums1: list[int], nums2: list[int]) -> float:
if len(nums1) > len(nums2):
    nums1, nums2 = nums2, nums1
m, n = len(nums1), len(nums2)
half = (m + n + 1) // 2
lo, hi = 0, m
while lo <= hi:
    c1 = (lo + hi) // 2
    c2 = half - c1
    l1 = float('-inf') if c1 == 0 else nums1[c1 - 1]
    r1 = float('inf') if c1 == m else nums1[c1]
    l2 = float('-inf') if c2 == 0 else nums2[c2 - 1]
    r2 = float('inf') if c2 == n else nums2[c2]
    if l1 <= r2 and l2 <= r1:
        max_l = max(l1, l2)
        return float(max_l) if (m + n) % 2 else (max_l + min(r1, r2)) / 2
    if l1 > r2: hi = c1 - 1
    else: lo = c1 + 1
return 0.0`,
        java: `public double findMedianSortedArrays(int[] nums1, int[] nums2) {
if (nums1.length > nums2.length) return findMedianSortedArrays(nums2, nums1);
int m = nums1.length, n = nums2.length, half = (m + n + 1) / 2, lo = 0, hi = m;
while (lo <= hi) {
    int c1 = (lo + hi) >>> 1, c2 = half - c1;
    int l1 = c1 == 0 ? Integer.MIN_VALUE : nums1[c1 - 1], r1 = c1 == m ? Integer.MAX_VALUE : nums1[c1];
    int l2 = c2 == 0 ? Integer.MIN_VALUE : nums2[c2 - 1], r2 = c2 == n ? Integer.MAX_VALUE : nums2[c2];
    if (l1 <= r2 && l2 <= r1) {
        int maxL = Math.max(l1, l2);
        return (m + n) % 2 == 1 ? maxL : (maxL + Math.min(r1, r2)) / 2.0;
    }
    if (l1 > r2) hi = c1 - 1;
    else lo = c1 + 1;
}
return 0.0;
}`,
      },
    },
    {
      number: 68,
      title: 'Find Minimum in Rotated Sorted Array',
      difficulty: 'Medium',
      pattern: 'Compare mid with high',
      complexity: 'Time O(log n) · Space O(1)',
      solutions: {
        js: `function findMin(nums) {
  let low = 0, high = nums.length - 1;
  while (low < high) {
const mid = (low + high) >> 1;
if (nums[mid] > nums[high]) low = mid + 1;
else high = mid;
  }
  return nums[low];
}`,
        python: `def findMin(nums: list[int]) -> int:
lo, hi = 0, len(nums) - 1
while lo < hi:
    mid = (lo + hi) // 2
    if nums[mid] > nums[hi]: lo = mid + 1
    else: hi = mid
return nums[lo]`,
        java: `public int findMin(int[] nums) {
int lo = 0, hi = nums.length - 1;
while (lo < hi) {
    int mid = (lo + hi) >>> 1;
    if (nums[mid] > nums[hi]) lo = mid + 1;
    else hi = mid;
}
return nums[lo];
}`,
      },
    },
    {
      number: 69,
      title: 'Search in Rotated Sorted Array',
      difficulty: 'Medium',
      pattern: 'Identify sorted half',
      complexity: 'Time O(log n) · Space O(1)',
      solutions: {
        js: `function search(nums, target) {
  let low = 0, high = nums.length - 1;
  while (low <= high) {
const mid = (low + high) >> 1;
if (nums[mid] === target) return mid;
if (nums[low] <= nums[mid]) {
  if (nums[low] <= target && target < nums[mid]) high = mid - 1;
  else low = mid + 1;
} else {
  if (nums[mid] < target && target <= nums[high]) low = mid + 1;
  else high = mid - 1;
}
  }
  return -1;
}`,
        python: `def search(nums: list[int], target: int) -> int:
lo, hi = 0, len(nums) - 1
while lo <= hi:
    mid = (lo + hi) // 2
    if nums[mid] == target: return mid
    if nums[lo] <= nums[mid]:
        if nums[lo] <= target < nums[mid]: hi = mid - 1
        else: lo = mid + 1
    else:
        if nums[mid] < target <= nums[hi]: lo = mid + 1
        else: hi = mid - 1
return -1`,
        java: `public int search(int[] nums, int target) {
int lo = 0, hi = nums.length - 1;
while (lo <= hi) {
    int mid = (lo + hi) >>> 1;
    if (nums[mid] == target) return mid;
    if (nums[lo] <= nums[mid]) {
        if (nums[lo] <= target && target < nums[mid]) hi = mid - 1;
        else lo = mid + 1;
    } else {
        if (nums[mid] < target && target <= nums[hi]) lo = mid + 1;
        else hi = mid - 1;
    }
}
return -1;
}`,
      },
    },
    {
      number: 70,
      title: 'Search a 2D Matrix',
      difficulty: 'Medium',
      pattern: 'Virtual 1D binary search',
      complexity: 'Time O(log(m·n)) · Space O(1)',
      solutions: {
        js: `function searchMatrix(matrix, target) {
  const rows = matrix.length, cols = matrix[0].length;
  let low = 0, high = rows * cols - 1;
  while (low <= high) {
const mid = (low + high) >> 1;
const value = matrix[Math.floor(mid / cols)][mid % cols];
if (value === target) return true;
if (value < target) low = mid + 1;
else high = mid - 1;
  }
  return false;
}`,
        python: `def searchMatrix(matrix: list[list[int]], target: int) -> bool:
rows, cols = len(matrix), len(matrix[0])
lo, hi = 0, rows * cols - 1
while lo <= hi:
    mid = (lo + hi) // 2
    val = matrix[mid // cols][mid % cols]
    if val == target: return True
    if val < target: lo = mid + 1
    else: hi = mid - 1
return False`,
        java: `public boolean searchMatrix(int[][] matrix, int target) {
int rows = matrix.length, cols = matrix[0].length;
int lo = 0, hi = rows * cols - 1;
while (lo <= hi) {
    int mid = (lo + hi) >>> 1;
    int val = matrix[mid / cols][mid % cols];
    if (val == target) return true;
    if (val < target) lo = mid + 1;
    else hi = mid - 1;
}
return false;
}`,
      },
    },
    {
      number: 72,
      title: 'Meeting Rooms II',
      difficulty: 'Medium',
      pattern: 'Sorted starts & ends sweep',
      complexity: 'Time O(n log n) · Space O(n)',
      solutions: {
        js: `function minMeetingRooms(intervals) {
  const starts = intervals.map(([s]) => s).sort((a, b) => a - b);
  const ends = intervals.map(([, e]) => e).sort((a, b) => a - b);
  let sIdx = 0, eIdx = 0, rooms = 0, maxRooms = 0;
  while (sIdx < starts.length) {
if (starts[sIdx] < ends[eIdx]) { rooms++; sIdx++; maxRooms = Math.max(maxRooms, rooms); }
else { rooms--; eIdx++; }
  }
  return maxRooms;
}`,
        python: `def minMeetingRooms(intervals: list[list[int]]) -> int:
starts = sorted(i[0] for i in intervals)
ends = sorted(i[1] for i in intervals)
s = e = rooms = max_rooms = 0
while s < len(starts):
    if starts[s] < ends[e]:
        rooms += 1; s += 1
        max_rooms = max(max_rooms, rooms)
    else:
        rooms -= 1; e += 1
return max_rooms`,
        java: `public int minMeetingRooms(int[][] intervals) {
int n = intervals.length;
int[] starts = new int[n], ends = new int[n];
for (int i = 0; i < n; i++) { starts[i] = intervals[i][0]; ends[i] = intervals[i][1]; }
Arrays.sort(starts); Arrays.sort(ends);
int s = 0, e = 0, rooms = 0, maxRooms = 0;
while (s < n) {
    if (starts[s] < ends[e]) { rooms++; s++; maxRooms = Math.max(maxRooms, rooms); }
    else { rooms--; e++; }
}
return maxRooms;
}`,
      },
    },
    {
      number: 73,
      title: 'Merge Intervals',
      difficulty: 'Medium',
      pattern: 'Sort by start + extend',
      complexity: 'Time O(n log n) · Space O(n)',
      solutions: {
        js: `function merge(intervals) {
  const sorted = intervals.map((i) => [...i]).sort((a, b) => a[0] - b[0]);
  const merged = [];
  for (const interval of sorted) {
const last = merged[merged.length - 1];
if (merged.length === 0 || interval[0] > last[1]) merged.push(interval);
else last[1] = Math.max(last[1], interval[1]);
  }
  return merged;
}`,
        python: `def merge(intervals: list[list[int]]) -> list[list[int]]:
intervals.sort(key=lambda x: x[0])
merged = []
for start, end in intervals:
    if not merged or start > merged[-1][1]:
        merged.append([start, end])
    else:
        merged[-1][1] = max(merged[-1][1], end)
return merged`,
        java: `public int[][] merge(int[][] intervals) {
Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
List<int[]> merged = new ArrayList<>();
for (int[] cur : intervals) {
    if (merged.isEmpty() || cur[0] > merged.get(merged.size() - 1)[1]) merged.add(cur);
    else merged.get(merged.size() - 1)[1] = Math.max(merged.get(merged.size() - 1)[1], cur[1]);
}
return merged.toArray(new int[0][]);
}`,
      },
    },
    {
      number: 75,
      title: 'Find Median from Data Stream',
      difficulty: 'Hard',
      pattern: 'Two heaps (min + max)',
      complexity: 'addNum O(log n) · find O(1)',
      solutions: {
        js: `class MedianFinder {
  constructor() {
this.lower = new MinHeap(); // negated max-heap
this.upper = new MinHeap();
  }
  addNum(num) {
if (this.lower.size === 0 || num <= -this.lower.peek()) this.lower.push(-num);
else this.upper.push(num);
if (this.lower.size > this.upper.size + 1) this.upper.push(-this.lower.pop());
else if (this.upper.size > this.lower.size) this.lower.push(-this.upper.pop());
  }
  findMedian() {
if (this.lower.size > this.upper.size) return -this.lower.peek();
return (-this.lower.peek() + this.upper.peek()) / 2;
  }
}`,
        python: `import heapq
class MedianFinder:
def __init__(self):
    self.lower = [] # max-heap (negated)
    self.upper = [] # min-heap
def addNum(self, num: int) -> None:
    if not self.lower or num <= -self.lower[0]: heapq.heappush(self.lower, -num)
    else: heapq.heappush(self.upper, num)
    if len(self.lower) > len(self.upper) + 1:
        heapq.heappush(self.upper, -heapq.heappop(self.lower))
    elif len(self.upper) > len(self.lower):
        heapq.heappush(self.lower, -heapq.heappop(self.upper))
def findMedian(self) -> float:
    if len(self.lower) > len(self.upper): return float(-self.lower[0])
    return (-self.lower[0] + self.upper[0]) / 2`,
        java: `class MedianFinder {
private PriorityQueue<Integer> lower = new PriorityQueue<>(Collections.reverseOrder());
private PriorityQueue<Integer> upper = new PriorityQueue<>();
public void addNum(int num) {
    if (lower.isEmpty() || num <= lower.peek()) lower.offer(num);
    else upper.offer(num);
    if (lower.size() > upper.size() + 1) upper.offer(lower.poll());
    else if (upper.size() > lower.size()) lower.offer(upper.poll());
}
public double findMedian() {
    if (lower.size() > upper.size()) return lower.peek();
    return (lower.peek() + upper.peek()) / 2.0;
}
}`,
      },
    },
  ],
};
