import React from 'react';
import { Text, ScrollView, View, StyleSheet, Dimensions, ImageBackground, Image } from 'react-native';
import { connect } from 'react-redux';
import { scale, moderateScale } from 'react-native-size-matters';
import { authSelectors, challengesSelectors, ChallengesCreators, RoutingCreators, progressSelectors } from '@clue-garden/core';
import moment from 'moment'
import capitalize from 'lodash/capitalize';

import Button from '../components/Button';
import { Colors, Fonts } from '../constants';
import { translate as t } from '../intl';
import TopBar from '../components/TopBar';
import DecisionModal from '../components/DecisionModal';
import ContentContainer from '../components/ContentContainer';

import wisdomBg from '../assets/topics/wisdom-bg.png';
import focusBg from '../assets/topics/focus-bg.png';
import natureBg from '../assets/topics/nature-bg.png';
import loveBg from '../assets/topics/love-bg.png';
import wonderBg from '../assets/topics/wonder-bg.png';
import hopeBg from '../assets/topics/hope-bg.png';
import purityBg from '../assets/topics/purity-bg.png';

import wisdomLogo from '../assets/topics/wisdom-logo.png';
import focusLogo from '../assets/topics/focus-logo.png';
import natureLogo from '../assets/topics/nature-logo.png';
import loveLogo from '../assets/topics/love-logo.png';
import wonderLogo from '../assets/topics/wonder-logo.png';
import hopeLogo from '../assets/topics/hope-logo.png';
import purityLogo from '../assets/topics/purity-logo.png';

const backgrounds = {
  wisdom: wisdomBg,
  focus: focusBg,
  nature: natureBg,
  love: loveBg,
  wonder: wonderBg,
  hope: hopeBg,
  purity: purityBg,
};

const backgroundColors = {
  wisdom: '#345c63',
  focus: '#3e8a6c',
  nature: '#78b256',
  love: '#99225b',
  wonder: '#d78534',
  hope: '#52b2d9',
  purity: '#472759',
};

const logos = {
  wisdom: wisdomLogo,
  focus: focusLogo,
  nature: natureLogo,
  love: loveLogo,
  wonder: wonderLogo,
  hope: hopeLogo,
  purity: purityLogo,
};

const ChallengeAccepted = ({ challenge, activeUser, changedCurrentChallengeAt, dispatch }) => {
  const [openDecisionModal, setOpenDecisionModal] = React.useState(false);
  const [completedHere, setCompletedHere] = React.useState(false);
  const changedCurrentChallengeAtDate = changedCurrentChallengeAt && changedCurrentChallengeAt.toDate();

  const hasChangedToday = React.useMemo(() => {
    if (!changedCurrentChallengeAtDate) return false;
    const today = moment();
    return today.startOf('day').isSameOrBefore(changedCurrentChallengeAtDate)
    && today.endOf('day').isSameOrAfter(changedCurrentChallengeAtDate)
  }, [changedCurrentChallengeAtDate]);

  const changeChallenge = React.useCallback(() => {
    if (hasChangedToday) return
    setOpenDecisionModal(true)
  }, [hasChangedToday, setOpenDecisionModal]);

  const complete = React.useCallback(() => {
    setCompletedHere(true);
    dispatch(ChallengesCreators.requestFinishChallenge());
  }, [dispatch]);

  React.useEffect(() => {
    if (activeUser && !challenge && !completedHere) {
      dispatch(RoutingCreators.navigate({ route: 'Home' }));
      dispatch(RoutingCreators.resetStack({ route: 'Home' }));
    }
  }, [activeUser, challenge, completedHere]);

  if (!challenge) { return null }

  return (
    <>
      <ImageBackground style={{height: '100%', backgroundColor: backgroundColors[challenge.topic]}} source={backgrounds[challenge.topic]} resizeMode="cover">
        <TopBar withoutHomeRedirect invertColors />
        <ContentContainer>
          <ScrollView contentContainerStyle={styles.self} keyboardDismissMode="on-drag" keyboardShouldPersistTaps="always">
            <View style={styles.info}>
              <View style={styles.logoContainer}>
                <Image style={styles.logo} source={logos[challenge.topic]} resizeMode="contain" />
              </View>
              <Text style={styles.title}>{capitalize(t(challenge.topic))}</Text>
              <Text style={styles.description}>{t(challenge.description)}</Text>

              <Text style={styles.tip}><Text style={styles.tipPrompt}>{t('Tip')}: </Text>{t(challenge.tip)}</Text>
            </View>

            <Button style={styles.complete} type="secondary" onPress={complete}>
              <Text style={[styles.btnText, { color: backgroundColors[challenge.topic] }]}>{t('I\'ve completed this challenge')}</Text>
            </Button>
            <View style={styles.row}>
              {
                !hasChangedToday &&
                <>
                  <Text style={styles.cantCompleteAtm}>{t('Can\'t complete this challenge today?')}</Text>
                  <Button type="flat" onPress={changeChallenge}>
                    <Text style={styles.another}>{t('Choose another')}</Text>
                  </Button>
                </>
              }
            </View>
          </ScrollView>
        </ContentContainer>
      </ImageBackground>

      <DecisionModal
        open={openDecisionModal}
        title={t('Remember,')}
        subtitle={t('Only one (1) change per day is allowed.')}
        okLabel={t('Change')}
        cancelLabel={t('Stay in this challenge')}
        onAccept={() => {
          setOpenDecisionModal(false);
          dispatch(ChallengesCreators.requestCancelChallenge());
        }}
        onCancel={() => setOpenDecisionModal(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    height: scale(Dimensions.get('window').height - scale(260)),
    overflow: "hidden",
  },
  self: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    paddingHorizontal: scale(8),
    alignItems: 'center',
    minHeight: Dimensions.get('window').height - 80,
  },
  info: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: scale(34),
  },
  logoContainer: {
    width: scale(48),
    height: scale(48),
    marginBottom: scale(4),
  },
  logo: {
    width: '100%',
    flex: 1
  },
  title: {
    color: Colors.WHITE,
    fontFamily: Fonts.BOLD,
    fontSize: scale(28),
    marginBottom: scale(16),
  },
  description: {
    color: Colors.WHITE,
    fontFamily: Fonts.LIGHT,
    fontSize: scale(26),
    marginHorizontal: scale(36),
    marginBottom: scale(12),
    textAlign: 'center',
  },
  tipPrompt: {
    color: Colors.WHITE,
    fontFamily: Fonts.BOLD,
    fontSize: scale(14),
  },
  tip: {
    color: Colors.WHITE,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(14),
    textAlign: 'center',
  },
  btnText: {
    color: Colors.TEXT_BLUE,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(14),
  },
  row: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: scale(8),
    marginBottom: scale(200),
  },
  complete: {
    marginTop: scale(40),
    marginBottom: scale(20),
  },
  cantCompleteAtm: {
    color: Colors.WHITE,
    fontFamily: Fonts.REGULAR,
    fontSize: moderateScale(14)
  },
  another: {
    color: Colors.WHITE,
    fontFamily: Fonts.BOLD,
    fontSize: moderateScale(14)
  },
});

const mapStateToProps = state => ({
  activeUser: authSelectors.selectActiveUser(state),
  challenge: challengesSelectors.selectActiveChallenge(state),
  changedCurrentChallengeAt: progressSelectors.selectChangedCurrentChallengeAt(state),
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(mapStateToProps, mapDispatchToProps)(ChallengeAccepted);
