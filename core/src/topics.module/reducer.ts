import { createReducer } from 'reduxsauce';
import { Topic } from '../models/Topic';

export type TopicsState = Topic[];

export const reducer = createReducer<TopicsState, any>([
  { name: 'focus', color: ['#048D70', '#44B56A'] },
  { name: 'nature', color: ['#08863A', '#9DCC45'] },
  { name: 'love', color: ['#9D2B75', '#EB516B'] },
  { name: 'wonder', color: ['#FF7900', '#FFD51F'] },
  { name: 'hope', color: ['#057DC2', '#51C4EA'] },
  { name: 'purity', color: ['#692F83', '#824E98'] },
  { name: 'wisdom', color: ['#00414D', '#00888B'] },
], {
});
