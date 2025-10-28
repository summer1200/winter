import type { RNTesterModuleInfo } from '../types/RNTesterTypes';

const Components: Array<RNTesterModuleInfo> = [
    {
        key: 'react-native-gesture-handler',
        category: 'UI',
        module: require('../examples/react-native-gesture-handler/App').default,
    },
];

const APIs: Array<RNTesterModuleInfo> = [
];

const Modules: any = {};

APIs.concat(Components).forEach(Example => {
  Modules[Example.key] = Example.module;
});

const RNTesterList = {
  APIs,
  Components,
  Modules,
};

export default RNTesterList;
