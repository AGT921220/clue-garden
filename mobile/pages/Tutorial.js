import React from 'react'
import { connect } from 'react-redux';
import { Image, ImageBackground, Text, Keyboard, Dimensions, SafeAreaView, ScrollView, View, StyleSheet } from 'react-native';
import { RoutingCreators, authSelectors } from '@clue-garden/core';
import { FontAwesome } from '@expo/vector-icons';
import { scale } from 'react-native-size-matters';

import background from '../assets/tutorial-background.png';
import welcomeLogo from '../assets/welcome-tutorial-logo.png';
import exitIcon from '../assets/icons/drawer/times.png';
import Button from '../components/Button';

const Tutorial = ({ dispatch }) => {
  const goBack = React.useCallback(() => {
    dispatch(RoutingCreators.goBack());
  }, [dispatch]);

  return (
    <ImageBackground style={styles.background} source={background} resizeMode="cover">
      <SafeAreaView style={styles.self}>
        <View View style={styles.exitContainer}>
          <Button type="flat" onPress={goBack}>
            <FontAwesome
              name="times"
              size={32}
              color="#FFFFFF"
            />
          </Button>
        </View>
        {/* <Image style={styles.logo} source={welcomeLogo} resizeMode="contain" /> */}
      </SafeAreaView>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  background: {
    height: '100%',
    width: '100%',
    justifyContent: 'flex-start',
  },
  self: {
    alignItems: 'center',
    justifyContent: 'flex-start',
    flex: 1,
  },
  exitContainer: {
    position: 'absolute',
    top: scale(12),
    left: scale(8),
  },
  logo: {
    width: '80%',
    flex: 1
  }
});

const mapDispatchToProps = dispatch => ({ dispatch });
export default connect(null, mapDispatchToProps)(Tutorial);
