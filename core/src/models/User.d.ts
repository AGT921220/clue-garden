export interface User {
  id: string;
  displayName: string;
  email: string;
  gender: string;
  birthdate?: firebase.firestore.Timestamp;
  interest?: string;
  country: string;
  zipCode: string;
}
