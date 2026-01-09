import {defineConfig} from '@motion-canvas/core';

export default defineConfig({
  output: './output',
  settings: {
    width: 1920,
    height: 1080,
    fps: 30,
    exportFormat: 'mp4',
    exportCodec: 'h264',
    exportBitrate: 10000000, // 10 Mbps
  },
});
