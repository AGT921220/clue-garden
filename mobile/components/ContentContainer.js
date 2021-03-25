import React from 'react'
import { StyleSheet, Dimensions, View, Platform } from 'react-native';
import { scale } from 'react-native-size-matters';

const ContentContainer = ({children, style}) => {
  return (
    <View style={[styles.self, style]}>
      {children}
    </View>
  )
}

const windowHeight = Dimensions.get('window').height

const hasNotch = Platform.OS === "ios" && (windowHeight > 800)
const minus = hasNotch ? scale(290) : scale(200);

const styles = StyleSheet.create({
  self: {
    height: scale(windowHeight - minus),
    overflow: "hidden",
  },
});

export default ContentContainer
