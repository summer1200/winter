import React, { useState } from 'react';
import {
  View,
  Text,
  Button,
  StyleSheet,
  ScrollView,
  FlatList,
  SectionList,
  TouchableOpacity,
  VirtualizedList,
} from 'react-native';
import { StackNavigationProp } from '@react-native-oh-tpl/stack';

// 定义导航参数类型
type RootStackParamList = {
  Page1: any;
  Page2: any;
};

type Page1NavigationProp = StackNavigationProp<RootStackParamList, 'Page1'>;

interface Props {
  navigation: Page1NavigationProp;
}

// 生成数据
const generateData = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({ key: i.toString(), title: `Item ${i}` }));
};

// 生成分段数据
const generateSectionData = (sectionCount: number, itemPerSection: number) => {
  return Array.from({ length: sectionCount }, (_, sectionIndex) => ({
    title: `Section ${sectionIndex}`,
    data: generateData(itemPerSection),
  }));
};

const data = generateData(50);
const itemData = data; // 避免变量名冲突
const sectionData = generateSectionData(5, 10);

const Page1: React.FC<Props> = ({ navigation }) => {
  const [componentType, setComponentType] = useState<
    'scrollView' | 'flatList' | 'sectionList' | 'virtualizedList'
  >('scrollView');
  const [showScreenOptions, setShowScreenOptions] = useState(false);

  // 为VirtualizedList准备的数据方法
  const getItem = (items: any[], index: number) => items[index];
  const getItemCount = (items: any[]) => items.length;

  // 动态渲染滚动组件
  const renderScrollComponent = () => {
    switch (componentType) {
      case 'scrollView':
        return (
          <ScrollView style={styles.scrollComponent}>
            {data.map(item => (
              <View key={item.key} style={styles.item}>
              <Text>这是第 {item.key} 个滚动项</Text>
              </View>
            ))}
          </ScrollView>
        );
      case 'flatList':
        return (
          <FlatList
            style={styles.scrollComponent}
            data={itemData}
            renderItem={({ item }) => (
              <View style={styles.item}>
              <Text>这是第 {item.title} 个滚动项</Text>
              </View>
            )}
            keyExtractor={item => item.key}
          />
        );
      case 'sectionList':
        return (
          <SectionList
            style={styles.scrollComponent}
            sections={sectionData}
            renderItem={({ item }) => (
              <View style={styles.item}>
              <Text>这是第 {item.title} 个滚动项</Text>
              </View>
            )}
            renderSectionHeader={({ section }) => (
              <View style={styles.sectionHeader}>
              <Text>这是第 {section.title} 个滚动项</Text>
              </View>
            )}
            keyExtractor={item => item.key}
          />
        );
      case 'virtualizedList':
        return (
          <VirtualizedList
            style={styles.scrollComponent}
            data={itemData}
            renderItem={({ item }) => (
              <View style={styles.item}>
              <Text>这是第 {item.title} 个滚动项</Text>
              </View>
            )}
            keyExtractor={item => item.key}
            getItem={getItem}
            getItemCount={getItemCount}
          />
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {/* 按钮控制区域 */}
      <View style={styles.buttonContainer}>
        <View style={styles.buttonRow}>
          <Button title="ScrollView" onPress={() => setComponentType('scrollView')} />
          <Button title="FlatList" onPress={() => setComponentType('flatList')} />
        </View>
        <View style={styles.buttonRow}>
          <Button title="SectionList" onPress={() => setComponentType('sectionList')} />
          <Button title="VirtualizedList" onPress={() => setComponentType('virtualizedList')} />
        </View>
      </View>
      
      {/* 当前选中的滚动组件显示 */}
      <View style={styles.currentComponentContainer}>
        <Text style={styles.currentComponentText}>
          当前滚动组件: {componentType.charAt(0).toUpperCase() + componentType.slice(1)}
        </Text>
      </View>
      
      {/* 动态渲染的滚动组件 */}
      {renderScrollComponent()}

      {/* 跳转到第二页的按钮 - 确保返回按钮配置生效 */}
      <View style={styles.navigationButtonContainer}>
        <Button 
          title="跳转到第二页" 
          onPress={() => {
            navigation.navigate('Page2');
          }} 
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  buttonContainer: {
    marginBottom: 16,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 8,
  },
  currentComponentContainer: {
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#e3f2fd',
    borderRadius: 8,
    marginBottom: 16,
  },
  currentComponentText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1976d2',
  },
  toggleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    marginBottom: 16,
  },
  toggleButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
  toggleButtonArrow: {
    fontSize: 12,
  },
  optionsTestContainer: {
    backgroundColor: '#f9f9f9',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
  },
  testTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  sectionSubtitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 8,
    color: '#333',
  },
  testButtonContainer: {
    marginBottom: 12,
  },
  scrollComponent: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  item: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  sectionHeader: {
    padding: 12,
    backgroundColor: '#e0e0e0',
    fontWeight: 'bold',
  },
  navigationButtonContainer: {
    marginTop: 16,
    marginBottom: 16,
  },
});

export default Page1;
