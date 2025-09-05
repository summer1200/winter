import { RNAbility } from "@rnoh/react-native-openharmony";
import Want from '@ohos.app.ability.Want';
import fs from '@ohos.file.fs';
import { RNThemeControlModule } from '@react-native-oh-tpl/react-native-theme-control';
export default class EntryAbility extends RNAbility {
  onCreate(want: Want): void {
    super.onCreate(want);
    RNThemeControlModule.recoverApplicationTheme(this.context);
    // 新建一个本地应用文件
    let filesDir: string = this.context.filesDir;
    let file: File = fs.openSync(filesDir + '/1.docx', fs.OpenMode.READ_WRITE | fs.OpenMode.CREATE);
    fs.writeSync(file.fd, 'upload file test'); // 已同步方法将数据写入文件
    fs.closeSync(file);
  }

  getPagePath() {
    return "pages/Index"
  }

};
