/**
 * Video 1: The Modern Data Stack Explained
 * Project configuration for all scenes
 */

import {makeProject} from '@motion-canvas/core';
import companyExplosion from './scenes/01-CompanyExplosion';
import dataSources from './scenes/02-DataSources';
import pipelineFlow from './scenes/03-PipelineFlow';
import lakeVsWarehouse from './scenes/04-LakeVsWarehouse';
import tradeoffSliders from './scenes/05-TradeoffSliders';
import timelineEvolution from './scenes/06-TimelineEvolution';
import realArchitecture from './scenes/07-RealArchitecture';

export default makeProject({
  name: 'Video 1: The Modern Data Stack Explained',
  scenes: [
    companyExplosion,
    dataSources,
    pipelineFlow,
    lakeVsWarehouse,
    tradeoffSliders,
    timelineEvolution,
    realArchitecture,
  ],
  background: '#1A1A2E',
  variables: {
    width: 1920,
    height: 1080,
    fps: 30,
  },
});
