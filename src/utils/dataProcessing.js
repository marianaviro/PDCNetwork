import { COLUMNS } from '../constants/columnConfig';
import { VALID_COUNTRIES } from '../constants/countryCoordinates';
import {
  TEAM_SIZE_BUCKETS,
  ROLE_VALUES,
  GOVERNANCE_VALUES,
  LIFECYCLE_STAGE_VALUES,
} from '../constants/possibleValues';

/* ─── Filtering ────────────────────────────────────────────── */

export function filterRelevantProjects(rows) {
  return rows.filter(row => row[COLUMNS.relevant] === 'si');
}

export function getDetailedProjects(relevantProjects) {
  return relevantProjects.filter(
    row => row[COLUMNS.prioritizedProject] && row[COLUMNS.prioritizedProject].trim().length > 0
  );
}

/* ─── Country helpers ──────────────────────────────────────── */

export function getCountriesForProject(project) {
  const raw = project[COLUMNS.countries] || '';
  if (!raw) return [];
  return raw
    .split(', ')
    .map(c => c.trim())
    .filter(c => VALID_COUNTRIES.includes(c));
}

export function isMultiCountryProject(project) {
  return getCountriesForProject(project).length > 1;
}

export function isSingleCountryProject(project) {
  return getCountriesForProject(project).length === 1;
}

export function getProjectsForCountry(allProjects, country) {
  return allProjects.filter(project =>
    getCountriesForProject(project).includes(country)
  );
}

export function getSingleCountryProjectsForCountry(allProjects, country) {
  return allProjects.filter(project => {
    const countries = getCountriesForProject(project);
    return countries.length === 1 && countries[0] === country;
  });
}

export function getMultiCountryProjectsForCountry(allProjects, country) {
  return allProjects.filter(project => {
    const countries = getCountriesForProject(project);
    return countries.length > 1 && countries.includes(country);
  });
}

/* ─── Multi-value splitting ────────────────────────────────── */

/**
 * Splits a comma-separated multi-value string into individual values.
 * Works for most columns where predefined values do not contain commas.
 */
export function splitMultiValues(valueString) {
  if (!valueString || !valueString.trim()) return [];
  return valueString
    .split(', ')
    .map(v => v.trim())
    .filter(v => v.length > 0);
}

/**
 * Splits values for columns where predefined options contain internal commas
 * (e.g., governance). Uses greedy matching against known values.
 */
export function splitWithKnownValues(valueString, knownValues) {
  if (!valueString || !valueString.trim()) return [];

  let remaining = valueString.trim();
  const found = [];

  // Sort known values by length (longest first) for greedy matching
  const sortedKnown = [...knownValues].sort((a, b) => b.length - a.length);

  for (const known of sortedKnown) {
    const index = remaining.indexOf(known);
    if (index !== -1) {
      found.push(known);
      // Remove the matched value and any surrounding ", " separators
      remaining = remaining.slice(0, index) + remaining.slice(index + known.length);
      remaining = remaining.replace(/^,\s*/, '').replace(/,\s*$/, '').replace(/,\s*,/g, ',').trim();
    }
  }

  // Anything left that's not just separators is an "Otro" value
  if (remaining.length > 0) {
    const leftover = remaining
      .split(', ')
      .map(v => v.trim())
      .filter(v => v.length > 0);
    leftover.forEach(v => found.push('Otro'));
  }

  return found;
}

/* ─── Counting ─────────────────────────────────────────────── */

/**
 * Counts occurrences of each value in a multi-value column.
 * Returns sorted array of { label, count }.
 */
export function countMultiValues(projects, columnKey) {
  const counts = {};

  for (const project of projects) {
    const values = splitMultiValues(project[columnKey]);
    for (const value of values) {
      if (value) {
        counts[value] = (counts[value] || 0) + 1;
      }
    }
  }

  return Object.entries(counts)
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
}

/**
 * Counts values using known-value matching (for governance column).
 */
export function countWithKnownValues(projects, columnKey, knownValues) {
  const counts = {};

  for (const project of projects) {
    const values = splitWithKnownValues(project[columnKey], knownValues);
    for (const value of values) {
      counts[value] = (counts[value] || 0) + 1;
    }
  }

  return Object.entries(counts)
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
}

/**
 * Counts occurrences of each single value in a column (no splitting).
 */
export function countSingleValues(projects, columnKey) {
  const counts = {};

  for (const project of projects) {
    const value = (project[columnKey] || '').trim();
    if (value) {
      counts[value] = (counts[value] || 0) + 1;
    }
  }

  return Object.entries(counts)
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
}

/* ─── Role normalization ───────────────────────────────────── */

export function countRoles(projects) {
  const counts = {};

  for (const project of projects) {
    const rawRole = (project[COLUMNS.role] || '').trim();
    if (!rawRole) continue;

    const matchedRole = ROLE_VALUES.find(
      known => rawRole.toLowerCase() === known.toLowerCase()
    );
    const normalizedRole = matchedRole || 'Otro';
    counts[normalizedRole] = (counts[normalizedRole] || 0) + 1;
  }

  return Object.entries(counts)
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
}

/* ─── Team size bucketing ──────────────────────────────────── */

export function bucketTeamSize(rawValue) {
  const num = parseInt(rawValue, 10);
  if (isNaN(num) || num <= 0) return null;
  const bucket = TEAM_SIZE_BUCKETS.find(b => num >= b.min && num <= b.max);
  return bucket ? bucket.label : null;
}

export function countTeamSizeBuckets(projects) {
  const counts = {};

  // Initialize all buckets to 0 to preserve order
  for (const bucket of TEAM_SIZE_BUCKETS) {
    counts[bucket.label] = 0;
  }

  for (const project of projects) {
    const label = bucketTeamSize(project[COLUMNS.teamSize]);
    if (label) {
      counts[label] = (counts[label] || 0) + 1;
    }
  }

  // Return in bucket order, not sorted by count
  return TEAM_SIZE_BUCKETS
    .map(b => ({ label: b.label, count: counts[b.label] }))
    .filter(item => item.count > 0);
}

/* ─── Lifecycle stage short labels ─────────────────────────── */

export function shortenLifecycleLabel(fullLabel) {
  if (!fullLabel) return '';
  const colonIndex = fullLabel.indexOf(':');
  if (colonIndex > 0) return fullLabel.slice(0, colonIndex).trim();
  return fullLabel.trim();
}

export function countLifecycleStages(projects) {
  const counts = {};

  for (const project of projects) {
    const raw = (project[COLUMNS.lifecycleStage] || '').trim();
    if (!raw) continue;

    // Try to match against known values
    const matched = LIFECYCLE_STAGE_VALUES.find(known => raw.startsWith(known.split(':')[0]));
    const label = matched ? shortenLifecycleLabel(matched) : shortenLifecycleLabel(raw);
    counts[label] = (counts[label] || 0) + 1;
  }

  return Object.entries(counts)
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
}

/* ─── Governance counting ──────────────────────────────────── */

export function countGovernance(projects) {
  return countWithKnownValues(projects, COLUMNS.governance, GOVERNANCE_VALUES);
}

/* ─── Aggregate stats ──────────────────────────────────────── */

export function computeOverallStats(allProjects) {
  const singleCountryProjects = allProjects.filter(p => isSingleCountryProject(p));
  const multiCountryProjects = allProjects.filter(p => isMultiCountryProject(p));

  const singleCountrySet = new Set();
  singleCountryProjects.forEach(p => {
    getCountriesForProject(p).forEach(c => singleCountrySet.add(c));
  });

  const multiCountrySet = new Set();
  multiCountryProjects.forEach(p => {
    getCountriesForProject(p).forEach(c => multiCountrySet.add(c));
  });

  return {
    singleCountryProjectCount: singleCountryProjects.length,
    singleCountryCount: singleCountrySet.size,
    multiCountryProjectCount: multiCountryProjects.length,
    multiCountryCount: multiCountrySet.size,
  };
}

export function computeCountryStats(allProjects, country) {
  const singleCount = getSingleCountryProjectsForCountry(allProjects, country).length;
  const multiCount = getMultiCountryProjectsForCountry(allProjects, country).length;
  return { singleCount, multiCount };
}
