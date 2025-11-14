import * as React from 'react';
import { Alert, StyleSheet, View, Dimensions, Text, ScrollView } from 'react-native';
import { Tester, TestSuite, TestCase } from '@rnoh/testerino';
import { SwiperFlatListWithGestureHandler } from 'react-native-swiper-flatlist/WithGestureHandler';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import SwiperFlatList from 'react-native-swiper-flatlist';
const { width, height } = Dimensions.get('window');
export default () => {
    const swiperData = [
        { id: '1', title: '第一页', backgroundColor: 'tomato' },
        { id: '2', title: '第二页', backgroundColor: 'skyblue' },
        { id: '3', title: '第三页', backgroundColor: 'gold' },
        { id: '4', title: '第四页', backgroundColor: 'pink' },
    ];

    const renderSwiperItem = ({ item }) => (
        <View style={[styles.slide, { backgroundColor: item.backgroundColor }]}>
            <Text style={styles.slideText}>{item.title}</Text>
        </View>
    );

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <Tester>
                <ScrollView>
                    <TestSuite name="SwiperFlatList">
                        <TestCase itShould="索引变化回调 (onChangeIndex)">
                            <View style={styles.testContainer}>
                            <SwiperFlatList
                                data={swiperData.slice(0, 3)}
                                renderItem={renderSwiperItem}
                                showPagination
                                onChangeIndex={({ index, prevIndex }) => {
                                    if (prevIndex !== undefined && index !== undefined && prevIndex !== index) {
                                        console.log(`Index changed from ${prevIndex} to ${index}`);
                                        Alert.alert(`页面从 ${prevIndex} 切换到 ${index}`)
                                    }
                                }}
                                getItemLayout={(data, index) => ({
                                    length: styles.testContainer.height,
                                    offset: styles.testContainer.height * index,
                                    index: index,
                                })}
                            />
                        </View>
                    </TestCase>
                </TestSuite>
                <TestSuite name="SwiperFlatListWithGestureHandler">
                    <TestCase itShould="索引变化回调 (onChangeIndex)">
                        <View style={styles.testContainer}>
                            <SwiperFlatListWithGestureHandler
                                data={swiperData.slice(0, 3)}
                                renderItem={renderSwiperItem}
                                showPagination
                                onChangeIndex={({ index, prevIndex }) => {
                                    if (prevIndex !== undefined && index !== undefined && prevIndex !== index) {
                                        console.log(`Index changed from ${prevIndex} to ${index}`);
                                        Alert.alert(`页面从 ${prevIndex} 切换到 ${index}`)
                                    }
                                }}
                                getItemLayout={(data, index) => ({
                                    length: styles.testContainer.height,
                                    offset: styles.testContainer.height * index,
                                    index: index,
                                })}
                            />
                        </View>
                    </TestCase>
                </TestSuite>
            </ScrollView>
        </Tester>
        </GestureHandlerRootView >
    );
};

const styles = StyleSheet.create({
    testContainer: {
        width: width * 0.7,
        height: height * 0.3,
        alignSelf: 'center',
        borderColor: '#ddd',
        borderRadius: 10,
    },
    slide: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        height: height * 0.3,
        width: width * 0.7,
    },
    slideText: {
        fontSize: 24,
        color: 'white',
        fontWeight: 'bold',
    },
});

