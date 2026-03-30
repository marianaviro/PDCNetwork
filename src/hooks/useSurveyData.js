import { useState, useEffect } from 'react';
import { parseTsv } from '../utils/parseTsv';
import { filterRelevantProjects, getDetailedProjects } from '../utils/dataProcessing';

export function useSurveyData() {
  const [data, setData] = useState({
    allProjects: [],
    detailedProjects: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    fetch('/data/survey.tsv')
      .then(response => {
        if (!response.ok) throw new Error('Failed to load survey data');
        return response.text();
      })
      .then(tsvString => {
        const rows = parseTsv(tsvString);
        const relevant = filterRelevantProjects(rows);
        const detailed = getDetailedProjects(relevant);
        setData({
          allProjects: relevant,
          detailedProjects: detailed,
          loading: false,
          error: null,
        });
      })
      .catch(error => {
        setData(prev => ({ ...prev, loading: false, error: error.message }));
      });
  }, []);

  return data;
}
