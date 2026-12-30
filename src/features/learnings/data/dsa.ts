import type { LearningSkillGroup } from './types';
import { arraysHashingTopic } from './dsa/arraysHashing';
import { stringsSlidingWindowTopic } from './dsa/stringsSlidingWindow';
import { stacksQueuesTopic } from './dsa/stacksQueues';
import { linkedListsTopic } from './dsa/linkedLists';
import { treesBstTopic } from './dsa/treesBst';
import { graphsUnionFindTopic } from './dsa/graphsUnionFind';
import { backtrackingDpTopic } from './dsa/backtrackingDp';
import { binarySearchIntervalsHeapsTopic } from './dsa/binarySearchIntervalsHeaps';

export const dsaSkillGroup: LearningSkillGroup = {
  id: 'dsa',
  skillset: 'DSA',
  topics: [
    arraysHashingTopic,
    stringsSlidingWindowTopic,
    stacksQueuesTopic,
    linkedListsTopic,
    treesBstTopic,
    graphsUnionFindTopic,
    backtrackingDpTopic,
    binarySearchIntervalsHeapsTopic,
  ],
};
