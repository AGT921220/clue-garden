import React from 'react';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BottomTabBar } from 'react-navigation-tabs';

const BottomTabBarWithGradient = (props) => {
    return (
        <LinearGradient colors={props.colors} style={styles.linearGradient} start={[0, 0]} end={[0, 0.3]} >
            <View style={styles.tabContainer}>
                <BottomTabBar {...props} style={styles.bottomTabBar} />
            </View>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    linearGradient: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: '15%',
    },
    tabContainer: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1,
        paddingBottom: '10%',
    },
    bottomTabBar: {
        backgroundColor: 'transparent',
        borderTopWidth: 0,
    }
});

export default BottomTabBarWithGradient;