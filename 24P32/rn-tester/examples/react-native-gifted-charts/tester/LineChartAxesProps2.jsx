import { useState, useRef } from 'react';
import { Button, ScrollView, Text, View, StyleSheet, TextInput } from 'react-native';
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

  const [selectedIndex, setSelectedIndex] = useState(null)
  const [searchValue, setSearchValue] = useState('')
  const [layoutList, setLayoutList] = useState(lineChartAxesProps)

  const handleSearch = (value) => {
    const index = lineChartAxesProps.findIndex(item => JSON.stringify(item).includes(value))
    setSelectedIndex(null)
    if(index !== -1) {
      setLayoutList(lineChartAxesProps.filter(item => JSON.stringify(item).includes(value)))
    } else {
      alert('未找到匹配的图表')
      setLayoutList(lineChartAxesProps)
    }
  }

  return (
    <Tester>
      <View style={styles.serachContainer}>
        <TextInput 
          style={styles.searchInput}
          placeholder='筛选图表属性'
          value={searchValue}
          onChangeText={setSearchValue}
          onSubmitEditing={() => handleSearch(searchValue.replaceAll(`"`,`'`))}
        />
      </View>
      <ScrollView>
        {
          layoutList.slice(50, layoutList.length).map((item, index) => {
            return (
              <TestCase key={JSON.stringify(item)} itShould={JSON.stringify(item)} tags={['C_API']}>
                {selectedIndex === index?
                  <LineChart scrollRef={scrollref} data={lineData} {...item}></LineChart>
                  : (<Button title='点击显示图表' onPress={() => setSelectedIndex(index)} />)
                }
              </TestCase>
            )
          })
        }
        <View style={{height:100}}></View>
      </ScrollView>
    </Tester>
  )
}

const styles = StyleSheet.create({
  serachContainer: {
    padding: 10,
    backgroundColor: '#f5f5f5'
  },
  searchInput: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10
  }
})