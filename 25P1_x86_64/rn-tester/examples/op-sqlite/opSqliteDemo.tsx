import React, { useEffect, useState } from 'react';
import {
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import {
    open,
    type DB
} from '@op-engineering/op-sqlite';
import { HARMONY_DATABASE_PATH } from '@react-native-oh-tpl/op-sqlite';

function OpSqliteExample() {

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
            <View style={{ flex: 1, backgroundColor: '#fff' }}>
                <TouchableOpacity
                    style={{ padding: 5 }}
                    onPress={() => {
                        let db: DB = open({
                            name: 'helloDb.sqlite',
                            encryptionKey: 'test',
                            location: HARMONY_DATABASE_PATH
                        });
                    }}>
                    <Text style={{ color: 'red' }}>
                        tap to {'openDB'}
                    </Text>
                </TouchableOpacity>
            </View>

        </SafeAreaView>
    );
}

export default {
  displayName: "OpSqlite",
  framework: "React",
  category: "Tools",
  title: "OpSqliteDemo",
  documentationURL: "https://gitee.com/react-native-oh-library/usage-docs/blob/master/zh-cn/op-engineering-op-sqlite.md",
  description: "数据库",
  examples: [
    {
      title: "OpSqlite",
      render: function (): any {
        return <OpSqliteExample />;
      },
    },
  ],
};