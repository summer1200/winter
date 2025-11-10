import React, { useState } from 'react';
import { Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { runOnJS } from 'react-native-reanimated';
import {
    NestableScrollContainer,
    NestableDraggableFlatList,
    ScaleDecorator,
    RenderItemParams,
} from 'react-native-draggable-flatlist';

import { mapIndexToData, Item } from '../utils';
import { Tester, Filter, TestCase, TestSuite } from '@rnoh/testerino';

const NUM_ITEMS = 5;
const NUM_ITEMS2 = 6;
const NUM_ITEMS3 = 6;
const NUM_ITEMS4 = 8;
const NUM_ITEMS5 = 8;

const initialData1: Item[] = [...Array(NUM_ITEMS)].map(mapIndexToData);
const initialData2: Item[] = [...Array(NUM_ITEMS2)].map(mapIndexToData);
const initialData3: Item[] = [...Array(NUM_ITEMS3)].map(mapIndexToData);
const initialData4: Item[] = [...Array(NUM_ITEMS4)].map(mapIndexToData);
const initialData5: Item[] = [...Array(NUM_ITEMS5)].map(mapIndexToData);
export default function Basic() {
    const [data1, setData1] = useState(initialData1);
    const [data2, setData2] = useState(initialData2);
    const [data3, setData3] = useState(initialData3);
    const [data4, setData4] = useState(initialData4);
    const [data5, setData5] = useState(initialData5);

    const renderItem = (params: RenderItemParams<Item>) => {
        const { item, drag, isActive, getPanGestureRef } = params;

        const panRef = getPanGestureRef?.();
        const longPress = Gesture.LongPress()
            // 关键点：与容器 Pan 同时识别，避免手势仲裁阻断 move 更新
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

    const keyExtractor = (item: Item) => item.key;

    return (
        <Tester style={{ flex: 1, marginTop: 30 }}>
            <NestableScrollContainer style={{ backgroundColor: 'seashell' }}>
                <Header text={'List 1'} />
                <NestableDraggableFlatList
                    data={data1}
                    onDragEnd={({ data }) => setData1(data)}
                    keyExtractor={keyExtractor}
                    renderItem={renderItem}
                    dragItemOverflow = {true}
                />
                <Header text={'List 2'} />
                <NestableDraggableFlatList
                    data={data2}
                    onDragEnd={({ data }) => setData2(data)}
                    keyExtractor={keyExtractor}
                    renderItem={renderItem}
                    debug = {true}
                />
                <Header text={'List 3'} />
                <NestableDraggableFlatList
                    data={data3}
                    onDragEnd={({ data }) => setData3(data)}
                    keyExtractor={keyExtractor}
                    renderItem={renderItem}
                    debug = {false}
                />
                <Header text={'List 4'} />
                <NestableDraggableFlatList
                    data={data4}
                    onDragEnd={({ data }) => setData4(data)}
                    keyExtractor={keyExtractor}
                    renderItem={renderItem}
                    activationDistance={100} //激活距离
                />
                <Header text={'List 5'} />
                <NestableDraggableFlatList
                    data={data5}
                    onDragEnd={({ data }) => setData5(data)}
                    keyExtractor={keyExtractor}
                    renderItem={renderItem}
                    activationDistance={10} //激活距离
                />
            </NestableScrollContainer>
        </Tester>
    );
}

function Header({ text }: { text: string }) {
    return (
        <View>
            <Text
                style={{
                    fontSize: 24,
                    fontWeight: 'bold',
                    padding: 24,
                    color: '#555',
                }}>
                {text}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    rowItem: {
        height: 60,
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        color: 'white',
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
    },
});
