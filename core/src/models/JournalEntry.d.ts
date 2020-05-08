export interface JournalEntry {
  id: string;
  authorId: string;
  challengeId: string;
  body: string;
  topic: string;
  level: number;
  date: firebase.firestore.Timestamp;
}
