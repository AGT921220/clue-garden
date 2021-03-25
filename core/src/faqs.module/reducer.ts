import { createReducer } from 'reduxsauce';
import { Faq } from '../models/Faq';
import { faqs } from './constants';

export type FaqsState = Faq[];

export const reducer = createReducer(faqs, {});
