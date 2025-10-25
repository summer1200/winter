// Page1.tsx
import React, { FC } from 'react';
import { View, Text, ScrollView, Button, StyleSheet }  from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-native-oh-tpl/stack';


const Stack = createStackNavigator();

const Page1: FC = ( {navigation} ) => { 
    const width = 256;
    const height = 256;
    const r = width * 0.33;
    return (
        <View style={styles.container}>           
            <ScrollView>
                <Text>这是第一页的内容</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>你可以在这里滚动</Text>
                <Text>更多内容。。。</Text>
            </ScrollView>
            <Button title="跳转到第二页" onPress={() => navigation.navigate('Page2')} />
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

export default Page1;