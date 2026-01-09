/**
 * Script to render Motion Canvas videos programmatically
 * This uses the Motion Canvas API to trigger rendering
 */

import {renderVideo} from '@motion-canvas/core';
import project from './src/video1/project.ts';

async function render() {
  try {
    console.log('Starting video render...');
    console.log('Project:', project.name);
    console.log('Scenes:', project.scenes.length);
    
    // Render the video
    await renderVideo({
      project,
      settings: {
        width: 1920,
        height: 1080,
        fps: 30,
        exportFormat: 'mp4',
        exportCodec: 'h264',
        exportBitrate: 10000000,
      },
    });
    
    console.log('✅ Video rendered successfully!');
    console.log('Output location: ./output/');
  } catch (error) {
    console.error('❌ Error rendering video:', error);
    process.exit(1);
  }
}

render();
