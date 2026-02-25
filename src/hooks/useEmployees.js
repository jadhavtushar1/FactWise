import { useState, useMemo, useCallback } from 'react';
// Dataset: src/constants/assessment_data.json (20 rows)
import assessmentData from '../constants/assessment_data.json';

const INITIAL_DATA = assessmentData?.employees ?? [];

/**
 * Hook to load and expose employee data for the dashboard.
 * Keeps data in state so we can add filtering/pagination later without changing the grid contract.
 */
export function useEmployees() {
  const [employees] = useState(INITIAL_DATA);

  const rowCount = useMemo(() => employees.length, [employees]);

  const clearSelection = useCallback(() => {}, []);

  return {
    employees,
    rowCount,
    clearSelection,
  };
}
