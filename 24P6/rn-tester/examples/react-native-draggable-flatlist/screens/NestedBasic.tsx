import React, { useState, useRef } from "react";
import { Text, StyleSheet, View, Button } from "react-native";
import DraggableFlatList, 
    {
        NestableScrollContainer,
        NestableDraggableFlatList,
        ScaleDecorator,
        RenderItemParams,
} from "react-native-draggable-flatlist";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { runOnJS } from "react-native-reanimated";
import { Tester, Filter, TestCase, TestSuite } from '@rnoh/testerino';

export function getColor(i: number, numItems: number) {
    const multiplier = 255 / (numItems - 1);
    const colorVal = i * multiplier;
    return `rgb(${colorVal}, ${Math.abs(128 - colorVal)}, ${255 - colorVal})`;
}

const mapIndexToData = (d: any, index: number, arr: any[]) => {
    const backgroundColor = getColor(index, arr.length);
    return {
        text: `${index}`,
        key: `key-${backgroundColor}`,
        backgroundColor,
    };
}

export type Item = ReturnType<typeof mapIndexToData>;

const NUM_ITEMS = 10;
const initialData: Item[] = [...Array(NUM_ITEMS)].map(mapIndexToData);

export default function Basic() {
    const [data, setData] = useState(initialData);
    const nestedableDraggableListRef = useRef<React.ElementRef<typeof NestableDraggableFlatList>>(null);
    const scrollContainerRef = useRef(null);

    const renderItem = ({ item, drag, isActive, getPanGestureRef }: RenderItemParams<Item> & { getPanGestureRef?: () => any }) => {
        const panRef = getPanGestureRef?.();
        const longPress = Gesture.LongPress()
            .simultaneousWithExternalGesture(panRef || [])
            .onStart(() => {
                console.log("LongPress.onStart", {
                    key: item.key,
                });
                runOnJS(drag)();
            })
            .onEnd((_e, success) => {
                console.log("LongPress.onEnd", { success });
            });

        return (
            <ScaleDecorator>
                <GestureDetector gesture={longPress}>
                    <View
                        style={[
                            styles.rowItem,
                            { backgroundColor: isActive ? "red" : item.backgroundColor },
                        ]}
                    >
                        <Text style={styles.text}>{item.text}</Text>
                    </View>
                </GestureDetector>
            </ScaleDecorator>
        );
    };
    const renderPlaceholderFunction = ({ item, index }: { item: Item; index: number }) => {
        return (
        <View style={[
            { backgroundColor: `${item.backgroundColor}30` } // 30% 透明度
        ]}>
            <Text>拖动 "{item.text}"</Text>
        </View>
        );
    };
     const scrollToTop = () => {
        console.log("liqi scrollToTop");
        scrollContainerRef.current?.scrollTo({ y: 0, animated: true });
        
    };
    return (
        <Tester style={{ flex: 1, marginTop: 30 }}>
            <View style={{ flex: 1 }}>
                {/* 控制按钮 */}
                <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
                    <Button title="滚动到顶部" onPress={scrollToTop}  />
                </View>
                <NestableScrollContainer style={{ backgroundColor: 'seashell' }}  ref={scrollContainerRef}>
                    <NestableDraggableFlatList
                        data = {data}
                        ref = {nestedableDraggableListRef}
                        onDragBegin = {(index) => {
                            console.log("onDragBegin", { index });
                        }}
                        onPlaceholderIndexChange ={(index) => {
                            console.log("onPlaceholderIndexChange", { index });
                        }}
                        onDragEnd = {({ data, from, to }) => {
                            console.log("onDragEnd", { from, to });
                            setData(data);
                        }}
                        keyExtractor = {(item) => item.key}
                        renderItem = {renderItem}
                        onScrollOffsetChange = {(offset) => {
                            console.log('onScrollOffsetChange:', offset);
                        }}
                        onRelease = {(index) => {
                            console.log('onRelease:', index);
                        }}
                        containerStyle = {styles.listContainer}
                        activationDistance = {20}
                        animationConfig = {{
                            damping: 10, 
                            mass: 0.5,
                            stiffness: 300, 
                            overshootClamping: false,
                        }}
                        
                        renderPlaceholder = {renderPlaceholderFunction}
                        autoscrollThreshold = {100}
                        autoscrollSpeed = {200}
                    />
                </NestableScrollContainer>
            </View>
        </Tester>
    );
}

const styles = StyleSheet.create({
    listContainer: {
        flex: 1,
        backgroundColor: "#bcaaaaff",
        width: '100%',
        borderWidth: 10,
        borderColor: '#db347fff',
        borderRadius: 24,
    },
    rowItem: {
        height: 100,
        alignItems: "center",
        justifyContent: "center",
    },
    text: {
        color: "white",
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
    },
});
