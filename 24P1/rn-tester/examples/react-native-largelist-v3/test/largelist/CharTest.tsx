import { TestSuite, TestCase, Tester } from '@rnoh/testerino';
import React, { Component,useEffect ,useState} from 'react';
import { LargeList } from '@react-native-oh-tpl/react-native-largelist';
import { iconArray } from '../../RNlargelistExample/LargeListExamples/icons';
import {
  Animated,
  Text,
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Keyboard 
} from 'react-native';
import type { IndexPath } from 'react-native-largelist/Types';



export default class ChartListTest extends Component {
  private _text: string = '';
  _bottomInput = React.createRef();
  private keyboardDidShow: any;
  private keyboardDidHide: any;

  render() {
    const { inputBottom } = this.state;
    return (
      <TestSuite name="ChartListTest">
        <TestCase
          modal
          itShould="LargeList: inputToolBarHeight、not inverted">
     
          <View style={{ height:  600, width: 350 ,flexDirection:"column",bottom:(inputBottom)  }}>
            <LargeList
              inverted
              style={styles.list}
              data={this.state.histories}
              heightForIndexPath={() => 50}
              renderIndexPath={this._renderItem}
              textInputRefs={[this._bottomInput]}
            />
             <View style={styles.inputContainer}>
              <TextInput
                ref={this._bottomInput}
                style={{ flex: 1 }}
                onChangeText={text => (this._text = text)}
              />
              <TouchableOpacity onPress={this._onSend}>
                <Text>send22</Text>
              </TouchableOpacity>
            </View>
    
          </View>
        </TestCase>
        <TestCase
          modal
          itShould="LargeList: inputToolBarHeight、inverted">
          <View style={{ height: 600, width: 350 ,bottom:(inputBottom)}}>
            <LargeList
              inverted={false}
              style={styles.list}
              data={this.state.histories}
              heightForIndexPath={() => 50}
              renderIndexPath={this._renderItem}
              inputToolBarHeight={500}
              textInputRefs={[this._bottomInput]}
            />
            <View style={styles.inputContainer}>
              <TextInput
                ref={this._bottomInput}
                style={{ flex: 1 }}
                onChangeText={text => (this._text = text)}
              />
              <TouchableOpacity onPress={this._onSend}>
                <Text>send</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TestCase>
      </TestSuite>
    );
  }

  _renderItem = (path: IndexPath) => {
    const msg = this.state.histories[path.section].items[path.row];
    const isMyself = msg.senderId === this.state.myId;
    return (
      <View
        key={`msg-${path.row}-${msg.sendTimeInterval}`}
        style={{
          flex: 1,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: isMyself ? 'flex-end' : 'flex-start',
        }}>
        <View
          style={[
            styles.message,
            { backgroundColor: isMyself ? 'green' : 'white' },
          ]}>
          <Text>{msg.content}</Text>
        </View>
      </View>
    );
  };

  _onSend = () => {
    console.log(this._bottomInput);

    const histories = this.state.histories;
    histories[0].items.splice(0, 0, {
      senderId: this.state.myId,
      senderHeaderIcon: iconArray[0],
      content: this._text,
      sendTimeInterval: 1550546201000,
    });
    this.setState({ histories: [...histories] });
  };

  state = {
    histories: [
      {
        items: [
          {
            senderId: 1,
            senderHeaderIcon: iconArray[1],
            content: "I can't wait any more to have a try!",
            sendTimeInterval: 1550546201000,
          },
          {
            senderId: 1,
            senderHeaderIcon: iconArray[1],
            content: 'Wow, that is awesome!',
            sendTimeInterval: 1550546201001,
          },
          {
            senderId: 0,
            senderHeaderIcon: iconArray[0],
            content:
              "I'm writing a chat example, and I am fixing the inverted problem!",
            sendTimeInterval: 1550546201002,
          },
          {
            senderId: 0,
            senderHeaderIcon: iconArray[0],
            content: 'I can agree more!',
            sendTimeInterval: 1550546201003,
          },
          {
            senderId: 1,
            senderHeaderIcon: iconArray[1],
            content: 'This is an awesome large list!',
            sendTimeInterval: 1550546201004,
          },
          {
            senderId: 0,
            senderHeaderIcon: iconArray[0],
            content: 'I am fine, too!',
            sendTimeInterval: 1550546201005,
          },
          {
            senderId: 1,
            senderHeaderIcon: iconArray[1],
            content: 'Fine, thank you. And you?',
            sendTimeInterval: 1550546201006,
          },
          {
            senderId: 0,
            senderHeaderIcon: iconArray[0],
            content: 'How are you!',
            sendTimeInterval: 1550546201007,
          },
          {
            senderId: 1,
            senderHeaderIcon: iconArray[1],
            content: "I can't wait any more to have a try!",
            sendTimeInterval: 1550546201008,
          },
          {
            senderId: 1,
            senderHeaderIcon: iconArray[1],
            content: 'Wow, that is awesome!',
            sendTimeInterval: 1550546201009,
          },
          {
            senderId: 0,
            senderHeaderIcon: iconArray[0],
            content:
              "I'm writing a chat example, and I am fixing the inverted problem!",
            sendTimeInterval: 1550546201010,
          },
          {
            senderId: 0,
            senderHeaderIcon: iconArray[0],
            content: 'I can agree more!',
            sendTimeInterval: 1550546201011,
          },
          {
            senderId: 1,
            senderHeaderIcon: iconArray[1],
            content: 'This is an awesome large list!',
            sendTimeInterval: 1550546201012,
          },
          {
            senderId: 0,
            senderHeaderIcon: iconArray[0],
            content: 'I am fine, too!',
            sendTimeInterval: 1550546201013,
          },
          {
            senderId: 1,
            senderHeaderIcon: iconArray[1],
            content: 'Fine, thank you. And you?',
            sendTimeInterval: 1550546201014,
          },
          {
            senderId: 0,
            senderHeaderIcon: iconArray[0],
            content: 'How are you!',
            sendTimeInterval: 1550546201015,
          },
          {
            senderId: 1,
            senderHeaderIcon: iconArray[1],
            content: "I can't wait any more to have a try!",
            sendTimeInterval: 1550546201016,
          },
          {
            senderId: 1,
            senderHeaderIcon: iconArray[1],
            content: 'Wow, that is awesome!',
            sendTimeInterval: 1550546201017,
          },
          {
            senderId: 0,
            senderHeaderIcon: iconArray[0],
            content:
              "I'm writing a chat example, and I am fixing the inverted problem!",
            sendTimeInterval: 1550546201018,
          },
          {
            senderId: 0,
            senderHeaderIcon: iconArray[0],
            content: 'I can agree more!',
            sendTimeInterval: 1550546201019,
          },
          {
            senderId: 1,
            senderHeaderIcon: iconArray[1],
            content: 'This is an awesome large list!',
            sendTimeInterval: 1550546201020,
          },
          {
            senderId: 0,
            senderHeaderIcon: iconArray[0],
            content: 'I am fine, too!',
            sendTimeInterval: 1550546201021,
          },
          {
            senderId: 1,
            senderHeaderIcon: iconArray[1],
            content: 'Fine, thank you. And you?',
            sendTimeInterval: 1550546201022,
          },
          {
            senderId: 0,
            senderHeaderIcon: iconArray[0],
            content: 'How are you!',
            sendTimeInterval: 1550546201023,
          },
          {
            senderId: 1,
            senderHeaderIcon: iconArray[1],
            content: "I can't wait any more to have a try!",
            sendTimeInterval: 15505462010025,
          },
          {
            senderId: 1,
            senderHeaderIcon: iconArray[1],
            content: 'Wow, that is awesome!',
            sendTimeInterval: 1550546201024,
          },
          {
            senderId: 0,
            senderHeaderIcon: iconArray[0],
            content:
              "I'm writing a chat example, and I am fixing the inverted problem!",
            sendTimeInterval: 1550546201026,
          },
          {
            senderId: 0,
            senderHeaderIcon: iconArray[0],
            content: 'I can agree more!',
            sendTimeInterval: 1550546201027,
          },
          {
            senderId: 1,
            senderHeaderIcon: iconArray[1],
            content: 'This is an awesome large list!',
            sendTimeInterval: 1550546201028,
          },
          {
            senderId: 0,
            senderHeaderIcon: iconArray[0],
            content: 'I am fine, too!',
            sendTimeInterval: 1550546201029,
          },
          {
            senderId: 1,
            senderHeaderIcon: iconArray[1],
            content: 'Fine, thank you. And you?',
            sendTimeInterval: 1550546201030,
          },
          {
            senderId: 0,
            senderHeaderIcon: iconArray[0],
            content: 'How are you!',
            sendTimeInterval: 1550546201035,
          },
        ],
      },
    ],
    myId: 0,
    inputBottom: 0,
  };

  componentDidMount() {
    console.log("chatTest keyboardDidShow------componentDidMount")
    this.keyboardDidShow = Keyboard.addListener('keyboardDidShow', (e) => {
      console.log("chatTest keyboardDidShow------e.endCoordinates:"+JSON.stringify(e.endCoordinates))
      this.setState({
        inputBottom: e.endCoordinates.height-70
      });
    });

    this.keyboardDidHide = Keyboard.addListener('keyboardDidHide', () => {
      console.log("chatTest keyboardDidHide------e.keyboardDidHide:")
      this.setState({
        inputBottom: 0,
      });
    });
  }
  componentWillUnmount() {
  this.keyboardDidShow?.remove();
  this.keyboardDidHide?.remove();
}
}

const styles = StyleSheet.create({
  list: {
    backgroundColor: 'red',
  },
  container: {
    flex: 1,
    justifyContent: 'flex-end',
    
  },
  message: {
    backgroundColor: 'green',
    borderRadius: 15,
    alignItems: 'center',
    padding: 10,
    marginHorizontal: 10,
  },
  inputContainer: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginVertical: 20,
    backgroundColor:"yellow"
  }
});