import React from 'react';
import { Text, ScrollView, View, StyleSheet, Dimensions } from 'react-native';
import { connect } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import { scale, moderateScale } from 'react-native-size-matters';
import { challengesSelectors, ChallengesCreators, progressSelectors } from '@clue-garden/core';
import moment from 'moment'
import capitalize from 'lodash/capitalize';

import Button from '../components/Button';
import { Colors, Fonts } from '../constants';
import { translate as t } from '../intl';
import TopBar from '../components/TopBar';
import DecisionModal from '../components/DecisionModal';

const ChallengeAccepted = ({ challenge, changedCurrentChallengeAt, dispatch }) => {
  const [openDecisionModal, setOpenDecisionModal] = React.useState(false);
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
    dispatch(ChallengesCreators.requestFinishChallenge());
  }, [dispatch]);

  if (!challenge) { return null }

  return (
    <>
      <LinearGradient colors={[Colors.BG_BLUE, Colors.BG_LIGHT_BLUE]}>
        <TopBar withoutHomeRedirect invertColors />
        <ScrollView contentContainerStyle={styles.self} keyboardDismissMode="on-drag" keyboardShouldPersistTaps="always">
          <View style={styles.info}>
            <Text style={styles.title}>{capitalize(t(challenge.topic))}</Text>
            <Text style={styles.description}>{t(challenge.description)}</Text>

            <Text style={styles.tip}><Text style={styles.tipPrompt}>{t('Tip')}: </Text>{t(challenge.tip)}</Text>
          </View>

          <Button style={styles.complete} type="secondary" onPress={complete}>
            <Text style={styles.btnText}>{t('I\'ve completed this challenge')}</Text>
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
      </LinearGradient>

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
  self: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    paddingHorizontal: scale(8),
    alignItems: 'center',
    minHeight: Dimensions.get('window').height
  },
  info: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: scale(34),
  },
  title: {
    color: Colors.WHITE,
    fontFamily: Fonts.BOLD,
    fontSize: scale(36),
    marginBottom: scale(16),
  },
  description: {
    color: Colors.WHITE,
    fontFamily: Fonts.LIGHT,
    fontSize: scale(36),
    marginHorizontal: scale(36),
    marginBottom: scale(32),
    textAlign: 'center',
  },
  tipPrompt: {
    color: Colors.WHITE,
    fontFamily: Fonts.BOLD,
    fontSize: scale(18),
  },
  tip: {
    color: Colors.WHITE,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(18),
    textAlign: 'center',
  },
  btnText: {
    color: Colors.TEXT_BLUE,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(18),
  },
  row: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: scale(8),
    marginBottom: scale(200),
  },
  complete: {
    marginTop: scale(50),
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
  challenge: challengesSelectors.selectActiveChallenge(state),
  changedCurrentChallengeAt: progressSelectors.selectChangedCurrentChallengeAt(state),
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(mapStateToProps, mapDispatchToProps)(ChallengeAccepted);
