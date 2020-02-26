import React from 'react'
import { connect } from 'react-redux';
import { KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, View, ImageBackground, Image } from 'react-native';
import { scale, moderateScale } from 'react-native-size-matters';
import { RoutingCreators, authSelectors } from '@clue-garden/core';

import EditProfileForm from './editProfile/EditProfileForm';
import background from '../assets/login-background.png';
import { Colors, Fonts } from '../constants';
import Button from '../components/Button';
import exitIcon from '../assets/icons/drawer/times.png';

const EditProfile = ({ dispatch, user }) => {
  const goBack = React.useCallback(() => {
    dispatch(RoutingCreators.goBack());
  }, [dispatch]);

  return (
    <ImageBackground
      source={background}
      style={styles.background}
    >
      <ScrollView keyboardDismissMode="on-drag" keyboardShouldPersistTaps="always">
        <SafeAreaView style={styles.self}>
          <KeyboardAvoidingView behavior={Platform.select({ android: 'padding', ios: 'position' })} contentContainerStyle={styles.topCol}>
            <View style={styles.topBar}>
              <Button type="flat" onPress={goBack}>
                <Image resizeMode="contain" style={styles.exit} source={exitIcon} />
              </Button>
            </View>
            <EditProfileForm user={user} />
          </KeyboardAvoidingView>
        </SafeAreaView>
      </ScrollView>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  self: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'stretch',
  },
  topBar: {
    height: scale(56),
    width: '100%',
    paddingHorizontal: scale(8),
    paddingVertical: scale(4),
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center'
  },
  topCol: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'stretch'
  },
  exit: {
    width: scale(20),
    height: scale(20),
  },
  background: {
    width: '100%',
    height: '100%'
  },
  logo: {
    height: scale(128),
    width: scale(128),
    marginTop: scale(86),
    marginBottom: scale(64),
    alignSelf: 'center'
  },
  row: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: scale(36),
  },
  dontHaveAccount: {
    color: Colors.LIGHT_GREEN_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: moderateScale(14)
  },
  register: {
    color: Colors.DARK_GREEN_TEXT,
    fontFamily: Fonts.BOLD,
    fontSize: moderateScale(14)
  },
});

const mapStateToProps = state => ({
  user: authSelectors.selectActiveUser(state),
});

const mapDispatchToProps = dispatch => ({ dispatch })

export default connect(mapStateToProps, mapDispatchToProps)(EditProfile);
