import {
  AnyJSBundleProvider,
  ComponentBuilderContext,
  FileJSBundleProvider,
  MetroJSBundleProvider,
  ResourceJSBundleProvider,
  RNApp,
  RNOHErrorDialog,
  RNOHLogger,
  TraceJSBundleProviderDecorator,
  RNOHCoreContext
} from '@rnoh/react-native-openharmony';
import font from '@ohos.font';
import fileIo from '@ohos.file.fs';
import { createRNPackages } from '../RNPackagesFactory';
import { RNCVideo, RNC_VIDEO_TYPE } from "@react-native-oh-tpl/react-native-video"
import { componentBuilder } from "@react-native-oh-tpl/react-native-screens"
import { RNCPicker, PICKER_TYPE } from "@react-native-oh-tpl/picker"
import { WebView, WEB_VIEW } from "@react-native-oh-tpl/react-native-webview"
import { LottieAnimationView, LOTTIE_TYPE } from "@react-native-oh-tpl/lottie-react-native"
import { SVG_VIEW_TYPE_NAME, SVGView } from "@react-native-oh-tpl/svg"

const arkTsComponentNames: Array<string> = [
  "SampleView",
  "GeneratedSampleView",
  "PropsDisplayer",
  RNC_VIDEO_TYPE,
  PICKER_TYPE,
  WEB_VIEW,
  LOTTIE_TYPE,
  SVG_VIEW_TYPE_NAME,
  "RNSScreen", "RNSFullWindowOverlay", "RNSModalScreen", "RNSScreenContainer", "RNSScreenNavigationContainer", "RNSScreenStack", "RNSScreenStackHeaderSubview", "RNSSearchBar", "RNSScreenStackHeaderConfig", "RNSScreenStackHeaderSubview"
];

@Builder
export function buildCustomRNComponent(ctx: ComponentBuilderContext) {
  // There seems to be a problem with the placement of ArkTS components in mixed mode. Nested Stack temporarily avoided.
  Stack() {
    componentBuilder(ctx);
    if (ctx.componentName === RNC_VIDEO_TYPE) {
         RNCVideo({
             ctx: ctx.rnComponentContext,
             tag: ctx.tag
             })
         }
    if (ctx.componentName === PICKER_TYPE) {
      RNCPicker({
             ctx: ctx.rnComponentContext,
             tag: ctx.tag
             })
         }
    if (ctx.componentName === WEB_VIEW) {
      WebView({
             ctx: ctx.rnComponentContext,
             tag: ctx.tag
             })
         }
    if (ctx.componentName === LOTTIE_TYPE) {
      LottieAnimationView({
             ctx: ctx.rnComponentContext,
             tag: ctx.tag
             })
        }
	else if (ctx.componentName === SVG_VIEW_TYPE_NAME) {
      SVGView({
             ctx: ctx.rnComponentContext,
             tag: ctx.tag
             })
        }
  }
  .position({ x: 0, y: 0 })

}

const wrappedCustomRNComponentBuilder = wrapBuilder(buildCustomRNComponent)

/**
 * If you want to use custom fonts, you need to register them here.
 * We should support react-native-asset to handle registering fonts automatically.
 */
const fonts: font.FontOptions[] = [
  {
    familyName: 'Pacifico-Regular',
    familySrc: '/assets/fonts/Pacifico-Regular.ttf'
  },
  {
    familyName: 'StintUltraCondensed-Regular',
    familySrc: '/assets/fonts/StintUltraCondensed-Regular.ttf'
  }
]

@Entry
@Component
struct Index {
  @StorageLink('RNOHCoreContext') private rnohCoreContext: RNOHCoreContext | undefined = undefined
  @State shouldShow: boolean = false
  private logger!: RNOHLogger
  
  // ========================== ffmpegkit test start ===============================

  filesDir: string = getContext().filesDir + '/';

  cacheDir: string = getContext().cacheDir + '/';
  fontList: Array<string> = new Array<string>();

  writeFile(path: string, value: ArrayBuffer): void {
    // 写入相关文件
    try {
      // 通过文件路径（沙箱） 打开文件：注意，如果是第一次创建文件，需要授予权限 fileIo.OpenMode.CREATE
      let file = fileIo.openSync(path, fileIo.OpenMode.CREATE | fileIo.OpenMode.WRITE_ONLY | fileIo.OpenMode.READ_ONLY);
      fileIo.truncateSync(path);
      fileIo.writeSync(file.fd, value);
      fileIo.fsyncSync(file.fd);
      fileIo.close(file.fd);
    } catch (e) {
    }
  }

  // ========================== ffmpegkit test end =================================

  aboutToAppear() {
    this.logger = this.rnohCoreContext!.logger.clone("Index")
    const stopTracing = this.logger.clone("aboutToAppear").startTracing()
    for (const customFont of fonts) {
      font.registerFont(customFont)
    }

    // ========================== ffmpegkit test start ===============================

    getContext().resourceManager.getMediaContent($r('app.media.machupicchu').id, (error, value) => {
      if (error == null) {
        let arrayBuffer = value.buffer.slice(value.byteOffset, value.byteLength + value.byteOffset);
        this.writeFile(this.cacheDir + 'machupicchu.jpg', arrayBuffer);
      }
    })

    getContext().resourceManager.getMediaContent($r('app.media.pyramid').id, (error, value) => {
      if (error == null) {
        let arrayBuffer = value.buffer.slice(value.byteOffset, value.byteLength + value.byteOffset);
        this.writeFile(this.cacheDir + 'pyramid.jpg', arrayBuffer);
      }
    })

    getContext().resourceManager.getMediaContent($r('app.media.stonehenge').id, (error, value) => {
      if (error == null) {
        let arrayBuffer = value.buffer.slice(value.byteOffset, value.byteLength + value.byteOffset);
        this.writeFile(this.cacheDir + 'stonehenge.jpg', arrayBuffer);
      }
    })

    getContext().resourceManager.getMediaContent($r('app.media.subtitle').id, (error, value) => {
      if (error == null) {
        let arrayBuffer = value.buffer.slice(value.byteOffset, value.byteLength + value.byteOffset);
        this.writeFile(this.cacheDir + 'subtitle.srt', arrayBuffer);
      }
    })

    fileIo.openSync(this.cacheDir + 'transforms.trf', fileIo.OpenMode.CREATE | fileIo.OpenMode.WRITE_ONLY | fileIo.OpenMode.READ_ONLY);

    getContext().resourceManager.getMediaContent($r('app.media.testaac').id, (error, value) => {
      if (error == null) {
        let arrayBuffer = value.buffer.slice(value.byteOffset, value.byteLength + value.byteOffset);
        this.writeFile(this.cacheDir + 'testaac.m4a', arrayBuffer);
      }
    })

    getContext().resourceManager.getMediaContent($r('app.media.videoTest').id, (error, value) => {
      if (error == null) {
        let arrayBuffer = value.buffer.slice(value.byteOffset, value.byteLength + value.byteOffset);
        this.writeFile(this.cacheDir + 'videoTest.webm', arrayBuffer);
      }
    })
    // ========================== ffmpegkit test end =================================

    this.shouldShow = true
    stopTracing()
  }

  onBackPress(): boolean | undefined {
    // NOTE: this is required since `Ability`'s `onBackPressed` function always
    // terminates or puts the app in the background, but we want Ark to ignore it completely
    // when handled by RN
    this.rnohCoreContext!.dispatchBackPress()
    return true
  }

  build() {
    Column() {
      if (this.rnohCoreContext && this.shouldShow) {
        if (this.rnohCoreContext?.isDebugModeEnabled) {
          RNOHErrorDialog({ ctx: this.rnohCoreContext })
        }
        RNApp({
          rnInstanceConfig: {
            createRNPackages,
            enableNDKTextMeasuring: true,
            enableBackgroundExecutor: false,
            enableCAPIArchitecture: true,
            arkTsComponentNames: arkTsComponentNames,
          },
          initialProps: { "foo": "bar" } as Record<string, string>,
          appKey: "app_name",
          wrappedCustomRNComponentBuilder: wrappedCustomRNComponentBuilder,
          onSetUp: (rnInstance) => {
            rnInstance.enableFeatureFlag("ENABLE_RN_INSTANCE_CLEAN_UP")
          },
          jsBundleProvider: new TraceJSBundleProviderDecorator(
            new AnyJSBundleProvider([
              new MetroJSBundleProvider(),
              // NOTE: to load the bundle from file, place it in
              // `/data/app/el2/100/base/com.rnoh.tester/files/bundle.harmony.js`
              // on your device. The path mismatch is due to app sandboxing on HarmonyOS
              new FileJSBundleProvider('/data/storage/el2/base/files/bundle.harmony.js'),
              new ResourceJSBundleProvider(this.rnohCoreContext.uiAbilityContext.resourceManager, 'hermes_bundle.hbc'),
              new ResourceJSBundleProvider(this.rnohCoreContext.uiAbilityContext.resourceManager, 'bundle.harmony.js')
            ]),
            this.rnohCoreContext.logger),
        })
      }
    }
    .height('100%')
    .width('100%')
  }
}