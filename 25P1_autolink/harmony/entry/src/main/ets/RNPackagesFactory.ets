import type {RNPackageContext, RNPackage} from '@rnoh/react-native-openharmony/ts';
import { createRNOHPackages as createRNOHPackagesAutolinking } from "./RNOHPackagesFactory"
import {SafeAreaViewPackage} from '@react-native-oh-tpl/react-native-safe-area-context/ts'
import { ReanimatedPackage } from '@react-native-oh-tpl/react-native-reanimated/ts'

export function createRNPackages(ctx: RNPackageContext): RNPackage[] {
  return [
    ...createRNOHPackagesAutolinking(ctx),
    new SafeAreaViewPackage(ctx),
    new ReanimatedPackage(ctx),
  ];
}
