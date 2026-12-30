'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  FolderGit2,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  Code2,
  Plus,
  Minus,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  learningSkillGroups,
  type LearningStatus,
  type LearningTopic,
} from '@/features/learnings/data/learnings';

const statusStyles: Record<LearningStatus, string> = {
  Applied: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  Building: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  Exploring: 'bg-accent/15 text-accent border-accent/30',
};

const difficultyStyles: Record<'Easy' | 'Medium' | 'Hard', string> = {
  Easy: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  Medium: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  Hard: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
};

export default function LearningsHub() {
  const [selectedGroupId, setSelectedGroupId] = useState<string>(learningSkillGroups[0].id);
  const activeGroup =
    learningSkillGroups.find((g) => g.id === selectedGroupId) ?? learningSkillGroups[0];

  const [selectedTopicId, setSelectedTopicId] = useState<string>(activeGroup.topics[0].id);
  const activeTopic: LearningTopic =
    activeGroup.topics.find((t) => t.id === selectedTopicId) ?? activeGroup.topics[0];

  const [openProblems, setOpenProblems] = useState<Record<number, boolean>>({});
  const [selectedLang, setSelectedLang] = useState<'js' | 'python' | 'java'>('js');

  const toggleProblem = (num: number) => {
    setOpenProblems((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  const handleSelectGroup = (groupId: string) => {
    setSelectedGroupId(groupId);
    const group = learningSkillGroups.find((g) => g.id === groupId);
    if (group && group.topics.length > 0) {
      setSelectedTopicId(group.topics[0].id);
    }
  };

  return (
    <section className="w-full py-4 sm:py-6 relative">
      <div className="mx-auto flex w-full flex-col px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[210px_250px_1fr] gap-4 lg:gap-5 items-start lg:h-[calc(100dvh-6.5rem)]">
          {/* 1. Main Sidebar: Skillset Categories */}
          <aside className="lg:h-full lg:overflow-y-auto pr-0.5">
            <div className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur-xl p-2.5 flex flex-col gap-1 lg:min-h-full">
              <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground px-2.5 py-1.5">
                Skillset
              </span>
              <div className="flex flex-col gap-1">
                {learningSkillGroups.map((group) => {
                  const isActive = group.id === activeGroup.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => handleSelectGroup(group.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-colors flex items-center justify-between gap-2 ${
                        isActive
                          ? 'bg-accent/15 text-accent border border-accent/40 font-semibold'
                          : 'text-muted-foreground hover:text-foreground hover:bg-secondary/60'
                      }`}
                    >
                      <span className="truncate">{group.skillset}</span>
                      <ChevronRight
                        className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                          isActive ? 'text-accent translate-x-0.5' : 'opacity-50'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* 2. Sub Sidebar: Topics in Selected Category */}
          <aside className="lg:h-full lg:overflow-y-auto pr-0.5">
            <div className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur-xl p-2.5 flex flex-col gap-1.5 lg:min-h-full">
              <div className="flex items-center justify-between px-2.5 py-1.5 border-b border-border/40">
                <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground truncate">
                  {activeGroup.skillset}
                </span>
                <span className="font-mono text-[11px] text-accent">
                  {activeGroup.topics.length}
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                {activeGroup.topics.map((topic, idx) => {
                  const isSelected = topic.id === activeTopic.id;
                  const num = String(idx + 1).padStart(2, '0');

                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => setSelectedTopicId(topic.id)}
                      className={`w-full text-left p-3 rounded-xl border transition-all flex items-start gap-2.5 ${
                        isSelected
                          ? 'bg-accent/15 border-accent/40 text-foreground'
                          : 'bg-background/40 border-border/40 text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                      }`}
                    >
                      <span
                        className={`font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded shrink-0 mt-0.5 ${
                          isSelected
                            ? 'bg-accent/20 text-accent'
                            : 'bg-secondary text-muted-foreground'
                        }`}
                      >
                        {num}
                      </span>
                      <span className="text-sm font-medium leading-snug">{topic.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* 3. Content Panel */}
          <div className="min-w-0 lg:h-full lg:overflow-y-auto pr-0.5">
            <div className="rounded-2xl border border-border/60 bg-card/50 backdrop-blur-xl p-6 sm:p-8 lg:min-h-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeGroup.id}-${activeTopic.id}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-6"
                >
                  {/* Meta Header */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border/50">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="secondary" className="font-mono text-xs">
                        {activeGroup.skillset}
                      </Badge>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-mono border ${
                          statusStyles[activeTopic.status]
                        }`}
                      >
                        {activeTopic.status}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-muted-foreground">
                      Updated {activeTopic.updatedAt}
                    </span>
                  </div>

                  {/* Title & Core Concept */}
                  <div className="flex flex-col gap-3">
                    <h2 className="text-2xl sm:text-3xl font-heading font-bold text-foreground">
                      {activeTopic.title}
                    </h2>
                    <div className="rounded-xl border border-border/60 bg-background/70 p-4">
                      <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                        {activeTopic.summary}
                      </p>
                    </div>
                  </div>

                  {/* Key Takeaways */}
                  <div className="flex flex-col gap-2.5">
                    <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-accent" />
                      How It Works &amp; Takeaways
                    </span>
                    <ul className="flex flex-col gap-2">
                      {activeTopic.takeaways.map((point, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Worked Examples */}
                  {activeTopic.examples && activeTopic.examples.length > 0 && (
                    <div className="flex flex-col gap-2.5">
                      <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                        Worked Examples
                      </span>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {activeTopic.examples.map((ex, eIdx) => (
                          <div
                            key={eIdx}
                            className="rounded-xl border border-border/50 bg-background/60 p-3.5 flex flex-col gap-1"
                          >
                            <span className="font-mono text-xs font-semibold text-accent">
                              {ex.title}
                            </span>
                            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                              {ex.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Problems from Workbook */}
                  {activeTopic.problems && activeTopic.problems.length > 0 && (
                    <div className="flex flex-col gap-3">
                      <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                        <Code2 className="w-3.5 h-3.5 text-accent" />
                        Problems ({activeTopic.problems.length})
                      </span>
                      <div className="flex flex-col gap-2">
                        {activeTopic.problems.map((problem) => {
                          const isOpen = !!openProblems[problem.number];
                          return (
                            <div
                              key={problem.number}
                              className="rounded-xl border border-border/50 bg-background/60 overflow-hidden"
                            >
                              <button
                                type="button"
                                onClick={() => toggleProblem(problem.number)}
                                className="w-full flex items-center justify-between gap-3 p-3.5 text-left hover:bg-secondary/40 transition-colors"
                              >
                                <span className="text-sm font-semibold text-foreground leading-snug">
                                  <span className="font-mono text-xs text-accent mr-2">
                                    Q{problem.number}.
                                  </span>
                                  {problem.title}
                                </span>
                                <div className="flex items-center gap-2.5 shrink-0">
                                  <span
                                    className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${
                                      difficultyStyles[problem.difficulty]
                                    }`}
                                  >
                                    {problem.difficulty}
                                  </span>
                                  <span className="w-6 h-6 rounded-md border border-border/60 bg-card/60 flex items-center justify-center text-muted-foreground">
                                    {isOpen ? (
                                      <Minus className="w-3.5 h-3.5" />
                                    ) : (
                                      <Plus className="w-3.5 h-3.5" />
                                    )}
                                  </span>
                                </div>
                              </button>

                              <AnimatePresence initial={false}>
                                {isOpen && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden"
                                  >
                                    <div className="px-3.5 pb-3.5 pt-2 border-t border-border/40 flex flex-col gap-2.5">
                                      <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] font-mono text-muted-foreground">
                                        <span>Pattern: {problem.pattern}</span>
                                        <span className="opacity-80">{problem.complexity}</span>
                                      </div>
                                      {(problem.interviewTip || problem.realTimeUsage) && (
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                          {problem.interviewTip && (
                                            <div className="rounded-lg border border-border/40 bg-card/50 p-2.5">
                                              <span className="block font-mono text-[10px] uppercase tracking-wider text-accent mb-0.5">
                                                Interview Explanation
                                              </span>
                                              <p className="text-xs text-muted-foreground leading-relaxed">
                                                {problem.interviewTip}
                                              </p>
                                            </div>
                                          )}
                                          {problem.realTimeUsage && (
                                            <div className="rounded-lg border border-border/40 bg-card/50 p-2.5">
                                              <span className="block font-mono text-[10px] uppercase tracking-wider text-emerald-400 mb-0.5">
                                                Real-Time Usage
                                              </span>
                                              <p className="text-xs text-muted-foreground leading-relaxed">
                                                {problem.realTimeUsage}
                                              </p>
                                            </div>
                                          )}
                                        </div>
                                      )}
                                      {(problem.solutions || problem.code) && (
                                        <div className="flex flex-col gap-2">
                                          {problem.solutions && (
                                            <div className="flex items-center gap-1.5">
                                              {(
                                                [
                                                  { id: 'js', label: 'JavaScript' },
                                                  { id: 'python', label: 'Python' },
                                                  { id: 'java', label: 'Java' },
                                                ] as const
                                              ).map((lang) => (
                                                <button
                                                  key={lang.id}
                                                  type="button"
                                                  onClick={() => setSelectedLang(lang.id)}
                                                  className={`px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors border ${
                                                    selectedLang === lang.id
                                                      ? 'bg-accent/20 text-accent border-accent/40 font-semibold'
                                                      : 'bg-card/60 text-muted-foreground border-border/50 hover:text-foreground'
                                                  }`}
                                                >
                                                  {lang.label}
                                                </button>
                                              ))}
                                            </div>
                                          )}
                                          <pre className="rounded-lg border border-border/50 bg-card/80 p-3 overflow-x-auto text-xs font-mono text-foreground/90 leading-relaxed">
                                            <code>
                                              {problem.solutions
                                                ? problem.solutions[selectedLang]
                                                : problem.code}
                                            </code>
                                          </pre>
                                        </div>
                                      )}
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Applied In & Article Links */}
                  {(activeTopic.appliedIn || activeTopic.articleUrl) && (
                    <div className="pt-4 border-t border-border/40 flex flex-wrap items-center gap-2.5">
                      {activeTopic.appliedIn && (
                        <Link
                          href={activeTopic.appliedIn.href}
                          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-secondary/70 hover:bg-secondary text-xs font-mono text-foreground border border-border/60 transition-colors"
                        >
                          <FolderGit2 className="w-3.5 h-3.5 text-accent" />
                          Applied in: {activeTopic.appliedIn.name}
                        </Link>
                      )}
                      {activeTopic.articleUrl && (
                        <a
                          href={activeTopic.articleUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-accent/10 hover:bg-accent/20 text-xs font-mono text-accent border border-accent/30 transition-colors"
                        >
                          Read Article
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
