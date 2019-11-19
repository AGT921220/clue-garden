import * as t from 'io-ts';

export const ContactPayload = t.type({
  sender: t.string,
  body: t.string,
});
