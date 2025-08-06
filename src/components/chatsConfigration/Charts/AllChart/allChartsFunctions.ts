import type { ChartProps } from './allChartsTypes';
import { formatNumberBasedOnGivenUnit } from './formatter';

export const getLineEffectScatterScatter = (props: ChartProps) => {
  const isAreaChart = props.type === 'area';
  const chartType = isAreaChart ? 'line' : props.type;

  const series = (props.chartConfig.seriesItem ?? []).map((item, i) => {
    const yAxisIndex = item.seriesType === 'line' ? 0 : 1;

    return {
      name: item.seriesName,
      type: item.seriesType ?? chartType,
      data: item.data ?? [],
      yAxisIndex,
      stack: props.chartConfig.stackBars ? "Total" : undefined,
      smooth: props.chartConfig.seriesSmooth,
      areaStyle: isAreaChart ? {} : undefined,
      lineStyle: {
        width: props.chartConfig.lineWidth,
        color: props.chartConfig.lineColor,
        type: props.chartConfig.lineType,
      },
      symbol: props.chartConfig.symbol,
      symbolSize: props.chartConfig.symbolSize,
      label: {
        show: props.chartConfig.labelShow,
        position: props.chartConfig.labelPosition,
        formatter: props.chartConfig.labelFormatter,
        color: props.chartConfig.labelColor,
      },
    };
  });

  const option = {
    backgroundColor: props.chartStyle?.backgroundColor,
    color: props.chartConfig.colorPalette,
    animation: props.chartConfig.animation,
    animationDuration: props.chartConfig.animationDuration,
    title: {
      text: props.chartConfig.titleText,
      subtext: props.chartConfig.subTextTitle,
      left: props.chartConfig.leftToRight,
      top: props.chartConfig.topToBottom,
      textStyle: {
        color: props.chartStyle?.textColor,
        fontFamily: props.chartStyle?.fontFamily,
        fontSize: props.chartStyle?.fontSize,
      },
    },
    tooltip: {
      trigger: props.chartConfig.tooltip,
      axisPointer: {
        type: props.chartConfig.axisPointer
      }
    },
    legend: props.chartConfig.legend
      ? {
        data: props.chartConfig.seriesItem?.map(item => item.seriesName) ?? [],
        orient: props.chartConfig.legendOrient,
        [props.chartConfig.legendPosition ?? 'top']: 0,
      }
      : undefined,

    xAxis: {
      type: 'category',
      data: props.chartConfig.xAxis,
      splitLine: { show: props.chartConfig.splitLine ?? true },
      color: props.chartConfig.labelColor,
      axisLabel: { interval: 0, rotate: props.chartConfig.yAxisLabelRotate }

    },
    yAxis: [
      {
        type: 'value',
        position: 'left',
        splitLine: { show: props.chartConfig.splitLine ?? true },
        axisLabel: {
          interval: 0,
          formatter: (value: number) =>
            formatNumberBasedOnGivenUnit(
              props.chartConfig.formatter as string || 'defaultUnit',
              String(value)
            ),
        },
      },
      {
        type: 'value',
        position: 'right',
        splitLine: { show: props.chartConfig.splitLine ?? true },
        axisLabel: {
          interval: 0,
          formatter: (value: number) =>
            formatNumberBasedOnGivenUnit(
              props.chartConfig.formatter as string || 'defaultUnit',
              String(value)
            ),
        },
      },
    ],

    series,
    toolbox: props.chartConfig.toolbox
      ? {
        feature: {
          saveAsImage: {},
          dataZoom: {},
        },
      }
      : undefined,
    dataZoom: props.chartConfig.dataZoom ? [
      {
        show: true,
        type: 'inside',
        filterMode: 'none',
        xAxisIndex: [0],
        startValue: -20,
        endValue: 20
      },
      {
        show: true,
        type: 'inside',
        filterMode: 'none',
        yAxisIndex: [0],
        startValue: -20,
        endValue: 20
      }
    ] : undefined,
  };

  return option;
};


export const getBarChart = (props: ChartProps) => {
  const defaultType: 'bar' | 'pictorialBar' = props.type === 'pictorialBar' ? 'pictorialBar' : 'bar';

  const buildSeries = (defaultType: 'bar' | 'pictorialBar') => {
    const series = (props.chartConfig.seriesItem ?? []).map((item) => {
      const data = item.data?.map((v) => (typeof v === 'string' ? Number(v) || 0 : v)) ?? [];

      return {
        name: item.seriesName ?? props.type,
        type: item.seriesType ?? defaultType,
        stack: props.chartConfig.stackBars ? 'total' : undefined,
        data,
        barWidth: props.chartConfig.barWidth,
        showBackground: props.chartConfig.showBackground,
        backgroundStyle: {
          color: 'rgba(180, 180, 180, 0.2)',
        },
        label: {
          show: props.chartConfig.labelShow,
          position: props.chartConfig.labelPosition,
          formatter: props.chartConfig.labelFormatter,
          color: props.chartConfig.labelColor,
        },
      };
    });

    console.log('✅ series:', series);
    return series;
  };



  const isHorizontal = props.chartConfig.barDirection === 'horizontal';

  const xAxis = isHorizontal
    ? {
      type: 'value',
      axisLine: { show: props.chartConfig.showXaxis !== false },
      axisTick: { alignWithLabel: true },
      splitLine: { show: props.chartConfig.splitLine ?? true },

      axisLabel: {
        show: props.chartConfig.showXaxis !== false,
        interval: 0,
        rotate: props.chartConfig.xAxisLabelRotate ?? 0,
        formatter: (value: number) => formatNumberBasedOnGivenUnit(props.chartConfig.formatter as string || 'defaultUnit', String(value)), // Use your formatter

      },
    }
    : props.chartConfig.showXaxis === false
      ? { show: false }
      : {
        type: 'category',
        data: props.chartConfig.xAxis ?? [],
        axisLine: { show: true },
        splitLine: { show: props.chartConfig.splitLine ?? true },
        axisLabel: { rotate: props.chartConfig.xAxisLabelRotate ?? 0, interval: 0, },
      };

  const yAxis = isHorizontal
    ? props.chartConfig.showYAxis === false
      ? { show: false }
      : {
        type: 'category',
        data: props.chartConfig.yAxis ?? props.chartConfig.xAxis ?? [],
        axisLine: { show: true },
        splitLine: { show: props.chartConfig.splitLine ?? true },
        axisLabel: { rotate: props.chartConfig.yAxisLabelRotate ?? 0, interval: 0, },
      }
    : props.chartConfig.showYAxis === false
      ? { show: false }
      : {
        type: 'value',
        axisLine: { show: true },
        splitLine: { show: props.chartConfig.splitLine ?? true },
        axisLabel: {
          rotate: props.chartConfig.yAxisLabelRotate ?? 0, interval: 0,
          formatter: (value: number) => formatNumberBasedOnGivenUnit(props.chartConfig.formatter as string || 'defaultUnit' as string, String(value)), // Use your formatter
        },
      };


  const option = {
    backgroundColor: props.chartStyle?.backgroundColor, // Added: Chart background
    color: props.chartConfig.colorPalette, // Added: Custom color palette
    animation: props.chartConfig.animation, // Added: Animation toggle
    animationDuration: props.chartConfig.animationDuration, // Added: Animation duration
    title: {
      text: props.chartConfig.titleText,
      subtext: props.chartConfig.subTextTitle,
      left: props.chartConfig.leftToRight,
      top: props.chartConfig.topToBottom,
      textStyle: {
        color: props.chartStyle?.textColor,
        fontFamily: props.chartStyle?.fontFamily,
        fontSize: props.chartStyle?.fontSize,
      },
    },
    tooltip: {
      trigger: props.chartConfig.tooltip,
      axisPointer: {
        type: props.chartConfig.axisPointer,
      },


    },
    legend: props.chartConfig.legend
      ? {
        data: props.chartConfig.seriesItem?.map(item => item.seriesName) ?? [],
        orient: props.chartConfig.legendOrient,
        [props.chartConfig.legendPosition ?? 'top']: 0,
      }
      : undefined,

    grid: {
      top: props.chartConfig.gridTop,
      left: props.chartConfig.gridLeft,
      right: props.chartConfig.gridRight,
      bottom: props.chartConfig.gridBottom,
      containLabel: true,
    },

    xAxis,
    yAxis,

    series: buildSeries(defaultType),
    toolbox: props.chartConfig.toolbox
      ? {
        feature: {
          saveAsImage: {},
          dataZoom: {},
        },
      }
      : undefined, // Added: Toolbox
    dataZoom: props.chartConfig.dataZoom ? [
      {
        show: true,
        type: 'inside',
        filterMode: 'none',
        xAxisIndex: [0],
        startValue: -20,
        endValue: 20
      },
      {
        show: true,
        type: 'inside',
        filterMode: 'none',
        yAxisIndex: [0],
        startValue: -20,
        endValue: 20
      }
    ] : undefined,


  };

  return option
}

export const getPieChart = (props: ChartProps) => {
  const buildPieSeries = () => {
    const firstSeries = props.chartConfig.seriesItem?.[0];

    if (!firstSeries || !Array.isArray(firstSeries.data)) return [];


    const data = firstSeries.data.map((item, i) => ({
      name: `Category ${i + 1}`,
      value: typeof item === 'string' ? Number(item) || 0 : item,
    }));

    let donut = false;
    let isHalfDonut = true;

    if (props.type === "halfDonut") {
      isHalfDonut = true;
      donut = true;
    } else if (props.type === "donut") {
      isHalfDonut = false;
      donut = true;
    } else {
      isHalfDonut = false;
      donut = false;
    }

    return [
      {
        type: 'pie',
        radius: donut ? ['40%', '70%'] : '50%',
        roseType: props.chartConfig.roseType,
        center: ['50%', '60%'],
        startAngle: isHalfDonut ? 180 : 0,
        endAngle: 360,
        data,
        label: {
          show: props.chartConfig.labelShow,
          position: props.chartConfig.labelPosition,
          color: props.chartConfig.labelColor,
          formatter: (params: any) => {
            const value = formatNumberBasedOnGivenUnit(props.chartConfig.formatter as string || 'defaultUnit', String(params.value));
            return `${params.name}: ${value}`;
          },
        },
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
      },
    ];
  };


  const option = {
    backgroundColor: props.chartStyle?.backgroundColor, // Added: Chart background
    color: props.chartConfig.colorPalette, // Added: Custom color palette
    animation: props.chartConfig.animation, // Added: Animation toggle
    animationDuration: props.chartConfig.animationDuration, // Added: Animation duration
    title: {
      text: props.chartConfig.titleText,
      subtext: props.chartConfig.subTextTitle,
      left: props.chartConfig.leftToRight,
      top: props.chartConfig.topToBottom,
      textStyle: {
        color: props.chartStyle?.textColor, // Added: Title text color
        fontFamily: props.chartStyle?.fontFamily, // Added: Font family
        fontSize: props.chartStyle?.fontSize, // Added: Font size
      },
    },
    legend: {
      show: true,
      orient: props.chartConfig.legendOrient ?? 'vertical',
      [props.chartConfig.legendPosition ?? 'right']: 0,
      data: props.chartConfig.seriesItem?.map((item) => item.data),
      textStyle: {
        color: props.chartStyle?.textColor ?? '#333',
        fontSize: 12,
      },
    },


    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c} ({d}%)',
    },


    series: buildPieSeries(),
    toolbox: props.chartConfig.toolbox
      ? {
        feature: {
          saveAsImage: {},
          dataView: { show: true, readOnly: false },
          restore: { show: true },


        },
      }
      : undefined,
  };

  return option
}



export const getGauge = (props: ChartProps) => {
  const seriesName = props.chartConfig.seriesItem?.[0]?.seriesName ?? 'SCORE';

  const value =
    Number(props.chartConfig.seriesItem?.[0]?.data?.[0]) || 0;

  const option = {
    backgroundColor: props.chartStyle?.backgroundColor,
    color: props.chartConfig.colorPalette,
    animation: props.chartConfig.animation,
    animationDuration: props.chartConfig.animationDuration,
    title: {
      text: props.chartConfig.titleText,
      subtext: props.chartConfig.subTextTitle,
      left: props.chartConfig.leftToRight,
      top: props.chartConfig.topToBottom,
      textStyle: {
        color: props.chartStyle?.textColor,
        fontFamily: props.chartStyle?.fontFamily,
        fontSize: props.chartStyle?.fontSize,
      },
    },
    tooltip: {
      formatter: '{a} <br/>{b} : {c}%',
    },
    series: [
      {
        name: seriesName,
        type: 'gauge',
        progress: {
          show: true,
        },
        detail: {
          valueAnimation: true,
          formatter: `{value}`,
          color: props.chartConfig.labelColor,
        },
        data: [
          {
            value,
            name: seriesName,
          },
        ],
      },
    ],
    toolbox: props.chartConfig.toolbox
      ? {
        feature: {
          saveAsImage: {},
          dataView: { show: true, readOnly: false },
          restore: { show: true },
        },
      }
      : undefined,
  };

  return option;
};
