import React from 'react';
import ReactECharts from 'echarts-for-react';
import type {
  EChartsOption,
  LineSeriesOption,
  BarSeriesOption,
  PieSeriesOption,
  XAXisComponentOption,
  YAXisComponentOption,
  TooltipComponentOption,
  LegendComponentOption,
  TitleComponentOption,
  ToolboxComponentOption,
  GridComponentOption,
  DataZoomComponentOption,
  VisualMapComponentOption,
  CalendarComponentOption,
  DatasetComponentOption,
  AriaComponentOption,
  AxisPointerComponentOption,
  BrushComponentOption,
  GeoComponentOption,
  GraphicComponentOption,
  PolarComponentOption,
  SingleAxisComponentOption,
  TimelineComponentOption
} from 'echarts';
import type { listenerCount } from 'stream';

type ChartType = 'line' | 'bar' | 'pie' | 'scatter' | 'effectScatter' | 'radar' | 'tree' | 'treemap' | 'sunburst' | 'boxplot' | 'candlestick' | 'heatmap' | 'map' | 'parallel' | 'lines' | 'graph' | 'sankey' | 'funnel' | 'gauge' | 'pictorialBar' | 'themeRiver' | 'custom';

interface SharedChartProps {
  type: ChartType;
  title?: TitleComponentOption | TitleComponentOption[];
  tooltip?: TooltipComponentOption;
  legend?: LegendComponentOption;
  toolbox?: ToolboxComponentOption;
  grid?: GridComponentOption | GridComponentOption[];
  dataZoom?: DataZoomComponentOption[];
  visualMap?: VisualMapComponentOption | VisualMapComponentOption[];
  calendar?: CalendarComponentOption | CalendarComponentOption[];
  dataset?: DatasetComponentOption | DatasetComponentOption[];
  aria?: AriaComponentOption;
  axisPointer?: AxisPointerComponentOption;
  brush?: BrushComponentOption;
  geo?: GeoComponentOption | GeoComponentOption[];
  polar?: PolarComponentOption;
  singleAxis?: SingleAxisComponentOption | SingleAxisComponentOption[];
  timeline?: TimelineComponentOption;
  backgroundColor?: EChartsOption['backgroundColor'];
  textStyle?: EChartsOption['textStyle'];
  animation?: boolean;
  animationThreshold?: number;
  animationDuration?: number | ((idx: number) => number);
  animationEasing?: string;
  animationDelay?: number | ((idx: number) => number);
  graphic?: GraphicComponentOption | GraphicComponentOption[];
  height?: number | string;
  width?: number | string;
}

interface LineChartProps extends SharedChartProps {
  type: 'line' | 'scatter' | 'effectScatter';
  xAxis?: XAXisComponentOption | XAXisComponentOption[];
  yAxis?: YAXisComponentOption | YAXisComponentOption[];
  series: LineSeriesOption[];
}

interface BarChartProps extends SharedChartProps {
  type: 'bar' | 'pictorialBar';
  xAxis?: XAXisComponentOption | XAXisComponentOption[];
  yAxis?: YAXisComponentOption | YAXisComponentOption[];
  series: BarSeriesOption[];
}

interface PieChartProps extends SharedChartProps {
  type: 'pie' | 'funnel' | 'sunburst';
  series: PieSeriesOption[];
}

interface OtherChartProps extends SharedChartProps {
  type: Exclude<ChartType, 'line' | 'bar' | 'pie' | 'scatter' | 'effectScatter' | 'pictorialBar' | 'funnel' | 'sunburst'>;
  series: any[];
  xAxis?: XAXisComponentOption | XAXisComponentOption[];
  yAxis?: YAXisComponentOption | YAXisComponentOption[];
}

type BaseChartProps = LineChartProps | BarChartProps | PieChartProps | OtherChartProps;

const BaseChart: React.FC<BaseChartProps> = (props) => {
  const {
    type,
    title,
    tooltip,
    legend,
    toolbox,
    grid,
    dataZoom,
    visualMap,
    calendar,
    dataset,
    aria,
    axisPointer,
    brush,
    geo,
    polar,
    singleAxis,
    timeline,
    backgroundColor,
    textStyle,
    animation = true,
    animationThreshold,
    animationDuration,
    animationEasing,
    animationDelay,
    graphic,
    height = 400,
    width = '100%',
  } = props;

  const baseOption: EChartsOption = {
    title,
    tooltip,
    legend,
    toolbox,
    grid,
    dataZoom,
    visualMap,
    calendar,
    dataset,
    aria,
    axisPointer,
    brush,
    geo,
    polar,
    singleAxis,
    timeline,
    backgroundColor,
    textStyle,
    animation,
    animationThreshold,
    animationDuration,
    animationDelay,
    graphic,
  };

  if (['line', 'bar', 'scatter', 'effectScatter', 'pictorialBar'].includes(type)) {
    const { xAxis, yAxis, series } = props as LineChartProps | BarChartProps;
    baseOption.xAxis = xAxis;
    baseOption.yAxis = yAxis;
    baseOption.series = series;
    baseOption.animation = animation
    baseOption.xAxis = xAxis;
    baseOption.yAxis = yAxis;
    baseOption.series = series.map(s => ({
      ...s,
      markPoint: s.markPoint || undefined,
      markLine: s.markLine || undefined,
      markArea: s.markArea || undefined,
    }));
    baseOption.animation = animation;
    baseOption.grid = grid;
    baseOption.dataZoom = dataZoom;
    baseOption.visualMap = visualMap;
    baseOption.tooltip = tooltip;
    baseOption.legend = legend;
    baseOption.toolbox = toolbox;
    baseOption.axisPointer = axisPointer;
    baseOption.brush = brush;
    baseOption.backgroundColor = backgroundColor;
    baseOption.textStyle = textStyle;
    baseOption.animationThreshold = animationThreshold;
    baseOption.animationDuration = animationDuration;
    baseOption.animationDelay = animationDelay;

  } else {
    const { series } = props as PieChartProps | OtherChartProps;
    baseOption.series = series;
  }

  return <ReactECharts option={baseOption} style={{ height, width }} />;
};

export default BaseChart;