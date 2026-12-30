import type { Metadata } from 'next';
import LearningsHub from '@/features/learnings/components/LearningsHub';

export const metadata: Metadata = {
  title: 'Learnings | Dasari Sriharikrishna',
  description:
    'Engineering learnings, system design notes, and architecture takeaways applied across production projects.',
  alternates: {
    canonical: '/learnings',
  },
};

export default function LearningsPage() {
  return (
    <div className="pt-16 sm:pt-20 pb-12 flex flex-col">
      <LearningsHub />
    </div>
  );
}
