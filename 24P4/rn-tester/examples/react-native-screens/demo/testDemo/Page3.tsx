// Page3.tsx
import React, { FC } from 'react';
import { View, Text, ScrollView, Button, StyleSheet }  from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-native-oh-tpl/stack';

const Stack = createStackNavigator();

const Page3: FC = ( {navigation} ) => { 
    return (
        <View style={styles.container}>
            <ScrollView>
                <Text>这是第三页的内容</Text>

            </ScrollView>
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

export default Page3;