import * as React from 'react';
import { Alert, StyleSheet, TouchableOpacity, View, Dimensions, Text, ScrollView } from 'react-native';
import { Tester, TestSuite, TestCase } from '@rnoh/testerino';
import { SwiperFlatListWithGestureHandler } from 'react-native-swiper-flatlist/WithGestureHandler';
import { Pagination } from 'react-native-swiper-flatlist';
import { CustomPagination } from './CustomPagination'

const { width, height } = Dimensions.get('window');
// 轮播数据
const swiperData = [
  { id: '1', title: 'Screen 1', backgroundColor: 'tomato' },
  { id: '2', title: 'Screen 2', backgroundColor: 'skyblue' },
  { id: '3', title: 'Screen 3', backgroundColor: 'gold' },
  { id: '4', title: 'Screen 4', backgroundColor: 'lightgreen' },
  { id: '5', title: 'Screen 5', backgroundColor: 'violet' },
];

export default () => {
  const scrollRef = React.useRef<React.ComponentRef<typeof SwiperFlatListWithGestureHandler>>(null);
  const scrollRef2 = React.useRef<React.ComponentRef<typeof SwiperFlatListWithGestureHandler>>(null);
  const scrollRef3 = React.useRef<React.ComponentRef<typeof SwiperFlatListWithGestureHandler>>(null);
  const scrollRef4 = React.useRef<React.ComponentRef<typeof SwiperFlatListWithGestureHandler>>(null);


  const goToLastIndex = () => {
    scrollRef.current?.goToLastIndex();
  };
  const goToFirstIndex = () => {
    scrollRef.current?.goToFirstIndex();
  };
  const goToSecondIndex = () => {
    scrollRef.current?.scrollToIndex({ index: 1 });
  };
  const getCurrentIndex = () => {
    const currentIndex = scrollRef.current?.getCurrentIndex();
    Alert.alert(`the current index is ${currentIndex}`);
  };
  const getPrevIndex = () => {
    const prevIndex = scrollRef.current?.getPrevIndex();
    Alert.alert(`the previous index is ${prevIndex}`);
  };
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [currentIndex2, setCurrentIndex2] = React.useState(0);
  const [currentIndex3, setCurrentIndex3] = React.useState(0);
  const [currentIndex4, setCurrentIndex4] = React.useState(0);
  const [toastMessage, setToastMessage] = React.useState<string>('');
  const [showToast, setShowToast] = React.useState<boolean>(false);

  const showToastMessage = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 1500);
  };

  const renderSwiperItem = ({ item }) => (
    <View style={[styles.swiperItem, { backgroundColor: item.backgroundColor }]}>
      <Text style={styles.swiperText}>{item.title}</Text>
    </View>
  );

  // 处理可视项变化
  const handleViewableItemsChanged = React.useCallback(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      console.log('可视项:', viewableItems[0].index);
      showToastMessage(`可视项:${viewableItems[0].index}`)
    }
  }, []);

  const handlePaginationPress = () => {
    console.log('用户点击了');
    showToastMessage(`用户点击了分页器`)
    // 可以在这里添加额外的业务逻辑
  };

  // 处理滚动结束
  const handleMomentumScrollEnd = React.useCallback((event) => {
    console.log('滚动结束事件:', event);
    showToastMessage(`滚动结束事件`)
  }, []);

  return (
    <Tester>
      <TestSuite name="react-native-swiper-flatlist">
        <ScrollView>
          {/* 基础功能测试 */}
          <TestCase itShould="基础水平轮播 (默认) + 自动化测试id (e2eID)">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData}
                renderItem={renderSwiperItem}
                showPagination
                autoplay
                autoplayDelay={3}
                e2eID="Test1"
                vertical={false}
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
            </View>
          </TestCase>

          <TestCase itShould="使用children属性">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                showPagination
                autoplay
                autoplayDelay={2}
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              >
                <View style={[styles.swiperItem, { backgroundColor: 'red' }]}>
                  <Text style={styles.swiperText}>Child 1</Text>
                </View>
                <View style={[styles.swiperItem, { backgroundColor: 'green' }]}>
                  <Text style={styles.swiperText}>Child 2</Text>
                </View>
                <View style={[styles.swiperItem, { backgroundColor: 'blue' }]}>
                  <Text style={styles.swiperText}>Child 3</Text>
                </View>
              </SwiperFlatListWithGestureHandler>
            </View>
          </TestCase>
          <TestCase itShould="自定义起始索引 (index=1)">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData}
                renderItem={renderSwiperItem}
                index={1}
                showPagination
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
            </View>
          </TestCase>
          <TestCase itShould="自定义起始索引 (index=2)  + showPagination = {false}">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData}
                renderItem={renderSwiperItem}
                index={2}
                showPagination={false}
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
            </View>
          </TestCase>

          <TestCase itShould="预渲染单个项目 (renderItem) + data = 3 + showPagination = {true}">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData.slice(0, 3)}
                renderItem={renderSwiperItem}
                showPagination={true}
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
            </View>
          </TestCase>
          <TestCase itShould="预渲染所有项目 (renderAll={true})  + data = 5">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData}
                renderItem={renderSwiperItem}
                renderAll={true}
                showPagination
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
            </View>
          </TestCase>
          <TestCase itShould="不预渲染所有项目 (renderAll={false})  + data = 5">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData}
                renderAll={false}
                showPagination
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
            </View>
          </TestCase>
          <TestCase itShould="启用手势 (disableGesture = {false}) + showPagination={false}">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData.slice(0, 3)}
                renderItem={renderSwiperItem}
                disableGesture={false}
                showPagination={false}
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
            </View>
          </TestCase>
          <TestCase itShould="启用手势 (disableGesture = {false}) + showPagination={true}">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData.slice(0, 3)}
                renderItem={renderSwiperItem}
                disableGesture={false}
                showPagination={true}
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
            </View>
          </TestCase>
          <TestCase itShould="禁用手势 (disableGesture = {true}) + 禁用自动播放功能 autoplay= {false} + autoplayLoop= {false} ">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData.slice(0, 3)}
                renderItem={renderSwiperItem}
                disableGesture={true}
                showPagination
                autoplay={false}
                autoplayLoop={false}
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
            </View>
          </TestCase>

          {/* 自动播放功能测试 */}
          <TestCase itShould="自动播放+循环 (autoplay= {true} + autoplayLoop= {true} + autoplayDelay= {1} + autoplayLoopKeepAnimation= {false}">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData.slice(0, 3)}
                renderItem={renderSwiperItem}
                autoplay={true}
                autoplayLoop={true}
                autoplayDelay={1}
                showPagination={true}
                autoplayLoopKeepAnimation={false}
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
            </View>
          </TestCase>
          <TestCase itShould="自动播放+不循环 (autoplay= {true} + autoplayLoop= {false} + autoplayDelay= {1} + autoplayLoopKeepAnimation= {false}">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData.slice(0, 3)}
                renderItem={renderSwiperItem}
                autoplay={true}
                autoplayLoop={false}
                autoplayDelay={1}
                showPagination={true}
                autoplayLoopKeepAnimation={false}
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
            </View>
          </TestCase>
          <TestCase itShould="循环保持动画关闭 (autoplay= {true} + autoplayLoop= {true} + autoplayDelay= {1} + autoplayLoopKeepAnimation= {false}">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData.slice(0, 3)}
                renderItem={renderSwiperItem}
                autoplay={true}
                autoplayDelay={1}
                showPagination={true}
                autoplayLoop={true}
                autoplayLoopKeepAnimation={false}
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
            </View>
          </TestCase>
          <TestCase itShould="循环保持动画 (autoplayLoopKeepAnimation true) + autoplayDelay= {4} +autoplayLoopKeepAnimation= {true} + autoplayInvertDirection = {false}">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData.slice(0, 3)}
                renderItem={renderSwiperItem}
                autoplay
                autoplayLoopKeepAnimation={true}
                autoplayDelay={4}
                showPagination
                autoplayLoop={true}
                autoplayInvertDirection={false}
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
            </View>
          </TestCase>

          <TestCase itShould="反向自动播放 (autoplayInvertDirection) = {true}">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData.slice(0, 3)}
                renderItem={renderSwiperItem}
                autoplay
                index={2}
                autoplayInvertDirection={true}
                autoplayDelay={2}
                showPagination
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
            </View>
          </TestCase>

          <TestCase itShould="自定义可视项配置 (viewabilityConfig minimumViewTime: 500,waitForInteraction: false) + itemVisiblePercentThreshold: 80">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData}
                renderItem={renderSwiperItem}
                showPagination
                viewabilityConfig={{
                  minimumViewTime: 500,
                  waitForInteraction: false,
                  itemVisiblePercentThreshold: 80,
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

          <TestCase itShould="自定义可视项配置 (viewabilityConfig minimumViewTime: 500,waitForInteraction: true) + itemVisiblePercentThreshold: 30,">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData}
                renderItem={renderSwiperItem}
                showPagination
                viewabilityConfig={{
                  minimumViewTime: 500,
                  waitForInteraction: true,
                  itemVisiblePercentThreshold: 30,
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
          <TestCase itShould="自定义可视项配置 (viewabilityConfig minimumViewTime: 500,viewAreaCoveragePercentThreshold: 80)">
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
          <TestCase itShould="自定义可视项配置 (viewabilityConfig minimumViewTime: 3000,viewAreaCoveragePercentThreshold: 50)">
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
          {/* 分页器测试 */}
          <TestCase itShould="自定义分页器样式 paginationActiveColor + paginationDefaultColor">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData.slice(0, 3)}
                renderItem={renderSwiperItem}
                showPagination
                PaginationComponent={CustomPagination}
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
            </View>
          </TestCase>
          <TestCase itShould="自定义分页器 scrollToIndex 方法">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                ref={scrollRef4}
                data={swiperData.slice(0, 3)}
                renderItem={renderSwiperItem}
                showPagination
                onChangeIndex={({ index }) => setCurrentIndex4(index)}
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
              <Pagination
                size={(swiperData.slice(0, 3)).length}
                scrollToIndex={({ index }) => {
                  showToastMessage(`scrollToIndex : ${index}`)
                  scrollRef4.current?.scrollToIndex({ index })
                }}
                paginationIndex={currentIndex4} // 当前激活的索引
                paginationActiveColor="blue"
                paginationDefaultColor="gray"
                e2eID="swiper-flatlist-test"
              />
            </View>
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
          </TestCase>
          <TestCase itShould="自定义分页器 Pagination + size = 3 + e2eID:swiper-flatlist-test + paginationIndex = 1">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                ref={scrollRef2}
                data={swiperData.slice(0, 3)}
                renderItem={renderSwiperItem}
                showPagination
                onChangeIndex={({ index }) => setCurrentIndex3(index)}
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
              <Pagination
                size={(swiperData.slice(0, 3)).length}
                scrollToIndex={({ index }) => { scrollRef2.current?.scrollToIndex({ index }) }}
                paginationIndex={1} // 当前激活的索引
                paginationActiveColor="blue"
                paginationDefaultColor="gray"
                e2eID="swiper-flatlist-test"
              />
            </View>
          </TestCase>
          <TestCase itShould="自定义分页器 Pagination + size = 2 e2eID=swiper-flatlist-test6 + paginationIndex={currentIndex2} ">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                ref={scrollRef3}
                data={swiperData.slice(0, 2)}
                renderItem={renderSwiperItem}
                showPagination
                onChangeIndex={({ index }) => setCurrentIndex2(index)}
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
              <Pagination
                size={(swiperData.slice(0, 2)).length}
                scrollToIndex={({ index }) => { scrollRef3.current?.scrollToIndex({ index }) }}
                paginationIndex={currentIndex2} // 当前激活的索引
                paginationActiveColor="blue"
                paginationDefaultColor="gray"
                e2eID="swiper-flatlist-test6"
              />
            </View>
          </TestCase>
          <TestCase itShould="自定义分页颜色1 paginationActiveColor + paginationDefaultColor + e2eID">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData.slice(0, 3)}
                renderItem={renderSwiperItem}
                showPagination
                paginationActiveColor="red"
                paginationDefaultColor="gray"
                e2eID="swiper-flatlist-test"
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
            </View>
          </TestCase>
          <TestCase itShould="自定义分页颜色2 paginationActiveColor + paginationDefaultColor + e2eID">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData.slice(0, 3)}
                renderItem={renderSwiperItem}
                showPagination
                paginationActiveColor="pink"
                paginationDefaultColor="black"
                e2eID="swiper-flatlist-test2"
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
            </View>
          </TestCase>
          <TestCase itShould="使用分页点击 (onPaginationSelectedIndex)">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData.slice(0, 3)}
                ref={scrollRef}
                showPagination
                renderItem={renderSwiperItem}
                onPaginationSelectedIndex={handlePaginationPress}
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
          <TestCase itShould="禁用分页点击 (paginationTapDisabled)">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData.slice(0, 3)}
                renderItem={renderSwiperItem}
                showPagination
                paginationTapDisabled
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
            </View>
          </TestCase>

          {/* 自定义样式 */}
          <TestCase itShould="自定义分页样式1 paginationStyle + paginationStyleItem + paginationStyleItemActive + paginationStyleItemActive">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData.slice(0, 3)}
                renderItem={renderSwiperItem}
                showPagination
                paginationStyle={{ bottom: 20 }}
                paginationStyleItem={{ width: 10, height: 10, marginHorizontal: 5 }}
                paginationStyleItemActive={{ backgroundColor: 'yellow' }}
                paginationStyleItemInactive={{ backgroundColor: 'white' }}
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
            </View>
          </TestCase>

          <TestCase itShould="自定义分页样式2 paginationStyle + paginationStyleItem + paginationStyleItemActive + paginationStyleItemActive">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData.slice(0, 3)}
                renderItem={renderSwiperItem}
                showPagination
                paginationStyle={{ bottom: 15 }}
                paginationStyleItem={{ width: 20, height: 20, marginHorizontal: 10 }}
                paginationStyleItemActive={{ backgroundColor: 'blue' }}
                paginationStyleItemInactive={{ backgroundColor: 'green' }}
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
            </View>
          </TestCase>

          <TestCase itShould="PaginationComponent">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData.slice(0, 3)}
                renderItem={renderSwiperItem}
                showPagination
                PaginationComponent={(props) => (
                  <Pagination
                    {...props}
                    paginationDefaultColor={"blue"}
                    paginationActiveColor={"green"}
                  />
                )}
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              />
            </View>
          </TestCase>

          {/* onMomentumScrollEnd 测试 */}
          <TestCase itShould="滚动结束回调 (onMomentumScrollEnd)">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData.slice(0, 3)}
                renderItem={renderSwiperItem}
                showPagination
                onMomentumScrollEnd={handleMomentumScrollEnd}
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

          <TestCase itShould="索引变化回调 (onChangeIndex)">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                data={swiperData.slice(0, 3)}
                renderItem={renderSwiperItem}
                showPagination
                onChangeIndex={({ index, prevIndex }) => {
                  console.log(`Index changed from ${prevIndex} to ${index}`);
                  showToastMessage(`页面从 ${prevIndex} 切换到 ${index}`);
                }}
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

          {/* Ref 控制测试 */}
          <TestCase itShould="程序化控制 (使用Ref)">
            <View style={styles.swiperContainer}>
              <SwiperFlatListWithGestureHandler
                showPagination
                ref={scrollRef}
                index={2}
                paginationTapDisabled={false}
                onChangeIndex={({ index, prevIndex }) => {
                  console.log('example', { index, prevIndex });
                }}
                getItemLayout={(data, index) => ({
                  length: styles.swiperContainer.width,  // 每个项目的固定宽度
                  offset: styles.swiperContainer.width * index,  // 累计偏移量 = 宽度 × 索引
                  index: index,
                })}
              >
                <TouchableOpacity
                  style={[styles.swiperItem, { backgroundColor: 'salmon' }]}
                  onPress={goToLastIndex}
                >
                  <Text style={styles.text}>0 - Go to last index</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.swiperItem, { backgroundColor: 'skyblue' }]}
                  onPress={getPrevIndex}
                >
                  <Text style={styles.text}>1 - Press to get the previous index</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.swiperItem, { backgroundColor: 'tomato' }]}
                  onPress={getCurrentIndex}
                >
                  <Text style={styles.text}>2 - Press to get the current index</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.swiperItem, { backgroundColor: 'skyblue' }]}
                  onPress={goToSecondIndex}
                >
                  <Text style={styles.text}>3 - Go to the second index</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.swiperItem, { backgroundColor: 'teal' }]}
                  onPress={goToFirstIndex}
                >
                  <Text style={styles.text}>4 - Go to first index</Text>
                </TouchableOpacity>
              </SwiperFlatListWithGestureHandler>
            </View>
          </TestCase>
          <TestCase itShould="填充空位">
            <View style={styles.swiperContainer}>
            </View>
          </TestCase>
        </ScrollView>
      </TestSuite>
    </Tester>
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