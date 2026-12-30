import type { LearningTopic } from '../types';

export const arraysHashingTopic: LearningTopic = {
  id: 'dsa-arrays-hashing',
  title: 'Arrays, Hash Maps & Two Pointers',
  status: 'Applied',
  updatedAt: 'Dec 2026',
  summary:
    'O(1) lookup with Set/Map, prefix/suffix products, and converging two-pointer scans on sorted arrays.',
  takeaways: [
    'Use Set for O(1) duplicate detection (Contains Duplicate) and sequence-start checks (Longest Consecutive Sequence).',
    'Store complement indices in a Map before inserting the current element (Two Sum, Subarray Sum Equals K).',
    'Use two pointers on sorted arrays to achieve O(1) extra space (Two Sum II, 3Sum).',
    'Avoid unshift/shift in hot loops; push/pop at the end for O(1) amortized operations.',
  ],
  problems: [
    {
      number: 1,
      title: 'Contains Duplicate',
      difficulty: 'Easy',
      pattern: 'Set membership',
      complexity: 'Time O(n) · Space O(n)',
      solutions: {
        js: `function containsDuplicate(nums) {
  const seen = new Set();
  for (const value of nums) {
if (seen.has(value)) return true;
seen.add(value);
  }
  return false;
}`,
        python: `def containsDuplicate(nums: list[int]) -> bool:
seen = set()
for value in nums:
    if value in seen:
        return True
    seen.add(value)
return False`,
        java: `public boolean containsDuplicate(int[] nums) {
Set<Integer> seen = new HashSet<>();
for (int value : nums) {
    if (!seen.add(value)) return true;
}
return false;
}`,
      },
    },
    {
      number: 3,
      title: 'Two Sum',
      difficulty: 'Easy',
      pattern: 'Complement lookup in Map',
      complexity: 'Time O(n) · Space O(n)',
      solutions: {
        js: `function twoSum(nums, target) {
  const indexByValue = new Map();
  for (let i = 0; i < nums.length; i++) {
const complement = target - nums[i];
if (indexByValue.has(complement)) return [indexByValue.get(complement), i];
indexByValue.set(nums[i], i);
  }
  return [];
}`,
        python: `def twoSum(nums: list[int], target: int) -> list[int]:
index_by_value = {}
for i, num in enumerate(nums):
    complement = target - num
    if complement in index_by_value:
        return [index_by_value[complement], i]
    index_by_value[num] = i
return []`,
        java: `public int[] twoSum(int[] nums, int target) {
Map<Integer, Integer> indexByValue = new HashMap<>();
for (int i = 0; i < nums.length; i++) {
    int complement = target - nums[i];
    if (indexByValue.containsKey(complement)) {
        return new int[] { indexByValue.get(complement), i };
    }
    indexByValue.put(nums[i], i);
}
return new int[0];
}`,
      },
    },
    {
      number: 5,
      title: 'Top K Frequent Elements',
      difficulty: 'Medium',
      pattern: 'Frequency Map + Bucket sort',
      complexity: 'Time O(n) · Space O(n)',
      solutions: {
        js: `function topKFrequent(nums, k) {
  const freq = new Map();
  for (const v of nums) freq.set(v, (freq.get(v) || 0) + 1);
  const buckets = Array.from({ length: nums.length + 1 }, () => []);
  for (const [v, c] of freq) buckets[c].push(v);
  const res = [];
  for (let c = buckets.length - 1; c >= 0 && res.length < k; c--) {
for (const v of buckets[c]) {
  res.push(v);
  if (res.length === k) break;
}
  }
  return res;
}`,
        python: `def topKFrequent(nums: list[int], k: int) -> list[int]:
freq = {}
for v in nums:
    freq[v] = freq.get(v, 0) + 1
buckets = [[] for _ in range(len(nums) + 1)]
for v, c in freq.items():
    buckets[c].append(v)
res = []
for c in range(len(buckets) - 1, 0, -1):
    for v in buckets[c]:
        res.append(v)
        if len(res) == k:
            return res
return res`,
        java: `public int[] topKFrequent(int[] nums, int k) {
Map<Integer, Integer> freq = new HashMap<>();
for (int v : nums) freq.put(v, freq.getOrDefault(v, 0) + 1);
List<Integer>[] buckets = new List[nums.length + 1];
for (int i = 0; i < buckets.length; i++) buckets[i] = new ArrayList<>();
for (var e : freq.entrySet()) buckets[e.getValue()].add(e.getKey());
int[] res = new int[k];
int idx = 0;
for (int c = buckets.length - 1; c >= 0 && idx < k; c--) {
    for (int v : buckets[c]) {
        res[idx++] = v;
        if (idx == k) break;
    }
}
return res;
}`,
      },
    },
    {
      number: 6,
      title: 'Product of Array Except Self',
      difficulty: 'Medium',
      pattern: 'Prefix & suffix products',
      complexity: 'Time O(n) · Space O(1)',
      solutions: {
        js: `function productExceptSelf(nums) {
  const answer = new Array(nums.length).fill(1);
  let left = 1;
  for (let i = 0; i < nums.length; i++) {
answer[i] = left;
left *= nums[i];
  }
  let right = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
answer[i] *= right;
right *= nums[i];
  }
  return answer;
}`,
        python: `def productExceptSelf(nums: list[int]) -> list[int]:
ans = [1] * len(nums)
left = 1
for i in range(len(nums)):
    ans[i] = left
    left *= nums[i]
right = 1
for i in range(len(nums) - 1, -1, -1):
    ans[i] *= right
    right *= nums[i]
return ans`,
        java: `public int[] productExceptSelf(int[] nums) {
int[] ans = new int[nums.length];
int left = 1;
for (int i = 0; i < nums.length; i++) {
    ans[i] = left;
    left *= nums[i];
}
int right = 1;
for (int i = nums.length - 1; i >= 0; i--) {
    ans[i] *= right;
    right *= nums[i];
}
return ans;
}`,
      },
    },
    {
      number: 8,
      title: 'Longest Consecutive Sequence',
      difficulty: 'Medium',
      pattern: 'Set + sequence-start check',
      complexity: 'Time O(n) · Space O(n)',
      solutions: {
        js: `function longestConsecutive(nums) {
  const values = new Set(nums);
  let longest = 0;
  for (const value of values) {
if (values.has(value - 1)) continue;
let length = 1;
while (values.has(value + length)) length++;
longest = Math.max(longest, length);
  }
  return longest;
}`,
        python: `def longestConsecutive(nums: list[int]) -> int:
values = set(nums)
longest = 0
for v in values:
    if v - 1 not in values:
        length = 1
        while v + length in values:
            length += 1
        longest = max(longest, length)
return longest`,
        java: `public int longestConsecutive(int[] nums) {
Set<Integer> values = new HashSet<>();
for (int n : nums) values.add(n);
int longest = 0;
for (int v : values) {
    if (!values.contains(v - 1)) {
        int len = 1;
        while (values.contains(v + len)) len++;
        longest = Math.max(longest, len);
    }
}
return longest;
}`,
      },
    },
    {
      number: 10,
      title: 'Two Sum II – Input Array Is Sorted',
      difficulty: 'Medium',
      pattern: 'Converging two pointers',
      complexity: 'Time O(n) · Space O(1)',
      solutions: {
        js: `function twoSumSorted(numbers, target) {
  let left = 0, right = numbers.length - 1;
  while (left < right) {
const sum = numbers[left] + numbers[right];
if (sum === target) return [left + 1, right + 1];
if (sum < target) left++;
else right--;
  }
  return [];
}`,
        python: `def twoSum(numbers: list[int], target: int) -> list[int]:
left, right = 0, len(numbers) - 1
while left < right:
    s = numbers[left] + numbers[right]
    if s == target:
        return [left + 1, right + 1]
    if s < target:
        left += 1
    else:
        right -= 1
return []`,
        java: `public int[] twoSum(int[] numbers, int target) {
int left = 0, right = numbers.length - 1;
while (left < right) {
    int sum = numbers[left] + numbers[right];
    if (sum == target) return new int[] { left + 1, right + 1 };
    if (sum < target) left++;
    else right--;
}
return new int[0];
}`,
      },
    },
    {
      number: 11,
      title: '3Sum',
      difficulty: 'Medium',
      pattern: 'Sort + two pointers',
      complexity: 'Time O(n²) · Space O(log n)',
      solutions: {
        js: `function threeSum(nums) {
  const sorted = [...nums].sort((a, b) => a - b);
  const triplets = [];
  for (let i = 0; i < sorted.length - 2; i++) {
if (i > 0 && sorted[i] === sorted[i - 1]) continue;
let left = i + 1, right = sorted.length - 1;
while (left < right) {
  const sum = sorted[i] + sorted[left] + sorted[right];
  if (sum < 0) left++;
  else if (sum > 0) right--;
  else {
    triplets.push([sorted[i], sorted[left++], sorted[right--]]);
    while (left < right && sorted[left] === sorted[left - 1]) left++;
    while (left < right && sorted[right] === sorted[right + 1]) right--;
  }
}
  }
  return triplets;
}`,
        python: `def threeSum(nums: list[int]) -> list[list[int]]:
nums.sort()
res = []
for i in range(len(nums) - 2):
    if i > 0 and nums[i] == nums[i - 1]:
        continue
    l, r = i + 1, len(nums) - 1
    while l < r:
        s = nums[i] + nums[l] + nums[r]
        if s < 0:
            l += 1
        elif s > 0:
            r -= 1
        else:
            res.append([nums[i], nums[l], nums[r]])
            l += 1
            r -= 1
            while l < r and nums[l] == nums[l - 1]:
                l += 1
            while l < r and nums[r] == nums[r + 1]:
                r -= 1
return res`,
        java: `public List<List<Integer>> threeSum(int[] nums) {
Arrays.sort(nums);
List<List<Integer>> res = new ArrayList<>();
for (int i = 0; i < nums.length - 2; i++) {
    if (i > 0 && nums[i] == nums[i - 1]) continue;
    int l = i + 1, r = nums.length - 1;
    while (l < r) {
        int sum = nums[i] + nums[l] + nums[r];
        if (sum < 0) l++;
        else if (sum > 0) r--;
        else {
            res.add(Arrays.asList(nums[i], nums[l++], nums[r--]));
            while (l < r && nums[l] == nums[l - 1]) l++;
            while (l < r && nums[r] == nums[r + 1]) r--;
        }
    }
}
return res;
}`,
      },
    },
    {
      number: 12,
      title: 'Best Time to Buy and Sell Stock',
      difficulty: 'Easy',
      pattern: 'Track min so far',
      complexity: 'Time O(n) · Space O(1)',
      solutions: {
        js: `function maxProfit(prices) {
  let minPrice = Infinity, bestProfit = 0;
  for (const price of prices) {
minPrice = Math.min(minPrice, price);
bestProfit = Math.max(bestProfit, price - minPrice);
  }
  return bestProfit;
}`,
        python: `def maxProfit(prices: list[int]) -> int:
min_price = float('inf')
best = 0
for price in prices:
    min_price = min(min_price, price)
    best = max(best, price - min_price)
return best`,
        java: `public int maxProfit(int[] prices) {
int minPrice = Integer.MAX_VALUE, best = 0;
for (int price : prices) {
    minPrice = Math.min(minPrice, price);
    best = Math.max(best, price - minPrice);
}
return best;
}`,
      },
    },
    {
      number: 71,
      title: 'Subarray Sum Equals K',
      difficulty: 'Medium',
      pattern: 'Prefix sum frequency Map',
      complexity: 'Time O(n) · Space O(n)',
      solutions: {
        js: `function subarraySum(nums, k) {
  const prefixCounts = new Map([[0, 1]]);
  let runningSum = 0, count = 0;
  for (const value of nums) {
runningSum += value;
count += prefixCounts.get(runningSum - k) || 0;
prefixCounts.set(runningSum, (prefixCounts.get(runningSum) || 0) + 1);
  }
  return count;
}`,
        python: `def subarraySum(nums: list[int], k: int) -> int:
prefix_counts = {0: 1}
running = count = 0
for v in nums:
    running += v
    count += prefix_counts.get(running - k, 0)
    prefix_counts[running] = prefix_counts.get(running, 0) + 1
return count`,
        java: `public int subarraySum(int[] nums, int k) {
Map<Integer, Integer> prefix = new HashMap<>();
prefix.put(0, 1);
int running = 0, count = 0;
for (int v : nums) {
    running += v;
    count += prefix.getOrDefault(running - k, 0);
    prefix.put(running, prefix.getOrDefault(running, 0) + 1);
}
return count;
}`,
      },
    },
  ],
  appliedIn: { name: 'Engineering Lab', href: '/engineer' },
};
