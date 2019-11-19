import Expo from 'expo-server-sdk';
import * as admin from 'firebase-admin';
import * as functions from 'firebase-functions';

import { Challenge } from './types/Challenge';
import { isLinkedProperly, isOverlapping } from './utils/challengeValidation';
import { generateForTopic, topics } from './utils/fakeChallengeGenerator';
import { getPushTokensForCurrentBatch } from './utils/getPushTokensForCurrentBatch';

admin.initializeApp();

export const validateChallenge = functions.firestore
  .document('challenges/{id}')
  .onCreate(async snap => {
    const challenge = snap.data();

    if (!Challenge.is(challenge)) {
      console.warn(`deleted challenge ${snap.id} because it did not pass schema validation`);
      await snap.ref.delete();
      return;
    }

    const overlapping = await isOverlapping(snap);

    if (overlapping) {
      console.warn(`deleted challenge ${snap.id} because it was overlapping`);
      await snap.ref.delete();
      return;
    }

    if (challenge.previous) {
      const linkedProperly = await isLinkedProperly(snap);

      if (!linkedProperly) {
        console.warn(`deleted challenge ${snap.id} because it was not linked properly`);
        await snap.ref.delete();
        return;
      }
    } else {
      await snap.ref.update({
        previous: '',
      });
    }
  });

export const generateFakeChallenges = functions.https
  .onRequest(async (_, res) => {
    const challenges = topics
      .map(topic => generateForTopic(topic))
      .reduce((acum, cur) => [...acum, ...cur], []);

    await Promise.all(challenges.map(({ id, ...chl }) => admin.firestore()
      .collection('challenges')
      .doc(id)
      .set(chl)),
    );

    res.sendStatus(200);
  });

export const sendNotificationsBatch = functions.https
  .onRequest(async (_, res) => {
    const expo = new Expo();

    const tokens = await getPushTokensForCurrentBatch();
    const messageChunks = expo.chunkPushNotifications(tokens.map(to => ({
      to,
      body: 'Good morning! Ready to choose your challenge for today?',
    })));

    await Promise.all(
      messageChunks.map(chunk => expo.sendPushNotificationsAsync(chunk)),
    );

    res.sendStatus(200);
  });
