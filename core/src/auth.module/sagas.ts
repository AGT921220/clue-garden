import * as firebase from 'firebase';
import pickBy from 'lodash/pickBy';
import { SagaIterator } from 'redux-saga';
import ReduxSagaFirebase from 'redux-saga-firebase';
import '@firebase/firestore' // 👈 Don't forget this!
import { call, cancel, delay, fork, getContext, put, race, select, take , takeEvery} from 'redux-saga/effects';

import { Creators as ChallengesCreators, selectors as challengesSelectors } from '../challenges.module';
import { AppError, Creators as ErrorCreators } from '../error.module';
import { Creators as LevelCreators, Types as LevelTypes, selectors as levelSelectors } from '../level.module';
import { Creators as LoadingCreators } from '../loading.module';
import { User } from '../models/User';
import { Creators as NotificationsCreators, Types as NotificationsTypes } from '../notifications.module';
import { Creators as ProgressCreators } from '../progress.module';
import { selectors as progressSelectors } from '../progress.module';
import { Creators as RoutingCreators } from '../routing.module';
import { Creators as AuthCreators, Types as AuthTypes } from './reducer';
import { selectors as authSelectors } from './selectors';

const trial_time = 21;

function* syncUserData(): SagaIterator {
  console.log("start:syncUserData()");
  
  while (true) {
    const { payload }: { payload: firebase.firestore.DocumentSnapshot} = yield take(AuthTypes.RECEIVE_SYNC_USER_DATA);
    const { active, progress, changedCurrentChallengeAt, level, token, ...userInfo }: any = payload.data();
      
    yield put(AuthCreators.syncUser({
      ...userInfo,
    } as User));

    if (active) {
      yield put(ChallengesCreators.startChallenge({ id: active }));
    } else {
      const challenge = yield select(challengesSelectors.selectActiveChallenge);
      if (challenge) {
        yield put(ChallengesCreators.cancelChallenge());
      }
    }

    yield put(LevelCreators.syncLevel({ level }));
    yield put(ProgressCreators.setChangedCurrentChallengeAt({ timestamp: changedCurrentChallengeAt }));
    yield put(ProgressCreators.syncProgress(progress));
  }
  console.log("end:syncUserData()");
}

function* startSyncUserData(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

  while (yield take(AuthTypes.START_SYNC_USER_DATA)) {
    const user: User = yield select(authSelectors.selectActiveUser);
    const syncDocumentTask = yield fork(
      rsf.firestore.syncDocument,
      `users/${user.id}`,
      {
        successActionCreator: AuthCreators.receiveSyncUserData,
      },
    );

    yield race({
      logout: take(AuthTypes.REQUEST_LOGOUT),
      cancel: take(AuthTypes.CANCEL_SYNC_USER_DATA),
    });

    yield cancel(syncDocumentTask);
  }
}

// subscription_id | sub_JUqvXxJpNCV17h
function* startSyncPlan() {
  yield takeEvery("SYNC_PLAN", syncPlan);
}

function* syncPlan(): SagaIterator {
  const db = firebase.firestore();
  const rsf: ReduxSagaFirebase = yield getContext('rsf');
  const channel = yield call(rsf.auth.channel);
  let withPlan = false;

   const user: User = yield select(authSelectors.selectActiveUser);
  
  if(user){
    try {
      // // Get users_data 
      let users_data_snap = await db.collection('users_data').doc(user.id).get();
      let subscription_id;

      if (users_data_snap.exists) {
        users_data_snap = users_data_snap.data();
        subscription_id = users_data_snap!.subscription_id;
      }

      // Check if user have an active subscription
      if(subscription_id && subscription_id != "sub_free"){
        let user_subscription_snap = await db.collection('subscriptions').where('subscription_id', '==', subscription_id).get();
        if (!user_subscription_snap.empty) {
          user_subscription_snap = user_subscription_snap.docs[0].data();
          withPlan = user_subscription_snap.plan.nickname == "One-Time Payment" || user_subscription_snap.plan.nickname == "12 Monthly Payments";
        }      
      } 

      // Update users state date in redux
      yield put(AuthCreators.syncUser({
        withPlan: withPlan
      } as User));

      const state = yield select();

      // console.log("state", state);
      const level = levelSelectors.selectCurrentLevel(state);
      let progressPerTopic = null;
      console.log("Before ProgressPerTopic");
      while(!progressPerTopic) {
        progressPerTopic = progressSelectors.selectProgressPerTopic(state);
        if(!progressPerTopic) continue;

        const availableTopics = progressPerTopic.filter(progress => progress.done < progress.total).map(progress => progress.name);

        console.log("withPlan", withPlan);
        console.log("level", level);
        console.log("availableTopics.length", availableTopics.length);
        console.log("progress", state.progress);

        if(withPlan && availableTopics.length == 0 && level < 18){
            yield delay(2000);
            yield put(ChallengesCreators.requestFinishChallenge());
        }
      }

    } catch (e) {
      yield put(ErrorCreators.error(new AppError(e.message)));
    }
  } else {
    yield put(AuthCreators.cancelSyncUserData());
    yield put(AuthCreators.logoutSuccess());
  }
}

function* syncUser(): SagaIterator {
  console.log("sync user");
  const db = firebase.firestore();
  const rsf: ReduxSagaFirebase = yield getContext('rsf');
  const ga = yield getContext('analytics');
  const channel = yield call(rsf.auth.channel);

  let withPlan = false;
  let withTrial = false;

  while (true) {
    const { error, user }: { error: any; user: firebase.User } = yield take(channel);
    console.log("entered while(true)");
    
    if (error) {
      continue;
    }

    if (user) {
      console.log("User found");
      try {
        yield put(LoadingCreators.startLoading());
        let snap: firebase.firestore.DocumentSnapshot = yield call(
          rsf.firestore.getDocument,
          `users/${user.uid}`,
        );

        console.log("before find user data", user.uid);
        console.log("user.snap.exists",snap.exists);
        while (!snap.exists) {
          yield delay(100);
          snap = yield call(rsf.firestore.getDocument, `users/${user.uid}`);
        }

        console.log("after find user data", user.uid);

        const { active, progress, changedCurrentChallengeAt, level, token, ...userInfo } = snap.data()!;

        // // Get users_data 
        let users_data_snap = await db.collection('users_data').doc(user.uid).get();
        let subscription_id, trial_exp_date;

        if (users_data_snap.exists) {
          users_data_snap = users_data_snap.data();
          subscription_id = users_data_snap!.subscription_id;
          trial_exp_date = users_data_snap!.trial_exp_date;

          // console.log("trial_exp_date", trial_exp_date.toDate().getTime());
          // console.log("date", Date.now());

        }     

        try {
          if(subscription_id && subscription_id != "sub_free"){
            let user_subscription_snap = await db.collection('subscriptions').where('subscription_id', '==', subscription_id).get();

            if (!user_subscription_snap.empty) {
              user_subscription_snap = user_subscription_snap.docs[0].data();
              withPlan = user_subscription_snap.plan.nickname == "One-Time Payment" || user_subscription_snap.plan.nickname == "12 Monthly Payments";
            }
            
          } // end if(subscription_id);
          else {
            // check if trial has not expired.
            if(trial_exp_date) {
              console.log("has trial exp date")
              withTrial = trial_exp_date.toDate().getTime() > Date.now();
              console.log("withTrial", withTrial)
            }
            else {
              // add trial expiration date.
              let date = new Date();
              await db.collection("users_data").doc(user.uid).set({
                trial_completed_flag: false,
                subscription_id: "sub_free",
                trial_start_date: new Date(),
                trial_exp_date: new Date(date.setDate(date.getDate() + trial_time))
              },{ merge: true });

              withTrial = true;
            }
            
          }
        }
        catch(e){
          console.log("ERROR", e);
          yield put(ErrorCreators.error(new AppError(e.message)));
        }

        console.log("before SyncUser");
        
        // Get user active suscription
        yield put(AuthCreators.syncUser({
          ...userInfo,
          id: user.uid,
          displayName: user.displayName!,
          email: user.email!,
          providerId: user.providerData[0]?.providerId!,
          withPlan: withPlan,
          withTrial: withTrial
        } as User));

        console.log("withPlan", withPlan);
        console.log("withTrial", withTrial);

        console.log("after SyncUser");

        const LS = yield getContext('localStorage');
        const api = yield getContext('apiClient');
        const tokenResponse = yield call(api.getToken);

        yield LS.setSecureStorage({
          key: LS.STORE_KEY.SESSION_TOKEN,
          value: tokenResponse,
        });

        yield put(ChallengesCreators.requestSyncChallenges({ force: true }));

        yield race({
          syncLevel: take(LevelTypes.SYNC_LEVEL),
          error: take('ERROR_SYNC_CHALLENGES'),
        });

        if (active) {
          yield put(ChallengesCreators.startChallenge({ id: active }));
        }

        yield put(LevelCreators.syncLevel({ level }));
        yield put(ProgressCreators.setChangedCurrentChallengeAt({ timestamp: changedCurrentChallengeAt }));
        yield put(ProgressCreators.syncProgress(progress));
        yield call(ga.setUserId, user.uid);
        yield call(ga.logEvent, 'authentication');
        const timestamp = new Date().getTime();
        yield call(ga.logEvent, 'session_start', {timestamp});
        yield put(AuthCreators.startSyncUserData());
        yield put(AuthCreators.authSuccess());

      } catch (e) {
        yield put(ErrorCreators.error(new AppError('Oops... Something went wrong!' + " : " + e.message)));
      } finally {
        yield put(LoadingCreators.finishLoading());
      }
    } else {
      yield put(AuthCreators.cancelSyncUserData());
      yield put(AuthCreators.logoutSuccess());
    }
  }

  console.log("end: sync user");
}

function* loginWithEmailAndPassword(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

  while (true) {
    const { payload: { email, password } } = yield take(AuthTypes.REQUEST_AUTH_EMAIL_PASSWORD);

    yield put(LoadingCreators.startLoading());

    try {
      yield call(rsf.auth.signInWithEmailAndPassword, email, password);
    } catch (err) {
      if (err.code === 'auth/account-exists-with-different-credential') {
        yield put(
          ErrorCreators.error(
            new AppError(
              'The email associated with your Facebook account is already in use. Did you forget your password?')));
      } else {
        yield put(ErrorCreators.error(new AppError('Wrong username or password')));
      }
    } finally {
      yield put(LoadingCreators.finishLoading());
    }
  }
}

const loginWithProvider = (provider: any, listen: string) => function*(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

  while (true) {
    const { payload: { token } } = yield take(listen);

    yield put(LoadingCreators.startLoading());

    try {
      const credential: firebase.auth.OAuthCredential = provider.credential(...token);
      const { user, additionalUserInfo } = yield call(rsf.auth.signInWithCredential, credential);
      const { isNewUser } = additionalUserInfo;

      if (isNewUser) {
        yield call(
          rsf.firestore.setDocument,
          `users/${user.uid}`,
          {
            level: 1,
            journalEntriesCount: 0,
            progress: {},
            settings: { notifications: true, hour: 10 },
          },
          {},
        );

        yield put(AuthCreators.signupSuccess());
      }
    } catch (err) {
      if (err.code === 'auth/account-exists-with-different-credential') {
        yield put(
          ErrorCreators.error(
            new AppError(
              'The email associated with your account is already in use. Did you forget your password?')));
      } else {
        yield put(ErrorCreators.error(new AppError('Oops... Something went wrong!')));
      }
    } finally {
      yield put(LoadingCreators.finishLoading());
    }
  }
};

function* afterLogin(): SagaIterator {
  while (yield take(AuthTypes.AUTH_SUCCESS)) {
    yield put(ChallengesCreators.requestSyncChallenges());
    yield put(RoutingCreators.navigate({ route: 'App' }));
  }
}

function* logout(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');
  const ga = yield getContext('analytics');

  while (yield take(AuthTypes.REQUEST_LOGOUT)) {
    try {
      yield put(LoadingCreators.startLoading());
      yield put(NotificationsCreators.revokePermission());

      const LS = yield getContext('localStorage');
      yield LS.removeSecureStorage({
        key: LS.STORE_KEY.SESSION_TOKEN,
      });

      yield take(NotificationsTypes.UNBLOCK_PERMISSIONS);
      yield call(rsf.auth.signOut);
      yield call(ga.setUserId, null);
    } catch (e) {
      yield put(ErrorCreators.error(new AppError('Oops... Something went wrong...')));
    } finally {
      yield put(LoadingCreators.finishLoading());
    }
  }
}

function* afterLogout(): SagaIterator {
  while (yield take(AuthTypes.LOGOUT_SUCCESS)) {
    const ga = yield getContext('analytics');
    const timestamp = new Date().getTime();
    yield call(ga.logEvent, 'session_end', {timestamp});
    yield put(RoutingCreators.navigate({ route: 'Auth' }));
  }
}

function* passwordRecovery(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

  while (true) {
    const { payload: { email } } = yield take(AuthTypes.REQUEST_RESET_PASS);

    try {
      yield put(LoadingCreators.startLoading());
      yield call(rsf.auth.sendPasswordResetEmail, email, { url: 'https://cluegarden.com/' });

      yield put(RoutingCreators.goBack());
    } catch (e) {
      yield put(ErrorCreators.error(new AppError('Oops... Something went wrong!')));
    } finally {
      yield put(LoadingCreators.finishLoading());
    }
  }
}

function* signup(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');

  while (true) {
    const { payload: { email, password, passwordRepeat, ...payload } } = yield take(AuthTypes.REQUEST_SIGNUP);
    try {
      yield put(LoadingCreators.startLoading());
      const { user }: { user: firebase.User } = yield call(rsf.auth.createUserWithEmailAndPassword, email, password);
      yield call([user, user.updateProfile], { displayName: `${payload.firstName}/${payload.lastName}`.trim() });
      yield call(
        rsf.firestore.setDocument,
        `users/${user.uid}`,
        pickBy({
          firstname: payload.firstName,
          lastname: payload.lastName,
          displayName: `${payload.firstName}/${payload.lastName}`.trim(),
          birthdate: payload.birthdate,
          gender: payload.gender,
          country: payload.country,
          zipCode: payload.zipCode,
          level: 1,
          journalEntriesCount: 0,
          progress: {},
          settings: { notifications: true, hour: 10 },
        }),
        {},
      );


      let date = new Date();
      yield call(
        rsf.firestore.setDocument,
        `users_data/${user.uid}`,
        pickBy({
          firstname: payload.firstName,
          lastname: payload.lastName,
          displayName: `${payload.firstName}/${payload.lastName}`.trim(),
          birthdate: payload.birthdate,
          gender: payload.gender,
          country: payload.country,
          zipCode: payload.zipCode,
          trial_completed_flag: false,
          subscription_id: "sub_free",
          trial_start_date: new Date(),
          trial_exp_date: new Date(date.setDate(date.getDate() + trial_time))
        }),
        {},
      );
      
      yield put(AuthCreators.signupSuccess());

    } catch (e) {
      console.log("signup:error",e);
      yield put(ErrorCreators.error(new AppError(e.message)));
    } finally {
      yield put(LoadingCreators.finishLoading());
    }
  }
}

function* editProfile(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');
  const ga = yield getContext('analytics');

  while (true) {
    const {
      payload: { email, password, passwordRepeat, firstName, lastName, birthdate: birthDate, ...payload },
    } = yield take(AuthTypes.REQUEST_EDIT_PROFILE);
    try {
      yield put(LoadingCreators.startLoading());

      const user: User = yield select(authSelectors.selectActiveUser);

      if (user.email !== email) {
        yield call(rsf.auth.updateEmail, email);
      }

      const displayName = `${firstName}/${lastName}`.trim();

      if (user.displayName !== displayName) {
        yield call(rsf.auth.updateProfile, { displayName });
      }

      if (password) {
        yield call(rsf.auth.updatePassword, password);
      }

      yield call(
        rsf.firestore.updateDocument,
        `users/${user.id}`,
        pickBy({ birthdate: birthDate || firebase.firestore.FieldValue.delete(), ...payload }, (v) => v !== undefined),
      );

      const birthdate = birthDate && firebase.firestore.Timestamp.fromDate(birthDate);

      yield put(AuthCreators.syncUser({
        ...user,
        email,
        displayName,
        birthdate,
        ...payload,
      } as User));

      yield put(AuthCreators.editProfileSuccess());
      yield call(ga.logEvent, 'edit_profile_success');
      yield put(RoutingCreators.goBack());
    } catch (error) {
      yield put(ErrorCreators.error(new AppError(`${error}`)));
    } finally {
      yield put(LoadingCreators.finishLoading());
    }
  }
}

function* completeTutorial(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');
  while (yield take(AuthTypes.COMPLETE_TUTORIAL)) {
    try {
      yield put(LoadingCreators.startLoading());
      const user: User = yield select(authSelectors.selectActiveUser);

      yield call(
        rsf.firestore.updateDocument,
        `users/${user.id}`,
        { completedTutorial: true },
      );
    } catch (error) {
      yield put(LoadingCreators.finishLoading());
    } finally {
      yield put(LoadingCreators.finishLoading());
    }
  }
}

function* allLevelsCompleted(): SagaIterator {
  const rsf: ReduxSagaFirebase = yield getContext('rsf');
  while (yield take(AuthTypes.ALL_LEVELS_COMPLETED)) {
    try {
      yield put(LoadingCreators.startLoading());
      const user: User = yield select(authSelectors.selectActiveUser);

      yield call(
        rsf.firestore.updateDocument,
        `users/${user.id}`,
        { allLevelsCompleted: true },
      );
    } catch (error) {
      yield put(LoadingCreators.finishLoading());
    } finally {
      yield put(LoadingCreators.finishLoading());
    }
  }
}

export const sagas = [
  syncUser,
  startSyncUserData,
  syncUserData,
  loginWithEmailAndPassword,
  loginWithProvider(firebase.auth.FacebookAuthProvider, AuthTypes.REQUEST_AUTH_FACEBOOK),
  loginWithProvider(firebase.auth.GoogleAuthProvider, AuthTypes.REQUEST_AUTH_GOOGLE),
  afterLogin,
  logout,
  afterLogout,
  passwordRecovery,
  signup,
  editProfile,
  completeTutorial,
  allLevelsCompleted,
  syncPlan,
  startSyncPlan
];
