export interface Progress {
  completedCount: number;
  lastCompletedChallengeId?: string;
}

export interface ProgressList {
  [key: string]: Progress;
}
