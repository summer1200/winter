import React, { useState, useRef, useCallback, useMemo } from 'react';
import { View, Text, Button, StyleSheet, ScrollView } from 'react-native';
import { Calendar, CalendarList, Agenda, LocaleConfig, ExpandableCalendar, CalendarProvider } from 'react-native-calendars';
import { Tester, TestCase, TestSuite } from '@rnoh/testerino';
import { getTheme, themeColor, } from '../mocks/theme';
import { agendaItems, getMarkedDates } from '../mocks/agendaItems';
import { Colors } from 'react-native/Libraries/NewAppScreen';

export function CalendarProviderExample5() {
    const ITEMS: any[] = agendaItems;
    const INITIAL_DATE_ONE = '2022-07-07';
    const INITIAL_DATE_TWO = '2022-07-08';
    const INITIAL_DATE_THREE = '2022-07-09';
    const theme = useRef(getTheme());
    const todayBtnTheme = useRef({
        todayButtonTextColor: themeColor
    });

    const [selectedDate, setSelectedDate] = useState(INITIAL_DATE_ONE);

    const marked = useMemo(() => {
        return {
            [selectedDate]: {
                selected: true,
                disableTouchEvent: true,
                selectedColor: '#5E60CE',
                selectedTextColor: 'white'
            }
        };
    }, [selectedDate]);


    return <ScrollView style={styles.calendar}>

        <Tester>
            <TestSuite name='onMonthChange'>
                <TestCase itShould="test Calendar onMonthChange function"
                    assert={({ expect, state }) => {
                        expect(state).to.be.true;
                    }}
                    initialState={false}
                    tags={['C_API']}
                    arrange={({ setState }) => {
                        return <CalendarProvider
                            date={INITIAL_DATE_THREE}
                            onMonthChange={(month: any, updateSource: any) => {
                                setSelectedDate(month)
                                setState(true)
                            }}
                        >
                            <ExpandableCalendar markedDates={marked} />
                        </CalendarProvider>
                    }}
                >
                </TestCase>
            </TestSuite>
        </Tester>

        <Tester>
            <TestSuite name='todayButtonStyle'>
                <TestCase itShould="test CalendarProvider todayButtonStyle property  ">
                    <CalendarProvider

                        date={ITEMS[1]?.title}
                        showTodayButton
                        disabledOpacity={0.6}
                       // todayBottomMargin={5}
                        todayButtonStyle={styles.item}
                        theme={todayBtnTheme.current}
                    >
                        <ExpandableCalendar markedDates={marked} />
                    </CalendarProvider>
                </TestCase>
            </TestSuite>
        </Tester>


        <Tester>
            <TestSuite name='disableAutoDaySelection'>
                <TestCase itShould="自动选择日期功能禁用场景:AGENDA_SCROLL,MONTH_SCROLL,WEEK_SCROLL">
                    <CalendarProvider
                        date={INITIAL_DATE_ONE}
                        disableAutoDaySelection={[CalendarNavigationTypes.AGENDA_SCROLL, CalendarNavigationTypes.MONTH_SCROLL,CalendarNavigationTypes.WEEK_SCROLL]}
                        onDateChanged={(date) => {
                            console.log('日期改变为:', date, '但不会自动选择');
                        }}
                    >
                        <View style={{ height: 400 }}>
                            <ExpandableCalendar 
                                markedDates={marked}
                                onDayPress={(day) => {
                                    console.log('手动选择的日期:', day.dateString);
                                }}
                            />
                        </View>
                    </CalendarProvider>
                </TestCase>

                <TestCase itShould="自动选择日期功能禁用场景:MONTH_ARROWS,WEEK_ARROWS,TODAY_PRESS">
                    <CalendarProvider
                        date={INITIAL_DATE_TWO}
                        disableAutoDaySelection={[CalendarNavigationTypes.MONTH_ARROWS, CalendarNavigationTypes.WEEK_ARROWS,CalendarNavigationTypes.TODAY_PRESS]}
                        onDateChanged={(date) => {
                            console.log('日期改变为:', date, '并且自动选择了第一天');
                        }}
                    >
                        <View style={{ height: 400 }}>
                            <ExpandableCalendar 
                                markedDates={marked}
                                onDayPress={(day) => {
                                    console.log('选择的日期:', day.dateString);
                                }}
                            />
                        </View>
                    </CalendarProvider>
                </TestCase>
            </TestSuite>
        </Tester>

    </ScrollView >
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: '100%',
    },
    item: {
        width: '30%',
       // marginBottom: 5,
        borderColor: 'blue',
        borderWidth: 1,
    },
    itemText: {
        color: 'white',
        fontSize: 12,
    },
    calendar: {
        borderWidth: 1,
        borderColor: '#b6c1cd'

    }
})



const styless = StyleSheet.create({
    calendar: {
        paddingLeft: 20,
        paddingRight: 20
    },
    header: {
        backgroundColor: 'lightgrey'
    },
    section: {
        backgroundColor: Colors.lightThemeColor,
        color: 'grey',
        textTransform: 'capitalize'
    }
});



const stylesss = StyleSheet.create({
    container: {
        width: '100%',
        height: '100%',
    },
    item: {
        width: '30%',
        borderColor: 'blue',
        borderWidth: 1,
    },
    itemText: {
        color: 'white',
        fontSize: 12,
    },
    calendar: {
        borderWidth: 1,
        borderColor: '#b6c1cd'
    },
    compareTitle: {
        textAlign: 'center',
        fontWeight: 'bold',
        marginVertical: 8,
        fontSize: 12
    }
});
