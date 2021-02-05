import React from 'react';
import { View, TouchableWithoutFeedback, Animated, StyleSheet } from 'react-native';
import PropTypes from 'prop-types';
import { scale } from 'react-native-size-matters';

import { Colors, Dimen, Fonts } from '../../constants';
import { tappedRegion } from './vectors';
import roulette from '../../assets/roulette.png';

const Roulette = ({ width, items, onPress, style, progressPerTopic }) => {
    const [params, setParams] = React.useState();
    const [scaleAnim] = React.useState(new Animated.Value(0));
    const [fadeAnim] = React.useState(new Animated.Value(0));
    const [rotateAnim] = React.useState(new Animated.Value(0));

    const onLayout = React.useCallback(e => {
        if (params) {
            return;
        }

        const { width } = e.nativeEvent.layout;
        const radius = width / 2;
        const sectionWidth = 360 / items.length;
        const rotationOffset = 0;
        const centralOffset = 50;

        setParams({ radius, sectionWidth, rotationOffset, centralOffset });
    }, [params, setParams]);

    const _onPress = React.useCallback(e => {
        e.stopPropagation();
        const tapLocation = { x: e.nativeEvent.locationX - params.radius, y: params.radius - e.nativeEvent.locationY };
        const idx = tappedRegion(params, tapLocation);

        if (idx === -1) {
            return;
        }

        const tapped = items[(idx + 1) % items.length];
        onPress(tapped);
    }, [params, onPress]);

    React.useEffect(() => {
        Animated.parallel([
            Animated.timing(
                rotateAnim,
                {
                    toValue: 1,
                    duration: 600,
                    useNativeDriver: true,
                }
            ),
            Animated.sequence([
                Animated.timing(
                    scaleAnim,
                    {
                        toValue: 1.1,
                        duration: 500,
                        useNativeDriver: true,
                    }
                ),
                Animated.timing(
                    scaleAnim,
                    {
                        toValue: 1,
                        duration: 100,
                        useNativeDriver: true,
                    }
                ),
                Animated.timing(
                    fadeAnim,
                    {
                        toValue: 1,
                        duration: 9,
                        useNativeDriver: true,
                    }
                )
            ],)
        ]).start();
    }, []);

    const spin = rotateAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg']
    });

    const wisdom = progressPerTopic.find(p => p.name === 'wisdom')
    const focus = progressPerTopic.find(p => p.name === 'focus')
    const nature = progressPerTopic.find(p => p.name === 'nature')
    const love = progressPerTopic.find(p => p.name === 'love')
    const wonder = progressPerTopic.find(p => p.name === 'wonder')
    const hope = progressPerTopic.find(p => p.name === 'hope')
    const purity = progressPerTopic.find(p => p.name === 'purity')

    return (
        <TouchableWithoutFeedback style={style} onPress={_onPress}>
            <View style={{position: 'relative'}}>
                <Animated.Text style={[styles.fractions, {opacity: fadeAnim, left: (width / 2.9), top: (width / 4.0)}]}>
                    {`${wisdom.done}/${wisdom.total}`}
                </Animated.Text>
                <Animated.Text style={[styles.fractions, {opacity: fadeAnim, right: (width / 2.8), top: (width / 4.0)}]}>
                    {`${focus.done}/${focus.total}`}
                </Animated.Text>
                <Animated.Text style={[styles.fractions, {opacity: fadeAnim, right: (width / 6), top: (width / 2.2)}]}>
                    {`${nature.done}/${nature.total}`}
                </Animated.Text>
                <Animated.Text style={[styles.fractions, {opacity: fadeAnim, right: (width / 5), bottom: (width / 5.0)}]}>
                    {`${love.done}/${love.total}`}
                </Animated.Text>
                <Animated.Text style={[styles.fractions, {opacity: fadeAnim, left: (width / 2.1), bottom: (width / 14)}]}>
                    {`${wonder.done}/${wonder.total}`}
                </Animated.Text>
                <Animated.Text style={[styles.fractions, {opacity: fadeAnim, left: (width / 5), bottom: (width / 5.1)}]}>
                    {`${hope.done}/${hope.total}`}
                </Animated.Text>
                <Animated.Text style={[styles.fractions, {opacity: fadeAnim, left: (width / 8), top: (width / 2.2)}]}>
                    {`${purity.done}/${purity.total}`}
                </Animated.Text>
                <Animated.Image
                    style={{ height: width, width, transform: [{ scale: scaleAnim }, { rotate: spin }], zIndex: 1 }}
                    onLayout={onLayout}
                    source={roulette}
                    resizeMode="contain"
                />
            </View>
        </TouchableWithoutFeedback>
    );
}

const styles = StyleSheet.create({
    fractions: {
        position: 'absolute',
        zIndex: 2,
        color: Colors.BG_BEIGE,
        fontFamily: Fonts.BLACK,
        fontSize: Dimen.FONT_SIZE_SMALL,
    }
})

Roulette.propTypes = {
    width: PropTypes.number,
    items: PropTypes.array.isRequired,
    progressPerTopic: PropTypes.arrayOf(PropTypes.shape({
        name: PropTypes.string,
        done: PropTypes.number,
        total: PropTypes.number,
    })).isRequired,
    onPress: PropTypes.func,
    style: PropTypes.object,
};

Roulette.defaultProps = {
    width: scale(300),
    onPress: () => {},
    style: {},
};

export default Roulette;
