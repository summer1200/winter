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
  
  const data1 = [  {value: 10}, {value: 20}, {value: 40}, {value: 60}, ];
  const data2 = [  {value: 50}, {value: 80}, {value: 90}, {value: 70}, ];
  const pointerConfigProps = [
    ...commonPointerProps,
    { pointerConfig: { pointer1Color: 'green',persistPointer: true }, }, { pointerConfig: { pointer1Color: 'gray',persistPointer: true }, },
    {
      pointerConfig: {
        pointer1Color: 'yellow',
        pointer2Color: 'green',
        pointer3Color: 'blue',
        pointer4Color: 'gray',
        pointer5Color: 'black',
        persistPointer: true
      },
      data2: [{ value: 70 }, { value: 85 }, { value: 95 }, { value: 100 }],
      data1: [{ value: 50 }, { value: 80 }, { value: 90 }, { value: 70 }],
      data3: [{ value: 40 }, { value: 55 }, { value: 65 }, { value: 75 }],
      data4: [{ value: 25 }, { value: 35 }, { value: 45 }, { value: 55 }],
      data5: [{ value: 10 }, { value: 20 }, { value: 30 }, { value: 40 }],
    },
    {
      pointerConfig: {
        hidePointer1: true,persistPointer: true
      },
      data2: [{ value: 70 }, { value: 85 }, { value: 95 }, { value: 100 }],
    },
    {
      pointerConfig: {
        hidePointer2: true,persistPointer: true
      },
      data2: [{ value: 70 }, { value: 85 }, { value: 95 }, { value: 100 }],
    },
    {
      pointerConfig: {
        hidePointer3: true,persistPointer: true
      },
      data2: [{ value: 70 }, { value: 85 }, { value: 95 }, { value: 100 }],
      data3: [{ value: 40 }, { value: 55 }, { value: 65 }, { value: 75 }],
    },
    {
      pointerConfig: {
        hidePointer4: true,persistPointer: true
      },
      data2: [{ value: 70 }, { value: 85 }, { value: 95 }, { value: 100 }],
      data3: [{ value: 40 }, { value: 55 }, { value: 65 }, { value: 75 }],
      data4: [{ value: 25 }, { value: 35 }, { value: 45 }, { value: 55 }],
    },
    {
      pointerConfig: {
        hidePointer5: true,persistPointer: true
      },
      data2: [{ value: 70 }, { value: 85 }, { value: 95 }, { value: 100 }],
      data3: [{ value: 40 }, { value: 55 }, { value: 65 }, { value: 75 }],
      data4: [{ value: 25 }, { value: 35 }, { value: 45 }, { value: 55 }],
      data5: [{ value: 10 }, { value: 20 }, { value: 30 }, { value: 40 }],
    },
  ]

  const [selectedIndex, setSelectedIndex] = useState(null)
  const [searchValue, setSearchValue] = useState('')
  const [layoutList, setLayoutList] = useState(pointerConfigProps)

  const handleSearch = (value) => {
    const index = pointerConfigProps.findIndex(item => JSON.stringify(item).includes(value))
    setSelectedIndex(null)
    if(index !== -1) {
      setLayoutList(pointerConfigProps.filter(item => JSON.stringify(item).includes(value)))
    } else {
      alert('未找到匹配的图表')
      setLayoutList(pointerConfigProps)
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
                <Text>请点击并滑动条形图数据点，观察效果</Text>
                {selectedIndex === index?
                  <LineChart scrollRef={scrollref} data={lineData} {...item}></LineChart>
                  : (<Button title='点击显示图表' onPress={() => setSelectedIndex(index)} />)
                }
              </TestCase>
            )
          })
        }
        <TestCase itShould={`pointerConfig= { {pointerColorsForDataSet: ['green', 'yellow', 'blue', 'blue', 'black']}}
            dataSet = {[
              {data : [{ value: 50 }, { value: 80 }, { value: 90 }, { value: 70 },] },
              {data : [{ value: 10 }, { value: 20 }, { value: 30 }, { value: 40 }] }
            ]}`} tags={['C_API']}>
          <Text>请点击并滑动第一个顶点上显示的数据点，观察效果</Text>
          <LineChart pointerConfig= { {pointerColorsForDataSet: ['green', 'yellow', 'blue', 'blue', 'black'],persistPointer : true}}
            dataSet = {[
              {data : [{ value: 50 }, { value: 80 }, { value: 90 }, { value: 70 },] },
              {data : [{ value: 10 }, { value: 20 }, { value: 30 }, { value: 40 }] }
            ]}
          ></LineChart>
        </TestCase>


        <TestCase itShould={`data={${JSON.stringify(data1)}} secondaryData={${JSON.stringify(data2)}} pointerConfig= { {secondaryPointerColor: 'gray'} }`} tags={['C_API']}>
          <Text>请点击并滑动图形上显示的数据点，观察效果</Text>
          <LineChart scrollRef={scrollref} data={data1} secondaryData={data2} pointerConfig= { {secondaryPointerColor: 'gray',persistPointer : true} } ></LineChart>
        </TestCase>
        <TestCase itShould={`data={${JSON.stringify(data1)}} secondaryData={${JSON.stringify(data2)}} pointerConfig= { {secondaryPointerColor: 'green'} }`} tags={['C_API']}>
          <Text>请点击并滑动图形上显示的数据点，观察效果</Text>
          <LineChart scrollRef={scrollref} data={data1} secondaryData={data2} pointerConfig= { {secondaryPointerColor: 'green',persistPointer: true} } ></LineChart>
        </TestCase>
        <TestCase itShould={`data={${JSON.stringify(data1)}} secondaryData={${JSON.stringify(data2)}} pointerConfig= { {hideSecondaryPointer: true} }`} tags={['C_API']}>
          <Text>请点击并滑动图形上显示的数据点，观察效果</Text>
          <LineChart scrollRef={scrollref} data={data1} secondaryData={data2} pointerConfig= { {hideSecondaryPointer: true} } ></LineChart>
        </TestCase>
        <TestCase itShould={`data={${JSON.stringify(data1)}} secondaryData={${JSON.stringify(data2)}} pointerConfig= { {hideSecondaryPointer: false} }`} tags={['C_API']}>
          <Text>请点击并滑动图形上显示的数据点，观察效果</Text>
          <LineChart scrollRef={scrollref} data={data1} secondaryData={data2} pointerConfig= { {hideSecondaryPointer: false} } ></LineChart>
        </TestCase>

        <TestCase itShould="{
              pointerConfig: {
                pointerComponent: (items) => {
                  return (
                    <Text style={{ width: 30, height: 15, backgroundColor: '#000000', color: '#ffffff', borderRadius: 5 }}>pointerComponent</Text>
                  )
                }
              }
            }">
          <Text>请点击并滑动图形上显示的数据点，观察效果</Text>
          <LineChart scrollRef={scrollref} data={lineData} {...{
            pointerConfig: {
              pointerComponent: (items) => {
                return (
                  <Text style={{ width: 30, height: 15, backgroundColor: '#000000', color: '#ffffff', borderRadius: 5 }}>pointerComponent</Text>
                )
              }
            }
          }}></LineChart>
        </TestCase>
        <TestCase itShould="{
              pointerConfig: {
                pointerLabelComponent: (items) => {
                  return (
                    <Text style={{
                      backgroundColor:'black',
                      color: 'white',
                      fontSize: 14,
                      marginBottom: 6,
                      textAlign: 'center',
                    }}>{items[0].value}</Text>
                  )
                }
              }
            }">
          <Text>请点击并滑动图形上显示的数据点，观察效果</Text>
          <LineChart scrollRef={scrollref} data={lineData} {...{
            pointerConfig: {
              shiftPointerLabelX: 10,
              pointerLabelComponent: (items) => {
                return (
                  <Text style={{
                    backgroundColor: 'black',
                    color: 'white',
                    fontSize: 14,
                    marginBottom: 6,
                    textAlign: 'center',
                  }}>{items[0].value}</Text>
                )
              }
            }
          }}></LineChart>

        </TestCase>
        <TestCase itShould="{
              pointerConfig: {
                shiftPointerLabelX: 10,
                shiftPointerLabelY: 20,
                pointerLabelWidth: 40,
                pointerLabelHeight: 30,
                pointerLabelComponent: (items) => {
                  return (
                    <Text style={{
                      backgroundColor: 'black',
                      color: 'white',
                      fontSize: 14,
                      marginBottom: 6,
                      textAlign: 'center',
                    }}>{items[0].value}</Text>
                  )
                }
              }
            }">
          <Text>请点击并滑动图形上显示的数据点，观察效果</Text>

          <LineChart scrollRef={scrollref} data={lineData} {...{
            pointerConfig: {
              shiftPointerLabelX: 10,
              shiftPointerLabelY: 20,
              pointerLabelWidth: 40,
              pointerLabelHeight: 30,
              // autoAdjustPointerLabelPosition: true,
              pointerLabelComponent: (items) => {
                return (
                  <Text style={{
                    backgroundColor: 'black',
                    color: 'white',
                    fontSize: 14,
                    marginBottom: 6,
                    textAlign: 'center',
                  }}>{items[0].value}</Text>
                )
              }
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