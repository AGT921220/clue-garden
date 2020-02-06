import React from 'react';
import PropTypes from 'prop-types';
import { FlatList, StyleSheet } from 'react-native';
import { scale } from 'react-native-size-matters';

const Accordion = ({ data, style, renderItem, scrollEnabled, HeaderComponent, FooterComponent }) => {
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
      style={style}
      data={data}
      extraData={selected}
      renderItem={({ item, index }) => renderItem({ item, expanded: index === selected, toggleFn: toggleExpand(index) })}
      ListHeaderComponent={HeaderComponent}
      ListFooterComponent={FooterComponent}
      contentContainerStyle={{ paddingBottom: scale(100) }}
      scrollEnabled={scrollEnabled}
    />
  );
}

Accordion.propTypes = {
  style: PropTypes.oneOfType([PropTypes.object, PropTypes.arrayOf(PropTypes.object)]),
  HeaderComponent: PropTypes.node,
  FooterComponent: PropTypes.node,
  data: PropTypes.arrayOf(PropTypes.any).isRequired,
  renderItem: PropTypes.func.isRequired,
  scrollEnabled: PropTypes.bool,
};

Accordion.defaultProps = {
  style: {},
  HeaderComponent: null,
  FooterComponent: null,
  scrollEnabled: true,
};

export default Accordion;
