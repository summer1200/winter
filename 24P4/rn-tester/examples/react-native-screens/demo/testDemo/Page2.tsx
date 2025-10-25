// Page2.tsx
import React, { FC } from 'react';
import { View, Text, ScrollView, Button, StyleSheet }  from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-native-oh-tpl/stack';

const Stack = createStackNavigator();

const Page2: FC = ( {navigation} ) => { 
    return (
        <View style={styles.container}>
            <ScrollView>
                <Text>这是第二页的内容</Text>

            </ScrollView>
            <Button title="跳转到第三页" onPress={() => navigation.navigate('Page3')} />
            <Button title="返回" onPress={() => navigation.goBack()} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        height: 60
    },
});

export default Page2;