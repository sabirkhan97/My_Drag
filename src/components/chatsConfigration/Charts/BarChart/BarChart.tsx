import React from 'react';
import ReactECharts from 'echarts-for-react';

import type {
  EChartsOption,
  BarSeriesOption,
  XAXisComponentOption,
  YAXisComponentOption,
  LegendComponentOption,
  TooltipComponentOption,
  ToolboxComponentOption,
  TitleComponentOption,
  GridComponentOption,
  DataZoomComponentOption
} from 'echarts';

type AxisType = 'value' | 'category' | 'time' | 'log';

interface BarChartProps {
  title?: TitleComponentOption;
  tooltip?: TooltipComponentOption;
  legend?: LegendComponentOption;
  xAxis?: XAXisComponentOption;
  yAxis?: YAXisComponentOption;
  series?: BarSeriesOption[]; // Multiple bars supported
  grid?: GridComponentOption;
  toolbox?: ToolboxComponentOption;
  dataZoom?: DataZoomComponentOption[];
  backgroundColor?: EChartsOption['backgroundColor'];
  animation?: boolean;
  graphicText?: {
    text?: string;
    fill?: string;
    font?: string;
    width?: number;
    overflow?: 'break' | 'truncate';
  };
  height?: number | string;
  width?: number | string;
}


const BarChart: React.FC<BarChartProps> = ({
  title = {
    text: 'Bar Chart',
    left: 'center',
    top: 'top',
    textStyle: {
      fontSize: 16,
      fontWeight: 'bold'
    }
  },
  tooltip = {
    trigger: 'axis',
    axisPointer: { type: 'shadow' }
  },
  legend,
  xAxis,
  yAxis,
  series = [],
  grid = { left: '3%', right: '4%', bottom: '3%', containLabel: true },
  toolbox = { feature: { saveAsImage: {}, restore: {}, dataZoom: {} } },
  dataZoom,
  backgroundColor,
  animation = true,
  graphicText,
  height = 400,
  width = '100%'
}) => {
  const option: EChartsOption = {
    title,
    tooltip,
    legend,
    xAxis,
    yAxis,
    series,
    grid,
    toolbox,
    backgroundColor,
    animation,
    ...(dataZoom && { dataZoom }),
    ...(graphicText && {
      graphic: [
        {
          type: 'text',
          left: 'left',
          top: 'top',
          style: graphicText
        }
      ]
    })
  };

  return <ReactECharts option={option} style={{ height, width }} />;
};

export default BarChart;
