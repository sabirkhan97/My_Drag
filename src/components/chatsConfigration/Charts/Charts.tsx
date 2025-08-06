import { useState } from "react"
import AllCharts from "./AllChart/AllCharts"
import type { ChartProps } from "./AllChart/allChartsTypes";





const Charts = () => {

  const [selectedChart, setSelectedChart] = useState<ChartProps["type"]>("line");

  const handleSelectChart = (type: ChartProps["type"]) => {
    setSelectedChart(type);
  }


  const navItem: ChartProps["type"][] = [
    "scatter", "effectScatter", "line", "area", "bar", "pictorialBar",
    "pie", "donut", "halfDonut", "Gauge"
  ];

  const extraFeature = [
    "vertical Bar", "Horizontal Bar"
  ]
  return (
    <div>

      <div className="h-11 p-1">
        <ul className="flex gap-2">
          {
            navItem.map((item, index) => (
              <li onClick={() => handleSelectChart(item)} className="border-2 p-1 cursor-pointer rounded-lg hover:bg-gray-200" key={index}>{item}</li>
            ))
          }
        </ul>

            <ul>
              {extraFeature.map((item,i)=>(
                <li key={i}>{item}</li>
              ) )}
            </ul>

      </div>


      <div>
        <AllCharts
          type={selectedChart}
          chartConfig={{
            titleText: "Monthly Sales",
            subTextTitle: "Line Chart Example",
            tooltip: "axis",
            legend: true,
            legendOrient: "horizontal",
            legendPosition: "bottom",
            xAxis: ['Jan', 'Feb', 'Mar', 'Apr', 'may', "jun", "jul", "aug", "sep", "oct", "nov", "dec"],

            seriesItem: [
              {
                seriesName: 'Product A',
                // seriesType: 'line',
                data: [
                  1200, 1500, 1700, 1400, 18000, 2000, 2200, 2400, 2100, 2900,
                  2500, 26000,
                ]
              },
              {
                seriesName: 'Product B',
                // seriesType: 'bar',
                data: [1000, 100, 1600, 12000, 150, 1700, 1900, 2000, 1800, 2100, 2200, 2400],
              },
              {
                seriesName: 'Trend Line',
                // seriesType: 'bar',
                data: [1100, 1400, 16000, 1300, 1650, 1850, 2050, 220, 1950, 2100, 2350, 200],
              }
            ],

            showXaxis: true,
            axisPointer: "cross",
            gridLeft: "2%",
            gridTop: 80,
            stackBars: false,
            barDirection: "horizontal",
            leftToRight: "center",
            topToBottom: "top",
            showBackground: true,
            colorPalette: ['#ff6b6b', '#4ecdc4'],
            animation: true,
            animationDuration: 1000,
            labelShow: true,
            labelPosition: 'top',
            symbol: 'diamond',
            symbolSize: 10,
            toolbox: true,
            splitLine: true,
            dataZoom: true,
            seriesSmooth: true,
            labelColor: "Black",
            // yAxisLabelRotate: 90,
            formatter: "currency",

          }}
          chartStyle={{
            borderColor: '#ddd',
            borderWidth: 1,
            shadowColor: 'rgba(0, 0, 0, 0.2)',
            shadowBlur: 10,
            shadowOffsetX: 2,
            shadowOffsetY: 2,
            fontFamily: 'Arial',
            fontSize: 14,
            textColor: '#333',
            height: 500,
            width: '100%',
          }}
        />
      </div>
    </div>
  )
}

export default Charts