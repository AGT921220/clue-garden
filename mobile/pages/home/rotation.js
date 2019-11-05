const ORIGIN = { x: 0, y: 0 };
const Y_AXIS = { x: 0, y: 1 };

const distance = ({ x: x1, y: y1 }, { x: x2, y: y2 }) => Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);

const dotProduct = ({ x: x1, y: y1 }, { x: x2, y: y2 }) => x1 * x2 + y1 * y2;
const determinant = ({ x: x1, y: y1 }, { x: x2, y: y2 }) => x1 * y2 + x2 * y1;
const angleBetweenVectors = (u, v) => Math.atan2(determinant(u, v), dotProduct(u, v));

const radToDeg = theta => theta * 180 / Math.PI;

const isWithinBoundaries = ({ centralOffset, radius }, tapped) => {
  const d = distance(ORIGIN, tapped);
  return d >= centralOffset && d <= radius;
}

/**
 * 
 * @param {{ centralOffset: number, rotationOffset: number, sectionWidth: number }} config 
 * @param {{ x: number, y: number }} tapped 
 * @returns {number} idx of tapped region
 */
export const tappedRegion = ({ rotationOffset, sectionWidth, ...config }, tapped) => {
  if (!isWithinBoundaries(config, tapped)) {
    return -1;
  }

  const theta = radToDeg(angleBetweenVectors(Y_AXIS, tapped)) - rotationOffset;
  const alpha = theta > 0 ? theta : theta + 360;

  return Math.trunc(alpha / sectionWidth);
}
