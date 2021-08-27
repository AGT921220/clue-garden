export interface User {
  id: string;
  displayName: string;
  email: string;
  gender: string;
  birthdate?: firebase.firestore.Timestamp;
  lastCompletedChallengeDate?: firebase.firestore.Timestamp;
  country: string;
  zipCode: string;
  completedTutorial: boolean;
  providerId: string;
  allLevelsCompleted: boolean;
  journalEntriesCount: number;
  withPlan?: boolean;  
  withTrial?: boolean;
}