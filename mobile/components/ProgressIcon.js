import React from 'react';
import { connect } from 'react-redux';
import { Path, Svg, Image } from 'react-native-svg';
import PropTypes from 'prop-types';
import { progressSelectors } from '@clue-garden/core';

import progressIcon from '../assets/icons/progress-icon.png';

const ProgressIcon = ({ style, color, height, progress: { done, total }, strokeWidth, width }) => {
  return (
    <Svg
      style={style}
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
        strokeDasharray={[total > 0 ? done / total * 100 : 0, 100]}
      />
    </Svg>
  );
}

ProgressIcon.propTypes = {
  color: PropTypes.string,
  height: PropTypes.number.isRequired,
  strokeWidth: PropTypes.number.isRequired,
  width: PropTypes.number.isRequired,
};

ProgressIcon.defaultProps = {
  color: '#000000',
};

const mapStateToProps = state => ({
  progress: progressSelectors.selectProgress(state),
});

export default connect(mapStateToProps)(ProgressIcon);
