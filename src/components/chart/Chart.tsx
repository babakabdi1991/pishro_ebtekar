import React, { useEffect, useRef } from "react";
import * as d3 from "d3";

import styles from "./chart.module.css";
import {
  appendXAxes,
  appendYAxes,
  createLine,
  drawChart,
  getSingleXScale,
  getSingleYScale,
  getXScale,
  getYScale,
} from "./utils";
import { CHART_COLORS } from "./constants";
import type { ChartProps } from "./types";

const Chart: React.FC<ChartProps> = ({ chartData }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || !chartData.data.length) return;

    // Clear previous chart
    d3.select(svgRef.current).selectAll("*").remove();

    const margin = { top: 20, right: 30, bottom: 30, left: 60 };
    const width = 800 - margin.left - margin.right;
    const height = 400 - margin.top - margin.bottom;

    const svg = d3
      .select(svgRef.current)
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const validData = chartData.data.filter((value) => value[1] !== null);

    const isMultiSeries = Array.isArray(validData[0]?.[1]);

    if (isMultiSeries) {
      const seriesData = validData.map(([timestamp, values]) => ({
        timestamp,
        values: values as number[],
      }));

      const xScale = getXScale(seriesData, width);
      const yScale = getYScale(seriesData, height);
      appendXAxes({ svg, height, xScale });
      appendYAxes({ svg, yScale });

      // Create lines for each series
      for (let seriesIndex = 0; seriesIndex < 3; seriesIndex++) {
        const lineData = seriesData
          .map((d) => ({
            timestamp: d.timestamp,
            value: d.values[seriesIndex],
          }))
          .filter((d) => d.value !== null);

        const line = createLine(xScale, yScale);

        drawChart({
          svg,
          data: lineData,
          color: CHART_COLORS[seriesIndex],
          line,
        });
      }
    } else {
      const singleSeriesData = validData.map(([timestamp, value]) => ({
        timestamp,
        value: value as number,
      }));

      const xScale = getSingleXScale(singleSeriesData, width);
      const yScale = getSingleYScale(singleSeriesData, height);
      appendXAxes({ svg, height, xScale });
      appendYAxes({ svg, yScale });
      const line = createLine(xScale, yScale);
      drawChart({ svg, data: singleSeriesData, color: "steelblue", line });
    }
  }, [chartData]);

  return (
    <div className={styles.container}>
      <h3>{chartData.title}</h3>
      <svg ref={svgRef}></svg>
    </div>
  );
};

export default Chart;
