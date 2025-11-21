// OverlayExample.js

'use strict';

import React, { Component } from 'react';
import { View, Image, ScrollView, TouchableWithoutFeedback, Switch, TextInput, Text } from 'react-native';

import { Theme, NavigationPage, ListRow, Overlay, Label, Button, Checkbox, Toast } from 'teaset';

export default class OverlayExample extends NavigationPage {

  static defaultProps = {
    ...NavigationPage.defaultProps,
    title: 'Overlay',
    showBackButton: true,
  };

  constructor(props) {
    super(props);
    // Checkbox refs (not used but defined for completeness)
    this.blackRef = React.createRef();
    this.showArrowRef = React.createRef();
    // Button refs for popover positioning
    this.downstartRef = React.createRef();
    this.downcenterRef = React.createRef();
    this.downendRef = React.createRef();
    this.rightstartRef = React.createRef();
    this.leftstartRef = React.createRef();
    this.rightcenterRef = React.createRef();
    this.leftcenterRef = React.createRef();
    this.rightendRef = React.createRef();
    this.leftendRef = React.createRef();
    this.upstartRef = React.createRef();
    this.upcenterRef = React.createRef();
    this.upendRef = React.createRef();
    // autoDirection demo refs
    this.leftEdgeRef = React.createRef();
    this.rightEdgeRef = React.createRef();
    Object.assign(this.state, {
      black: true,
      showArrow: true,
      useAutoKeyboard: false,
      useContainerStyle: false,
      useAutoDirection: true,
      useAlignInsets: false,
      usePaddingCorner: false,
      customOverlayOpacity: 1,
      lastEvent: '',
      lastDetail: '',
      eventLog: [],
    });
    this.popPointerKey = null;
    this.popPointerRef = null;
    this.popCloseRequestRef = null;
    this.popoverPointerKey = null;
    this.popoverPointerRef = null;
    this.popoverModalRef = null;
    this.popoverCallbacksRef = null;
    this.popAutoKeyboardRef = null;
    this.popoverAutoKeyboardRef = null;
    this.popoverStyleRef = null;
    this.pullStyleRef = null;
    this.pullOpacityRef = null;
    this.pullPointerRef = null;
    this.pullAutoKeyboardRef = null;
    this.pullPointerTimer = null;
    this.popPointerTimeout = null;
    this.popoverPointerTimeout = null;
    this.pullPointerKey = null;
    this.pullNonModalRef = null;
    this.popNonModalRef = null;
    this.popoverNonModalRef = null;
    this.viewNonModalRef = null;
    this.overlayEventToastKey = null;
  }

  componentWillUnmount() {
    if (this.overlayKey) {
      Overlay.hide(this.overlayKey);
      this.overlayKey = null;
    }
    if (this.overlayPullView) {
      this.overlayPullView.close();
    }
    if (this.overlayView) {
      this.overlayView.close();
    }
    if (this.overlayPopView) {
      this.overlayPopView.close();
    }
    if (this.overlayViewCallbacksRef) {
      this.overlayViewCallbacksRef.close();
    }
    if (this.overlayPointerRef) {
      this.overlayPointerRef.close();
      this.overlayPointerRef = null;
    }
    if (this.customPopView) {
      this.customPopView.close();
    }
    if (this.pullAdvancedRef) {
      this.pullAdvancedRef.close();
    }
    if (this.pullAnimatedRef) {
      this.pullAnimatedRef.close();
      this.pullAnimatedRef = null;
    }
    if (this.keyboardOverlay) {
      this.keyboardOverlay.close();
    }
    if (this.popPointerKey) {
      Overlay.hide(this.popPointerKey);
      this.popPointerKey = null;
    }
    if (this.popPointerTimeout) {
      clearTimeout(this.popPointerTimeout);
      this.popPointerTimeout = null;
    }
    if (this.popPointerRef) {
      this.popPointerRef.close();
      this.popPointerRef = null;
    }
    if (this.popCloseRequestRef) {
      this.popCloseRequestRef.close();
      this.popCloseRequestRef = null;
    }
    if (this.popoverPointerKey) {
      Overlay.hide(this.popoverPointerKey);
      this.popoverPointerKey = null;
    }
    if (this.popoverPointerTimeout) {
      clearTimeout(this.popoverPointerTimeout);
      this.popoverPointerTimeout = null;
    }
    if (this.popoverPointerRef) {
      this.popoverPointerRef.close();
      this.popoverPointerRef = null;
    }
    if (this.popoverModalRef) {
      this.popoverModalRef.close();
      this.popoverModalRef = null;
    }
    if (this.popoverCallbacksRef) {
      this.popoverCallbacksRef.close();
      this.popoverCallbacksRef = null;
    }
    if (this.popAutoKeyboardRef) {
      this.popAutoKeyboardRef.close();
      this.popAutoKeyboardRef = null;
    }
    if (this.popoverAutoKeyboardRef) {
      this.popoverAutoKeyboardRef.close();
      this.popoverAutoKeyboardRef = null;
    }
    if (this.popoverStyleRef) {
      this.popoverStyleRef.close();
      this.popoverStyleRef = null;
    }
    if (this.pullStyleRef) {
      this.pullStyleRef.close();
      this.pullStyleRef = null;
    }
    if (this.pullOpacityRef) {
      this.pullOpacityRef.close();
      this.pullOpacityRef = null;
    }
    if (this.pullPointerRef) {
      this.pullPointerRef.close();
      this.pullPointerRef = null;
    }
    if (this.pullPointerKey) {
      Overlay.hide(this.pullPointerKey);
      this.pullPointerKey = null;
    }
    if (this.pullAutoKeyboardRef) {
      this.pullAutoKeyboardRef.close();
      this.pullAutoKeyboardRef = null;
    }
    if (this.pullPointerTimer) {
      clearTimeout(this.pullPointerTimer);
      this.pullPointerTimer = null;
    }
    if (this.pullNonModalRef) {
      this.pullNonModalRef.close();
      this.pullNonModalRef = null;
    }
    if (this.popNonModalRef) {
      this.popNonModalRef.close();
      this.popNonModalRef = null;
    }
    if (this.popoverNonModalRef) {
      this.popoverNonModalRef.close();
      this.popoverNonModalRef = null;
    }
    if (this.viewNonModalRef) {
      this.viewNonModalRef.close();
      this.viewNonModalRef = null;
    }
    if (this.overlayEventToastKey) {
      Toast.hide(this.overlayEventToastKey);
      this.overlayEventToastKey = null;
    }
  }

  formatEventTimestamp(date) {
    const pad = value => value.toString().padStart(2, '0');
    return `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
  }

  logOverlayEvent(event, detail = '', duration = 1600) {
    const timestamp = this.formatEventTimestamp(new Date());
    const message = detail ? `${event}: ${detail}` : event;
    console.log(`[OverlayExample] ${message}`);
    this.setState(prevState => {
      const history = prevState.eventLog ? prevState.eventLog.slice(0, 7) : [];
      return {
        lastEvent: event,
        lastDetail: detail,
        eventLog: [{ event, detail, timestamp }, ...history],
      };
    });
    if (this.overlayEventToastKey) {
      Toast.hide(this.overlayEventToastKey);
      this.overlayEventToastKey = null;
    }
    this.overlayEventToastKey = Toast.show({ text: message, duration, position: 'bottom' });
  }

  renderSectionTitle(text) {
    return (
      <View style={{ paddingHorizontal: 12, paddingVertical: 8, backgroundColor: '#fafafa' }}>
        <Label style={{ fontSize: 14, fontWeight: 'bold', color: '#333' }} text={text} />
      </View>
    );
  }

  showViewCallbacks() {
    const overlayView = (
      <Overlay.View
        style={{ alignItems: 'center', justifyContent: 'center' }}
        modal={false}
        overlayOpacity={0.35}
        animated={true}
        onAppearCompleted={() => this.logOverlayEvent('Overlay.View onAppearCompleted', '浮层已显示')}
        onDisappearCompleted={() => this.logOverlayEvent('Overlay.View onDisappearCompleted', '浮层已隐藏')}
        onCloseRequest={overlay => {
          this.logOverlayEvent('Overlay.View onCloseRequest', '点击半透明区域关闭');
          overlay && overlay.close();
          return true;
        }}
        ref={v => this.overlayViewCallbacksRef = v}
      >
        <View style={{ backgroundColor: '#fff', padding: 30, borderRadius: 12, alignItems: 'center' }}>
          <Label type='title' size='md' text='Overlay.View 回调示例' />
          <View style={{ height: 12 }} />
          <Label style={{ color: '#666', textAlign: 'center' }} text='点击周围半透明区域或使用下方按钮观察回调触发顺序' />
          <View style={{ height: 18 }} />
          <Button
            title='Close (手动触发关闭)'
            onPress={() => {
              this.logOverlayEvent('Overlay.View 手动关闭', '点击按钮关闭');
              this.overlayViewCallbacksRef && this.overlayViewCallbacksRef.close();
            }}
          />
        </View>
      </Overlay.View>
    );
    Overlay.show(overlayView);
  }

  showStyledOverlay() {
    const overlayView = (
      <Overlay.View
        style={{ alignItems: 'flex-end', justifyContent: 'flex-start', padding: 40 }}
        modal={false}
        overlayOpacity={0.25}
      >
        <View style={{ backgroundColor: '#fff', padding: 20, borderRadius: 10, shadowColor: '#000', shadowOpacity: 0.2, shadowRadius: 6 }}>
          <Label type='title' size='md' text='style: 自定义布局' />
          <View style={{ height: 8 }} />
          <Label style={{ fontSize: 12, color: '#666', lineHeight: 18 }} text='浮层根节点使用 alignItems + justifyContent + padding 定位内容' />
        </View>
      </Overlay.View>
    );
    Overlay.show(overlayView);
  }

  showViewModalFalseExample() {
    const overlayView = (
      <Overlay.View
        style={{ alignItems: 'center', justifyContent: 'center' }}
        modal={false}
        overlayOpacity={0.2}
        onDisappearCompleted={() => {
          this.viewNonModalRef = null;
        }}
        ref={v => this.viewNonModalRef = v}
      >
        <View style={{ backgroundColor: '#fff', padding: 26, borderRadius: 14, width: 280, alignItems: 'center' }}>
          <Label type='title' size='md' text='modal = false (Overlay.View)' />
          <View style={{ height: 8 }} />
          <Label style={{ fontSize: 12, color: '#666', lineHeight: 18, textAlign: 'center' }} text='蒙层不拦截事件，适合轻提示或不打断用户的引导。' />
          <View style={{ height: 14 }} />
          <Button title='关闭浮层' onPress={() => {
            if (this.viewNonModalRef) {
              this.viewNonModalRef.close();
              this.viewNonModalRef = null;
            }
          }} />
        </View>
      </Overlay.View>
    );
    Overlay.show(overlayView);
  }

  showDefault(transparent, modal, text) {
    let overlayView = (
      <Overlay.View
        style={{ alignItems: 'center', justifyContent: 'center' }}
        modal={modal}
        overlayOpacity={transparent ? 0 : null}
        ref={v => this.overlayView = v}
      >
        <View style={{ backgroundColor: transparent ? '#333' : Theme.defaultColor, padding: 40, borderRadius: 15, alignItems: 'center' }}>
          <Label type='danger' size='xl' text={text} />
          {modal ? <View style={{ height: 20 }} /> : null}
          {modal ? <Button title='Close' onPress={() => this.overlayView && this.overlayView.close()} /> : null}
        </View>
      </Overlay.View>
    );
    Overlay.show(overlayView);
  }

  showOpacityOverlay(value) {
    const overlayView = (
      <Overlay.View
        style={{ alignItems: 'center', justifyContent: 'center' }}
        modal={false}
        overlayOpacity={value}
      >
        <View style={{ backgroundColor: '#fff', padding: 24, borderRadius: 10, alignItems: 'center' }}>
          <Label type='title' size='md' text={`overlayOpacity = ${value ?? 'Theme 默认'}`} />
          <View style={{ height: 10 }} />
          <Label style={{ fontSize: 12, color: '#666', textAlign: 'center', lineHeight: 18 }} text='调整蒙版透明度，对比背景内容的可见程度' />
        </View>
      </Overlay.View>
    );
    Overlay.show(overlayView);
  }

  showAnimatedOverlay(animated) {
    const overlayView = (
      <Overlay.View
        style={{ alignItems: 'center', justifyContent: 'center' }}
        modal={false}
        animated={animated}
      >
        <View style={{ backgroundColor: '#fff', padding: 24, borderRadius: 10, alignItems: 'center' }}>
          <Label type='title' size='md' text={`animated: ${animated ? 'true (默认无动画→有动画)' : 'false'}`} />
          <View style={{ height: 10 }} />
          <Label style={{ fontSize: 12, color: '#666', textAlign: 'center', lineHeight: 18 }} text={animated ? '带入场动画，关闭时同样带动画' : '无动画，立即出现与消失'} />
        </View>
      </Overlay.View>
    );
    Overlay.show(overlayView);
  }

  showPointerEvents(pointerEvents) {
    let description;
    switch (pointerEvents) {
      case 'auto':
        description = '半透明区域会拦截点击，需点击按钮关闭浮层';
        break;
      case 'none':
        description = '所有事件透传到底部视图 (2 秒后自动关闭)';
        break;
      default:
        description = '';
    }

    let overlayView = (
      <Overlay.View
        style={{ alignItems: 'center', justifyContent: 'center' }}
        modal={false}
        overlayOpacity={0.3}
        overlayPointerEvents={pointerEvents}
        ref={v => this.overlayPointerRef = v}
      >
        <View style={{ backgroundColor: '#fff', padding: 24, borderRadius: 10, alignItems: 'center' }}>
          <Label type='title' size='md' text={`overlayPointerEvents: ${pointerEvents}`} />
          <View style={{ height: 10 }} />
          <Label style={{ fontSize: 12, color: '#666', textAlign: 'center', lineHeight: 18 }} text={description} />
          <View style={{ height: 15 }} />
          {pointerEvents === 'auto' ? (
            <Button title='关闭浮层' onPress={() => this.overlayPointerRef && this.overlayPointerRef.close()} />
          ) : (
            <Label style={{ fontSize: 12, color: '#aaa' }} text='等待自动关闭…' />
          )}
        </View>
      </Overlay.View>
    );
    const key = Overlay.show(overlayView);
    if (pointerEvents !== 'auto') {
      setTimeout(() => {
        Overlay.hide(key);
      }, 2000);
    }
  }

  showPop(type, modal, text) {
    let { useContainerStyle } = this.state;
    let containerStyle = useContainerStyle ? {
      borderWidth: 3,
      borderColor: '#ff9800',
      borderRadius: 20,
    } : null;

    let overlayView = (
      <Overlay.PopView
        style={{ alignItems: 'center', justifyContent: 'center' }}
        type={type}
        modal={modal}
        containerStyle={containerStyle}
        ref={v => this.overlayPopView = v}
      >
        <View style={{ backgroundColor: Theme.defaultColor, minWidth: 260, minHeight: 180, borderRadius: 15, justifyContent: 'center', alignItems: 'center' }}>
          <Label type='title' size='xl' text={text} />
          {modal ? <View style={{ height: 60 }} /> : null}
          {modal ? <Button title='Close' onPress={() => this.overlayPopView && this.overlayPopView.close()} /> : null}
        </View>
      </Overlay.PopView>
    );
    Overlay.show(overlayView);
  }

  showPopStyleExample() {
    const overlayView = (
      <Overlay.PopView
        style={{ alignItems: 'flex-end', justifyContent: 'flex-start', padding: 40 }}
        overlayOpacity={0.2}
      >
        <View style={{ backgroundColor: Theme.defaultColor, padding: 20, borderRadius: 12, alignItems: 'center' }}>
          <Label type='title' size='md' text='style: 对齐右上 + padding' />
          <View style={{ height: 10 }} />
          <Label style={{ fontSize: 12, color: '#555', textAlign: 'center', lineHeight: 18 }} text='PopView 继承 Overlay.View 的 style，可在根层设定定位与内边距。' />
        </View>
      </Overlay.PopView>
    );
    Overlay.show(overlayView);
  }

  showPopPointerEvents(pointerEvents) {
    if (this.popPointerTimeout) {
      clearTimeout(this.popPointerTimeout);
      this.popPointerTimeout = null;
    }
    if (this.popPointerKey) {
      Overlay.hide(this.popPointerKey);
      this.popPointerKey = null;
    }
    if (this.popPointerRef) {
      this.popPointerRef.close();
      this.popPointerRef = null;
    }
    const overlayView = (
      <Overlay.PopView
        style={{ alignItems: 'center', justifyContent: 'center' }}
        overlayOpacity={0.35}
        overlayPointerEvents={pointerEvents}
        onCloseRequest={overlay => {
          this.logOverlayEvent('PopView overlayPointerEvents onCloseRequest', `pointerEvents=${pointerEvents}`);
          overlay && overlay.close();
          this.popPointerRef = null;
          return true;
        }}
        ref={v => {
          if (pointerEvents === 'auto') {
            this.popPointerRef = v;
          }
        }}
      >
        <View style={{ backgroundColor: '#fff', padding: 24, borderRadius: 12, alignItems: 'center', width: 240 }}>
          <Label type='title' size='md' text={`overlayPointerEvents: ${pointerEvents}`} />
          <View style={{ height: 12 }} />
          <Label style={{ fontSize: 12, color: '#666', textAlign: 'center', lineHeight: 18 }} text={pointerEvents === 'auto' ? '半透明区域会拦截点击，需使用按钮关闭。' : '事件透传到底部视图，演示 2 秒后自动关闭。'} />
          <View style={{ height: 16 }} />
          {pointerEvents === 'auto' ? (
            <Button title='关闭浮层' onPress={() => {
              this.popPointerRef && this.popPointerRef.close();
              this.popPointerRef = null;
            }} />
          ) : (
            <Label style={{ fontSize: 12, color: '#aaa' }} text='自动关闭中…' />
          )}
        </View>
      </Overlay.PopView>
    );
    const key = Overlay.show(overlayView);
    if (pointerEvents !== 'auto') {
      this.popPointerKey = key;
      this.popPointerTimeout = setTimeout(() => {
        Overlay.hide(key);
        if (this.popPointerKey === key) {
          this.popPointerKey = null;
        }
        this.popPointerTimeout = null;
      }, 2000);
    }
  }

  showPopAutoKeyboard(autoKeyboardInsets) {
    const overlayView = (
      <Overlay.PopView
        style={{ alignItems: 'center', justifyContent: 'center' }}
        modal={true}
        overlayOpacity={0.45}
        autoKeyboardInsets={autoKeyboardInsets}
        onDisappearCompleted={() => {
          this.popAutoKeyboardRef = null;
        }}
        ref={v => this.popAutoKeyboardRef = v}
      >
        <View style={{ backgroundColor: '#fff', padding: 24, borderRadius: 12, width: 300 }}>
          <Label type='title' size='md' text={`autoKeyboardInsets: ${autoKeyboardInsets ? 'true (PopView)' : 'false (PopView)'}`} />
          <View style={{ height: 8 }} />
          <Label style={{ fontSize: 12, color: '#666', lineHeight: 18 }} text={autoKeyboardInsets ? '键盘弹出时浮层内容会自动上移，避免被遮挡。' : '键盘弹出时不处理偏移，内容可能被遮挡。'} />
          <View style={{ height: 16 }} />
          <TextInput
            style={{ height: 40, borderWidth: 1, borderColor: '#ddd', borderRadius: 6, paddingHorizontal: 10, backgroundColor: '#f5f5f5' }}
            placeholder='点击这里弹出键盘试试看'
          />
          <View style={{ height: 16 }} />
          <Button title='关闭' onPress={() => {
            if (this.popAutoKeyboardRef) {
              this.popAutoKeyboardRef.close();
              this.popAutoKeyboardRef = null;
            }
          }} />
        </View>
      </Overlay.PopView>
    );
    Overlay.show(overlayView);
  }

  showPopModalFalseExample() {
    const overlayView = (
      <Overlay.PopView
        style={{ alignItems: 'center', justifyContent: 'center' }}
        modal={false}
        overlayOpacity={0.25}
        onDisappearCompleted={() => {
          this.popNonModalRef = null;
        }}
        ref={v => this.popNonModalRef = v}
      >
        <View style={{ backgroundColor: '#fff', padding: 26, borderRadius: 14, width: 260, alignItems: 'center' }}>
          <Label type='title' size='md' text='modal = false (PopView)' />
          <View style={{ height: 10 }} />
          <Label style={{ fontSize: 12, color: '#666', lineHeight: 18, textAlign: 'center' }} text='浮层不阻塞背景点击，适合提示类弹窗。' />
          <View style={{ height: 16 }} />
          <Button title='关闭弹窗' onPress={() => {
            if (this.popNonModalRef) {
              this.popNonModalRef.close();
              this.popNonModalRef = null;
            }
          }} />
        </View>
      </Overlay.PopView>
    );
    Overlay.show(overlayView);
  }

  showPopCloseRequest() {
    const overlayView = (
      <Overlay.PopView
        style={{ alignItems: 'center', justifyContent: 'center' }}
        overlayOpacity={0.35}
        onCloseRequest={overlay => {
          this.logOverlayEvent('PopView onCloseRequest', '点击半透明区域关闭');
          overlay && overlay.close();
          this.popCloseRequestRef = null;
          return true;
        }}
        ref={v => this.popCloseRequestRef = v}
      >
        <View style={{ backgroundColor: '#fff', padding: 26, borderRadius: 12, alignItems: 'center', width: 260 }}>
          <Label type='title' size='md' text='onCloseRequest 回调' />
          <View style={{ height: 12 }} />
          <Label style={{ fontSize: 12, color: '#666', textAlign: 'center', lineHeight: 18 }} text='点击半透明背景触发 onCloseRequest，并在日志中输出。' />
          <View style={{ height: 16 }} />
          <Button title='主动关闭' onPress={() => {
            this.logOverlayEvent('PopView 主动关闭', '点击按钮关闭');
            this.popCloseRequestRef && this.popCloseRequestRef.close();
            this.popCloseRequestRef = null;
          }} />
        </View>
      </Overlay.PopView>
    );
    Overlay.show(overlayView);
  }

  showPopAnimated(animated) {
    const overlayView = (
      <Overlay.PopView
        style={{ alignItems: 'center', justifyContent: 'center' }}
        animated={animated}
      >
        <View style={{ backgroundColor: Theme.defaultColor, minWidth: 220, padding: 24, borderRadius: 12, alignItems: 'center' }}>
          <Label type='title' size='md' text={`PopView animated: ${animated}`} />
        </View>
      </Overlay.PopView>
    );
    Overlay.show(overlayView);
  }

  showPopCustom(imageSource, fromView, animated = true) {
    if (!fromView) return;
    let { customOverlayOpacity } = this.state;
    fromView.measure((x, y, width, height, pageX, pageY) => {
      const bounds = { x: pageX, y: pageY, width, height };
      const overlayView = (
        <Overlay.PopView
          style={{ alignItems: 'center', justifyContent: 'center' }}
          overlayOpacity={customOverlayOpacity}
          type='custom'
          customBounds={bounds}
          animated={animated}
          onAppearCompleted={() => this.logOverlayEvent('PopView onAppearCompleted', animated ? 'customBounds 动画完成' : 'animated=false 无动画')}
          onDisappearCompleted={() => this.logOverlayEvent('PopView onDisappearCompleted', '弹窗已隐藏')}
          ref={v => this.customPopView = v}
        >
          <TouchableWithoutFeedback
            onPress={() => {
              this.logOverlayEvent('PopView onPress 内容', '点击图片关闭');
              this.customPopView && this.customPopView.close();
            }}
          >
            <Image source={imageSource} resizeMode='cover' />
          </TouchableWithoutFeedback>
        </Overlay.PopView>
      );
      this.logOverlayEvent('PopView customBounds', `from (${Math.round(pageX)}, ${Math.round(pageY)}) size ${Math.round(width)}x${Math.round(height)}，animated=${animated}, overlayOpacity=${customOverlayOpacity}`);
      Overlay.show(overlayView);
    });
  }

  showPull(side, modal, text, rootTransform, pullContainerStyle) {
    let overlayView = (
      <Overlay.PullView
        side={side}
        modal={modal}
        rootTransform={rootTransform}
        containerStyle={pullContainerStyle}
        ref={v => this.overlayPullView = v}
      >
        <View style={{ backgroundColor: Theme.defaultColor, minWidth: 300, minHeight: 260, justifyContent: 'center', alignItems: 'center' }}>
          <Label type='title' size='xl' text={text} />
          {modal ? <View style={{ height: 60 }} /> : null}
          {modal ? <Button title='Close' onPress={() => this.overlayPullView && this.overlayPullView.close()} /> : null}
        </View>
      </Overlay.PullView>
    );
    Overlay.show(overlayView);
  }

  showPullModalFalseExample() {
    const overlayView = (
      <Overlay.PullView
        side='bottom'
        modal={false}
        overlayOpacity={0}
        style={{ alignItems: 'center', justifyContent: 'flex-end', paddingHorizontal: 16, paddingBottom: 20 }}
        onDisappearCompleted={() => {
          this.pullNonModalRef = null;
        }}
        ref={v => this.pullNonModalRef = v}
      >
        <View style={{ backgroundColor: '#fff', paddingVertical: 20, paddingHorizontal: 18, borderRadius: 18, width: '100%' }}>
          <Label type='title' size='md' text='modal = false (PullView)' />
          <View style={{ height: 8 }} />
          <Label style={{ fontSize: 12, color: '#666', lineHeight: 18, textAlign: 'center' }} text='遮罩透明，底部内容仍可交互，适合轻量提示。' />
          <View style={{ height: 14 }} />
          <Button title='关闭抽屉' onPress={() => {
            if (this.pullNonModalRef) {
              this.pullNonModalRef.close();
              this.pullNonModalRef = null;
            }
          }} />
        </View>
      </Overlay.PullView>
    );
    Overlay.show(overlayView);
  }

  showPullAnimated(animated) {
    const overlayView = (
      <Overlay.PullView side='bottom' modal={false} animated={animated} ref={v => this.pullAnimatedRef = v}>
        <View style={{ backgroundColor: Theme.defaultColor, minWidth: 260, padding: 30, alignItems: 'center', borderRadius: 12 }}>
          <Label type='title' size='md' text={`animated: ${animated}`} />
          <View style={{ height: 12 }} />
          <Button title='关闭' onPress={() => this.pullAnimatedRef && this.pullAnimatedRef.close()} />
        </View>
      </Overlay.PullView>
    );
    Overlay.show(overlayView);
  }

  showPullWithContainerStyle() {
    this.showPull(
      'bottom',
      false,
      'containerStyle: padding + radius',
      null,
      { backgroundColor: '#fffbe6', paddingVertical: 24, borderTopLeftRadius: 18, borderTopRightRadius: 18 }
    );
  }

  showPullWithStyle() {
    const overlayView = (
      <Overlay.PullView
        side='bottom'
        modal={false}
        style={{ alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 32, paddingHorizontal: 16 }}
        ref={v => this.pullStyleRef = v}
      >
        <View style={{ backgroundColor: '#fff', paddingVertical: 24, paddingHorizontal: 20, borderRadius: 16, width: '100%', alignItems: 'center' }}>
          <Label type='title' size='md' text='style: 控制根区域对齐' />
          <View style={{ height: 10 }} />
          <Label style={{ fontSize: 12, color: '#666', textAlign: 'center', lineHeight: 18 }} text='Overlay.PullView 的 style 可指定根布局的对齐与内边距，此示例将抽屉贴底并预留安全距离。' />
          <View style={{ height: 16 }} />
          <Button title='关闭抽屉' onPress={() => this.pullStyleRef && this.pullStyleRef.close()} />
        </View>
      </Overlay.PullView>
    );
    Overlay.show(overlayView);
  }

  showPullWithOverlayOpacity(value) {
    const overlayView = (
      <Overlay.PullView
        side='bottom'
        modal={false}
        overlayOpacity={value}
        style={{ alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 }}
        ref={v => this.pullOpacityRef = v}
      >
        <View style={{ backgroundColor: '#fff', paddingVertical: 24, paddingHorizontal: 20, borderRadius: 16, width: '100%', alignItems: 'center' }}>
          <Label type='title' size='md' text={`overlayOpacity = ${value}`} />
          <View style={{ height: 10 }} />
          <Label style={{ fontSize: 12, color: '#666', textAlign: 'center', lineHeight: 18 }} text='调整蒙版透明度，观察背景区域的可见程度。' />
          <View style={{ height: 16 }} />
          <Button title='关闭抽屉' onPress={() => this.pullOpacityRef && this.pullOpacityRef.close()} />
        </View>
      </Overlay.PullView>
    );
    Overlay.show(overlayView);
  }

  showPullPointerEvents(pointerEvents) {
    const description = pointerEvents === 'auto'
      ? '遮罩会拦截点击，需要使用按钮关闭。'
      : '遮罩不拦截点击，演示透传后 2 秒自动关闭。';
    if (this.pullPointerTimer) {
      clearTimeout(this.pullPointerTimer);
      this.pullPointerTimer = null;
    }
    if (this.pullPointerKey) {
      Overlay.hide(this.pullPointerKey);
      this.pullPointerKey = null;
    }
    if (this.pullPointerRef) {
      this.pullPointerRef.close();
      this.pullPointerRef = null;
    }
    const overlayView = (
      <Overlay.PullView
        side='bottom'
        modal={false}
        overlayPointerEvents={pointerEvents}
        overlayOpacity={0.35}
        style={{ alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 }}
        ref={v => this.pullPointerRef = v}
      >
        <View style={{ backgroundColor: '#fff', paddingVertical: 24, paddingHorizontal: 20, borderRadius: 16, width: '100%', alignItems: 'center' }}>
          <Label type='title' size='md' text={`overlayPointerEvents: ${pointerEvents}`} />
          <View style={{ height: 10 }} />
          <Label style={{ fontSize: 12, color: '#666', textAlign: 'center', lineHeight: 18 }} text={description} />
          <View style={{ height: 16 }} />
          {pointerEvents === 'auto'
            ? <Button title='关闭抽屉' onPress={() => {
              if (this.pullPointerRef) {
                this.pullPointerRef.close();
                this.pullPointerRef = null;
              }
            }} />
            : <Label style={{ fontSize: 12, color: '#aaa' }} text='等待自动关闭…' />}
        </View>
      </Overlay.PullView>
    );
    const key = Overlay.show(overlayView);
    if (pointerEvents !== 'auto') {
      this.pullPointerKey = key;
      this.pullPointerTimer = setTimeout(() => {
        Overlay.hide(key);
        if (this.pullPointerKey === key) {
          this.pullPointerKey = null;
        }
        this.pullPointerTimer = null;
      }, 2000);
    }
  }

  showPullAutoKeyboard(autoKeyboardInsets) {
    const overlayView = (
      <Overlay.PullView
        side='bottom'
        modal={true}
        overlayOpacity={0.45}
        autoKeyboardInsets={autoKeyboardInsets}
        onAppearCompleted={() => this.logOverlayEvent('PullView onAppearCompleted', `autoKeyboardInsets=${autoKeyboardInsets}`)}
        onDisappearCompleted={() => this.logOverlayEvent('PullView onDisappearCompleted', '抽屉隐藏完成')}
        onCloseRequest={overlay => {
          this.logOverlayEvent('PullView onCloseRequest', '点击蒙层关闭');
          overlay && overlay.close();
          return true;
        }}
        style={{ alignItems: 'center', justifyContent: 'flex-end', paddingHorizontal: 16, paddingBottom: 24 }}
        ref={v => this.pullAutoKeyboardRef = v}
      >
        <View style={{ backgroundColor: '#fff', paddingVertical: 24, paddingHorizontal: 20, borderTopLeftRadius: 18, borderTopRightRadius: 18, width: '100%', alignItems: 'center' }}>
          <Label type='title' size='md' text={`autoKeyboardInsets: ${autoKeyboardInsets ? 'true' : 'false'}`} />
          <View style={{ height: 10 }} />
          <Label style={{ fontSize: 12, color: '#666', textAlign: 'center', lineHeight: 18 }} text={autoKeyboardInsets ? '键盘弹出时抽屉会自动上移以避免遮挡输入框。' : '键盘弹出时保持原位，可能遮挡输入框。'} />
          <View style={{ height: 16 }} />
          <TextInput
            style={{ height: 42, borderWidth: 1, borderColor: '#ddd', borderRadius: 6, paddingHorizontal: 12, backgroundColor: '#f9f9f9', width: '100%' }}
            placeholder='点击输入体验 autoKeyboardInsets'
          />
          <View style={{ height: 18 }} />
          <Button title='关闭抽屉' onPress={() => this.pullAutoKeyboardRef && this.pullAutoKeyboardRef.close()} />
        </View>
      </Overlay.PullView>
    );
    Overlay.show(overlayView);
  }

  showPullAdvanced() {
    const overlayView = (
      <Overlay.PullView
        side='left'
        modal={false}
        containerStyle={{ backgroundColor: '#fff3e0', paddingVertical: 30 }}
        rootTransform='translate'
        animated={true}
        onAppearCompleted={() => this.logOverlayEvent('PullView onAppearCompleted', 'side=left, rootTransform=translate')}
        onDisappearCompleted={() => this.logOverlayEvent('PullView onDisappearCompleted', '抽屉已收起')}
        onCloseRequest={overlay => {
          this.logOverlayEvent('PullView onCloseRequest', '点击背景关闭');
          overlay && overlay.close();
          return true;
        }}
        ref={v => this.pullAdvancedRef = v}
      >
        <View style={{ paddingHorizontal: 24 }}>
          <Label type='title' size='md' text='高级 PullView 示范' />
          <View style={{ height: 12 }} />
          <Label style={{ color: '#555' }} text='• side: left' />
          <Label style={{ color: '#555' }} text='• containerStyle: 自定义背景 + padding' />
          <Label style={{ color: '#555' }} text='• rootTransform: translate' />
          <Label style={{ color: '#555' }} text='• animated: true (默认动画)' />
          <View style={{ height: 18 }} />
          <Button
            title='关闭抽屉'
            onPress={() => {
              this.logOverlayEvent('PullView 手动关闭', '点击按钮关闭');
              this.pullAdvancedRef && this.pullAdvancedRef.close();
            }}
          />
        </View>
      </Overlay.PullView>
    );
    Overlay.show(overlayView);
  }

  withPopoverAnchor(run) {
    const anchor = this.downcenterRef && this.downcenterRef.current;
    if (!anchor) {
      Toast.message('锚点按钮尚未渲染完成', 1000, 'bottom');
      return;
    }
    anchor.measure((x, y, width, height, pageX, pageY) => {
      run({ x: pageX, y: pageY, width, height });
    });
  }

  showPopover(view, direction, align) {
    let { black, showArrow, useAutoDirection, useAlignInsets, usePaddingCorner } = this.state;
    let blackStyle = {
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      paddingTop: 8,
      paddingBottom: 8,
      paddingLeft: 12,
      paddingRight: 12,
    };
    let whiteStyle = {
      ...blackStyle,
      backgroundColor: '#fff',
    };
    let popoverStyle = black ? blackStyle : whiteStyle;

    view.measure((x, y, width, height, pageX, pageY) => {
      let fromBounds = { x: pageX, y: pageY, width, height };
      let overlayView = (
        <Overlay.PopoverView
          popoverStyle={popoverStyle}
          fromBounds={fromBounds}
          direction={direction}
          align={align}
          directionInsets={4}
          showArrow={showArrow}
          autoDirection={useAutoDirection}
          alignInsets={useAlignInsets ? 20 : 0}
          paddingCorner={usePaddingCorner ? 20 : undefined}
        >
          <Label style={{ color: black ? '#fff' : '#000' }} size='md' text={direction + ' ' + align} />
        </Overlay.PopoverView>
      );
      this.overlayKey = Overlay.show(overlayView);
    });
  }

  showPopoverStyleExample() {
    this.withPopoverAnchor(fromBounds => {
      const { x, y, width, height } = fromBounds;
      const previewWidth = Math.max(80, width || 0);
      const previewHeight = Math.max(40, height || 0);
      const infoLine = (label, value) => `${label}: ${Math.round(value)}`;
      const overlayView = (
        <Overlay.PopoverView
          style={{ alignItems: 'flex-end', justifyContent: 'flex-start', padding: 24 }}
          popoverStyle={{
            backgroundColor: '#1e88e5',
            paddingVertical: 16,
            paddingHorizontal: 18,
            borderRadius: 16,
            width: Math.max(240, (width || 0) + 120),
          }}
          fromBounds={fromBounds}
          direction='up'
          align='center'
          overlayOpacity={0.45}
          paddingCorner={14}
          ref={v => this.popoverStyleRef = v}
          onDisappearCompleted={() => {
            this.popoverStyleRef = null;
          }}
        >
          <View>
            <Label style={{ color: '#fff', fontSize: 15, fontWeight: 'bold' }} text='style / fromBounds 可视化示例' />
            <View style={{ height: 10 }} />
            <Label style={{ color: 'rgba(255,255,255,0.85)', fontSize: 12, lineHeight: 18 }} text='• style 将浮层根节点推向右上，并增加 24pt 内边距。' />
            <Label style={{ color: 'rgba(255,255,255,0.85)', fontSize: 12, lineHeight: 18, marginTop: 4 }} text='• fromBounds 让气泡准确指向触发按钮 (见虚线框)。' />
            <View style={{ height: 14 }} />
            <View style={{ padding: 10, borderRadius: 10, borderWidth: 1, borderColor: 'rgba(255,255,255,0.5)', backgroundColor: 'rgba(255,255,255,0.12)' }}>
              <Label style={{ color: '#fff', fontSize: 13, fontWeight: 'bold' }} text='fromBounds 坐标 (像素)' />
              <Label style={{ color: '#fff', fontSize: 12, marginTop: 6 }} text={`${infoLine('x', x)} / ${infoLine('y', y)}`} />
              <Label style={{ color: '#fff', fontSize: 12, marginTop: 2 }} text={`${infoLine('width', width || 0)} / ${infoLine('height', height || 0)}`} />
            </View>
            <View style={{ height: 12 }} />
            <View style={{ alignItems: 'center', padding: 10, borderRadius: 10, backgroundColor: 'rgba(0,0,0,0.15)' }}>
              <Label style={{ color: '#fff', fontSize: 12 }} text='虚线框等比可视化当前按钮尺寸' />
              <View style={{ marginTop: 10, borderWidth: 1, borderRadius: 6, borderColor: '#fff', borderStyle: 'dashed', padding: 6 }}>
                <View style={{ width: previewWidth, height: previewHeight, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' }}>
                  <Label style={{ color: '#fff', fontSize: 11 }} text='Button (fromBounds)' />
                </View>
              </View>
            </View>
            <View style={{ height: 14 }} />
            <Button
              title='关闭示例'
              size='sm'
              onPress={() => {
                if (this.popoverStyleRef) {
                  this.popoverStyleRef.close();
                  this.popoverStyleRef = null;
                }
              }}
            />
          </View>
        </Overlay.PopoverView>
      );
      Overlay.show(overlayView);
    });
  }

  showPopoverModalExample() {
    this.withPopoverAnchor(fromBounds => {
      const overlayView = (
        <Overlay.PopoverView
          popoverStyle={{ backgroundColor: '#fff', paddingVertical: 12, paddingHorizontal: 16, borderRadius: 12 }}
          fromBounds={fromBounds}
          direction='down'
          align='center'
          modal={true}
          overlayOpacity={0.45}
          onDisappearCompleted={() => {
            this.popoverModalRef = null;
          }}
          ref={v => this.popoverModalRef = v}
        >
          <View style={{ alignItems: 'center' }}>
            <Label type='title' size='sm' text='modal: true' />
            <View style={{ height: 8 }} />
            <Label style={{ fontSize: 12, color: '#666', textAlign: 'center', lineHeight: 18 }} text='点击背景不会关闭，请使用按钮关闭浮层。' />
            <View style={{ height: 12 }} />
            <Button title='关闭 Popover' size='sm' onPress={() => {
              this.logOverlayEvent('PopoverView 手动关闭', 'modal=true 示例按钮');
              this.popoverModalRef && this.popoverModalRef.close();
              this.popoverModalRef = null;
            }} />
          </View>
        </Overlay.PopoverView>
      );
      Overlay.show(overlayView);
    });
  }

  showPopoverAnimatedExample(animated) {
    this.withPopoverAnchor(fromBounds => {
      const overlayView = (
        <Overlay.PopoverView
          popoverStyle={{ backgroundColor: '#4caf50', paddingVertical: 10, paddingHorizontal: 14 }}
          fromBounds={fromBounds}
          direction='up'
          align='center'
          animated={animated}
          overlayOpacity={0.4}
        >
          <Label style={{ color: '#fff' }} text={`animated: ${animated}`} />
        </Overlay.PopoverView>
      );
      Overlay.show(overlayView);
    });
  }

  showPopoverModalFalseExample() {
    this.withPopoverAnchor(fromBounds => {
      const overlayView = (
        <Overlay.PopoverView
          popoverStyle={{ backgroundColor: '#263238', paddingVertical: 12, paddingHorizontal: 16, borderRadius: 10 }}
          fromBounds={fromBounds}
          direction='up'
          align='center'
          modal={false}
          overlayOpacity={0.2}
          onDisappearCompleted={() => {
            this.popoverNonModalRef = null;
          }}
          ref={v => this.popoverNonModalRef = v}
        >
          <View style={{ alignItems: 'center' }}>
            <Label style={{ color: '#fff', fontWeight: 'bold' }} text='modal = false (Popover)' />
            <View style={{ height: 8 }} />
            <Label style={{ color: '#cfd8dc', fontSize: 12, textAlign: 'center', lineHeight: 18 }} text='说明提示不打断当前操作，仍可点击原按钮。' />
            <View style={{ height: 12 }} />
            <Button title='关闭气泡' size='sm' onPress={() => {
              if (this.popoverNonModalRef) {
                this.popoverNonModalRef.close();
                this.popoverNonModalRef = null;
              }
            }} />
          </View>
        </Overlay.PopoverView>
      );
      Overlay.show(overlayView);
    });
  }

  showPopoverPointerEvents(pointerEvents) {
    this.withPopoverAnchor(fromBounds => {
      if (this.popoverPointerTimeout) {
        clearTimeout(this.popoverPointerTimeout);
        this.popoverPointerTimeout = null;
      }
      if (this.popoverPointerKey) {
        Overlay.hide(this.popoverPointerKey);
        this.popoverPointerKey = null;
      }
      if (this.popoverPointerRef) {
        this.popoverPointerRef.close();
        this.popoverPointerRef = null;
      }
      const overlayView = (
        <Overlay.PopoverView
          popoverStyle={{ backgroundColor: '#8e24aa', paddingVertical: 10, paddingHorizontal: 14 }}
          fromBounds={fromBounds}
          direction='up'
          align='center'
          overlayOpacity={0.4}
          overlayPointerEvents={pointerEvents}
          onCloseRequest={overlay => {
            this.logOverlayEvent('PopoverView overlayPointerEvents onCloseRequest', `pointerEvents=${pointerEvents}`);
            overlay && overlay.close();
            this.popoverPointerRef = null;
            return true;
          }}
          ref={v => {
            if (pointerEvents === 'auto') {
              this.popoverPointerRef = v;
            }
          }}
        >
          <Label style={{ color: '#fff', fontSize: 13 }} text={`overlayPointerEvents: ${pointerEvents}`} />
          <Label style={{ color: '#ddd', fontSize: 11, marginTop: 6, textAlign: 'center', lineHeight: 16 }} text={pointerEvents === 'auto' ? '背景会拦截点击，可继续点击按钮关闭。' : '背景允许穿透，示例 2 秒后自动关闭。'} />
          {pointerEvents === 'auto' ? (
            <View style={{ marginTop: 12 }}>
              <Button title='关闭浮层' size='sm' onPress={() => {
                this.popoverPointerRef && this.popoverPointerRef.close();
                this.popoverPointerRef = null;
              }} />
            </View>
          ) : null}
        </Overlay.PopoverView>
      );
      const key = Overlay.show(overlayView);
      if (pointerEvents !== 'auto') {
        this.popoverPointerKey = key;
        this.popoverPointerTimeout = setTimeout(() => {
          Overlay.hide(key);
          if (this.popoverPointerKey === key) {
            this.popoverPointerKey = null;
          }
          this.popoverPointerTimeout = null;
        }, 2000);
      }
    });
  }

  showPopoverAutoKeyboard(autoKeyboardInsets) {
    this.withPopoverAnchor(fromBounds => {
      const overlayView = (
        <Overlay.PopoverView
          popoverStyle={{ backgroundColor: '#ffffff', paddingVertical: 14, paddingHorizontal: 16, borderRadius: 12 }}
          fromBounds={fromBounds}
          direction='up'
          align='center'
          modal={true}
          overlayOpacity={0.45}
          autoKeyboardInsets={autoKeyboardInsets}
          onDisappearCompleted={() => {
            this.popoverAutoKeyboardRef = null;
          }}
          ref={v => this.popoverAutoKeyboardRef = v}
        >
          <View style={{ width: 260 }}>
            <Label type='title' size='sm' text={`autoKeyboardInsets: ${autoKeyboardInsets ? 'true (PopoverView)' : 'false (PopoverView)'}`} />
            <View style={{ height: 8 }} />
            <Label style={{ fontSize: 12, color: '#666', lineHeight: 18 }} text={autoKeyboardInsets ? '键盘弹出会自动顶起气泡，避免遮挡输入框。' : '键盘弹出时不自动顶起，观察遮挡差异。'} />
            <View style={{ height: 16 }} />
            <TextInput
              style={{ height: 40, borderWidth: 1, borderColor: '#ddd', borderRadius: 6, paddingHorizontal: 10, backgroundColor: '#f5f5f5' }}
              placeholder='点击试试键盘顶起效果'
            />
            <View style={{ height: 16 }} />
            <Button title='关闭 Popover' size='sm' onPress={() => {
              if (this.popoverAutoKeyboardRef) {
                this.popoverAutoKeyboardRef.close();
                this.popoverAutoKeyboardRef = null;
              }
            }} />
          </View>
        </Overlay.PopoverView>
      );
      Overlay.show(overlayView);
    });
  }

  showPopoverCallbacksExample() {
    this.withPopoverAnchor(fromBounds => {
      const overlayView = (
        <Overlay.PopoverView
          popoverStyle={{ backgroundColor: '#ff7043', paddingVertical: 12, paddingHorizontal: 16 }}
          fromBounds={fromBounds}
          direction='up'
          align='center'
          overlayOpacity={0}
          onAppearCompleted={() => this.logOverlayEvent('PopoverView onAppearCompleted', '浮层展示完成')}
          onDisappearCompleted={() => {
            this.logOverlayEvent('PopoverView onDisappearCompleted', '浮层隐藏完成');
            this.popoverCallbacksRef = null;
          }}
          onCloseRequest={overlay => {
            this.logOverlayEvent('PopoverView onCloseRequest', '点击背景触发');
            overlay && overlay.close();
            this.popoverCallbacksRef = null;
            return true;
          }}
          ref={v => this.popoverCallbacksRef = v}
        >
          <View style={{ alignItems: 'center' }}>
            <Label type='title' size='sm' text='事件回调示例' />
            <View style={{ height: 8 }} />
            <Label style={{ fontSize: 12, color: '#fff', textAlign: 'center', lineHeight: 18 }} text='请点击背景或按钮，观察控制台及提示消息。' />
            <View style={{ height: 12 }} />
            <Button title='手动关闭' size='sm' onPress={() => {
              this.logOverlayEvent('PopoverView 手动关闭', '点击按钮触发');
              this.popoverCallbacksRef && this.popoverCallbacksRef.close();
              this.popoverCallbacksRef = null;
            }} />
          </View>
        </Overlay.PopoverView>
      );
      Overlay.show(overlayView);
    });
  }

  showPopoverWithOverlayOpacity(opacity) {
    const buttonRef = this.downcenterRef.current;
    if (!buttonRef) return;
    buttonRef.measure((x, y, width, height, pageX, pageY) => {
      const overlayView = (
        <Overlay.PopoverView
          popoverStyle={{ backgroundColor: 'rgba(0,0,0,0.85)', paddingVertical: 8, paddingHorizontal: 12 }}
          fromBounds={{ x: pageX, y: pageY, width, height }}
          direction='up'
          align='center'
          overlayOpacity={opacity}
        >
          <Label style={{ color: '#fff' }} text={`overlayOpacity: ${opacity}`} />
        </Overlay.PopoverView>
      );
      Overlay.show(overlayView);
    });
  }

  showPopoverWithDirectionInsets(insets) {
    const buttonRef = this.upcenterRef.current;
    if (!buttonRef) return;
    buttonRef.measure((x, y, width, height, pageX, pageY) => {
      const overlayView = (
        <Overlay.PopoverView
          popoverStyle={{ backgroundColor: '#4caf50', paddingVertical: 10, paddingHorizontal: 14 }}
          fromBounds={{ x: pageX, y: pageY, width, height }}
          direction='down'
          align='center'
          directionInsets={insets}
          showArrow={true}
        >
          <Label style={{ color: '#fff' }} text={`directionInsets: ${insets}`} />
        </Overlay.PopoverView>
      );
      Overlay.show(overlayView);
    });
  }

  showMulti() {
    let overlayView = (
      <Overlay.PullView modal={false}>
        <View style={{ backgroundColor: Theme.defaultColor, minWidth: 200, minHeight: 260, justifyContent: 'center', alignItems: 'center' }}>
          <Label type='title' size='xl' text='Overlay' />
          <View style={{ height: 60 }} />
          <Button title='New overlay' onPress={() => this.showDefault(false, true, 'New overlay')} />
        </View>
      </Overlay.PullView>
    );
    this.overlayKey = Overlay.show(overlayView);
  }

  showAutoKeyboard() {
    let { useAutoKeyboard } = this.state;
    let overlayView = (
      <Overlay.View
        style={{ alignItems: 'center', justifyContent: 'center' }}
        modal={true}
        autoKeyboardInsets={useAutoKeyboard}
        ref={v => this.keyboardOverlay = v}
      >
        <View style={{ backgroundColor: '#fff', padding: 20, borderRadius: 10, width: 300 }}>
          <Label type='title' size='md' text={useAutoKeyboard ? 'autoKeyboardInsets: true' : 'autoKeyboardInsets: false'} />
          <View style={{ height: 10 }} />
          <Label style={{ fontSize: 12, color: '#666', lineHeight: 18 }} text={useAutoKeyboard ? '点击输入框弹出键盘时，浮层会自动上移避开键盘' : '点击输入框弹出键盘时，浮层不会移动'} />
          <View style={{ height: 15 }} />
          <TextInput
            style={{
              height: 40,
              borderWidth: 1,
              borderColor: '#ddd',
              borderRadius: 5,
              paddingHorizontal: 10,
              backgroundColor: '#f5f5f5',
            }}
            placeholder='点击此处输入...'
          />
          <View style={{ height: 15 }} />
          <Button title='关闭' onPress={() => this.keyboardOverlay && this.keyboardOverlay.close()} />
        </View>
      </Overlay.View>
    );
    Overlay.show(overlayView);
  }

  showAutoDirectionDemo(view, requestedDirection) {
    let { useAutoDirection } = this.state;
    let popoverStyle = {
      backgroundColor: useAutoDirection ? 'rgba(76, 175, 80, 0.95)' : 'rgba(244, 67, 54, 0.95)',
      paddingTop: 12,
      paddingBottom: 12,
      paddingLeft: 16,
      paddingRight: 16,
      minWidth: 150,
    };

    view.measure((x, y, width, height, pageX, pageY) => {
      let fromBounds = { x: pageX, y: pageY, width, height };
      let overlayView = (
        <Overlay.PopoverView
          popoverStyle={popoverStyle}
          fromBounds={fromBounds}
          direction={requestedDirection}
          align='center'
          directionInsets={8}
          showArrow={true}
          autoDirection={useAutoDirection}
        >
          <Label style={{ color: '#fff', fontSize: 14, fontWeight: 'bold' }} text={useAutoDirection ? 'autoDirection: ON' : 'autoDirection: OFF'} />
          <Label style={{ color: '#fff', fontSize: 12, marginTop: 4 }} text={`请求方向: ${requestedDirection}`} />
          <Label style={{ color: '#fff', fontSize: 12 }} text={useAutoDirection ? '空间不足时会自动反向' : '强制按请求方向显示'} />
        </Overlay.PopoverView>
      );
      this.overlayKey = Overlay.show(overlayView);
    });
  }

  renderPage() {
    let img = require('../images/faircup.jpg');
    let {
      useAutoDirection,
      eventLog,
      useAutoKeyboard,
      useContainerStyle,
      customOverlayOpacity,
      useAlignInsets,
      usePaddingCorner,
      black,
      showArrow
    } = this.state;
    const recentEvents = (eventLog || []).slice(0, 3);

    return (
      <ScrollView style={{ flex: 1 }}>
        <View style={{ height: 16 }} />
        <View style={{ marginHorizontal: 12, padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#b3e5fc', backgroundColor: '#e1f5fe' }}>
          <Label style={{ fontSize: 12, fontWeight: 'bold', color: '#0277bd' }} text='最近覆盖层事件' />
          {recentEvents.length ? (
            recentEvents.map((item, index) => (
              <Text
                key={`${item.event}-${item.timestamp || index}`}
                style={{ marginTop: 6, fontSize: 12, color: '#01579b' }}
              >
                {`事件${index + 1}：${item.event}（${item.timestamp || '-'}` + (item.detail ? `，${item.detail}` : '') + '）'}
              </Text>
            ))
          ) : (
            <Text style={{ marginTop: 6, fontSize: 12, color: '#01579b' }}>暂无事件</Text>
          )}
        </View>
        <View style={{ height: 16 }} />
        {this.renderSectionTitle('Overlay 静态属性')}
        <View style={{ marginHorizontal: 12, padding: 12, borderRadius: 8, backgroundColor: '#fafafa', borderWidth: 1, borderColor: '#e0e0e0' }}>
          <Label style={{ fontSize: 12, color: '#333' }} text='• View: 基础浮层组件' />
          <Label style={{ fontSize: 12, color: '#333', marginTop: 4 }} text='• PullView: 抽屉效果浮层' />
          <Label style={{ fontSize: 12, color: '#333', marginTop: 4 }} text='• PopView: 弹出效果浮层' />
          <Label style={{ fontSize: 12, color: '#333', marginTop: 4 }} text='• PopoverView: 气泡效果浮层' />
        </View>

        <View style={{ height: 16 }} />
        {this.renderSectionTitle('<Overlay.View /> Props')}
        <ListRow
          title='style: 自定义布局'
          detail='alignItems / justifyContent'
          onPress={() => this.showStyledOverlay()}
          topSeparator='full'
        />
        <ListRow title='modal: true' onPress={() => this.showDefault(false, true, 'modal = true')} />
        <ListRow title='modal: false' onPress={() => this.showViewModalFalseExample()} />
        <ListRow title='animated: false' onPress={() => this.showAnimatedOverlay(false)} />
        <ListRow title='animated: true' onPress={() => this.showAnimatedOverlay(true)} />
        <ListRow title='overlayOpacity: 0 (完全透明)' onPress={() => this.showOpacityOverlay(0)} />
        <ListRow title='overlayOpacity: 0.6 (半透明蒙版)' onPress={() => this.showOpacityOverlay(0.6)} />
        <ListRow title='overlayPointerEvents: auto' onPress={() => this.showPointerEvents('auto')} />
        <ListRow title='overlayPointerEvents: none' onPress={() => this.showPointerEvents('none')} />
        <ListRow
          title='autoKeyboardInsets'
          detail={<Switch value={useAutoKeyboard} onValueChange={value => this.setState({ useAutoKeyboard: value })} />}
          onPress={() => this.setState({ useAutoKeyboard: !useAutoKeyboard })}
        />
        <ListRow title='autoKeyboardInsets 示例' detail={useAutoKeyboard ? 'true' : 'false'} onPress={() => this.showAutoKeyboard()} bottomSeparator='full' />

        <ListRow
          title='<Overlay.View /> 事件 (Appear / Disappear / Close)'
          detail='调用并观察日志'
          onPress={() => this.showViewCallbacks()}
          topSeparator='full'
          bottomSeparator='full'
        />

        <View style={{ height: 16 }} />
        {this.renderSectionTitle('<Overlay.PullView /> Props')}
        <ListRow title='side: bottom' onPress={() => this.showPull('bottom', false, 'side: bottom')} topSeparator='full' />
        <ListRow title='side: top' onPress={() => this.showPull('top', false, 'side: top')} />
        <ListRow title='side: left' onPress={() => this.showPull('left', false, 'side: left')} />
        <ListRow title='side: right' onPress={() => this.showPull('right', false, 'side: right')} />
        <ListRow title='modal: true' onPress={() => this.showPull('bottom', true, 'modal: true')} />
        <ListRow title='modal: false' onPress={() => this.showPullModalFalseExample()} />
        <ListRow title='containerStyle: 自定义 padding/圆角' detail='点击查看效果' onPress={() => this.showPullWithContainerStyle()} />
        <ListRow title='style: 对齐底部 + padding' detail='根节点布局示例' onPress={() => this.showPullWithStyle()} />
        <ListRow title='overlayOpacity: 0 (PullView)' onPress={() => this.showPullWithOverlayOpacity(0)} />
        <ListRow title='overlayOpacity: 0.5 (PullView)' onPress={() => this.showPullWithOverlayOpacity(0.5)} />
        <ListRow title='overlayPointerEvents: auto (PullView)' onPress={() => this.showPullPointerEvents('auto')} />
        <ListRow title='overlayPointerEvents: none (PullView)' onPress={() => this.showPullPointerEvents('none')} />
        <ListRow title='autoKeyboardInsets: false (PullView)' onPress={() => this.showPullAutoKeyboard(false)} />
        <ListRow title='autoKeyboardInsets: true (PullView)' onPress={() => this.showPullAutoKeyboard(true)} />
        <ListRow title='rootTransform: none (默认)' onPress={() => this.showPull('bottom', false, 'rootTransform: none')} />
        <ListRow title='rootTransform: scale' onPress={() => this.showPull('bottom', false, 'rootTransform: scale', 'scale')} />
        <ListRow title='rootTransform: translate' onPress={() => this.showPull('left', false, 'rootTransform: translate', 'translate')} />
        <ListRow title='animated: false' onPress={() => this.showPullAnimated(false)} />
        <ListRow title='animated: true' onPress={() => this.showPullAnimated(true)} bottomSeparator='full' />
        <ListRow title='PullView 事件示例' detail='onAppear/onDisappear/onCloseRequest' onPress={() => this.showPullAdvanced()} topSeparator='full' bottomSeparator='full' />

        <View style={{ height: 16 }} />
        {this.renderSectionTitle('<Overlay.PopView /> Props')}
        <View style={{ marginHorizontal: 12, padding: 10, borderRadius: 8, backgroundColor: '#fff8e1', borderWidth: 1, borderColor: '#ffe082' }}>
          <Label style={{ fontSize: 12, color: '#8d6e63', fontWeight: 'bold' }} text='继承自 Overlay.View 的属性：' />
          <Label style={{ fontSize: 12, color: '#8d6e63', marginTop: 4 }} text='• style / modal / animated / overlayOpacity / overlayPointerEvents' />
          <Label style={{ fontSize: 12, color: '#8d6e63', marginTop: 2 }} text='• onAppearCompleted / onDisappearCompleted / onCloseRequest 等事件' />
        </View>
        <ListRow title='type: zoomOut' onPress={() => this.showPop('zoomOut', false, 'type: zoomOut')} topSeparator='full' />
        <ListRow title='type: zoomIn' onPress={() => this.showPop('zoomIn', false, 'type: zoomIn')} />
        <ListRow
          title='type: custom (customBounds)'
          detail={<Image style={{ width: 40, height: 40 }} source={img} resizeMode='cover' ref={v => this.imgView = v} />}
          onPress={() => this.showPopCustom(img, this.imgView, true)}
        />
        <ListRow title='style: padding + 对齐示例' onPress={() => this.showPopStyleExample()} />
        <ListRow title='modal: true (继承 Overlay.View)' onPress={() => this.showPop('zoomOut', true, 'modal: true (PopView)')} />
        <ListRow title='modal: false' onPress={() => this.showPopModalFalseExample()} />
        <ListRow title='overlayPointerEvents: auto' onPress={() => this.showPopPointerEvents('auto')} />
        <ListRow title='overlayPointerEvents: none' onPress={() => this.showPopPointerEvents('none')} />
        <ListRow title='onCloseRequest 事件' detail='查看日志' onPress={() => this.showPopCloseRequest()} />
        <ListRow
          title='containerStyle 切换'
          detail={<Switch value={useContainerStyle} onValueChange={value => this.setState({ useContainerStyle: value })} />}
          onPress={() => this.setState({ useContainerStyle: !useContainerStyle })}
        />
        <ListRow
          title='overlayOpacity 调整 (customBounds)'
          detail={
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Label style={{ fontSize: 12, color: '#666', marginRight: 8 }} text={customOverlayOpacity.toFixed(1)} />
              <Button title='0' size='sm' type={customOverlayOpacity === 0 ? 'primary' : 'default'} onPress={() => this.setState({ customOverlayOpacity: 0 })} />
              <View style={{ width: 4 }} />
              <Button title='0.5' size='sm' type={customOverlayOpacity === 0.5 ? 'primary' : 'default'} onPress={() => this.setState({ customOverlayOpacity: 0.5 })} />
              <View style={{ width: 4 }} />
              <Button title='1' size='sm' type={customOverlayOpacity === 1 ? 'primary' : 'default'} onPress={() => this.setState({ customOverlayOpacity: 1 })} />
            </View>
          }
          accessory='none'
        />
        <ListRow title='autoKeyboardInsets: false (PopView)' onPress={() => this.showPopAutoKeyboard(false)} />
        <ListRow title='autoKeyboardInsets: true (PopView)' onPress={() => this.showPopAutoKeyboard(true)} />
        <ListRow title='customBounds (animated=true)' detail='触发上方图片按钮' onPress={() => this.showPopCustom(img, this.imgView, true)} />
        <ListRow title='customBounds (animated=false)' detail='无动画' onPress={() => this.showPopCustom(img, this.imgView, false)} />
        <ListRow title='animated: false' onPress={() => this.showPopAnimated(false)} bottomSeparator='full' />
        <ListRow title='animated: true' onPress={() => this.showPopAnimated(true)} topSeparator='full' bottomSeparator='full' />

        <View style={{ height: 16 }} />
        {this.renderSectionTitle('<Overlay.PopoverView /> Props')}
        <View style={{ marginHorizontal: 12, padding: 10, borderRadius: 8, backgroundColor: '#fff8e1', borderWidth: 1, borderColor: '#ffe082' }}>
          <Label style={{ fontSize: 12, color: '#8d6e63', fontWeight: 'bold' }} text='继承自 Overlay.View 的属性：' />
          <Label style={{ fontSize: 12, color: '#8d6e63', marginTop: 4 }} text='• style / modal / animated / overlayOpacity / overlayPointerEvents' />
          <Label style={{ fontSize: 12, color: '#8d6e63', marginTop: 2 }} text='• onAppearCompleted / onDisappearCompleted / onCloseRequest 等事件' />
        </View>
        <ListRow title='style: 根布局对齐示例' onPress={() => this.showPopoverStyleExample()} topSeparator='full' />
        <ListRow title='modal: true (继承 Overlay.View)' onPress={() => this.showPopoverModalExample()} />
        <ListRow title='modal: false' onPress={() => this.showPopoverModalFalseExample()} />
        <ListRow title='animated: false (关闭动画)' onPress={() => this.showPopoverAnimatedExample(false)} />
        <ListRow title='animated: true (默认动画)' onPress={() => this.showPopoverAnimatedExample(true)} />
        <ListRow title='overlayPointerEvents: auto' onPress={() => this.showPopoverPointerEvents('auto')} />
        <ListRow title='overlayPointerEvents: none' onPress={() => this.showPopoverPointerEvents('none')} />
        <ListRow title='autoKeyboardInsets: false (PopoverView)' onPress={() => this.showPopoverAutoKeyboard(false)} />
        <ListRow title='autoKeyboardInsets: true (PopoverView)' onPress={() => this.showPopoverAutoKeyboard(true)} />
        <ListRow title='事件: onAppear / onCloseRequest /onDisappearCompleted' detail='查看日志' onPress={() => this.showPopoverCallbacksExample()} bottomSeparator='full' />
        <View style={{ marginHorizontal: 12, paddingVertical: 8, flexDirection: 'row', justifyContent: 'space-between' }}>
          <Checkbox title='Black 样式' checked={black} onChange={value => this.setState({ black: value })} />
          <Checkbox title='showArrow' checked={showArrow} onChange={value => this.setState({ showArrow: value })} />
          <Checkbox title='autoDirection' checked={useAutoDirection} onChange={value => this.setState({ useAutoDirection: value })} />
        </View>
        <View style={{ marginHorizontal: 12, flexDirection: 'row', justifyContent: 'space-between', paddingBottom: 8 }}>
          <Checkbox title='alignInsets' checked={useAlignInsets} onChange={value => this.setState({ useAlignInsets: value })} />
          <Checkbox title='paddingCorner' checked={usePaddingCorner} onChange={value => this.setState({ usePaddingCorner: value })} />
        </View>
        <View style={{ marginHorizontal: 12, paddingBottom: 12 }}>
          <Button
            title='popoverStyle / fromBounds 示例'
            onPress={() => {
              this.showPopoverStyleExample();
            }}
          />
        </View>
        <View style={{ paddingTop: 8, flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 12 }}>
          <Button title='down start' ref={this.downstartRef} onPress={() => this.showPopover(this.downstartRef.current, 'down', 'start')} />
          <Button title='down center' ref={this.downcenterRef} onPress={() => this.showPopover(this.downcenterRef.current, 'down', 'center')} />
          <Button title='down end' ref={this.downendRef} onPress={() => this.showPopover(this.downendRef.current, 'down', 'end')} />
        </View>
        <View style={{ paddingTop: 8, flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 12 }}>
          <Button title='right start' ref={this.rightstartRef} onPress={() => this.showPopover(this.rightstartRef.current, 'right', 'start')} />
          <Button title='left start' ref={this.leftstartRef} onPress={() => this.showPopover(this.leftstartRef.current, 'left', 'start')} />
        </View>
        <View style={{ paddingTop: 8, flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 12 }}>
          <Button title='right center' ref={this.rightcenterRef} onPress={() => this.showPopover(this.rightcenterRef.current, 'right', 'center')} />
          <Button title='left center' ref={this.leftcenterRef} onPress={() => this.showPopover(this.leftcenterRef.current, 'left', 'center')} />
        </View>
        <View style={{ paddingTop: 8, flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 12 }}>
          <Button title='right end' ref={this.rightendRef} onPress={() => this.showPopover(this.rightendRef.current, 'right', 'end')} />
          <Button title='left end' ref={this.leftendRef} onPress={() => this.showPopover(this.leftendRef.current, 'left', 'end')} />
        </View>
        <View style={{ paddingTop: 8, flexDirection: 'row', justifyContent: 'space-between', marginHorizontal: 12 }}>
          <Button title='up start' ref={this.upstartRef} onPress={() => this.showPopover(this.upstartRef.current, 'up', 'start')} />
          <Button title='up center' ref={this.upcenterRef} onPress={() => this.showPopover(this.upcenterRef.current, 'up', 'center')} />
          <Button title='up end' ref={this.upendRef} onPress={() => this.showPopover(this.upendRef.current, 'up', 'end')} />
        </View>
        <View style={{ marginHorizontal: 12, marginTop: 12 }}>
          <Button title='directionInsets: 0' onPress={() => this.showPopoverWithDirectionInsets(0)} />
          <View style={{ height: 8 }} />
          <Button title='directionInsets: 12' onPress={() => this.showPopoverWithDirectionInsets(12)} />
        </View>
        <View style={{ marginHorizontal: 12, marginTop: 12 }}>
          <Button title='overlayOpacity: 0 (默认)' onPress={() => this.showPopoverWithOverlayOpacity(0)} />
          <View style={{ height: 8 }} />
          <Button title='overlayOpacity: 0.4' onPress={() => this.showPopoverWithOverlayOpacity(0.4)} />
        </View>

        <View style={{ height: 16 }} />
        {this.renderSectionTitle('Popover autoDirection 事件')}
        <View style={{ padding: 12, backgroundColor: '#f5f5f5', marginHorizontal: 12, borderRadius: 6 }}>
          <Label style={{ fontSize: 12, color: useAutoDirection ? '#2e7d32' : '#c62828' }} text={useAutoDirection ? 'autoDirection: 开启' : 'autoDirection: 关闭'} />
          <View style={{ height: 8 }} />
          <Switch value={useAutoDirection} onValueChange={value => this.setState({ useAutoDirection: value })} />
          <View style={{ height: 12 }} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Button title='左边缘 →' size='sm' ref={this.leftEdgeRef} onPress={() => this.showAutoDirectionDemo(this.leftEdgeRef.current, 'left')} />
            <Button title='← 右边缘' size='sm' ref={this.rightEdgeRef} onPress={() => this.showAutoDirectionDemo(this.rightEdgeRef.current, 'right')} />
          </View>
        </View>

        <View style={{ height: 16 }} />
        {this.renderSectionTitle('叠加示例')}
        <ListRow title='Multi overlay (多个浮层叠加)' onPress={() => this.showMulti()} topSeparator='full' bottomSeparator='full' />
        <View style={{ height: Theme.screenInset.bottom }} />
      </ScrollView>
    );
  }

}
