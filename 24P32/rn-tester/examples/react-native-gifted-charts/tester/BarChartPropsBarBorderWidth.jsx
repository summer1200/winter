import { ScrollView ,View, StyleSheet, TextInput, Button} from "react-native";
import { BarChart } from "react-native-gifted-charts";
import { Tester, TestCase } from "@rnoh/testerino";
import { useState } from 'react'

export default function () {
  const data = [
    { value: 50, label: '50', },
    { value: 60, label: '60', },
    { value: 70, label: '70', },
    { value: 80, label: '80', },
    { value: 90, label: '90', },
    { value: 100, label: '100' },
    { value: 110, label: '110' }];

  const barChartProps = [
    { barBorderWidth: 5 }, { barBorderWidth: 10 },
    { barBorderWidth: 5, barBorderColor: 'red' }, { barBorderWidth: 5, barBorderColor: 'blue' },
    { barBorderWidth: 5, barBorderRadius: 10 }, { barBorderWidth: 5, barBorderRadius: 20 },
    { barBorderWidth: 5, barBorderTopLeftRadius: 10 }, { barBorderWidth: 5, barBorderTopLeftRadius: 20 },
    { barBorderWidth: 5, barBorderTopRightRadius: 10 }, { barBorderWidth: 5, barBorderTopRightRadius: 20 },
    { barBorderWidth: 5, barBorderBottomLeftRadius: 10 }, { barBorderWidth: 5, barBorderBottomLeftRadius: 20 },
    { barBorderWidth: 5, barBorderBottomRightRadius: 10 }, { barBorderWidth: 5, barBorderBottomRightRadius: 20 },
  ]

  const [selectedIndex, setSelectedIndex] = useState(null)
  const [searchValue, setSearchValue] = useState('')
  const [layoutList, setLayoutList] = useState(barChartProps)

  const handleSearch = (value) => {
    const index = barChartProps.findIndex(item => JSON.stringify(item).includes(value))
    setSelectedIndex(null)
    if(index !== -1) {
      setLayoutList(barChartProps.filter(item => JSON.stringify(item).includes(value)))
    } else {
      alert('未找到匹配的图表')
      setLayoutList(barChartProps)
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
            return (<TestCase itShould={JSON.stringify(item)} key={JSON.stringify(item)} tags={['C_API']}>
              {selectedIndex === index?
                <BarChart data={data}  {...item}></BarChart>
                : (<Button title='点击显示图表' onPress={() => setSelectedIndex(index)} />)
              }
            </TestCase>)
          })
        }
        <View style={{height:100}}></View>
      </ScrollView>
    </Tester >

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