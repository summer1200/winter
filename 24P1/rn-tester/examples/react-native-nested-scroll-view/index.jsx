
import ScrollViewTest from './test/ScrollViewTest';
import keyboardShouldPersistTapsTest from './keyboardShouldPersistTapsTest';
import React from 'react';
import { View, Text, Button } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


const Stack = createNativeStackNavigator();
class Entrance extends React.Component {
    onPress1 = () => {
        this.props.navigation.navigate('ScrollViewTest');
    }
    onPress2 = () => {
        this.props.navigation.navigate('keyboardShouldPersistTapsTest');
    }
   

    render() {
      return (
          <View style={{padding:14}}>
              <View style={{height:50}}>
                  <Button title="ScrollViewTest"  onPress={this.onPress1}></Button>
              </View>
              <View style={{height:50,marginTop:12}}>
                  <Button title="keyboardShouldPersistTaps_propTest"  onPress={this.onPress2}></Button>
              </View>
              
          </View>
      );
    }
};

class App extends React.Component {
    render() {
        return (
            <NavigationContainer>
                <Stack.Navigator initialRouteName="nestedScrollView组件测试">
                    <Stack.Screen name="react-native-nested-scroll-view" component={Entrance} />
                    <Stack.Screen name="ScrollViewTest" component={ScrollViewTest} />
                    <Stack.Screen name="keyboardShouldPersistTapsTest" component={keyboardShouldPersistTapsTest} />
                </Stack.Navigator>
            </NavigationContainer>
        );
    }
}
export default {
  displayName: "NestedScrollViewDemo",
  framework: "React",
  category: "UI",
  title: "NestedScrollViewDemo",
  documentationURL: "https://gitee.com/react-native-oh-library/usage-docs/blob/master/zh-cn/react-native-nested-scroll-view.md",
  description: "嵌套滚动视图组件",
  examples: [
    {
      title: "NestedScrollView",
      render: function (): any {
        return <App />;
      },
    },
  ],
};