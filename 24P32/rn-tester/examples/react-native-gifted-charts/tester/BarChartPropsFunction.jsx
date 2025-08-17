import { useRef, useState } from "react";
import { Button, ScrollView, Text, View } from "react-native";
import { BarChart } from "react-native-gifted-charts";
import { Tester, TestCase } from "@rnoh/testerino";


export default function () {
  const [pressProText, setPressProText] = useState('');
  const [onLongPressText, setOnLongPress] = useState('');
  const [onPressOutText, setOnPressOut] = useState('');
  const [onStartReached, setOnStartReached] = useState('');
  const [onEndReached, setOnEndReached] = useState('');
  const scrollRef = useRef();

  const data = [
    { value: 50, label: '50', },
    { value: 60, label: '60', },
    { value: 70, label: '70', },
    { value: 80, label: '80', },
    { value: 90, label: '90', },
    { value: 100, label: '100' },
    { value: 110, label: '110' },
    { value: 50, label: '50', },
    { value: 60, label: '60', },
    { value: 70, label: '70', },
    { value: 80, label: '80', },
    { value: 90, label: '90', },
    { value: 100, label: '100' },
    { value: 110, label: '110' },
  ];

  return (
    <Tester>
      <ScrollView>
        <TestCase itShould={'function'} tags={['C_API']}>
          <Text>请点击条形图触发onPress方法:{pressProText}</Text>
          <Text>请长按条形图触发onLongPress方法:{onLongPressText}</Text>
          <Text>请长按条形图并释放触发onPressOut方法:{onPressOutText}</Text>
          <Text>横向滚动到最右侧条形图触发onEndReached方法:{onEndReached}</Text>
          <Text>横向滚动到最左侧条形图触发onStartReached方法:{onStartReached}</Text>
          <BarChart
            data={data}
            scrollref={scrollRef}
            onPress={() => {
              setPressProText('触发onPress方法');
            }}
            onLongPress={() => {
              setOnLongPress('触发onLongPress方法');
            }}
            onPressOut={() => {
              setOnPressOut('触发onPressOut方法');
            }}
            onEndReached={() => {
              setOnEndReached('触发onEndReached方法');
            }}
            onStartReached={() => {
              setOnStartReached('触发onStartReached方法');
            }}></BarChart>
        </TestCase>
        <View style={{ height: 100 }}></View>
      </ScrollView>
    </Tester >

  )
}