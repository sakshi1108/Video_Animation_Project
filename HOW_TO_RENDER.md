# How to Render Video 1

## ✅ Setup Complete

- ✅ FFmpeg exporter installed
- ✅ Vite config updated
- ✅ Dev server running at http://localhost:9001/

## 🎬 Render Steps

### Option 1: Browser UI (Recommended)

1. **Open Browser**: Navigate to http://localhost:9001/

2. **Select Project**: Choose "Video 1: The Modern Data Stack Explained" from the project dropdown

3. **Open Video Settings**: Click on the "Video Settings" tab (usually at the top or in a sidebar)

4. **Select Exporter**: Choose "Video (FFmpeg)" from the exporter dropdown

5. **Configure Settings** (optional):
   - Resolution: 1920×1080
   - Frame Rate: 30 fps
   - Format: MP4 (H.264)
   - Bitrate: 10 Mbps

6. **Render**: Click the **RENDER** button

7. **Output**: The rendered video will be saved to `./output/` directory

### Option 2: Render Individual Scenes

You can also render individual scenes:
1. Select a specific scene from the scene list
2. Follow steps 3-7 above
3. Only that scene will be rendered

## 📁 Output Location

Rendered videos are saved to:
```
sg_animations/output/
```

## 🎥 Video 1 Scenes

- Scene 1: Company Explosion
- Scene 2: Data Sources  
- Scene 3: Pipeline Flow
- Scene 4: Lake vs Warehouse
- Scene 5: Trade-off Sliders
- Scene 6: Timeline Evolution
- Scene 7: Real Architecture

## ⚠️ Notes

- Rendering may take several minutes depending on scene complexity
- Ensure FFmpeg is properly installed (should be bundled with @motion-canvas/ffmpeg)
- The dev server must remain running during rendering
