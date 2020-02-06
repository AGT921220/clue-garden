import React from 'react';
import PropTypes from 'prop-types';
import { FlatList, StyleSheet } from 'react-native';
import { scale } from 'react-native-size-matters';

const Accordion = ({ data, renderItem, HeaderComponent }) => {
  const [selected, setSelected] = React.useState(-1);

  const toggleExpand = React.useCallback(index => () => {
    if (selected === index) {
      setSelected(-1);
    } else {
      setSelected(index);
    }
  }, [setSelected, selected]);

  return (
    <FlatList
      showsVerticalScrollIndicator={false}
      keyExtractor={(item, index) => `${index}-${JSON.stringify(item)}`}
      style={styles.self}
      data={data}
      extraData={selected}
      renderItem={({ item, index }) => renderItem({ item, expanded: index === selected, toggleFn: toggleExpand(index) })}
      ListHeaderComponent={HeaderComponent}
      contentContainerStyle={{ paddingBottom: scale(100) }}
    />
  );
}

const styles = StyleSheet.create({
  self: {
    width: '90%',
    marginHorizontal: '5%',
  },
});

Accordion.propTypes = {
  HeaderComponent: PropTypes.node,
  data: PropTypes.arrayOf(PropTypes.any).isRequired,
  renderItem: PropTypes.func.isRequired,
};

Accordion.defaultProps = {
  HeaderComponent: null,
};

export default Accordion;
