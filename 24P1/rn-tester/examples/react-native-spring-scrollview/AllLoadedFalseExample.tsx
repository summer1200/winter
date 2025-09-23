import React from 'react';
import { StyleSheet, Text, Platform, View, TouchableOpacity } from 'react-native';
import { SpringScrollView } from 'react-native-spring-scrollview';
import { CommonLottieHeader } from 'react-native-spring-scrollview/src/Customize/CommonLottieHeader';
import { CommonLottieFooter } from 'react-native-spring-scrollview/src/Customize/CommonLottieFooter';
export default class AllLoadedFalseExample extends React.Component {
  _scrollView;
  _step = 13;
  timeStart = 0;
  timeEnd = 0;
  constructor(props) {
    super(props);
    this.state = {
      count: this._step,
      allLoaded: false,
    };
  }
  render() {
    const arr = [];
    for (let i = 0; i < this.state.count; ++i) arr.push(i);
    return (
      <SpringScrollView
        ref={ref => (this._scrollView = ref)}
        style={styles.container}
        onRefresh={this._onRefresh}
        onLoading={this._onLoading}
        inverted={false}
        refreshHeader={CommonLottieHeader}
        loadingFooter={CommonLottieFooter}
        allLoaded={false}
        onTouchBegin={this._onTouchBegin}
        onTouchEnd={this._onTouchEnd}
        pageSize={{ width: 200, height: 200 }}>
        {arr.map(item => (
          <Text key={item} style={styles.text}>
            This is a Refresh and Loading Test {item}
          </Text>
        ))}
      </SpringScrollView>
    );
  }

  _onTouchBegin = () => {
    this.timeStart = Date.now();
  };

  _onTouchEnd = () => {
    this.timeEnd = Date.now();
  };

  _onRefresh = () => {
    const diff = Math.abs(this.timeEnd - this.timeStart);
    if (diff < 600) {
      this._scrollView?.endRefresh();
    } else {
      setTimeout(() => {
        this._scrollView?.endRefresh();
        this.setState({ count: this._step, allLoaded: false });
      }, 3000);
    }
  };

  _onLoading = () => {
    setTimeout(() => {
      if (this.state.count > 20) return;
      this._scrollView?.endLoading(true);
      this.setState(p => ({
        count: p.count + this._step,
        allLoaded: false,
      }));
    }, 3000);

    setTimeout(() => {
      if (this.state.count > 20) {
        this.setState(p => ({
          count: p.count,
          allLoaded: true,
        }));
        this._scrollView?.endLoading(true);
      }
    }, 6000);
  };
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: Platform.OS === 'ios' ? 20 : 0,
  },
  text: {
    paddingVertical: 20,
    fontSize: 16,
    textAlign: 'center',
    backgroundColor: 'white',
    // transform: [{ scaleY: -1 }]
  },
});
