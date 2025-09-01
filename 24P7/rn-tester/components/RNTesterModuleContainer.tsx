/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */

import * as React from 'react';
import RNTesterBlock from './RNTesterBlock';
import RNTesterExampleFilter from './RNTesterExampleFilter';
import RNTPressableRow from './RNTPressableRow';
import { RNTesterThemeContext, type RNTesterTheme } from './RNTesterTheme';
import { View, Text, StyleSheet, Platform } from 'react-native';
import RNTTestDetails from './RNTTestDetails';
import type { RNTesterModule } from '../types/RNTesterTypes';

type Props = {
  module: RNTesterModule;
  example?: any;
  onExampleCardPress?: any;
};

function getExampleTitle(title: any, platform: any) {
  return platform != null ? `${title} (${platform} only)` : title;
}

export default function RNTesterModuleContainer(props: Props): any {
  const { module, example, onExampleCardPress } = props;
  const theme = React.useContext(RNTesterThemeContext);
  const renderExample = (e: any, i: any) => {
    // Filter platform-specific es
    const { title, description, platform, render: ExampleComponent } = e;
    if (platform != null && Platform.OS !== platform) {
      return null;
    }
    return module.showIndividualExamples === true ? (
      <RNTPressableRow
        key={e.name}
        onPress={() => onExampleCardPress?.(e.name)}
        title={title}
        description={description}
        accessibilityLabel={e.name + ' ' + description}
        style={StyleSheet.compose(styles.separator, {
          borderBottomColor: theme.SeparatorColor,
        })}
      />
    ) : (
      <RNTesterBlock key={i} title={getExampleTitle(title, platform)} description={description}>
        <ExampleComponent />
      </RNTesterBlock>
    );
  };

  // TODO remove this case
  if (module.examples?.length === 1) {
    const description = module.examples[0].description ?? module.description;
    const ModuleSingleExample = module.examples[0].render;
    return (
      <>
        {module?.hideTopTitleBar?(<></>):(<Header description={description} theme={theme} />)}
        <ModuleSingleExample />
      </>
    );
  }

  const filter = ({ example: e, filterRegex }: any) => filterRegex.test(e.title);

  const sections = [
    {
      data: module.examples,
      title: 'EXAMPLES',
      key: 'e',
    },
  ];

  return module.showIndividualExamples === true && example != null ? (
    <>
      <RNTTestDetails
        title={example.title}
        description={example.description}
        expect={example.expect}
        theme={theme}
      />
      <View style={styles.examplesContainer}>
        <example.render />
      </View>
    </>
  ) : (
    <>
      <Header description={module.description} noBottomPadding theme={theme} />
      <View style={styles.examplesContainer}>
        <RNTesterExampleFilter
          testID="example_search"
          page="examples_page"
          hideFilterPills={true}
          sections={sections}
          filter={filter}
          render={({ filteredSections }) => filteredSections[0].data.map(renderExample)}
        />
      </View>
    </>
  );
}

function Header(props: { description: string; theme: RNTesterTheme; noBottomPadding?: boolean }) {
  return (
    <View
      style={[
        styles.headerContainer,
        props.noBottomPadding === true ? styles.headerNoBottomPadding : null,
        {
          backgroundColor:
            Platform.OS === 'ios' ? props.theme.SystemBackgroundColor : props.theme.BackgroundColor,
        },
      ]}>
      <Text style={styles.headerDescription}>{props.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    paddingHorizontal: 6,
    paddingVertical: 6,
    alignItems: 'center',
  },
  headerDescription: {
    fontSize: 14,
  },
  headerNoBottomPadding: {
    paddingBottom: 0,
  },
  examplesContainer: {
    flexGrow: 1,
    flex: 1,
  },
  separator: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    marginHorizontal: 15,
  },
});
