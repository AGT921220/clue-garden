import React from 'react';
import { Text, StyleSheet, View, Dimensions } from 'react-native';
import { connect } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import { journalSelectors, JournalCreators, RoutingCreators } from '@clue-garden/core';
import { scale } from 'react-native-size-matters';
import { FlatList } from 'react-native';

import TopBar from '../components/TopBar';
import ContentContainer from '../components/ContentContainer';
import Button from '../components/Button';
import Icon from '../components/Icon';
import JournalTile from './journal/JournalTile';
import { Colors, Fonts } from '../constants';
import { translate as t } from '../intl';

const Journal = ({ entries, dispatch }) => {
  React.useEffect(() => {
    dispatch(JournalCreators.requestSyncJournal());
  }, []);

  const goBack = React.useCallback(() => {
    dispatch(RoutingCreators.goBack());
  }, [dispatch]);

  return (
    <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.BG_BEIGE]}>
      <TopBar />
      <ContentContainer>
        <FlatList
          ListHeaderComponent={<View style={styles.title}>
              <Button type="flat" onPress={goBack}>
                <Icon color={Colors.PRIMARY_TEXT} name="chevron-left" size={scale(28)} />
              </Button>
              <Text style={styles.titleText}>{t('My Journal')}</Text>
              <Text />
            </View>
          }
          style={styles.list}
          data={entries}
          keyExtractor={(item) => `entry-${item.id}`}
          renderItem={({item, index}) => <JournalTile entry={item} index={index} />}
          scrollEnabled
        />
      </ContentContainer>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  background: {
    height: '100%',
    width: '100%',
  },
  self: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    minHeight: Dimensions.get('window').height
  },
  title: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    borderBottomWidth: 1,
    borderBottomColor: Colors.GREEN_TWO,
    marginBottom: scale(16)
  },
  titleText: {
    color: Colors.BTN_PRIMARY,
    fontFamily: Fonts.BOLD,
    fontSize: scale(36),
    marginTop: scale(8),
  },
  list: {
    marginHorizontal: scale(16),
  },
});

const mapStateToProps = state => ({
  ...journalSelectors.selectJournalEntries(state),
});

const mapDispatchToProps = dispatch => ({ dispatch });

export default connect(mapStateToProps, mapDispatchToProps)(Journal);
