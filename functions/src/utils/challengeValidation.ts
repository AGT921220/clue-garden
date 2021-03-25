import * as admin from 'firebase-admin';
import * as t from 'io-ts';

import { Challenge } from '../types/Challenge';

export const isOverlapping = async (snap: FirebaseFirestore.DocumentSnapshot) => {
  const challenge = snap.data() as t.TypeOf<typeof Challenge>;

  const overlaps = await admin.firestore()
    .collection('challenges')
    .where('previous', '==', challenge.previous || '')
    .where('level', '==', challenge.level)
    .where('topic', '==', challenge.topic)
    .get();

  return overlaps.docs
    .filter(doc => doc.id !== snap.id)
    .length > 0;
};

export const isLinkedProperly = async (snap: FirebaseFirestore.DocumentSnapshot) => {
  const challenge = snap.data() as t.TypeOf<typeof Challenge>;

  const previousSnap = await admin.firestore()
    .collection('challenges')
    .doc(challenge.previous!)
    .get();

  if (!previousSnap.exists) {
    return false;
  }

  const previous = previousSnap.data() as t.TypeOf<typeof Challenge>;
  return previous.level === challenge.level && previous.topic === challenge.topic;
};
