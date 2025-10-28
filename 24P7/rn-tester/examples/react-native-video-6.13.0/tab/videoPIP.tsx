import React, { useRef, useState} from 'react';
import { Text, Image, View, Button, StyleSheet, ScrollView } from 'react-native';
import Video from 'react-native-video';
import { TestSuite, TestCase, Tester } from '@rnoh/testerino';

export default function VideoPIP(): JSX.Element {
  const videoPlayer = useRef(null);
    const [show, setShow] = useState(false)
    const [pipOnLeave, setPipOnLeave] = useState(false)
    const [pipActive, setPipActive] = useState(false)

    const addshow = () => {
        setShow(!show)
    }
    
    // 修复按钮事件处理函数，避免直接调用setState函数
    const togglePipOnLeave = () => {
        setPipOnLeave(!pipOnLeave);
    }

  const handleEnterPictureInPicture = () => {
    if (videoPlayer.current) {
      console.info('切换到画中画模式');
      
      let startTime = Date.now();
      videoPlayer.current.enterPictureInPicture();
        let endTime = Date.now();
        console.log("react-native-video enterPictureInPicture time:", endTime - startTime, "ms");
    }
  };
  const handleExitPictureInPicture = () => {
    if (videoPlayer.current) {
      console.info('退出画中画模式');
      
      let startTime = Date.now();
      videoPlayer.current.exitPictureInPicture();
        let endTime = Date.now();
        console.log("react-native-video exitPictureInPicture time:", endTime - startTime, "ms");
    }
  };
  return (
    <Tester style={{ flex: 1 }}>
    <TestSuite name="video">  
      <ScrollView>
        <TestCase itShould='test VideoPIP '>
          <View style={styles.container}>
            <Text>画中画激活：{pipActive?"true":"false"}</Text>
            <Image
              source={{
                uri: 'https://res.vmallres.com/uomcdn/CN/cms/202502/6a8bb4ea489d48f8878a8a78664a91f1.jpg',
              }} // 替换为你的图片URL
              style={styles.image}
              onLoad={() => console.log('Image loaded!')} // 图片加载完成时触发
            />
            {show ?  <Video
              ref={videoPlayer}
              source={{
                uri: 'https://res.vmallres.com//uomcdn/CN/cms/202210/C75C7E20060F3E909F2998E13C3ABC03.mp4',
              }} // 视频链接
              style={styles.backgroundVideo}
              resizeMode="contain"
              repeat={true}
              controls={true}
              enterPictureInPictureOnLeave={pipOnLeave}
              onPictureInPictureStatusChanged={(isActive)=>{
                setPipActive(isActive.isActive)
                console.log("PIP status changed " + JSON.stringify(isActive))
              }}
            />: null} 

            {/* 全屏按钮 */}
            <Button title={"展示video"} onPress={addshow} />
            <Button title="Go PIP" onPress={handleEnterPictureInPicture} />
            <Button title="exit PIP" onPress={handleExitPictureInPicture} />
            <Button title="PipOnLeave" onPress={togglePipOnLeave} />
          </View>
        </TestCase>
      </ScrollView>
    </TestSuite>        
    </Tester>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative', // 使子元素能够绝对定位
  },
  backgroundVideo: {
    width: '100%',
    height: 200,
  },
  image: {
    width: 200, // 可以根据需要调整宽度和高度
    height: 200,
    borderRadius: 10, // 可选：添加圆角
    shadowColor: '#000', // 可选：添加阴影
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 4, // 对于Android设备，使用elevation属性添加阴影
  },
  exitButtonContainer: {
    position: 'absolute',
    top: 50, // 按钮离顶部的位置，可以调整
    zIndex: 1, // 确保按钮在视频元素上方
    width: '80%',
  },
});