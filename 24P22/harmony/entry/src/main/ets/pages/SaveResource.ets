import { Context } from "@kit.AbilityKit";
import { fileIo as fs, fileUri, picker } from "@kit.CoreFileKit";

export  async  function  saveResource(context: Context) {
  const fileList = await context.resourceManager.getRawFileList('documents')
  console.log(`liqi getRawFileListSync, result: ${JSON.stringify(fileList)}`);
  const documentOptions = new picker.DocumentSaveOptions()
  const viewPicker = new picker.DocumentViewPicker(context)

  let uris = []
  documentOptions.pickerMode = picker.DocumentPickerMode.DOWNLOAD;
  const result = await viewPicker.save(documentOptions)

  const folderUri = result[0] || ''

  fileList.map(filename=>{
    context.resourceManager.getRawFileContent(`documents/${filename}`,(_err, value) => {
      let buffer = value.buffer;
      let path = new fileUri.FileUri(`${folderUri}/${filename}`).path;
      let file = fs.openSync(path,fs.OpenMode.CREATE| fs.OpenMode.READ_WRITE)
      fs.writeSync(file.fd , buffer)
      fs.closeSync(file.fd)
      console.log('DocumentViewPicker.save successed and uri is '+ `${folderUri}/${filename}`);
    });
  })

}