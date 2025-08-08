import React, { useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import SectionFlex from './utils/SectionFlex'
import FastImage from 'react-native-fast-image'
import Button from './utils/Button'
// @ts-ignore

const source = [ 
"https://octodex.github.com/images/neurocats_A.png",
"https://octodex.github.com/images/neurocats_B.png",
"https://octodex.github.com/images/neurocats_C.png",
"https://octodex.github.com/images/neurocats_D.png",
"https://octodex.github.com/images/neurocats_E.png",
"https://octodex.github.com/images/neurocats_F.png",
"https://octodex.github.com/images/puddle_jumper_octodex.jpg",
"https://octodex.github.com/images/scubatocat.png",
 ];

export const FastImagePreloadExample = () => {
    const [show, setShow] = useState(false)
    const [i, setI] = useState(0);
    const [ url, bust ] = useState('https://octodex.github.com/images/hula_loop_octodex03.gif')

    const preload = () => {
        FastImage.preload([{ uri: url }])
    }

    return (
        <View>
            <SectionFlex style={styles.section}>
                <Text>图片uri{url}</Text>
                {show ? (
                    <FastImage style={styles.image} source={{ uri: url }} />
                ) : (
                    <View style={styles.image} />
                )}
                <View style={styles.buttons}>
                    <View style={styles.buttonView}>
                        <Button text="Bust" onPress={()=>{
                            setShow(false);
                            FastImage.clearMemoryCache();
                            FastImage.clearDiskCache();
                            setI(i+1);
                            if(i>=source.length-1){
                                setI(0);
                            }
                            bust(source[i]);
                        }} />
                    </View>
                    <View style={styles.buttonView}>
                        <Button text="Preload" onPress={preload} />
                    </View>
                    <View style={styles.buttonView}>
                        <Button
                            text={show ? 'Hide' : 'Show'}
                            onPress={() => {setShow((v) => !v)}}
                        />
                    </View>
                </View>
            </SectionFlex>
        </View>
    )
}

const styles = StyleSheet.create({
    buttonView: { flex: 1 },
    section: {
        flexDirection: 'column',
        alignItems: 'center',
    },
    buttons: {
        flexDirection: 'row',
        marginHorizontal: 20,
        marginBottom: 10,
    },
    image: {
        backgroundColor: '#ddd',
        margin: 20,
        marginBottom: 10,
        height: 100,
        width: 100,
    },
})