export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  birthdate: Date;
  interest?: string;
  level: number;
  lastCompletedChallenges: { [key: string]: string };
  progress: { [key: string]: number };
}
