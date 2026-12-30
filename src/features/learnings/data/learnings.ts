import type { LearningSkillGroup } from './types';
import { dsaSkillGroup } from './dsa';
import { systemDesignSkillGroup } from './systemDesign';
import { frontendSkillGroups } from './frontend';
import { backendSkillGroups } from './backend';
import { devopsSkillGroups } from './devops';

export type {
  LearningStatus,
  LearningProblem,
  LearningTopic,
  LearningSkillGroup,
} from './types';

export const learningSkillGroups: LearningSkillGroup[] = [
  systemDesignSkillGroup,
  dsaSkillGroup,
  ...frontendSkillGroups,
  ...backendSkillGroups,
  ...devopsSkillGroups,
];
