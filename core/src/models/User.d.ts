export interface User {
  id: string;
  displayName: string;
  email: string;
  birthdate?: firebase.firestore.Timestamp;
  interest?: string;
  level: number;
}
