import type { LearningSkillGroup } from './types';
import { foundationsTopics } from './systemDesign/foundations';
import { webInfrastructureTopics } from './systemDesign/webInfrastructure';
import { apisCommunicationTopics } from './systemDesign/apisCommunication';
import { databasesScalingTopics } from './systemDesign/databasesScaling';
import { distributedSystemsTopics } from './systemDesign/distributedSystems';
import { architectureTopics } from './systemDesign/architecture';
import { securityTopics } from './systemDesign/security';
import { workedDesignsTopics } from './systemDesign/workedDesigns';

export const systemDesignSkillGroup: LearningSkillGroup = {
  id: 'system-design',
  skillset: 'System Design',
  topics: [
    ...foundationsTopics,
    ...webInfrastructureTopics,
    ...apisCommunicationTopics,
    ...databasesScalingTopics,
    ...distributedSystemsTopics,
    ...architectureTopics,
    ...securityTopics,
    ...workedDesignsTopics,
  ],
};
