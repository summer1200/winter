/**
 * @format
 * @flow strict-local
 */

import React, { useEffect } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  ScrollView,
  View,
  Text,
  StatusBar,
  Button,
  Alert,
  Platform,
} from 'react-native';
import { Header, Colors } from 'react-native/Libraries/NewAppScreen';
import RNCalendarEvents from 'react-native-calendar-events';


//saveEvent
const calendarOptions = {
  name: 'test1',
  title: 'test1',
  color: "#aabbcc"
};


//fetchAllEvent
const fetchAllEventStartTime: string = "2025-09-14T08:30:45.123Z"
const fetchAllEventEndTime: string = "2025-09-17T08:30:45.123Z"

//
const recurrenceRuleSourceLibrary = {
  frequency: "monthly",
  endDate: (new Date().getTime() + 60 * 60 * 1000).toString(),
  occurrence: 1,
  interval: 1,
}
//save event
const calendarEventWritable = {
  id: "123456",
  recurrenceRule: recurrenceRuleSourceLibrary,
  startDate: "2025-09-15T08:30:45.123Z",
  endDate: "",
  calendarId: "1",
  allDay: false,
  recurrence: "daily",
  location: "ningbo",
  isDetached: true,
  url: "",
  notes: "notes",
  description: "description",
  timeZone: "timeZone",
}
function CalendarDemo() {
  async function deleteAllEvents() {
    let events = await RNCalendarEvents.fetchAllEvents(fetchAllEventStartTime, fetchAllEventEndTime);
    if (events.length > 0) {
      for (let event of events) {
        //删除每一个事件
        RNCalendarEvents.removeEvent(event.id);
      }
    }
  }
  useEffect(() => {
    deleteAllEvents()
  }, [])
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView>
        <ScrollView
          contentInsetAdjustmentBehavior="automatic"
          style={styles.scrollView}>
          <Header />
          <View style={styles.engine}>
            <Text style={styles.footer}>Engine: Hermes</Text>
          </View>

          <View style={styles.body}>
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Read/Write Auth</Text>
              <Text style={styles.sectionDescription}>
                <Button
                  title="Request auth"
                  onPress={() => {
                    RNCalendarEvents.requestPermissions().then(
                      (result: string) => {
                        Alert.alert('Auth requested', result);
                      },
                      (result: string) => {
                        console.error(result);
                      },
                    );
                  }}
                />
                <Text>{'\n'}</Text>
                <Button
                  title="Check auth"
                  onPress={() => {
                    RNCalendarEvents.checkPermissions().then(
                      (result: string) => {
                        Alert.alert('Auth check', result);
                      },
                      (result: string) => {
                        console.error(result);
                      },
                    );
                  }}
                />
              </Text>
            </View>
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Calendars</Text>
              <Text style={styles.sectionDescription}>
                <Button
                  title="Find calendars"
                  onPress={() => {
                    RNCalendarEvents.findCalendars().then(
                      (result) => {
                        Alert.alert(
                          'Calendars',
                          result
                            .reduce((acc: string[], cal) => {
                              acc.push(cal.title);
                              return acc;
                            }, [])
                            .join('\n'),
                        );
                      },
                      (result) => {
                        console.error(result);
                      },
                    );
                  }}
                />
              </Text>
            </View>
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>other function</Text>
              <Text style={styles.sectionDescription}>
                <Button
                  title="saveCalendar"
                  onPress={() => {
                    RNCalendarEvents.saveCalendar(calendarOptions).then(
                      (result) => {
                        Alert.alert('Save Calendar', JSON.stringify(result));
                      },
                      (result) => {
                        console.error(result);
                      },
                    );
                  }}
                />
                <Button
                  title="removeCalendar"
                  onPress={() => {
                    RNCalendarEvents.findCalendars().then(
                      (result) => {
                        RNCalendarEvents.removeCalendar(result.length > 1 ? result[1].id : "1").then(
                          (result) => {
                            Alert.alert('Remove Calendar', JSON.stringify(result));
                          },
                          (result) => {
                            console.error(result);
                          },
                        );
                      },
                      (result) => {
                        console.error(result);
                      },
                    );
                  }}
                />

                <Button
                  title="findEventById"
                  onPress={() => {
                    RNCalendarEvents.fetchAllEvents(fetchAllEventStartTime, fetchAllEventEndTime).then(
                      (result) => {
                        RNCalendarEvents.findEventById(result.length > 0 ? result[0].id : "1").then(
                          (result) => {
                            Alert.alert('find Event', JSON.stringify(result));
                          },
                          (result) => {
                            console.error(result);
                          },
                        );
                      },
                      (result) => {
                        console.error(result);
                      },
                    );
                  }}
                />

                <Button
                  title="fetchAllEvents"
                  onPress={() => {
                    RNCalendarEvents.fetchAllEvents(fetchAllEventStartTime, fetchAllEventEndTime).then(
                      (result) => {
                        Alert.alert('fetch all event', JSON.stringify(result));
                      },
                      (result) => {
                        console.error(result);
                      },
                    );
                  }}
                />

                <Button
                  title="saveEvent"
                  onPress={() => {
                    RNCalendarEvents.saveEvent("test23", calendarEventWritable).then(
                      (result) => {
                        Alert.alert('save event', JSON.stringify(result));
                      },
                      (result) => {
                        console.error(result);
                      },
                    );
                  }}
                />

                <Button
                  title="removeEvent"
                  onPress={() => {
                    RNCalendarEvents.fetchAllEvents(fetchAllEventStartTime, fetchAllEventEndTime).then(
                      (result) => {
                        RNCalendarEvents.removeEvent(result.length > 0 ? result[0].id : "1").then(
                          (result) => {
                            Alert.alert('Remove event', JSON.stringify(result));
                          },
                          (result) => {
                            console.error(result);
                          },
                        );
                      },
                      (result) => {
                        console.error(result);
                      },
                    );
                  }}
                />
              </Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    backgroundColor: Colors.lighter,
  },
  engine: {
    position: 'absolute',
    right: 0,
  },
  body: {
    backgroundColor: Colors.white,
  },
  sectionContainer: {
    marginTop: 32,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: Colors.black,
  },
  sectionDescription: {
    marginTop: 8,
    fontSize: 18,
    fontWeight: '400',
    color: Colors.dark,
  },
  highlight: {
    fontWeight: '700',
  },
  footer: {
    color: Colors.dark,
    fontSize: 12,
    fontWeight: '600',
    padding: 4,
    paddingRight: 12,
    textAlign: 'right',
  },
});

// export default CalendarDemo;

export default {
  displayName: "CalendarEventsDemo",
  framework: "React",
  category: "UI",
  title: "CalendarEventsDemo",
  documentationURL: "https://gitee.com/react-native-oh-library/usage-docs/blob/master/zh-cn/react-native-calendar-events.md",
  description: "在应用中读取、创建、更新和删除日历事件，适用于需要日历功能的应用场景",
  examples: [
    {
      title: "CalendarEvents",
      render: function (): any {
        return <CalendarDemo />;
      },
    },
  ],
};