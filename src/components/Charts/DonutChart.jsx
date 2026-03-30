import { useRef, useEffect } from 'react';
import * as d3 from 'd3';
import './DonutChart.css';

const DONUT_SIZE = 180;
const DONUT_THICKNESS = 35;

const COLORS = ['#E8714A', '#0D9488', '#F59E0B', '#6366F1', '#EC4899', '#8B5CF6', '#14B8A6', '#F97316'];

export default function DonutChart({ data, title, size = DONUT_SIZE }) {
  const svgRef = useRef(null);

  useEffect(() => {
    if (!data || data.length === 0 || !svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const radius = size / 2;
    const innerRadius = radius - DONUT_THICKNESS;
    const total = d3.sum(data, d => d.count);

    svg.attr('width', size).attr('height', size);

    const g = svg.append('g')
      .attr('transform', `translate(${radius}, ${radius})`);

    const colorScale = d3.scaleOrdinal()
      .domain(data.map(d => d.label))
      .range(COLORS);

    const pie = d3.pie()
      .value(d => d.count)
      .sort(null)
      .padAngle(0.02);

    const arc = d3.arc()
      .innerRadius(innerRadius)
      .outerRadius(radius);

    const arcs = g.selectAll('.donut-arc')
      .data(pie(data))
      .enter()
      .append('path')
      .attr('class', 'donut-arc')
      .attr('d', arc)
      .attr('fill', d => colorScale(d.data.label))
      .attr('opacity', 0.85);

    arcs.append('title')
      .text(d => `${d.data.label}: ${d.data.count} (${Math.round(d.data.count / total * 100)}%)`);

    // Center total
    g.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '-0.1em')
      .attr('class', 'donut-chart__total-number')
      .text(total);

    g.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '1.2em')
      .attr('class', 'donut-chart__total-label')
      .text('total');

  }, [data, size]);

  if (!data || data.length === 0) {
    return (
      <div className="donut-chart">
        <h4 className="donut-chart__title">{title}</h4>
        <p className="donut-chart__empty">Sin datos disponibles</p>
      </div>
    );
  }

  const total = data.reduce((sum, d) => sum + d.count, 0);

  return (
    <div className="donut-chart">
      <h4 className="donut-chart__title">{title}</h4>
      <div className="donut-chart__content">
        <svg ref={svgRef} />
        <ul className="donut-chart__legend">
          {data.map((item, index) => (
            <li key={item.label} className="donut-chart__legend-item">
              <span
                className="donut-chart__legend-color"
                style={{ backgroundColor: COLORS[index % COLORS.length] }}
              />
              <span className="donut-chart__legend-label">{item.label}</span>
              <span className="donut-chart__legend-count">
                {item.count} ({Math.round(item.count / total * 100)}%)
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
