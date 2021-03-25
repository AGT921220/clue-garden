import React from 'react'
import { connect } from 'react-redux';
import { Platform, KeyboardAvoidingView, SafeAreaView, ScrollView, StyleSheet, Text, View, ImageBackground, Image } from 'react-native';
import { scale } from 'react-native-size-matters';
import { RoutingCreators, authSelectors } from '@clue-garden/core';
import { LinearGradient } from 'expo-linear-gradient';


import { translate as t } from '../intl';
import EditProfileForm from './editProfile/EditProfileForm';
import background from '../assets/line-background.png';
import { Colors, Fonts } from '../constants';
import Button from '../components/Button';
import exitIcon from '../assets/icons/drawer/times.png';
import appLogoH from '../assets/app_logo_h.png';

const EditProfile = ({ dispatch, user }) => {
  const goBack = React.useCallback(() => {
    dispatch(RoutingCreators.goBack());
  }, [dispatch]);

  return (
      <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.PINK]}>

      <ImageBackground
      source={background}
      style={styles.background}
    >
      <SafeAreaView style={styles.self}>
        <ScrollView keyboardDismissMode="interactive" keyboardShouldPersistTaps="always">
          <KeyboardAvoidingView behavior={Platform.select({ios: "position", android: 'padding'})} contentContainerStyle={styles.topCol}>
            <View style={styles.topBar}>
              <Button style={styles.exitContainer} type="flat" onPress={goBack}>
                <Image resizeMode="contain" style={styles.exit} source={exitIcon} />
              </Button>
              <View style={styles.logoContainer}>
                <Image
                  style={styles.appLogo}
                  source={appLogoH}
                  resizeMode="contain"
                />
              </View>
            </View>
            <View style={styles.titleContainer}>
              <Text style={styles.title}>{t('Edit Profile')}</Text>
            </View>
            <EditProfileForm user={user} />
          </KeyboardAvoidingView>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
    </LinearGradient>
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
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  },
  logoContainer: {
    width: '40%',
  },
  appLogo: {
    height: scale(64),
    width: '100%',
  },
  topCol: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'stretch'
  },
  exitContainer: {
    position: 'absolute',
    left: scale(20),
  },
  exit: {
    width: scale(14),
    height: scale(14),
  },
  background: {
    width: '100%',
    height: '100%'
  },
  titleContainer: {
    paddingBottom: scale(8),
    marginHorizontal: scale(20),
    borderBottomWidth: 1,
    borderBottomColor: Colors.SEPARATOR,
    marginBottom: scale(12),
  },
  title: {
    color: Colors.TITLES,
    fontFamily: Fonts.BOLD,
    fontSize: scale(24),
    alignSelf: 'center',
  },
});

const mapStateToProps = state => ({
  user: authSelectors.selectActiveUser(state),
});

const mapDispatchToProps = dispatch => ({ dispatch })

export default connect(mapStateToProps, mapDispatchToProps)(EditProfile);
