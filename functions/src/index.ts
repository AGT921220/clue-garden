import Expo from 'expo-server-sdk';
import * as admin from 'firebase-admin';
import * as functions from 'firebase-functions';
import { createTransport } from 'nodemailer';

import { environment as env } from './environment';
import { Challenge } from './types/Challenge';
import { ContactPayload } from './types/ContactPayload';
import { isLinkedProperly, isOverlapping } from './utils/challengeValidation';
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

export const sendNotificationsBatch = functions.https
  .onRequest(async (_, res) => {
    const expo = new Expo();

    const tokens = await getPushTokensForCurrentBatch();
    const messageChunks = expo.chunkPushNotifications(tokens.map(to => ({
      to,
      body: 'Time to complete your daily challenge. What will it be today?',
    })));

    await Promise.all(
      messageChunks.map(chunk => expo.sendPushNotificationsAsync(chunk)),
    );

    res.sendStatus(200);
  });

export const contact = functions.https
  .onCall(async (data, ctx) => {
    if (!ctx.auth) {
      throw new functions.https.HttpsError(
        'unauthenticated',
        'You must be authenticated to send us an email',
      );
    }

    if (!ContactPayload.is(data)) {
      throw new functions.https.HttpsError(
        'failed-precondition',
        'The shape of the data is wrong',
      );
    }

    try {
      const transporter = createTransport({
        ...env.mailConfig,
      }, {
        from: data.sender,
        to: 'contact@cluegarden.com',
      });
      await transporter.sendMail({ text: data.body });
    } catch (e) {
      throw new functions.https.HttpsError('internal', 'An error has occurred');
    }

    return 'OK';
  });
