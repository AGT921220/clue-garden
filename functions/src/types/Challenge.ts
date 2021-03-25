import * as t from 'io-ts';

export const Challenge = t.intersection([
  t.type({
    topic: t.string,
    level: t.number,
    description: t.string,
    quotes: t.array(t.type({
      area: t.string,
      quote: t.string,
      author: t.string,
    })),
    tip: t.string,
  }),
  t.partial({
    previous: t.string,
  }),
]);
