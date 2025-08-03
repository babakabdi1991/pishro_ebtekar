export interface ChartData {
  title: string;
  data: [number, number | number[]][];
}

export interface ChartProps {
  chartData: ChartData;
}

export type DrawChartParams = {
  svg: d3.Selection<SVGGElement, unknown, null, undefined>;
  data: {
    timestamp: number;
    value: number;
  }[];
  color: string;
  line: d3.Line<{
    timestamp: number;
    value: number;
  }>;
};

export type AppendXAxesParams = {
  svg: d3.Selection<SVGGElement, unknown, null, undefined>;
  xScale: d3.ScaleLinear<number, number, never>;
  height: number;
};

export type AppendYAxesParams = {
  svg: d3.Selection<SVGGElement, unknown, null, undefined>;
  yScale: d3.ScaleLinear<number, number, never>;
};
