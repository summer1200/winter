import type {RNPackageContext, RNPackage} from '@rnoh/react-native-openharmony/ts';
import { FastImagePackage } from '@react-native-oh-tpl/react-native-fast-image/ts';
import { SvgPackage } from '@react-native-oh-tpl/react-native-svg/ts';
import { SecureRandomPackage } from '@react-native-oh-tpl/react-native-securerandom/ts';
import { WebViewPackage } from '@react-native-oh-tpl/react-native-webview/ts';
import {RNAudioRecorderPlayerPackage} from '@react-native-oh-tpl/react-native-audio-recorder-player/ts';
import { RNDefaultPreferencePackage } from '@react-native-oh-tpl/react-native-default-preference/ts';
import { VisionCameraModulePackage } from "@react-native-oh-tpl/react-native-vision-camera/ts";
import { RNFileViewerPackage } from '@react-native-oh-tpl/react-native-file-viewer/ts';
import { RNImageColorsPackage } from "@react-native-oh-tpl/react-native-image-colors/ts";
import { TcpSocketPackage } from '@react-native-oh-tpl/react-native-tcp-socket/ts';
import { BlePackage } from '@react-native-oh-tpl/react-native-ble-manager/ts';
import { RNScreenShotPreventPackage } from "@react-native-oh-tpl/react-native-screenshot-prevent/ts";
import {RNCompassHeadingPackage} from '@react-native-oh-tpl/react-native-compass-heading/ts';
import {RNLocalizationSettingsPackage} from '@react-native-oh-tpl/react-native-localization-settings/ts';
import { RNVoicePackage } from '@react-native-oh-tpl/voice/ts'
import { RNPlatformColorsPackage } from '@react-native-oh-tpl/platform-colors/ts';
import { RNFileAccessPackage } from '@react-native-oh-tpl/react-native-file-access/ts';
import {RNUdpPackage} from '@react-native-oh-tpl/react-native-udp/ts';
import { RNBackgroundFetchPackage } from "@react-native-oh-tpl/react-native-background-fetch/ts";
import {RNEmailLinkPackage} from '@react-native-oh-tpl/react-native-email-link/ts';
// import { RNKeysPackage } from '@react-native-oh-tpl/react-native-keys';
import { ReanimatedPackage } from '@react-native-oh-tpl/react-native-reanimated/ts';
import { GestureHandlerPackage } from '@react-native-oh-tpl/react-native-gesture-handler/ts';
import { RNNetworkInfoPackage } from '@react-native-oh-tpl/react-native-network-info/ts';
import { RNSnackbarPackage } from '@react-native-oh-tpl/react-native-snackbar/ts';
import { RNQuickBase64Package } from '@react-native-oh-tpl/react-native-quick-base64/ts';
import { RNVersionNumberPackage } from '@react-native-oh-tpl/react-native-version-number/ts';
import { RNSensitiveInfoPackage } from '@react-native-oh-tpl/react-native-sensitive-info/ts';
import { RNTTSPackage } from '@react-native-oh-tpl/react-native-tts/ts';
import {SafeAreaViewPackage} from '@react-native-oh-tpl/react-native-safe-area-context/ts';
import { CameraRollPackage } from '@react-native-oh-tpl/camera-roll/ts';
import { ShakePackage } from "@react-native-oh-tpl/react-native-shake/ts";
import { RNImageMarkerPackage } from '@react-native-oh-tpl/react-native-image-marker/ts';
import { RNInCallManagerPackage } from '@react-native-oh-tpl/react-native-incall-manager/ts';
import { RNMlkitOcrPackage } from '@react-native-oh-tpl/react-native-mlkit-ocr/ts';
import { RNThemeControlPackage } from '@react-native-oh-tpl/react-native-theme-control/ts'
import { RNBarsPackage } from '@react-native-oh-tpl/react-native-bars/ts';
import { RNSendIntentPackage } from '@react-native-oh-tpl/react-native-send-intent/ts';
import {AsyncStoragePackage} from '@react-native-oh-tpl/async-storage/ts';
import {RNMailPackage} from '@react-native-oh-tpl/react-native-mail/ts';
import {RNTingPackage} from '@react-native-oh-tpl/ting';
import {MapsPackage} from '@react-native-oh-tpl/react-native-maps/ts';
import { RNCImageCapInsetsPackage } from '@react-native-oh-tpl/react-native-image-capinsets-next/ts';
import { WorkletsPackage } from "@react-native-oh-tpl/react-native-worklets-core/ts";
import { ImageCropPickerPackage } from '@react-native-ohos/react-native-image-crop-picker/ts';
import { RNCVideoPackage } from '@react-native-oh-tpl/react-native-video/ts';
import { RNThemeSwitchPackage } from "@react-native-oh-tpl/react-native-theme-switch-animation/ts";
import {ZipArchivePackage} from '@react-native-oh-tpl/react-native-zip-archive/ts';
import {RNSkiaPackage} from '@react-native-oh-tpl/react-native-skia/ts';
import { MixpanelPackage } from '@react-native-oh-tpl/mixpanel-react-native/ts';
import { RNOpSqlitePackage } from '@react-native-oh-tpl/op-sqlite/ts';
import { FsPackage } from '@react-native-oh-tpl/react-native-fs/ts';
import { RNKeepAwakePackage } from "@react-native-oh-tpl/react-native-keep-awake/ts";
import { ViewPagerPackage } from '@react-native-oh-tpl/react-native-pager-view/ts';
import { DocumentPickerPackage } from '@react-native-ohos/react-native-document-picker/ts';
import { RNOrientationLockerPackage } from '@react-native-oh-tpl/react-native-orientation-locker/ts';
import { RNOrientationPackage } from '@react-native-oh-tpl/react-native-orientation/ts';
import { LayoutModulePackage } from '@hadss/react_native_adaptive_layout/ts';

export function createRNPackages(ctx: RNPackageContext): RNPackage[] {
  return [
    new FastImagePackage(ctx),
    new SvgPackage(ctx),
    new SecureRandomPackage(ctx),
    new WebViewPackage(ctx),
    new RNAudioRecorderPlayerPackage(ctx),
    new RNDefaultPreferencePackage(ctx),
    new VisionCameraModulePackage(ctx),
    new RNFileViewerPackage(ctx),
    new RNUdpPackage(ctx),
    new RNImageColorsPackage(ctx),
    new TcpSocketPackage(ctx),
    new RNFileAccessPackage(ctx),
    new BlePackage(ctx),
    new RNScreenShotPreventPackage(ctx),
    new RNCompassHeadingPackage(ctx),
    new RNLocalizationSettingsPackage(ctx),
    new RNVoicePackage(ctx),
    new RNPlatformColorsPackage(ctx),
    new RNBackgroundFetchPackage(ctx),
    new RNEmailLinkPackage(ctx),
    // new RNKeysPackage(ctx),
    new GestureHandlerPackage(ctx),
    new ReanimatedPackage(ctx),
    new RNNetworkInfoPackage(ctx),
    new RNSnackbarPackage(ctx),
    new RNQuickBase64Package(ctx),
    new RNVersionNumberPackage(ctx),
    new RNSensitiveInfoPackage(ctx),
    new RNTTSPackage(ctx),
    new SafeAreaViewPackage(ctx),
    new CameraRollPackage(ctx),
	  new ShakePackage(ctx),
    new RNImageMarkerPackage(ctx),
    new RNInCallManagerPackage(ctx),
    new RNMlkitOcrPackage(ctx),
    new RNThemeControlPackage(ctx),
    new RNBarsPackage(ctx),
    new RNSendIntentPackage(ctx),
    new AsyncStoragePackage(ctx),
    new RNMailPackage(ctx),
    new RNTingPackage(ctx),
    new MapsPackage(ctx),
    new RNCImageCapInsetsPackage(ctx),
    new WorkletsPackage(ctx),
    new ImageCropPickerPackage(ctx),
    new RNCVideoPackage(ctx),
    new RNThemeSwitchPackage(ctx),
    new ZipArchivePackage(ctx),
    new RNSkiaPackage(ctx),
    new MixpanelPackage(ctx),
    new RNOpSqlitePackage(ctx),
    new FsPackage(ctx),
    new RNKeepAwakePackage(ctx),
    new ViewPagerPackage(ctx),
    new DocumentPickerPackage(ctx),
    new RNOrientationPackage(ctx),
    new RNOrientationLockerPackage(ctx),
    new LayoutModulePackage(ctx),

  ];
}
