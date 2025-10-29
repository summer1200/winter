import React, { FC, useEffect, useState } from 'react';
import { View, Text, DeviceEventEmitter } from 'react-native';
import Lottie from 'lottie-react-native';

interface ICustomTabProps {
  icon: string | { uri: string };
  name: string;
  focused: boolean;
  routeName: string;
  tintColor: string;
}

const tabBarH = 45

const CustomTab: FC<ICustomTabProps> = ({
  icon,
  name,
  focused,
  routeName,
  tintColor,
}) => {

  const ref = React.useRef<Lottie | null>(null);


  useEffect(() => {
    const listener = DeviceEventEmitter.addListener('tabPress', data => {
      console.info('test js tabPress focused:'+focused)
      if (data?.name === routeName && focused) {
        console.info('test js tabPress play ref:', ref.current)
        ref.current?.reset();
        // ref.current?.play();
        setTimeout(()=>{
          console.info('test js tabPress play time ref:', ref.current)
          ref.current?.play();
        }, 100)
      }
      if (data.name !== routeName && focused) {
        console.info('test js tabPress reset ref', ref.current)
        ref.current?.reset();
        // setTimeout(()=>{
        //   console.info('test js tabPress reset time ref:', ref.current)
        //   ref.current?.reset();
        // }, 100)
      }
    });

    return () => {
      console.info('test js listener remove')
      listener.remove();
    };
  }, [])

  return (
    <View
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: (tabBarH - 40) / 2 - (name ? 0 : 10),
      }}>
      {!!icon && (
        <>
          <Lottie
            style={{
              width: name ? 22 : 50,
              height: name ? 22 : 50,
            }}
            ref={ref}
            source={icon}
            autoPlay={focused}
            loop={false}
            speed={1.5}
            progress={0}
          />
          {!!name && (
            <Text
              style={{
                marginTop: 6,
                fontSize: 11,
                textAlign: 'center',
                color: focused ? tintColor : '#69696B',
              }}>
              {name}
            </Text>
          )}
        </>
      )}
    </View>
  );
};

export default CustomTab;
