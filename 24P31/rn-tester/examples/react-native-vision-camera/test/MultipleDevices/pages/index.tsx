/*
 * Copyright (c) 2025 Huawei Device Co., Ltd.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomePage from './HomePage';
import Bar from "./BarPhone";
import WideFold from "./WideFold";
import TriFold from "./TriFold";
import DoubleFold from "./DoubleFold";
import { SafeAreaView, ScrollView, View } from 'react-native';

const Page = () => {
  const Stack = createNativeStackNavigator();
  return (
      <Stack.Navigator
        initialRouteName="homepage"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name='homepage' component={HomePage} />
        <Stack.Screen name='bar' component={Bar} />
        <Stack.Screen name='widefold' component={WideFold} />
        <Stack.Screen name='doublefold' component={DoubleFold} />
        <Stack.Screen name='trifold' component={TriFold} />
      </Stack.Navigator>
  )
}

export default Page;
