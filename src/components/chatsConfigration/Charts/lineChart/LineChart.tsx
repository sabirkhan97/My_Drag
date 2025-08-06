import type {
  EChartsOption,
  LineSeriesOption,

  XAXisComponentOption,
  YAXisComponentOption
} from 'echarts';


import ReactECharts from 'echarts-for-react';
import type {

  LegendComponentOption,
  TooltipComponentOption,
  GridComponentOption,
  ToolboxComponentOption,
  TitleComponentOption,
  DataZoomComponentOption
} from 'echarts';


interface ChartProps {
  title?: TitleComponentOption;
  tooltip?: TooltipComponentOption;
  legend?: LegendComponentOption;
  xAxis?: XAXisComponentOption;
  yAxis?: YAXisComponentOption;
  dataZoom?: DataZoomComponentOption[];
  series?: LineSeriesOption[]; // Support multiple lines
  grid?: GridComponentOption;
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


const LineChart: React.FC<ChartProps> = ({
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

export default LineChart;
