import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { Svg, Image } from 'react-native-svg';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import { Colors, Fonts } from '../../constants';
import profile from '../../assets/icons/profile.png';

const UserIcon = ({ height, width, level, style }) => {
  return (
    <View>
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
          href={profile}
        />
      </Svg>
      <Text style={styles.level}>{level}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  level: {
    position: 'absolute',
    bottom: scale(1),
    right: scale(23.5),
    color: Colors.LIGHT_GREEN_TEXT,
    fontFamily: Fonts.BLACK,
    fontSize: scale(14)
  }
});

UserIcon.propTypes = {
  height: PropTypes.number.isRequired,
  width: PropTypes.number.isRequired,
  level: PropTypes.number.isRequired,
  style: PropTypes.object,
};

UserIcon.defaultProps = {
  style: {},
};
 
export default UserIcon;
