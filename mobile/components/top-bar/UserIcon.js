import React from 'react';
import { Image, Text, TouchableOpacity, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import { Colors, Fonts } from '../../constants';
import profile from '../../assets/icons/profile.png';

const UserIcon = ({ height, width, level, style, invertColors, onPress }) => {
  return (
    <TouchableOpacity style={style} onPress={onPress}>
      <Image
        style={[
          { height, width },
          invertColors ? { tintColor: Colors.WHITE } : {},
        ]}
        source={profile}
        resizeMode="contain"
      />
      <Text
        style={[
          styles.level,
          {
            color: invertColors ?
              Colors.WHITE :
              Colors.LIGHT_GREEN_TEXT,
          },
        ]}
      >
        {level}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  level: {
    position: 'absolute',
    bottom: scale(1.5),
    right: scale(6.5),
    fontFamily: Fonts.BLACK,
    fontSize: scale(14)
  }
});

UserIcon.propTypes = {
  height: PropTypes.number.isRequired,
  width: PropTypes.number.isRequired,
  level: PropTypes.number.isRequired,
  style: PropTypes.oneOfType([PropTypes.object, PropTypes.array]),
  invertColors: PropTypes.bool,
  onPress: PropTypes.func,
};

UserIcon.defaultProps = {
  style: {},
  invertColors: false,
  onPress: () => {},
};
 
export default UserIcon;
