import React from 'react';
import { TestCase, Tester, TestSuite } from '@rnoh/testerino';
import { View } from 'react-native';
import SafeAreaProviderBasic from './demo/SafeAreaProviderDemo';

export function SafeAreaProviderTest() {

    return (
        <Tester >
            <View style={{ width: '100%', height: '100%' }}>
                <SafeAreaProviderBasic />
            </View>
        </Tester >
    );
}