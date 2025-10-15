import React, { useState } from "react";
import { View, Text, Button, PixelRatio } from "react-native";
import {TestCase, Tester} from "@react-native-oh-tpl/testerino"
import { getStatusBarHeight } from 'react-native-status-bar-height';

const App = (props) => {
    let [statusBarHeight,setData] = useState<number>(0);
    const getstatusbarHeight = () => {
    statusBarHeight = getStatusBarHeight(false);
    setData(statusBarHeight) 
    console.debug(statusBarHeight);
  };
  
  return (
    <Tester style={{flex: 1 , marginTop: 30}}>
        <TestCase itShould={"getstatusbarHeight"}>
          <View style={{ margin: 50, flexDirection: "column", justifyContent: "center" }}>
            <View>
              <Button
              title="getStatusBarHeight"
              onPress={() => getstatusbarHeight()}
              />
              <Text>{"statusBarHeight: "+JSON.stringify(statusBarHeight)+" dp"}</Text>
              <Text>{"statusBarHeight: "+JSON.stringify(PixelRatio.getPixelSizeForLayoutSize(statusBarHeight))+" px"}</Text>
            </View>
          </View>
        </TestCase>
    </Tester>
  );
};

    export default {
      displayName: "react-native-status-bar-height",
      framework: "React",
      category: "UI",
      title: "react-native-status-bar-height",
      documentationURL: "https://gitee.com/react-native-oh-library/usage-docs/blob/master/zh-cn/react-native-status-bar-height.md",
      description: "help you to get status bar height",
      examples: [
        {
          title: "react-native-status-bar-height",
          render: function (): any {
            return <App/>;
          },
        },
      ],
    };