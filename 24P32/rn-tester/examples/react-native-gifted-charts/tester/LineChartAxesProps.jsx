import { useState, useRef } from 'react';
import { Button, ScrollView, Text, View } from 'react-native';
import { Path, Stop, LinearGradient } from 'react-native-svg';
import { LineChart } from 'react-native-gifted-charts';
import { CurveType } from 'gifted-charts-core'
import { TestCase, TestSuite, Tester } from "@rnoh/testerino";
import { axesProps, commonPointerProps } from "../commonProps";

export default function () {
  const scrollref = useRef();
  const [lineData, setLineData] = useState([{ value: 50, label: '50' }, { value: 80, label: '80' }, { value: 90, label: '90' }, { value: 70, label: '70' }]);
  const lineChartAxesProps = [
    ...axesProps,
  { secondaryData: [0.055, 0.02, 0.1, 0.01, 0.05, 0.06], data: [{ value: 10 }, { value: 20 }, { value: 30 }], secondaryYAxis: { maxValue: 0.2, noOfSections: 4, showFractionalValues: true, roundToDigits: 3, yAxisColor: 'blue', showYAxisIndices: true, yAxisIndicesColor: 'blue', } },
  { secondaryData: [0.02, 0.055, 0.01, 0.05, 0.06], data: [{ value: 10 }, { value: 20 }, { value: 30 }], secondaryYAxis: { maxValue: 0.2, noOfSections: 4, showFractionalValues: true, roundToDigits: 3, yAxisColor: 'red', showYAxisIndices: true, yAxisIndicesColor: 'red', } }
  ]
  return (
    <Tester>
      <ScrollView>
        {
          lineChartAxesProps.map(item => {
            return (
              <TestCase key={JSON.stringify(item)} itShould={JSON.stringify(item)} tags={['C_API']}>
                <LineChart scrollRef={scrollref} data={lineData} {...item}></LineChart>
              </TestCase>
            )
          })
        }
        <View style={{height:100}}></View>
      </ScrollView>
    </Tester>
  )
}