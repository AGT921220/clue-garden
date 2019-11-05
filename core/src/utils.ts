import { SagaIterator } from 'redux-saga';
import { fork } from 'redux-saga/effects';

export const forkList = (sagas: Array<() => SagaIterator>) => sagas.map(fork);
