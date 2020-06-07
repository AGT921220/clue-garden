import React from 'react';
import { Text, StyleSheet, View, Dimensions } from 'react-native';
import { connect } from 'react-redux';
import { LinearGradient } from 'expo-linear-gradient';
import { journalSelectors, JournalCreators, RoutingCreators } from '@clue-garden/core';
import { scale } from 'react-native-size-matters';
import { FlatList } from 'react-native';

import TopBar from '../components/TopBar';
import ContentContainer from '../components/ContentContainer';
import JournalTile from './journal/JournalTile';
import { Colors, Fonts } from '../constants';
import { translate as t } from '../intl';

const Journal = ({ entries, dispatch }) => {
  React.useEffect(() => {
    dispatch(JournalCreators.requestSyncJournal());
  }, []);

  return (
    <LinearGradient style={styles.background} colors={[Colors.WHITE, Colors.BG_BEIGE]}>
      <TopBar />
      <ContentContainer>
        <FlatList
          ListHeaderComponent={<View style={styles.title}>
              <Text style={styles.titleText}>{t('My Journal')}</Text>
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
    justifyContent: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.GREEN_TWO,
    paddingBottom: scale(8),
    marginBottom: scale(16)
  },
  titleText: {
    color: Colors.TITLES,
    fontFamily: Fonts.BOLD,
    fontSize: scale(24),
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
