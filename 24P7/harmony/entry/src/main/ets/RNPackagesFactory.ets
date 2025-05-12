import type {RNPackageContext, RNPackage} from '@rnoh/react-native-openharmony/ts';
import { WechatLibPackage } from '@react-native-ohos/react-native-wechat-lib/ts';
import { ImagePickerViewPackage } from '@react-native-oh-tpl/react-native-image-picker/ts';
import { RNCVideoPackage } from '@react-native-oh-tpl/react-native-video/ts';
import RnohReactNativeHarmonyScreensPackage from '@react-native-oh-tpl/react-native-screens';
import { GestureHandlerPackage } from '@react-native-oh-tpl/react-native-gesture-handler/ts';
import {SafeAreaViewPackage} from '@react-native-oh-tpl/react-native-safe-area-context/ts';
import { FFmpegKitPackage } from '@react-native-oh-tpl/react-native-ffmpeg-kit/ts';
import { FsPackage } from '@react-native-ohos/react-native-fs/ts';
import { RNCPickerPackage } from "@react-native-oh-tpl/picker/ts"


export function createRNPackages(ctx: RNPackageContext): RNPackage[] {
  return [
    new WechatLibPackage(ctx),
	  new ImagePickerViewPackage(ctx),
    new RNCVideoPackage(ctx),
	  new RnohReactNativeHarmonyScreensPackage(ctx),
	  new GestureHandlerPackage(ctx),
	  new SafeAreaViewPackage(ctx),
	  new FFmpegKitPackage(ctx),
	  new FsPackage(ctx),
	  new RNCPickerPackage(ctx),
  ];
}
