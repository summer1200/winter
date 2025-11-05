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
  const focusprops = [
    { focusedDataPointIndex: 1, }, { focusedDataPointIndex: 2, },
    { focusedDataPointIndex: 1, focusedDataPointShape: 'circular' },
    { focusedDataPointIndex: 2, focusedDataPointShape: 'rectangular' },
    { focusedDataPointIndex: 1, focusedDataPointWidth: 20, focusedDataPointHeight: 20, focusedDataPointColor: 'red', focusedDataPointRadius: 20, },
    { focusedDataPointIndex: 2, focusedDataPointShape: 'rectangular', focusedDataPointWidth: 20, focusedDataPointHeight: 20, focusedDataPointColor: 'blue', },
    { showDataPointOnFocus: true, areaChart: true, focusEnabled: true },
    { showDataPointOnFocus: false, areaChart: true, focusEnabled: false, },
    { showStripOnFocus: true, showDataPointOnFocus: true, areaChart: true, focusEnabled: true },
    { showStripOnFocus: false, showDataPointOnFocus: true, areaChart: true, focusEnabled: true },
    { showTextOnFocus: true, showDataPointOnFocus: true, areaChart: true, focusEnabled: true, showValuesAsDataPointsText: true },
    { showTextOnFocus: false, showDataPointOnFocus: true, areaChart: true, focusEnabled: true, showValuesAsDataPointsText: true },
    { stripHeight: 20, stripWidth: 30, stripColor: 'red', stripOpacity: 0.9, showStripOnFocus: true, areaChart: true, focusEnabled: true },
    { stripHeight: 60, stripWidth: 40, stripColor: 'green', stripOpacity: 0.5, showStripOnFocus: true, areaChart: true, focusEnabled: true },
  ]

  const [pressText, setPressText] = useState('');

  const [selectedIndex, setSelectedIndex] = useState(null)
  const [searchValue, setSearchValue] = useState('')
  const [layoutList, setLayoutList] = useState(focusprops)

  const handleSearch = (value) => {
    const index = focusprops.findIndex(item => JSON.stringify(item).includes(value))
    setSelectedIndex(null)
    if(index !== -1) {
      setLayoutList(focusprops.filter(item => JSON.stringify(item).includes(value)))
    } else {
      alert('未找到匹配的图表')
      setLayoutList(focusprops)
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
          layoutList.map((item, index) => {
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
        <TestCase itShould="{
              focusEnabled:true,
              unFocusOnPressOut: true,
              onFocus: () => {
                setPressText('onFocus被触发');
              }
            }">
          <Text>请点击图形上显示的数据点触发onFocus，{pressText}</Text>
          <LineChart scrollRef={scrollref} data={lineData} {...{
            focusEnabled: true,
            unFocusOnPressOut: true,
            onFocus: () => {
              setPressText('onFocus被触发');
            }
          }}></LineChart>
        </TestCase>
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