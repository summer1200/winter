import * as React from 'react';
import { Image } from 'react-native';
import { ImageResultProps } from '../App.styles';
import ExampleOverlayImage from './ExampleOverlayImage';
import ExamplePrintText from './ExamplePrintText';
import { IMAGE, OVERLAY } from './settings';
import ExampleCrop from './ExampleCrop';
import ExampleOptimize from './ExampleOptimize';
import ExampleBatch from './ExampleBatch';
import ExampleFlip from './ExampleFlip';
import ExampleRotate from './ExampleRotate';

import ExampleBmpJpegOverlayImage from './bmpJpeg/ExampleBmpJpegOverlayImage';
import ExampleBmpJpegPrintText from './bmpJpeg/ExampleBmpJpegPrintText';
import ExampleBmpJpegCrop from './bmpJpeg/ExampleBmpJpegCrop';
import ExampleBmpJpegOptimize from './bmpJpeg/ExampleBmpJpegOptimize';
import ExampleBmpJpegBatch from './bmpJpeg/ExampleBmpJpegBatch';
import ExampleBmpJpegFlip from './bmpJpeg/ExampleBmpJpegFlip';
import ExampleBmpJpegRotate from './bmpJpeg/ExampleBmpJpegRotate';
import { IMAGEBMPANDJPEG, OVERLAYBMPANDJPEG } from './bmpJpeg/settings';

export interface Example {
  id: string;
  title: string;
  description: string;
  render: () => React.ReactNode;
}

const EXAMPLES: Example[] = [
  {
    id: 'originalImage',
    title: 'Source Image',
    description: 'Original Source Image size 1120 * 800',
    render: () => <Image {...ImageResultProps} source={{ uri: IMAGE }} />,
  },
  {
    id: 'overlayImage',
    title: 'Overlay Image',
    description: 'Overlay Image size 200 * 141',
    render: () => (
      <Image
        {...ImageResultProps}
        resizeMode="center"
        source={{ uri: OVERLAY }}
      />
    ),
  },
  {
    id: 'exampleFlip',
    title: 'flipImage()',
    description: 'Flip image horizontally of vertically',
    render: () => <ExampleFlip />,
  },
  {
    id: 'exampleRotate',
    title: 'rotateImage()',
    description: 'Rotate image 90°, 180° or 270°',
    render: () => <ExampleRotate />,
  },
  {
    id: 'exampleOverlayImage',
    title: 'overlayImage()',
    description: 'Overlay image to background image at 30, 65',
    render: () => <ExampleOverlayImage />,
  },
  {
    id: 'examplePrintText',
    title: 'printText()',
    description: 'Print text into image',
    render: () => <ExamplePrintText />,
  },
  {
    id: 'exampleCrop',
    title: 'crop()',
    description: 'Crop Image & Resize if specified targetSize',
    render: () => <ExampleCrop />,
  },
  {
    id: 'exampleOptimize',
    title: 'optimize()',
    description: 'Reduce image quality',
    render: () => <ExampleOptimize />,
  },
  {
    id: 'exampleBatch',
    title: 'batch()',
    description: 'Do everything in one operation',
    render: () => <ExampleBatch />,
  },

  {
    id: 'originalBmpJpegImage',
    title: 'Source Image Jpeg & bmp',
    description: 'Original Source Image size 1120 * 800',
    render: () => <Image {...ImageResultProps} source={{ uri: IMAGEBMPANDJPEG }} />,
  },
  {
    id: 'overlayBmpJpegImage',
    title: 'Overlay Image Jpeg & bmp',
    description: 'Overlay Image size 200 * 141',
    render: () => (
      <Image
        {...ImageResultProps}
        resizeMode="center"
        source={{ uri: OVERLAYBMPANDJPEG }}
      />
    ),
  },
  {
    id: 'exampleBmpJpegFlip',
    title: 'flipImage() Jpeg & bmp',
    description: 'Flip image horizontally of vertically',
    render: () => <ExampleBmpJpegFlip />,
  },
  {
    id: 'exampleBmpJpegRotate',
    title: 'rotateImage() Jpeg & bmp',
    description: 'Rotate image 90°, 180° or 270°',
    render: () => <ExampleBmpJpegRotate />,
  },
  {
    id: 'exampleBmpJpegOverlayImage',
    title: 'overlayImage() Jpeg & bmp',
    description: 'Overlay image to background image at 30, 65',
    render: () => <ExampleBmpJpegOverlayImage />,
  },
  {
    id: 'exampleBmpJpegPrintText',
    title: 'printText() Jpeg & bmp',
    description: 'Print text into image',
    render: () => <ExampleBmpJpegPrintText />,
  },
  {
    id: 'exampleBmpJpegCrop',
    title: 'crop() Jpeg & bmp',
    description: 'Crop Image & Resize if specified targetSize',
    render: () => <ExampleBmpJpegCrop />,
  },
  {
    id: 'exampleBmpJpegOptimize',
    title: 'optimize() Jpeg & bmp',
    description: 'Reduce image quality',
    render: () => <ExampleBmpJpegOptimize />,
  },
  {
    id: 'exampleBmpJpegBatch',
    title: 'batch() Jpeg & bmp',
    description: 'Do everything in one operation',
    render: () => <ExampleBmpJpegBatch />,
  },
];

export default EXAMPLES;


