import * as admin from 'firebase-admin';
import { User } from '../types/User';

export const getPushTokensForCurrentBatch = async () =>
  (await admin.firestore()
    .collection('users')
    .where('batch', '==', new Date().getUTCHours())
    .get())
    .docs
    .map(doc => doc.data() as User)
    .filter(user => !!user.token && !user.active)
    .map(user => user.token as string);
