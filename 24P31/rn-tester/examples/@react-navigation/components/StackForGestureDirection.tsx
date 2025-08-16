
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Pressable,
  Button
} from 'react-native';
import { Tester, TestSuite, TestCase } from '@rnoh/testerino';
import { NavigationContainer, ParamListBase } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type {
  StackNavigationProp,
  StackScreenProps,
} from '@react-navigation/stack';

type Props = StackScreenProps<ParamListBase>;

type ComButtonProps = {
  index: number
  title: string
}
const checkType = (obj: any) => {
  return Object.prototype.toString.call(obj).slice(8, -1)
}

const checkIsObject = (obj: any) => {
  return checkType(obj) === 'Object'
}

const ScreenListenerDataContext = React.createContext(null);

export const StackExamples = () => {
  const ToggleButton: React.FC<{
    title?: string,
    list: any[],
    initValue: any,
    onChange: Function
  }> = ({
    title,
    list,
    initValue,
    onChange
  }) => {
      let title1 = initValue, value1 = initValue;
      if (checkIsObject(initValue)) {
        title1 = initValue.title;
        value1 = initValue.value
      }

      let [state, setState] = useState(title1)

      return (
        <View style={{
          flexWrap: 'wrap',
          flexDirection: 'row',
          marginVertical: 5
        }}>
          <Text style={{ color: '#fff' }}>{title}：</Text>
          <View style={{
            borderWidth: 1,
            borderColor: '#eee',
            borderRadius: 2,
            flexWrap: 'wrap',
            flexDirection: 'row',
          }}>
            {
              list.map((key: any, index: number) => {
                let title = key, value = key;
                if (Object.prototype.toString.call(key).slice(8, -1) === 'Object') {
                  title = key.title;
                  value = key.value
                }
                return (
                  <Pressable
                    style={{
                      borderEndWidth: (index + 1) === list.length ? 0 : 1,
                      borderColor: '#eee',
                      backgroundColor: state === title ? '#0081f1' : '#ffffff',
                      paddingHorizontal: 6,
                    }}
                    key={index + ''} onPress={() => {
                      setState(title)
                      onChange(key)
                    }}
                  >
                    <Text>{title + ''}</Text>
                  </Pressable>
                )
              })
            }
          </View>
        </View>
      )
    }

  function HomeScreen({ navigation }: Props) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Home!</Text>
        <Button title='Go to Notifications' onPress={() => {
          navigation.navigate('Notifications', {
            itemId: 86,
          })
        }}></Button>
      </View>
    );
  }

  function NotificationsScreen({ navigation, route }: Props) {
    return (
      <ScrollView style={{ flex: 1 }}>
        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
          <Text>Notifications! itemId: {JSON.stringify(route?.params?.itemId)}</Text>
          <Button title='Go to Settings' onPress={() => {
            navigation.navigate('Settings')
          }}></Button>
          <Button title='Go back' onPress={() => {
            navigation.goBack()
          }}></Button>
          <Button
            title="Go to Notifications... again"
            onPress={() =>
              navigation.push('Notifications', {
                itemId: Math.floor(Math.random() * 100),
              })
            }
          />
          <Button
            title="replace Notifications"
            onPress={() =>
              navigation.replace('Notifications', {
                itemId: Math.floor(Math.random() * 100),
              })
            }
          />
        </View>
      </ScrollView>
    );
  }

  function SettingsScreen({ navigation }: Props) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Settings!</Text>
        <Button title='Go to Home' onPress={() => {
          navigation.navigate('Home')
        }}></Button>
        {
          navigation.canGoBack() ? <Button title='Go back' onPress={() => {
            navigation.goBack()
          }}></Button> : null
        }

      </View>
    );
  }

  function HomeScreenNest({ navigation }: Props) {
    const parentNavigation = navigation.getParent<StackNavigationProp<ParamListBase>>('uniId');
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Home!</Text>
        <Text>parentNavigation:{JSON.stringify(parentNavigation)}</Text>
        <Button title="go to parent settings" onPress={() => parentNavigation.navigate('Settings')} />
      </View>
    );
  }

  function HomeNest({ navigation }: Props) {
    return (
      <Tab.Navigator>
        <Tab.Screen
          name="HomeScreenNest"
          component={HomeScreenNest}

        />
      </Tab.Navigator>
    );
  }

  const Tab = createBottomTabNavigator();
  const Stack = createStackNavigator();

  interface State {
    [propName: string]: {
      platform?: string,
      testName?: '',
      type?: 'custom' | 'preview',
      description?: string,
      props?: {
        screenOptions?: {},
        [propName: string]: any,
      },
      value?: any,
      valueList?: any[],
      options?: boolean,
      extraOptions?: object
    };
  }

  const [state, setState] = useState<State>(() => {
    return {
      gestureDirection: {
        description: '手势方向',
        options: true,
        value: 'horizontal',
        valueList: [
          'horizontal',
          'horizontal-inverted',
          'vertical',
          'vertical-inverted',
        ],
        extraOptions: {
          gestureEnabled: true
        }
      }
    }
  })

  //组件按钮
  const [currentIndex, setIndex] = useState(0)

  const ComButton = ({ index, title }: ComButtonProps) => {
    return <Pressable onPress={() => {
      setIndex(index)
    }}>
      <View style={styles.comButton}>
        <Text style={styles.comButtonText}>打开{title}</Text>
      </View>
    </Pressable>
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar></StatusBar>
      <Tester style={{ flex: 1 }}>
          {
            Object.entries(state).map(([title, obj], index) => {
              let { platform, testName, type, props = {}, value, description = '', valueList = [], options, extraOptions } = obj
              if (index !== currentIndex) {
                return <ComButton index={index} title={title} key={title} />
              }
              let initOptions = {
                screenOptions: {
                }
              }

              if (!type) {
                if (options) {
                  initOptions = {
                    screenOptions: {
                      ...initOptions.screenOptions,
                      ...extraOptions,
                      [title]: checkIsObject(state?.[title].value) ? state?.[title].value.value : state?.[title].value
                    },

                  }
                } else {
                  initOptions = {
                    screenOptions: initOptions.screenOptions,
                    ...extraOptions,
                    [title]: checkIsObject(state?.[title].value) ? state?.[title].value.value : state?.[title].value
                  }
                }

                return <TestSuite name={(platform ? `[${platform}]` : '') + (testName || title)} key={title + state?.[title].value}>
                  <ToggleButton title={'切换' + title} list={valueList} initValue={value} onChange={(val: any) => {
                    setState({
                      ...state,
                      [title]: {
                        ...state?.[title],
                        value: val
                      }
                    })
                  }}></ToggleButton>
                  <TestCase itShould={description} tags={['C_API']}>
                    <View style={styles.container}>
                      <NavigationContainer>
                        <Stack.Navigator
                          {...initOptions}
                        >
                          <Stack.Screen name="Home" component={HomeScreen} />
                          <Stack.Screen name="Notifications" component={NotificationsScreen} />
                          <Stack.Screen name="Settings" component={SettingsScreen} />
                        </Stack.Navigator >
                      </NavigationContainer>
                    </View>
                  </TestCase>
                </TestSuite>
              }
            })
          }
      </Tester >
    </SafeAreaView >

  )
}

const styles = StyleSheet.create({
  container: {
    height: 350,
    overflow: 'hidden'
  },
  icon: {
    backgroundColor: 'blue'
  },
  textInput: {
    borderWidth: 1,
    width: 150
  },
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0
  },
  comButton: {
    borderWidth: 3,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 10,
    height: 50,
    backgroundColor: 'pink',
    borderColor: 'gray'
  },
  comButtonText: {
    // fontSize: 24,
  }
});

const stylesForUseCardAnimation = StyleSheet.create({
  layout: {
    height: 500,
    overflow: 'hidden'
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  dataContainer: {
    width: '100%',
    marginTop: 20,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 10,
    color: '#333',
    flex: 1,
  },
  dataText: {
    fontSize: 14,
    color: '#666',
    flex: 3,
  },
});


export default StackExamples