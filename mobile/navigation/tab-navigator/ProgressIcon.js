import React from 'react';
import { Path, Svg, Image } from 'react-native-svg';
import PropTypes from 'prop-types';

import progressIcon from '../../assets/icons/progress-icon.png';

const ProgressBorder = ({ color, height, progress, strokeWidth, width }) => {
  return (
    <Svg
      height={height}
      width={width}
      viewBox="0 0 36 36"
    >
      <Image
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid meet"
        href={progressIcon}
      />
      <Path
        d="M18 2.0845
        a 15.9155 15.9155 0 0 1 0 31.831
        a 15.9155 15.9155 0 0 1 0 -31.831"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={[progress, 100]}
      />
    </Svg>
  );
}

ProgressBorder.propTypes = {
  color: PropTypes.string,
  height: PropTypes.number.isRequired,
  progress: PropTypes.number.isRequired,
  strokeWidth: PropTypes.number.isRequired,
  width: PropTypes.number.isRequired,
};

ProgressBorder.defaultProps = {
  color: '#000000',
};
 
export default ProgressBorder;
