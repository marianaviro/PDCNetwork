import { useRef, useEffect, useState } from 'react';
import * as d3 from 'd3';
import './HorizontalBarChart.css';

const BAR_HEIGHT = 24;
const BAR_GAP = 3;
const MARGIN = { top: 4, right: 44, bottom: 4, left: 0 };
const LABEL_HEIGHT = 16;

export default function HorizontalBarChart({ data, title, barColor = '#E8714A' }) {
  const svgRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!data || data.length === 0 || !svgRef.current || !containerRef.current) return;

    const containerWidth = containerRef.current.getBoundingClientRect().width;
    const width = Math.max(containerWidth, 200);
    const rowHeight = LABEL_HEIGHT + BAR_HEIGHT + BAR_GAP;
    const height = MARGIN.top + MARGIN.bottom + data.length * rowHeight;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();
    svg.attr('width', width).attr('height', height);

    const maxCount = d3.max(data, d => d.count) || 1;

    const xScale = d3.scaleLinear()
      .domain([0, maxCount])
      .range([0, width - MARGIN.left - MARGIN.right]);

    const g = svg.append('g')
      .attr('transform', `translate(${MARGIN.left}, ${MARGIN.top})`);

    const barGroups = g.selectAll('.bar-group')
      .data(data)
      .enter()
      .append('g')
      .attr('class', 'bar-group')
      .attr('transform', (d, i) => `translate(0, ${i * rowHeight})`);

    // Label above the bar
    barGroups.append('text')
      .attr('x', 0)
      .attr('y', LABEL_HEIGHT - 3)
      .attr('class', 'bar-chart__label')
      .text(d => truncateLabel(d.label, 48))
      .append('title')
      .text(d => d.label);

    // Bar
    barGroups.append('rect')
      .attr('x', 0)
      .attr('y', LABEL_HEIGHT)
      .attr('width', d => Math.max(xScale(d.count), 2))
      .attr('height', BAR_HEIGHT)
      .attr('rx', 3)
      .attr('fill', barColor)
      .attr('opacity', 0.85);

    // Count at end of bar
    barGroups.append('text')
      .attr('x', d => xScale(d.count) + 6)
      .attr('y', LABEL_HEIGHT + BAR_HEIGHT / 2)
      .attr('dy', '0.35em')
      .attr('class', 'bar-chart__count')
      .text(d => d.count);

  }, [data, barColor]);

  if (!data || data.length === 0) {
    return (
      <div className="bar-chart">
        <h4 className="bar-chart__title">{title}</h4>
        <p className="bar-chart__empty">Sin datos disponibles</p>
      </div>
    );
  }

  return (
    <div className="bar-chart" ref={containerRef}>
      <h4 className="bar-chart__title">{title}</h4>
      <svg ref={svgRef} />
    </div>
  );
}

function truncateLabel(text, maxLength) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 1) + '…';
}
