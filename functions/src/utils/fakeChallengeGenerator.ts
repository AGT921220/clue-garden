import * as faker from 'faker';
import * as t from 'io-ts';
import nanoid from 'nanoid';
import { Challenge } from '../types/Challenge';

export const topics = [
  'wisdom',
  'focus',
  'nature',
  'love',
  'wonder',
  'hope',
  'purity',
];

export const generateForTopic = (topic: string): Array<t.TypeOf<typeof Challenge> & { id: string }> => {
  return [
    ...generateLevelForTopic(topic, 1),
    ...generateLevelForTopic(topic, 2),
    ...generateLevelForTopic(topic, 3),
  ];
};

const generateLevelForTopic = (topic: string, level: number): Array<t.TypeOf<typeof Challenge> & { id: string }> => {
  const ids = generateIds();
  return ids.map((id, idx) => ({
    id,
    topic,
    level,
    description: faker.lorem.sentence(),
    quotes: ['science', 'spirituality', 'society'].map(area => ({
      area,
      quote: faker.lorem.sentence(),
      author: faker.name.findName(),
    })),
    tip: faker.lorem.sentence(),
    ...(idx > 0 ? { previous: ids[idx - 1] } : {}),
  }));
};

const generateIds = (): string[] => {
  return new Array(7)
    .fill(null)
    .map(_ => nanoid());
};
