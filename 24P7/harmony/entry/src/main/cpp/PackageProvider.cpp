#include "RNOH/PackageProvider.h"
#include "generated/RNOHGeneratedPackage.h"
#include "RNWechatLibPackage.h"
#include "RNImagePickerPackage.h"
#include "RNCVideoPackage.h"
#include "RnohReactNativeHarmonyScreensPackage.h"
#include "GestureHandlerPackage.h"
#include "SafeAreaViewPackage.h"
#include "FFmpegKitPackage.h"
#include "RNFSPackage.h"
#include "PickerPackage.h"


using namespace rnoh;

std::vector<std::shared_ptr<Package>> PackageProvider::getPackages(
    Package::Context ctx) {
  return {
    std::make_shared<RNOHGeneratedPackage>(ctx),
    std::make_shared<RNWechatLibPackage>(ctx),
	std::make_shared<RNImagePickerPackage>(ctx),
    std::make_shared<RNCVideoPackage>(ctx),
	std::make_shared<rnoh::RnohReactNativeHarmonyScreensPackage>(ctx),
	std::make_shared<GestureHandlerPackage>(ctx),
	std::make_shared<SafeAreaViewPackage>(ctx),
	std::make_shared<FFmpegKitPackage>(ctx),
	std::make_shared<RNFSPackage>(ctx),
	std::make_shared<PickerPackage>(ctx),
  };
} 