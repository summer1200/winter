import { ImageEditInfo } from '@react-native-ohos/react-native-image-crop-picker';
@Entry
@Component
struct ImageEdit {

  build() {
    Row(){
      Column(){
        ImageEditInfo();
      }
      .width('100%')
    }
    .height('100%')
  }
}