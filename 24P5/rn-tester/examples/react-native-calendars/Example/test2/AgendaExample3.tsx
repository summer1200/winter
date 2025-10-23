import React, { useState, useCallback } from 'react';
import { Alert, StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { Agenda, DateData, AgendaEntry, AgendaSchedule } from 'react-native-calendars';
import testIDs from '../testIDs';
import { TestCase, Tester, TestSuite } from '@rnoh/testerino';

export function AgendaExample3() {
    // 渲染每个日程项
    const renderItem = useCallback((reservation: AgendaEntry, isFirst: boolean) => {
        const fontSize = isFirst ? 16 : 14;
        const color = isFirst ? 'black' : '#43515c';

<<<<<<< HEAD
=======
        return (
            <TouchableOpacity
                testID={testIDs.agenda.ITEM}
                style={[styles.item, { height: reservation.height }]}
                key={reservation.day}
            >
                <Text style={{ fontSize, color }}>{reservation.name}</Text>
            </TouchableOpacity>
        );
    }, []);

    // 渲染空白日期
    const renderEmptyDate = useCallback(() => {
        return (
            <View style={styles.emptyDate}>
                <Text>This is empty date!</Text>
            </View>
        );
    }, []);

    // 判断行是否变化（用于性能优化）
    const rowHasChanged = useCallback((r1: AgendaEntry, r2: AgendaEntry) => {
        return r1.name !== r2.name;
    }, []);

>>>>>>> 6c532e3ab731995ffa1a7edd8302f2b916b97622
    return <ScrollView style={styles.container}
        scrollEnabled={false}
    >


<Tester>
            <TestSuite name='onDateChange'>
                <TestCase itShould="test Calendar onDateChanged function"
                    assert={({ expect, state }) => {
                        expect(state).to.be.true;
                    }}
                    initialState={false}
                    tags={['C_API']}
                    arrange={({ setState }) => {
                        return <View style={{ height: 190 }}>
                            <Agenda
                                testID={testIDs.agenda.CONTAINER}
                                items={{
                                    '2012-05-22': [{ name: 'item 1' }],
                                    '2012-05-23': [{ name: 'item 2' }],
                                    '2012-05-24': [{ name: 'item 3' }],
                                    '2012-05-25': [{ name: 'item 4' }]
                                }}
                                selected={'2012-05-22'}
                                renderItem={renderItem}
                                renderEmptyDate={renderEmptyDate}
                                rowHasChanged={rowHasChanged}
                                showClosingKnob={true}
                                onDayChange={() => {
                                    setState(true)
                                }}
                            />
                        </View>
                    }}
                >
                </TestCase>
            </TestSuite>
            <TestSuite name='onCalendarToggled'>
                <TestCase
                    itShould="test Agenda onCalendarToggled function"
                    assert={({ expect, state }) => {
                        expect(state).to.be.true;
                    }}
                    initialState={false}
                    tags={['C_API']}
                    arrange={({ setState }) => {
                        return <View style={{ height: 200 }}>
                            <Agenda
                                testID={testIDs.agenda.CONTAINER}
                                items={{
                                    '2012-05-22': [{ name: 'item 1' }],
                                    '2012-08-23': [{ name: 'item 2' }],
                                    '2012-09-24': [{ name: 'item 3' }],
                                    '2012-11-25': [{ name: 'item 4' }]
                                }}
                                selected={'2012-05-23'}
                                renderItem={renderItem}
                                renderEmptyDate={renderEmptyDate}
                                rowHasChanged={rowHasChanged}
                                showClosingKnob={true}
                                onCalendarToggled={() => {
                                    setState(true)
                                }}
                            />
                        </View>
                    }}
                >
                </TestCase>
            </TestSuite>
        </Tester>
    </View >
}

// 样式保持不变
const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: 1800,
    },
    item: {
        backgroundColor: 'white',
        flex: 1,
        borderRadius: 5,
        padding: 10,
        marginRight: 10,
        marginTop: 17,
    },
    emptyDate: {
        height: 15,
        flex: 1,
        paddingTop: 30,
    },
    customDay: {
        margin: 10,
        fontSize: 24,
        color: 'green',
    },
    dayItem: {
        marginLeft: 34,
    },
});
