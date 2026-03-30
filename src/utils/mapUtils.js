import * as d3 from 'd3';
import { COLUMNS } from '../constants/columnConfig';
import { COUNTRY_COORDINATES, VALID_COUNTRIES } from '../constants/countryCoordinates';
import {
  getCountriesForProject,
  isSingleCountryProject,
  isMultiCountryProject,
} from './dataProcessing';

/**
 * Computes per-country bubble data for the map.
 * Returns { countryName: { singleCount, multiCount, total, lat, lng } }
 */
export function computeCountryBubbles(allProjects) {
  const bubbles = {};

  // Initialize all countries
  for (const [name, coords] of Object.entries(COUNTRY_COORDINATES)) {
    bubbles[name] = {
      country: name,
      singleCount: 0,
      multiCount: 0,
      total: 0,
      lat: coords.lat,
      lng: coords.lng,
    };
  }

  for (const project of allProjects) {
    const countries = getCountriesForProject(project);
    const isMulti = countries.length > 1;

    for (const country of countries) {
      if (bubbles[country]) {
        if (isMulti) {
          bubbles[country].multiCount += 1;
        } else {
          bubbles[country].singleCount += 1;
        }
        bubbles[country].total += 1;
      }
    }
  }

  // Only return countries with at least one project
  return Object.values(bubbles).filter(b => b.total > 0);
}

/**
 * Computes multi-country connection lines.
 * Returns array of { projectId, countries, coordinates }
 */
export function computeConnectionLines(allProjects) {
  const lines = [];

  const multiCountryProjects = allProjects.filter(p => isMultiCountryProject(p));

  for (const project of multiCountryProjects) {
    const countries = getCountriesForProject(project);
    const coordinates = countries
      .map(c => COUNTRY_COORDINATES[c])
      .filter(Boolean);

    if (coordinates.length >= 2) {
      lines.push({
        projectId: project[COLUMNS.projectId] || Math.random().toString(),
        countries,
        coordinates: coordinates.map(c => [c.lat, c.lng]),
      });
    }
  }

  return lines;
}

/**
 * Creates a square-root scale for bubble radius based on project counts.
 */
export function createRadiusScale(bubbles) {
  const maxCount = d3.max(bubbles, b => Math.max(b.singleCount, b.multiCount)) || 1;

  return d3.scaleSqrt()
    .domain([0, maxCount])
    .range([4, 35]);
}
