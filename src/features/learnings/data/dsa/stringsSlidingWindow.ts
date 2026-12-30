import type { LearningTopic } from '../types';

export const stringsSlidingWindowTopic: LearningTopic = {
  id: 'dsa-strings-sliding-window',
  title: 'Strings & Sliding Window',
  status: 'Applied',
  updatedAt: 'Dec 2026',
  summary:
    'Frequency counting with Map, length-prefixed encoding, and dynamic sliding windows for substrings.',
  takeaways: [
    'Strings are immutable in JS — collect parts in an array and join once instead of += in loops.',
    'Track last-seen indices or missing character counts to shrink windows in O(n) (Longest Substring, Minimum Window Substring).',
    'Use length-prefixed encoding (e.g. "4#code") so delimiters inside strings never break decoding.',
  ],
  problems: [
    {
      number: 2,
      title: 'Valid Anagram',
      difficulty: 'Easy',
      pattern: 'Frequency Map',
      complexity: 'Time O(n) · Space O(k)',
      solutions: {
        js: `function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const counts = new Map();
  for (const ch of s) counts.set(ch, (counts.get(ch) || 0) + 1);
  for (const ch of t) {
const rem = counts.get(ch);
if (!rem) return false;
if (rem === 1) counts.delete(ch);
else counts.set(ch, rem - 1);
  }
  return counts.size === 0;
}`,
        python: `def isAnagram(s: str, t: str) -> bool:
if len(s) != len(t):
    return False
counts = {}
for ch in s:
    counts[ch] = counts.get(ch, 0) + 1
for ch in t:
    if counts.get(ch, 0) == 0:
        return False
    counts[ch] -= 1
return True`,
        java: `public boolean isAnagram(String s, String t) {
if (s.length() != t.length()) return false;
int[] counts = new int[26];
for (int i = 0; i < s.length(); i++) {
    counts[s.charAt(i) - 'a']++;
    counts[t.charAt(i) - 'a']--;
}
for (int c : counts) if (c != 0) return false;
return true;
}`,
      },
    },
    {
      number: 4,
      title: 'Group Anagrams',
      difficulty: 'Medium',
      pattern: 'Canonical sorted key',
      complexity: 'Time O(n·k log k) · Space O(n·k)',
      solutions: {
        js: `function groupAnagrams(strs) {
  const groups = new Map();
  for (const word of strs) {
const key = [...word].sort().join('');
if (!groups.has(key)) groups.set(key, []);
groups.get(key).push(word);
  }
  return [...groups.values()];
}`,
        python: `def groupAnagrams(strs: list[str]) -> list[list[str]]:
groups = {}
for word in strs:
    key = ''.join(sorted(word))
    groups.setdefault(key, []).append(word)
return list(groups.values())`,
        java: `public List<List<String>> groupAnagrams(String[] strs) {
Map<String, List<String>> groups = new HashMap<>();
for (String word : strs) {
    char[] chars = word.toCharArray();
    Arrays.sort(chars);
    String key = new String(chars);
    groups.computeIfAbsent(key, k -> new ArrayList<>()).add(word);
}
return new ArrayList<>(groups.values());
}`,
      },
    },
    {
      number: 7,
      title: 'Encode and Decode Strings',
      difficulty: 'Medium',
      pattern: 'Length-prefixed encoding',
      complexity: 'Time O(N) · Space O(N)',
      solutions: {
        js: `function encode(strs) {
  return strs.map((s) => s.length + '#' + s).join('');
}
function decode(str) {
  const res = [];
  let i = 0;
  while (i < str.length) {
const hash = str.indexOf('#', i);
const len = Number(str.slice(i, hash));
res.push(str.slice(hash + 1, hash + 1 + len));
i = hash + 1 + len;
  }
  return res;
}`,
        python: `def encode(strs: list[str]) -> str:
return ''.join(f"{len(s)}#{s}" for s in strs)

def decode(s: str) -> list[str]:
res, i = [], 0
while i < len(s):
    j = s.index('#', i)
    length = int(s[i:j])
    res.append(s[j + 1 : j + 1 + length])
    i = j + 1 + length
return res`,
        java: `public String encode(List<String> strs) {
StringBuilder sb = new StringBuilder();
for (String s : strs) sb.append(s.length()).append('#').append(s);
return sb.toString();
}
public List<String> decode(String s) {
List<String> res = new ArrayList<>();
int i = 0;
while (i < s.length()) {
    int j = s.indexOf('#', i);
    int len = Integer.parseInt(s.substring(i, j));
    res.add(s.substring(j + 1, j + 1 + len));
    i = j + 1 + len;
}
return res;
}`,
      },
    },
    {
      number: 9,
      title: 'Valid Palindrome',
      difficulty: 'Easy',
      pattern: 'Two pointers',
      complexity: 'Time O(n) · Space O(1)',
      solutions: {
        js: `function isPalindrome(s) {
  const isAlnum = (ch) => /[a-z0-9]/i.test(ch);
  let l = 0, r = s.length - 1;
  while (l < r) {
while (l < r && !isAlnum(s[l])) l++;
while (l < r && !isAlnum(s[r])) r--;
if (s[l++].toLowerCase() !== s[r--].toLowerCase()) return false;
  }
  return true;
}`,
        python: `def isPalindrome(s: str) -> bool:
l, r = 0, len(s) - 1
while l < r:
    while l < r and not s[l].isalnum():
        l += 1
    while l < r and not s[r].isalnum():
        r -= 1
    if s[l].lower() != s[r].lower():
        return False
    l += 1
    r -= 1
return True`,
        java: `public boolean isPalindrome(String s) {
int l = 0, r = s.length() - 1;
while (l < r) {
    while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;
    while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;
    if (Character.toLowerCase(s.charAt(l++)) != Character.toLowerCase(s.charAt(r--))) {
        return false;
    }
}
return true;
}`,
      },
    },
    {
      number: 13,
      title: 'Longest Substring Without Repeating Characters',
      difficulty: 'Medium',
      pattern: 'Sliding window + lastSeen',
      complexity: 'Time O(n) · Space O(k)',
      solutions: {
        js: `function lengthOfLongestSubstring(s) {
  const lastSeen = new Map();
  let left = 0, longest = 0;
  for (let right = 0; right < s.length; right++) {
const ch = s[right];
if (lastSeen.has(ch) && lastSeen.get(ch) >= left) {
  left = lastSeen.get(ch) + 1;
}
lastSeen.set(ch, right);
longest = Math.max(longest, right - left + 1);
  }
  return longest;
}`,
        python: `def lengthOfLongestSubstring(s: str) -> int:
last_seen = {}
left = longest = 0
for right, ch in enumerate(s):
    if ch in last_seen and last_seen[ch] >= left:
        left = last_seen[ch] + 1
    last_seen[ch] = right
    longest = max(longest, right - left + 1)
return longest`,
        java: `public int lengthOfLongestSubstring(String s) {
Map<Character, Integer> lastSeen = new HashMap<>();
int left = 0, longest = 0;
for (int right = 0; right < s.length(); right++) {
    char ch = s.charAt(right);
    if (lastSeen.containsKey(ch) && lastSeen.get(ch) >= left) {
        left = lastSeen.get(ch) + 1;
    }
    lastSeen.put(ch, right);
    longest = Math.max(longest, right - left + 1);
}
return longest;
}`,
      },
    },
    {
      number: 14,
      title: 'Longest Repeating Character Replacement',
      difficulty: 'Medium',
      pattern: 'Sliding window + maxCount',
      complexity: 'Time O(n) · Space O(1)',
      solutions: {
        js: `function characterReplacement(s, k) {
  const counts = new Map();
  let left = 0, maxCount = 0, longest = 0;
  for (let right = 0; right < s.length; right++) {
const ch = s[right];
counts.set(ch, (counts.get(ch) || 0) + 1);
maxCount = Math.max(maxCount, counts.get(ch));
while (right - left + 1 - maxCount > k) {
  counts.set(s[left], counts.get(s[left]) - 1);
  left++;
}
longest = Math.max(longest, right - left + 1);
  }
  return longest;
}`,
        python: `def characterReplacement(s: str, k: int) -> int:
counts = {}
left = max_count = longest = 0
for right, ch in enumerate(s):
    counts[ch] = counts.get(ch, 0) + 1
    max_count = max(max_count, counts[ch])
    while right - left + 1 - max_count > k:
        counts[s[left]] -= 1
        left += 1
    longest = max(longest, right - left + 1)
return longest`,
        java: `public int characterReplacement(String s, int k) {
int[] counts = new int[26];
int left = 0, maxCount = 0, longest = 0;
for (int right = 0; right < s.length(); right++) {
    maxCount = Math.max(maxCount, ++counts[s.charAt(right) - 'A']);
    while (right - left + 1 - maxCount > k) {
        counts[s.charAt(left++) - 'A']--;
    }
    longest = Math.max(longest, right - left + 1);
}
return longest;
}`,
      },
    },
    {
      number: 15,
      title: 'Minimum Window Substring',
      difficulty: 'Hard',
      pattern: 'Sliding window + missing count',
      complexity: 'Time O(n + m) · Space O(m + k)',
      solutions: {
        js: `function minWindow(s, t) {
  if (!t.length || t.length > s.length) return '';
  const needed = new Map();
  for (const ch of t) needed.set(ch, (needed.get(ch) || 0) + 1);
  let missing = t.length, left = 0, bestStart = 0, bestLen = Infinity;
  for (let right = 0; right < s.length; right++) {
const ch = s[right];
if (needed.has(ch)) {
  if (needed.get(ch) > 0) missing--;
  needed.set(ch, needed.get(ch) - 1);
}
while (missing === 0) {
  if (right - left + 1 < bestLen) { bestLen = right - left + 1; bestStart = left; }
  const out = s[left++];
  if (needed.has(out)) {
    needed.set(out, needed.get(out) + 1);
    if (needed.get(out) > 0) missing++;
  }
}
  }
  return bestLen === Infinity ? '' : s.slice(bestStart, bestStart + bestLen);
}`,
        python: `def minWindow(s: str, t: str) -> str:
if not t or len(t) > len(s):
    return ""
needed = {}
for ch in t:
    needed[ch] = needed.get(ch, 0) + 1
missing, left, best_start, best_len = len(t), 0, 0, float('inf')
for right, ch in enumerate(s):
    if ch in needed:
        if needed[ch] > 0:
            missing -= 1
        needed[ch] -= 1
    while missing == 0:
        if right - left + 1 < best_len:
            best_len = right - left + 1
            best_start = left
        out = s[left]
        left += 1
        if out in needed:
            needed[out] += 1
            if needed[out] > 0:
                missing += 1
return "" if best_len == float('inf') else s[best_start : best_start + best_len]`,
        java: `public String minWindow(String s, String t) {
if (t.isEmpty() || t.length() > s.length()) return "";
Map<Character, Integer> needed = new HashMap<>();
for (char ch : t.toCharArray()) needed.put(ch, needed.getOrDefault(ch, 0) + 1);
int missing = t.length(), left = 0, bestStart = 0, bestLen = Integer.MAX_VALUE;
for (int right = 0; right < s.length(); right++) {
    char ch = s.charAt(right);
    if (needed.containsKey(ch)) {
        if (needed.get(ch) > 0) missing--;
        needed.put(ch, needed.get(ch) - 1);
    }
    while (missing == 0) {
        if (right - left + 1 < bestLen) { bestLen = right - left + 1; bestStart = left; }
        char out = s.charAt(left++);
        if (needed.containsKey(out)) {
            needed.put(out, needed.get(out) + 1);
            if (needed.get(out) > 0) missing++;
        }
    }
}
return bestLen == Integer.MAX_VALUE ? "" : s.substring(bestStart, bestStart + bestLen);
}`,
      },
    },
    {
      number: 58,
      title: 'Longest Palindromic Substring',
      difficulty: 'Medium',
      pattern: 'Expand around center',
      complexity: 'Time O(n²) · Space O(1)',
      solutions: {
        js: `function longestPalindrome(s) {
  let bestStart = 0, bestLength = 0;
  function expand(left, right) {
while (left >= 0 && right < s.length && s[left] === s[right]) { left--; right++; }
const length = right - left - 1;
if (length > bestLength) { bestLength = length; bestStart = left + 1; }
  }
  for (let i = 0; i < s.length; i++) { expand(i, i); expand(i, i + 1); }
  return s.slice(bestStart, bestStart + bestLength);
}`,
        python: `def longestPalindrome(s: str) -> str:
best_start = best_len = 0
def expand(l: int, r: int) -> None:
    nonlocal best_start, best_len
    while l >= 0 and r < len(s) and s[l] == s[r]:
        l -= 1
        r += 1
    if r - l - 1 > best_len:
        best_len = r - l - 1
        best_start = l + 1
for i in range(len(s)):
    expand(i, i)
    expand(i, i + 1)
return s[best_start : best_start + best_len]`,
        java: `public String longestPalindrome(String s) {
int bestStart = 0, bestLen = 0;
for (int i = 0; i < s.length(); i++) {
    for (int[] pair : new int[][]{{i, i}, {i, i + 1}}) {
        int l = pair[0], r = pair[1];
        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { l--; r++; }
        if (r - l - 1 > bestLen) { bestLen = r - l - 1; bestStart = l + 1; }
    }
}
return s.substring(bestStart, bestStart + bestLen);
}`,
      },
    },
  ],
};
