import {useState, useRef} from 'react';
import {Button, ScrollView, Text, View, StyleSheet, TextInput} from 'react-native';
import {Path} from 'react-native-svg';
import {PopulationPyramid} from 'react-native-gifted-charts';
import {TestCase, TestSuite, Tester} from '@rnoh/testerino';

export default function () {
  const popData = [
    {left: 30, right: 40, midAxisLabel: '~115'},
    {left: 40, right: 44, midAxisLabel: '~105'},
    {left: 55, right: 57, midAxisLabel: '~95'},
    {left: 94, right: 87, midAxisLabel: '~85'},
    {left: 90, right: 88, midAxisLabel: '~75'},
    {left: 88, right: 86, midAxisLabel: '~65'},
  ];

  const populationPyramidProp = [
    {xAxisColor: 'red',showMidAxis: true ,width:350},
    {xAxisColor: 'blue',showMidAxis: true ,width:350},
    {xAxisThickness: 5,showMidAxis: true ,width:350},
    {xAxisThickness: 10,showMidAxis: true ,width:350},
    {xAxisType: 'solid',showMidAxis: true ,width:350},
    {xAxisType: 'dashed',showMidAxis: true ,width:350},
    {xAxisNoOfSections: 2,showMidAxis: false ,width:350},
    {xAxisNoOfSections: 3,showMidAxis: false ,width:350},
    {xAxisNoOfSections: 5,showMidAxis: false ,width:350},
    {showXAxisIndices: false,showMidAxis: true ,width:350},
    {showXAxisIndices: true,showMidAxis: true ,width:350},
    {xAxisIndicesWidth: 5, showXAxisIndices: true,showMidAxis: true ,width:350},
    {xAxisIndicesWidth: 10, showXAxisIndices: true,showMidAxis: true ,width:350},
    {xAxisIndicesHeight: 5, showXAxisIndices: true,showMidAxis: true ,width:350},
    {xAxisIndicesHeight: 10, showXAxisIndices: true,showMidAxis: true ,width:350},
    {xAxisIndicesColor: 'red', showXAxisIndices: true,showMidAxis: true ,width:350},
    {xAxisIndicesColor: 'blue', showXAxisIndices: true,showMidAxis: true ,width:350},
    {xAxisIndicesShiftY: 1,showMidAxis: true ,width:350},
    {xAxisIndicesShiftY: 10,showMidAxis: true ,width:350},
    {showXAxisLabelTexts: true,showMidAxis: true ,width:350},
    {showXAxisLabelTexts: false,showMidAxis: true ,width:350},
    {xAxisLabelFontSize: 14, showXAxisLabelTexts: true,showMidAxis: true ,width:350},
    {xAxisLabelFontSize: 18, showXAxisLabelTexts: true,showMidAxis: true ,width:350},
    {
      xAxisLabelColor: 'red',
      xAxisLabelFontStyle: 'normal',
      xAxisLabelFontSize: 14,
      showXAxisLabelTexts: true,
      showMidAxis: true ,width:350
    },
    {
      xAxisLabelColor: 'blue',
      xAxisLabelFontStyle: 'italic',
      xAxisLabelFontSize: 18,
      showXAxisLabelTexts: true,
      showMidAxis: true ,width:350
    },
    {
      // xAxisLabelColor: 'yellow',
      xAxisLabelColor: 'green',
      xAxisLabelFontStyle: 'oblique',
      xAxisLabelFontSize: 18,
      showXAxisLabelTexts: true,
      showMidAxis: true ,width:350
    },
    {
      xAxisLabelColor: 'red',
      xAxisLabelFontWeight: 'bold',
      xAxisLabelFontSize: 14,
      showXAxisLabelTexts: true,
      showMidAxis: true ,width:350
    },
    {
      xAxisLabelColor: 'red',
      xAxisLabelFontWeight: 'bolder',
      xAxisLabelFontSize: 14,
      showXAxisLabelTexts: true,
      showMidAxis: true ,width:350
    },
    {
      xAxisLabelColor: 'red',
      xAxisLabelFontWeight: 'lighter',
      xAxisLabelFontSize: 14,
      showXAxisLabelTexts: true,
      showMidAxis: true ,width:350
    },
    {
      xAxisLabelColor: 'red',
      xAxisLabelFontWeight: 100,
      xAxisLabelFontSize: 14,
      showXAxisLabelTexts: true,
      showMidAxis: true ,width:350
    },
    {
      xAxisLabelColor: 'red',
      xAxisLabelFontWeight: 200,
      xAxisLabelFontSize: 14,
      showXAxisLabelTexts: true,
      showMidAxis: true ,width:350
    },
    // { xAxisLabelColor: 'red', xAxisLabelFontFamily: 'cursive', xAxisLabelFontSize: 14, showXAxisLabelTexts: true },
    // { xAxisLabelColor: 'red', xAxisLabelFontFamily: 'auto', xAxisLabelFontSize: 14, showXAxisLabelTexts: true },
    // { xAxisLabelColor: 'red', xAxisLabelFontFamily: 'fangsong', xAxisLabelFontSize: 14, showXAxisLabelTexts: true },
    {
      xAxisLabelShiftX: 2,
      xAxisLabelColor: 'red',
      xAxisLabelFontSize: 14,
      showXAxisLabelTexts: true,
      showMidAxis: true ,width:350
    },
    {
      xAxisLabelShiftX: 10,
      xAxisLabelColor: 'red',
      xAxisLabelFontSize: 14,
      showXAxisLabelTexts: true,
      showMidAxis: true ,width:350
    },
    {
      xAxisLabelShiftY: 2,
      xAxisLabelColor: 'red',
      xAxisLabelFontSize: 14,
      showXAxisLabelTexts: true,
      showMidAxis: true ,width:350
    },
    {
      xAxisLabelShiftY: 5,
      xAxisLabelColor: 'red',
      xAxisLabelFontSize: 14,
      showXAxisLabelTexts: true,
      showMidAxis: true ,width:350
    },
    {
      xAxisLabelPrefix: '$',
      xAxisLabelColor: 'red',
      xAxisLabelFontSize: 14,
      showXAxisLabelTexts: true,
      showMidAxis: true ,width:350
    },
    {
      xAxisLabelPrefix: '￥',
      xAxisLabelColor: 'red',
      xAxisLabelFontSize: 14,
      showXAxisLabelTexts: true,
      showMidAxis: true ,width:350
    },
    {
      xAxisLabelSuffix: '$',
      xAxisLabelColor: 'red',
      xAxisLabelFontSize: 14,
      showXAxisLabelTexts: true,
      showMidAxis: true ,width:350
    },
    {
      xAxisLabelSuffix: '￥',
      xAxisLabelColor: 'red',
      xAxisLabelFontSize: 14,
      showXAxisLabelTexts: true,
      showMidAxis: true ,width:350
    },
  ];

  const [selectedIndex, setSelectedIndex] = useState(null)
  const [searchValue, setSearchValue] = useState('')
  const [layoutList, setLayoutList] = useState(populationPyramidProp)

  const handleSearch = (value) => {
    const index = populationPyramidProp.findIndex(item => JSON.stringify(item).includes(value))
    setSelectedIndex(null)
    if(index !== -1) {
      setLayoutList(populationPyramidProp.filter(item => JSON.stringify(item).includes(value)))
    } else {
      alert('未找到匹配的图表')
      setLayoutList(populationPyramidProp)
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
        {layoutList.map((item,index) => {
          {
            return (
              <TestCase
                key={JSON.stringify(item)}
                itShould={JSON.stringify(item)}
                tags={['C_API']}>
                  {selectedIndex === index?
                    <PopulationPyramid data={popData} {...item} />
                    : (<Button title='点击显示图表' onPress={() => setSelectedIndex(index)} />)
                  }
              </TestCase>
            );
          }
        })}
        <TestCase
          itShould="formatXAxisLabels: (label) => label"
          tags={['C_API']}>
          <PopulationPyramid
          showMidAxis={true} width={350}
            data={popData}
            {...{
              formatXAxisLabels: label => label,
            }}
          />
        </TestCase>
        <TestCase
          itShould='formatXAxisLabels: (label) => label+"$"'
          tags={['C_API']}>
          <PopulationPyramid
          showMidAxis={true} width={350}
            data={popData}
            {...{
              formatXAxisLabels: label => label + '$',
            }}
          />
        </TestCase>
        <View style={{height:100}}></View>
      </ScrollView>
    </Tester>
  );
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
