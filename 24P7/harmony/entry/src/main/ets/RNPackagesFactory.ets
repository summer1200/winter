import type {RNPackageContext, RNPackage} from '@rnoh/react-native-openharmony/ts';
import { WechatLibPackage } from '@react-native-ohos/react-native-wechat-lib/ts';
import { ImagePickerViewPackage } from '@react-native-oh-tpl/react-native-image-picker/ts';
import { RNCVideoPackage } from '@react-native-oh-tpl/react-native-video/ts';
import RnohReactNativeHarmonyScreensPackage from '@react-native-oh-tpl/react-native-screens';
import { GestureHandlerPackage } from '@react-native-oh-tpl/react-native-gesture-handler/ts';
import {SafeAreaViewPackage} from '@react-native-oh-tpl/react-native-safe-area-context/ts';
import { FFmpegKitPackage } from '@react-native-oh-tpl/react-native-ffmpeg-kit/ts';
import { FsPackage } from '@react-native-ohos/react-native-fs/ts';
import { RNCPickerPackage } from "@react-native-oh-tpl/picker/ts";
import { WebViewPackage } from '@react-native-oh-tpl/react-native-webview/ts';
import {LottieAnimationViewPackage} from '@react-native-oh-tpl/lottie-react-native/ts';
import { RNSoundPlayerPackage } from '@react-native-oh-tpl/react-native-sound-player/ts';
import { ViewPagerPackage } from '@react-native-oh-tpl/react-native-pager-view/ts';
import { RNPhotoManipulatorPackage } from '@react-native-ohos/react-native-photo-manipulator/ts';
import { SmartAssetsPackage } from "@react-native-oh-tpl/react-native-smartassets";
import { ReanimatedPackage } from '@react-native-oh-tpl/react-native-reanimated/ts';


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
	  new WebViewPackage(ctx),
	  new LottieAnimationViewPackage(ctx),
	  new RNSoundPlayerPackage(ctx),
	  new ViewPagerPackage(ctx),
	  new RNPhotoManipulatorPackage(ctx),
	  new SmartAssetsPackage(ctx),
		new ReanimatedPackage(ctx),
  ];
}
