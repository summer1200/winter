import * as React from 'react';
import { ScrollView, StyleSheet, View, Dimensions, Text } from 'react-native';
import { Tester, TestSuite, TestCase } from '@rnoh/testerino';
import SwiperFlatList from 'react-native-swiper-flatlist';
import { SwiperFlatListWithGestureHandler } from 'react-native-swiper-flatlist/WithGestureHandler';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
const { width, height } = Dimensions.get('window');
const colors = ['tomato', 'thistle', 'skyblue', 'teal'];
export default () => {
    const swiperData = [
        { id: '1', title: '第一页', backgroundColor: 'tomato' },
        { id: '2', title: '第二页', backgroundColor: 'skyblue' },
        { id: '3', title: '第三页', backgroundColor: 'gold' },
        { id: '4', title: '第四页', backgroundColor: 'pink' },
    ];

    const renderSwiperItem = ({ item }) => (
        <View style={[styles.swiperItem, { backgroundColor: item.backgroundColor }]}>
            <Text style={styles.swiperText}>{item.title}</Text>
        </View>
    );
    const [toastMessage, setToastMessage] = React.useState<string>('');
    const [showToast, setShowToast] = React.useState<boolean>(false);

    const showToastMessage = (message: string) => {
        setToastMessage(message);
        setShowToast(true);
        setTimeout(() => {
            setShowToast(false);
        }, 1500);
    };


    const handleViewableItemsChanged = React.useCallback(({ viewableItems }) => {
        if (viewableItems.length > 0) {
            console.log('可视项:', viewableItems[0].index);
            showToastMessage(`可视项:${viewableItems[0].index}`)
        }
    }, []);
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <Tester>
                <TestSuite name="SwiperFlatList测试">
                    <ScrollView>
                        <TestCase itShould="自定义可视项配置 (SwiperFlatList minimumViewTime: 500,viewAreaCoveragePercentThreshold: 80)">
                            <View style={styles.swiperContainer}>
                                <SwiperFlatList
                                    data={swiperData}
                                    renderItem={renderSwiperItem}
                                    showPagination
                                    viewabilityConfig={{
                                        // 项目需要覆盖至少 80% 的视窗区域
                                        minimumViewTime: 500,
                                        waitForInteraction: true,
                                        viewAreaCoveragePercentThreshold: 80,
                                        itemVisiblePercentThreshold: undefined
                                    }}
                                    onViewableItemsChanged={handleViewableItemsChanged}
                                    getItemLayout={(data, index) => ({
                                        length: styles.swiperContainer.width,  // 每个项目的固定宽度
                                        offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                                        index: index,
                                    })}
                                />
                                {showToast && (
                                    <View
                                        style={{
                                            position: 'absolute',
                                            bottom: 20,
                                            left: 20,
                                            right: 20,
                                            backgroundColor: 'rgba(0, 0, 0, 0.8)',
                                            paddingHorizontal: 16,
                                            paddingVertical: 12,
                                            borderRadius: 8,
                                            zIndex: 1000,
                                        }}
                                    >
                                        <Text style={{ color: 'white', textAlign: 'center', fontSize: 14 }}>
                                            {toastMessage}
                                        </Text>
                                    </View>
                                )}
                            </View>
                        </TestCase>
                        <TestCase itShould="自定义可视项配置 (SwiperFlatList minimumViewTime: 3000,viewAreaCoveragePercentThreshold: 50)">
                            <View style={styles.swiperContainer}>
                                <SwiperFlatList
                                    data={swiperData}
                                    renderItem={renderSwiperItem}
                                    showPagination
                                    viewabilityConfig={{
                                        // 项目需要覆盖至少 50% 的视窗区域
                                        minimumViewTime: 3000,
                                        waitForInteraction: true,
                                        viewAreaCoveragePercentThreshold: 50,
                                        itemVisiblePercentThreshold: undefined
                                    }}
                                    onViewableItemsChanged={handleViewableItemsChanged}
                                    getItemLayout={(data, index) => ({
                                        length: styles.swiperContainer.width,  // 每个项目的固定宽度
                                        offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                                        index: index,
                                    })}
                                />
                                {showToast && (
                                    <View
                                        style={{
                                            position: 'absolute',
                                            bottom: 20,
                                            left: 20,
                                            right: 20,
                                            backgroundColor: 'rgba(0, 0, 0, 0.8)',
                                            paddingHorizontal: 16,
                                            paddingVertical: 12,
                                            borderRadius: 8,
                                            zIndex: 1000,
                                        }}
                                    >
                                        <Text style={{ color: 'white', textAlign: 'center', fontSize: 14 }}>
                                            {toastMessage}
                                        </Text>
                                    </View>
                                )}
                            </View>
                        </TestCase>
                        <TestCase itShould="自定义可视项配置 (SwiperFlatListWithGestureHandler minimumViewTime: 500,viewAreaCoveragePercentThreshold: 80)">
                            <View style={styles.swiperContainer}>
                                <SwiperFlatListWithGestureHandler
                                    data={swiperData}
                                    renderItem={renderSwiperItem}
                                    showPagination
                                    viewabilityConfig={{
                                        // 项目需要覆盖至少 80% 的视窗区域
                                        minimumViewTime: 500,
                                        waitForInteraction: true,
                                        viewAreaCoveragePercentThreshold: 80,
                                        itemVisiblePercentThreshold: undefined
                                    }}
                                    onViewableItemsChanged={handleViewableItemsChanged}
                                    getItemLayout={(data, index) => ({
                                        length: styles.swiperContainer.width,  // 每个项目的固定宽度
                                        offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                                        index: index,
                                    })}
                                />
                                {showToast && (
                                    <View
                                        style={{
                                            position: 'absolute',
                                            bottom: 20,
                                            left: 20,
                                            right: 20,
                                            backgroundColor: 'rgba(0, 0, 0, 0.8)',
                                            paddingHorizontal: 16,
                                            paddingVertical: 12,
                                            borderRadius: 8,
                                            zIndex: 1000,
                                        }}
                                    >
                                        <Text style={{ color: 'white', textAlign: 'center', fontSize: 14 }}>
                                            {toastMessage}
                                        </Text>
                                    </View>
                                )}
                            </View>
                        </TestCase>
                        <TestCase itShould="自定义可视项配置 (SwiperFlatListWithGestureHandler minimumViewTime: 3000,viewAreaCoveragePercentThreshold: 50)">
                            <View style={styles.swiperContainer}>
                                <SwiperFlatListWithGestureHandler
                                    data={swiperData}
                                    renderItem={renderSwiperItem}
                                    showPagination
                                    viewabilityConfig={{
                                        // 项目需要覆盖至少 50% 的视窗区域
                                        minimumViewTime: 3000,
                                        waitForInteraction: true,
                                        viewAreaCoveragePercentThreshold: 50,
                                        itemVisiblePercentThreshold: undefined
                                    }}
                                    onViewableItemsChanged={handleViewableItemsChanged}
                                    getItemLayout={(data, index) => ({
                                        length: styles.swiperContainer.width,  // 每个项目的固定宽度
                                        offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                                        index: index,
                                    })}
                                />
                                {showToast && (
                                    <View
                                        style={{
                                            position: 'absolute',
                                            bottom: 20,
                                            left: 20,
                                            right: 20,
                                            backgroundColor: 'rgba(0, 0, 0, 0.8)',
                                            paddingHorizontal: 16,
                                            paddingVertical: 12,
                                            borderRadius: 8,
                                            zIndex: 1000,
                                        }}
                                    >
                                        <Text style={{ color: 'white', textAlign: 'center', fontSize: 14 }}>
                                            {toastMessage}
                                        </Text>
                                    </View>
                                )}
                            </View>
                        </TestCase>
                    </ScrollView>
                </TestSuite>
            </Tester>
        </GestureHandlerRootView>
    );
};

const styles = StyleSheet.create({

    swiperContainer: {
        width: width * 0.7,
        height: height * 0.3,
        marginVertical: 20,
        alignSelf: 'center',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 10,
    },
    swiperItem: {
        width: width * 0.7,
        height: height * 0.3,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
    },
    swiperText: {
        fontSize: 24,
        color: 'white',
        fontWeight: 'bold',
    },
    child: {
        height: height * 0.5,
        width,
        justifyContent: 'center',
    },
    text: {
        fontSize: width * 0.1,
        textAlign: 'center',
    },
    indexText: {
        fontSize: 11,
        backgroundColor: 'transparent',
        textAlign: 'center',
        fontWeight: 'bold',
    },
});