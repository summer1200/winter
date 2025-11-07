import type {RNPackageContext, RNPackage} from '@rnoh/react-native-openharmony/ts';
import { SvgPackage } from '@react-native-oh-tpl/react-native-svg/ts';
import { FaceDectorPackage,ReactNativeCameraPackage } from '@react-native-ohos/react-native-camera/ts';
export function createRNPackages(ctx: RNPackageContext): RNPackage[] {
  return [
    new SvgPackage(ctx),
    new FaceDectorPackage(ctx),
    new ReactNativeCameraPackage(ctx),
  ];
}
