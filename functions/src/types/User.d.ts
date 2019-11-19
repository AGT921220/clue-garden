import { firestore } from "firebase-admin";

type Map<T> = { [key: string]: T };
type Progress = {
  completedCount: number;
  lastCompletedChallengeId: string;
};

export interface User {
  birthdate?: firestore.Timestamp;
  interest?: string;
  level: number;
  active?: string;
  progress: Map<Progress>;
  token?: string;
  batch?: number;
}
