import {defineConfig} from 'vite';
import motionCanvas from '@motion-canvas/vite-plugin';
import ffmpeg from '@motion-canvas/ffmpeg';

export default defineConfig({
  plugins: [
    motionCanvas.default({
      project: [
        './src/video1/project.ts',
        './src/video2/project.ts',
        './src/video3/project.ts',
        './src/video4/project.ts',
      ],
    }),
    ffmpeg.default(),
  ],
});
