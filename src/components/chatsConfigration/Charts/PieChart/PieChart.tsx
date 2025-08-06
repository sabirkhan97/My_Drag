import React from 'react';
import ReactECharts from 'echarts-for-react';
import type {
  EChartsOption,
  PieSeriesOption,
  LegendComponentOption,
  TooltipComponentOption,
  ToolboxComponentOption,
  TitleComponentOption
} from 'echarts';

interface PieChartProps {
  title?: TitleComponentOption;
  tooltip?: TooltipComponentOption;
  legend?: LegendComponentOption;
  series?: PieSeriesOption[];
  toolbox?: ToolboxComponentOption;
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


const PieChart: React.FC<PieChartProps> = ({
  title = {
    text: 'Line Chart',
    left: 'center',
    top: 'top',
    textStyle: {
      fontSize: 16,
      fontWeight: 'bold'
    }
  },
  tooltip = { trigger: 'axis' },
  legend,
  xAxis,
  yAxis,
  series = [],
  dataZoom,
  grid = { left: '3%', right: '4%', bottom: '3%', containLabel: true },
  toolbox = { feature: { saveAsImage: {}, restore: {}, dataZoom: {} } },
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
    grid,
    xAxis,
    yAxis,
    series,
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

export default PieChart;
