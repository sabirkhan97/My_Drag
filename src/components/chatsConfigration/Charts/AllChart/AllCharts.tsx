import React from 'react';
import ReactECharts from 'echarts-for-react';
import type { ChartProps } from './allChartsTypes';
import { getBarChart, getGauge, getLineEffectScatterScatter, getPieChart } from './allChartsFunctions';

const AllCharts: React.FC<ChartProps> = (props) => {
  let option: any;
  const defaultHeight = props.chartStyle?.height || 400;
  const defaultWidth = props.chartStyle?.width || '100%';

  if (props.type === 'line' || props.type === 'effectScatter' || props.type === 'scatter' || props.type === "area") {
    option = getLineEffectScatterScatter(props)

  } else if (props.type === 'bar' || props.type === 'pictorialBar') {
    option = getBarChart(props)
  } else if (props.type === 'pie' || props.type === 'donut' || props.type === "halfDonut") {
    option = getPieChart(props)
  } else if (props.type ==="Gauge" ) {
    option = getGauge(props)
  }

  const onEvents = {
    click: (params: any) => {
      console.log('Chart clicked:', params);
      props.chartConfig.onChartClick?.(params);
      console.log(params.name)
      console.log(params.seriesName)
    },
  };





  return (
    <ReactECharts
      option={option}
      onEvents={onEvents}
      style={{
        height: defaultHeight,
        width: defaultWidth,
        backgroundColor: props.chartStyle?.backgroundColor, // Applied to container
        borderColor: props.chartStyle?.borderColor,
        borderWidth: props.chartStyle?.borderWidth,
        borderRadius: props.chartStyle?.borderRadius,
        boxShadow: props.chartStyle?.shadowColor
          ? `${props.chartStyle.shadowOffsetX || 0}px ${props.chartStyle.shadowOffsetY || 0}px ${props.chartStyle.shadowBlur || 0}px ${props.chartStyle.shadowColor}`
          : undefined,
      }}
    />
  );
};

export default AllCharts;