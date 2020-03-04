import React from 'react';
import { Dimensions, Text, ScrollView, View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { connect } from 'react-redux';
import { challengesSelectors, ChallengesCreators, RoutingCreators, progressSelectors } from '@clue-garden/core';
import { scale, moderateScale } from 'react-native-size-matters';
import moment from 'moment'

import Accordion from '../components/Accordion';
import InspiringQuote from './challenge-detail/InspiringQuote';
import Button from '../components/Button';
import TopBar from '../components/TopBar';
import { Colors, Dimen, Fonts } from '../constants';
import ChallengeDetailHeader from './challenge-detail/ChallengeDetailHeader';
import DecisionModal from '../components/DecisionModal';
import { translate as t } from '../intl';

const ChallengeDetail = ({ challenge, dispatch, progress: { done, total }, navigation, changedCurrentChallengeAt }) => {
  const [openDecisionModal, setOpenDecisionModal] = React.useState(false);
  const goToChallenge = React.useCallback(() => {
    dispatch(ChallengesCreators.requestStartChallenge({ id: challenge.id }));
  }, [dispatch]);
  const changedCurrentChallengeAtDate = changedCurrentChallengeAt && changedCurrentChallengeAt.toDate();

  const goBack = React.useCallback(() => {
    dispatch(RoutingCreators.goBack());
  }, [dispatch]);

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

  return (
    <>
      <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.BG_BEIGE]}>
        <TopBar hideLogo />
        {
          challenge ?
            <Accordion
              style={{ marginHorizontal: scale(32) }}
              scrollEnabled={false}
              data={challenge.quotes}
              renderItem={InspiringQuote}
              HeaderComponent={<ChallengeDetailHeader goBack={changeChallenge} hideBack={hasChangedToday} topic={navigation.getParam('topic')} done={done} total={total} />}
              FooterComponent={
                <View style={styles.footer}>
                  <Button type="primary" style={styles.btn} onPress={goToChallenge}>
                    <Text style={styles.btnTextPrimary}>{t('accept challenge')}</Text>
                  </Button>

                  {!hasChangedToday &&<View style={styles.row}>
                    <Text style={styles.cantCompleteAtm}>{t('can\'t complete this challenge today?')}</Text>
                    <Button type="flat" onPress={changeChallenge}>
                      <Text style={styles.another}>{t('choose another')}</Text>
                    </Button>
                  </View>}
                </View>
              }
            /> :
            <ScrollView>
              <ChallengeDetailHeader style={{ marginHorizontal: scale(32) }} goBack={goBack} topic={navigation.getParam('topic')} done={done} total={total} />
              <Text style={styles.placeholder}>{t('you\'ve completed all challenges in this level for')} {t(navigation.getParam('topic'))}!</Text>

              <Button type="primary" style={styles.placeholderBtn} onPress={goBack}>
                <Text style={styles.btnTextPrimary}>{t('choose another')}</Text>
              </Button>
            </ScrollView>
        }
      </LinearGradient>
      <DecisionModal
        open={openDecisionModal}
        title={t('remember,')}
        subtitle={t('only one (1) change per day is allowed.')}
        okLabel={t('continue')}
        cancelLabel={t('stay in this challenge')}
        onAccept={() => {
          setOpenDecisionModal(false);
          dispatch(ChallengesCreators.changeCurrentChallenge())
          goBack();
        }}
        onCancel={() => setOpenDecisionModal(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  footer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: scale(32),
  },
  row: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: scale(8)
  },
  btn: {
    minWidth: 0,
    width: Dimensions.get('window').width / 2 - scale(20),
  },
  cantCompleteAtm: {
    color: Colors.LIGHT_GREEN_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: moderateScale(14)
  },
  another: {
    color: Colors.DARK_GREEN_TEXT,
    fontFamily: Fonts.BOLD,
    fontSize: moderateScale(14)
  },
  btnTextPrimary: {
    color: Colors.BTN_PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(16),
  },
  btnTextSecondary: {
    color: Colors.BTN_PRIMARY,
    fontFamily: Fonts.REGULAR,
    fontSize: scale(16),
  },
  placeholder: {
    color: Colors.PRIMARY_TEXT,
    fontFamily: Fonts.REGULAR,
    fontSize: Dimen.FONT_SIZE_DEFAULT,
    marginBottom: scale(16),
    textAlign: 'center',
    marginTop: scale(32),
    marginHorizontal: scale(8),
  },
  placeholderBtn: {
    alignSelf: 'center',
    marginTop: scale(32),
    minWidth: 0,
    width: Dimensions.get('window').width / 2 - scale(20),
  },
});

const mapStateToProps = (state, props) => ({
  challenge: challengesSelectors.makeSelectNextChallenge()(state, props),
  progress: progressSelectors.makeSelectProgressForTopic()(state, props),
  changedCurrentChallengeAt: progressSelectors.selectChangedCurrentChallengeAt(state),
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(mapStateToProps, mapDispatchToProps)(ChallengeDetail);
