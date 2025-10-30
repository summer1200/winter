import React from 'react';
import { View, Text, Button, Switch, StyleSheet, Alert } from 'react-native';
import { TriangleColorPicker, toHsv, fromHsv } from 'react-native-color-picker';

export class ExampleTriangle extends React.Component {
  constructor(...args) {
    super(...args);
    this.state = {
      color: toHsv('green'),
      oldColor: 'purple',
      hideControls: false,
      isControlled: true,
      uncontrolledDefaultColor: 'red',
    };
    this.onColorChange = this.onColorChange.bind(this);
  }

  onColorChange(color) {
    if (this.state.isControlled) {
      this.setState({ color });
    }
  }

  toggleOldColor = () => {
    this.setState(prevState => ({
      oldColor: prevState.oldColor === 'purple' ? '#FFD700' : 'purple',
    }));
  };

  toggleUncontrolledDefaultColor = () => {
    this.setState(prevState => ({
      uncontrolledDefaultColor:
        prevState.uncontrolledDefaultColor === 'red' ? 'blue' : 'red',
    }));
  };

  render() {
    const hexColor = fromHsv(this.state.color);
    const reConvertedHsv = toHsv(hexColor);
	const originalHsvString = `h: ${this.state.color.h.toFixed(0)}, s: ${this.state.color.s.toFixed(2)}, v: ${this.state.color.v.toFixed(2)}`;
    const reConvertedHsvString = `h: ${reConvertedHsv.h.toFixed(0)}, s: ${reConvertedHsv.s.toFixed(2)}, v: ${reConvertedHsv.v.toFixed(2)}`;
    const pickerProps = {};
    if (this.state.isControlled) {
      pickerProps.defaultColor = 'green';
      pickerProps.color = this.state.color;
      pickerProps.onColorChange = this.onColorChange;
    } else {
      pickerProps.defaultColor = this.state.uncontrolledDefaultColor;
    }

    const customPickerStyle = {
      height: 400,
      marginTop: 5,
      marginBottom: 20,

      backgroundColor: '#2c2c2e',
      borderRadius: 20,
      borderWidth: 1,
      borderColor: '#555',
      
      padding: 15,
    };

    return (
      <View style={styles.container}>
        <View style={styles.controls}>
          <View style={styles.controlRow}>
            <Text style={styles.controlText}>fromHsv Result:</Text>
            <Text style={[styles.colorPreviewText, { color: this.state.isControlled ? hexColor : this.state.uncontrolledDefaultColor }]}>
              {this.state.isControlled ? hexColor : '(uncontrolled)'}
            </Text>
          </View>

          <View style={styles.controlRow}>
            <Text style={styles.controlText}>
              Mode: {this.state.isControlled ? 'Controlled' : `Uncontrolled (default='${this.state.uncontrolledDefaultColor}')`}
            </Text>
            <Switch
              value={this.state.isControlled}
              onValueChange={isControlled => this.setState({ isControlled, color: toHsv('green') })}
            />
          </View>

          <View style={styles.controlRow}>
            <Text style={styles.colorPreviewText}>
              {this.state.isControlled ? reConvertedHsvString : '(uncontrolled)'}
            </Text>
          </View>

          <View style={styles.controlRow}>
            <Text style={styles.controlText}>
              Toggle Uncontrolled Default (
              <Text style={{ color: this.state.uncontrolledDefaultColor, fontWeight: 'bold' }}>
                {this.state.uncontrolledDefaultColor}
              </Text>
              )
            </Text>
            <Switch
              value={this.state.uncontrolledDefaultColor === 'blue'}
              onValueChange={this.toggleUncontrolledDefaultColor}
              disabled={this.state.isControlled}
            />
          </View>

          <View style={styles.controlRow}>
            <Text style={styles.controlText}>Toggle `hideControls`</Text>
            <Switch
              value={this.state.hideControls}
              onValueChange={hide => this.setState({ hideControls: hide })}
            />
          </View>
          <Button
            title={`Toggle 'oldColor' (Current: ${this.state.oldColor})`}
            onPress={this.toggleOldColor}
            color="#841584"
          />
        </View>

        <TriangleColorPicker
          key={this.state.isControlled ? 'controlled' : `uncontrolled-${this.state.uncontrolledDefaultColor}`}
          {...pickerProps}
          oldColor={this.state.oldColor}
          hideControls={this.state.hideControls}
          onColorSelected={color => Alert.alert('Color selected:', color)}
          onOldColorSelected={color => Alert.alert('Old color selected:', color)}
          style={customPickerStyle}
        />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#212021'
  },
  title: {
    color: 'white',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 10,
  },
  controls: {
    marginBottom: 5,
    padding: 10,
    backgroundColor: '#333',
    borderRadius: 8,
  },
  controlRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  controlText: {
    color: 'white'
  },
  colorPreviewText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    fontFamily: 'monospace',
  }
});