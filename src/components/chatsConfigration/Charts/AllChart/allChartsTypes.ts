export interface ChartProps {
  type:  'scatter' | 'effectScatter' | 'line' | 'area' | 'bar' | 'pictorialBar' | 'pie' | 'donut' | 'halfDonut' | 'Gauge'
  chartConfig: {
    titleText?: string;
    subTextTitle?: string;
    tooltip?: 'axis' | 'item' | 'none';
    legend?: boolean;
    legendOrient?: 'horizontal' | 'vertical'; // Added: Orientation of legend
    legendPosition?: 'top' | 'bottom' | 'left' | 'right'; // Added: Legend position
    xAxis?: string[];
    yAxis?: string[];
    seriesName?: string[];
    axisPointer?: 'line' | 'shadow' | 'none' | 'cross';
    seriesData?: (string | number)[] | (string | number)[][];
    gridTop?: string | number; // Updated: Allow number for precise control
    gridBottom?: string | number;
    gridLeft?: string | number;
    gridRight?: string | number;
    series?: string[];
    seriesType?: string[];
    seriesSmooth?: boolean;
    lineWidth?: number;
    lineColor?: string;
    lineType?: 'solid' | 'dashed' | 'dotted';
    stackBars?: boolean;
    barDirection?: 'vertical' | 'horizontal';
    leftToRight?: 'left' | 'center' | 'right';
    topToBottom?: 'top' | 'middle' | 'bottom';
    showBackground?: boolean;
    colorPalette?: string[]; // Custom color palette for series
    animation?: boolean; // Enable/disable animation
    animationDuration?: number; // Animation duration in ms
    labelShow?: boolean; // Show labels on data points
    labelPosition?: 'top' | 'bottom' | 'inside' | 'left' | 'right'; // Label position
    labelFormatter?: string; // Custom label formatter
    barWidth?: string | number; // Bar width for bar/pictorialBar
    symbol?: 'circle' | 'rect' | 'roundRect' | 'triangle' | 'diamond' | 'pin' | 'arrow' | 'none'; // Symbol for scatter/effectScatter
    symbolSize?: number; // Symbol size for scatter/effectScatter
    roseType?: false | 'radius' | 'area'; // For pie charts: rose type
    radius?: string | string[]; // For pie: radius of pie chart
    toolbox?: boolean; // Show toolbox (e.g., save as image, zoom)
    splitLine?: boolean;
    showXaxis?: boolean;//show Xaxis 
    showYAxis?: boolean;
    xAxisLabelRotate?: number;
    yAxisLabelRotate?: number;
    dataZoom?: boolean;
    labelColor?: string;
    unitType?: string;
    formatter?: "number" | "currency" | "datavolume" | "duration" | "length" | "area" | "volume" | "weightmass" | "tempreture" | "energy";
    onChartClick?: (params: any) => void;
    seriesItem?: {
      seriesName?: string;
      seriesType?: | 'line' | 'bar'
      data?: (string | number)[];
    }[];

  };


  chartStyle?: {
    backgroundColor?: string; // Chart background color
    borderColor?: string; // Chart border color
    borderWidth?: number; // Chart border width
    borderRadius?: number; // Chart border radius
    shadowColor?: string; // Chart shadow color
    shadowBlur?: number; // Chart shadow blur
    shadowOffsetX?: number; // Shadow X offset
    shadowOffsetY?: number; // Shadow Y offset
    fontFamily?: string; // Font family for text
    fontSize?: number; // Font size for text
    textColor?: string; // Text color for title, labels, etc.
    height?: string | number; // Chart height
    width?: string | number; // Chart width
  };
}