import React from 'react';
import { connect } from 'react-redux';
import { withNavigation } from 'react-navigation';
import { Path, Svg, Image } from 'react-native-svg';
import PropTypes from 'prop-types';
import { progressSelectors } from '@clue-garden/core';

import progressIcon from '../assets/icons/progress-icon.png';
import progressIconWhite from '../assets/icons/progress-icon-white-t.png';

const ProgressIcon = ({ style, color, height, progress: { done, total }, strokeWidth, width, navigation }) => {
  const pathAndParams = navigation.router.getPathAndParamsForState(navigation.state) || {}
  const isInChallenge = pathAndParams.path === 'Home/challenge-accepted';

  return (
    <Svg
      style={style}
      height={height}
      width={width}
      viewBox="0 0 36 36"
    >
      <Path
        style={{
          style: 1,
        }}
        d="M18 2.0845
        a 15.9155 15.9155 0 0 1 0 31.831
        a 15.9155 15.9155 0 0 1 0 -31.831"
        fill="none"
        stroke={isInChallenge ? '#FFFFFF' : color}
        strokeWidth={strokeWidth}
        strokeDasharray={[total > 0 ? done / total * 100 : 0, 100]}
      />
      <Image
        x="5%"
        y="4%"
        width="89%"
        height="89%"
        preserveAspectRatio="xMidYMid meet"
        href={isInChallenge ? progressIconWhite : progressIcon}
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

export default connect(mapStateToProps)(withNavigation(ProgressIcon));
