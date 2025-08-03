import * as d3 from "d3";
import type {
  AppendXAxesParams,
  AppendYAxesParams,
  DrawChartParams,
} from "./types";

export function getXScale(
  data: {
    timestamp: number;
    values: number[];
  }[],
  width: number
) {
  return d3
    .scaleLinear()
    .domain(d3.extent(data, (d) => d.timestamp) as [number, number])
    .range([0, width]);
}

export function getYScale(
  data: {
    timestamp: number;
    values: number[];
  }[],
  height: number
) {
  return d3
    .scaleLinear()
    .domain([
      d3.min(data.flatMap((d) => d.values)) as number,
      d3.max(data.flatMap((d) => d.values)) as number,
    ])
    .range([height, 0]);
}

export function getSingleYScale(
  data: {
    timestamp: number;
    value: number;
  }[],
  height: number
) {
  return d3
    .scaleLinear()
    .domain([
      d3.min(data, (d) => d.value) as number,
      d3.max(data, (d) => d.value) as number,
    ])
    .range([height, 0]);
}

export function getSingleXScale(
  data: {
    timestamp: number;
    value: number;
  }[],
  width: number
) {
  return d3
    .scaleLinear()
    .domain(d3.extent(data, (d) => d.timestamp) as [number, number])
    .range([0, width]);
}

export function drawChart({ svg, data, color, line }: DrawChartParams) {
  svg
    .append("path")
    .datum(data)
    .attr("fill", "none")
    .attr("stroke", color)
    .attr("stroke-width", 2)
    .attr("d", line);
}

export function appendXAxes({ svg, xScale, height }: AppendXAxesParams) {
  return svg
    .append("g")
    .attr("transform", `translate(0,${height})`)
    .call(d3.axisBottom(xScale));
}

export function appendYAxes({ svg, yScale }: AppendYAxesParams) {
  svg.append("g").call(d3.axisLeft(yScale));
}

export function createLine(
  xScale: d3.ScaleLinear<number, number, never>,
  yScale: d3.ScaleLinear<number, number, never>
) {
  return d3
    .line<{ timestamp: number; value: number }>()
    .x((d) => xScale(d.timestamp))
    .y((d) => yScale(d.value));
}
