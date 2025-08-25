import React, {Component} from 'react';
import {ScrollView, StyleSheet, ActivityIndicator, View} from 'react-native';
import _ from 'lodash';
import {AnimatedImage, Colors} from 'react-native-ui-lib'; //eslint-disable-line
import {TestCase, TestSuite} from '@rnoh/testerino';

const SampleImages = [
  'https://images.pexels.com/photos/19000252/pexels-photo-19000252.jpeg',
  'https://images.pexels.com/photos/158063/bellingrath-gardens-alabama-landscape-scenic-158063.jpeg'
];

export default class AnimatedImageScreen extends Component {
  render() {
    return (
      <TestSuite name="AnimatedImage">
        <TestCase itShould="例子">
          <View padding-20>
            <ScrollView style={styles.container}>
              {_.map(SampleImages, (image, index) => (
                <AnimatedImage
                  containerStyle={{
                    backgroundColor: Colors.blue50,
                    marginBottom: 10,
                  }}
                  style={{resizeMode: 'cover', height: 250}}
                  source={{uri: image}}
                  loader={<ActivityIndicator />}
                  key={index}
                  animationDuration={index === 0 ? 300 : 800}
                />
              ))}
            </ScrollView>
          </View>
        </TestCase>
      </TestSuite>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
