const ORIGIN = { x: 0, y: 0 };
const Y_AXIS = { x: 0, y: 1 };

/**
 * 
 * @param {{ idx: number, rotationOffset: number, sectionWidth: number}} param0 
 * @returns {number} rotation in degrees
 */
export const calculateRotation = ({ idx, rotationOffset, sectionWidth }) => rotationOffset + idx * sectionWidth;

const distance = ({ x: x1, y: y1 }, { x: x2, y: y2 }) => Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);

const dotProduct = ({ x: x1, y: y1 }, { x: x2, y: y2 }) => x1 * x2 + y1 * y2;
const determinant = ({ x: x1, y: y1 }, { x: x2, y: y2 }) => x1 * y2 + x2 * y1;
const angleBetweenVectors = (u, v) => Math.atan2(determinant(u, v), dotProduct(u, v));

const radToDeg = theta => theta * 180 / Math.PI;

/**
 * 
 * @param {{ centralOffset: number, rotationOffset: number, sectionWidth: number }} config 
 * @param {{ x: number, y: number }} tapped 
 * @returns {number} idx of tapped region
 */
export const tappedRegion = ({ centralOffset, rotationOffset, sectionWidth }, tapped) => {
  if (distance(ORIGIN, tapped) < centralOffset) {
    return -1;
  }

  const theta = radToDeg(angleBetweenVectors(Y_AXIS, tapped)) - rotationOffset;
  const alpha = theta > 0 ? theta : theta + 360;

  return Math.trunc(alpha / sectionWidth);
}
