import React from 'react';
import PropTypes from 'prop-types';
import { FlatList, StyleSheet } from 'react-native';
import { scale } from 'react-native-size-matters';

import AccordionContent from './accordion/AccordionContent';

const Accordion = ({ data, header }) => {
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
      keyExtractor={(item, index) => `${item.title}-${index}`}
      style={styles.self}
      data={data}
      extraData={selected}
      renderItem={({ item, index }) =>
        <AccordionContent item={item} expanded={index === selected} onPress={toggleExpand(index)} />}
      ListHeaderComponent={header}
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
  header: PropTypes.node,
  data: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string,
      content: PropTypes.string,
    })
  ),
};

Accordion.defaultProps = {
  header: null,
};

export default Accordion;
