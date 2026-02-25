import { formatCurrency, formatDate, formatRating, formatList } from '../utils/formatters';

/**
 * Stable column definitions for the employee grid.
 * Defined outside component to avoid unnecessary re-renders and enable reuse.
 */
export const EMPLOYEE_COLUMN_DEFS = [
  {
    field: 'id',
    headerName: 'ID',
    width: 80,
    type: 'numericColumn',
    filter: 'agNumberColumnFilter',
  },
  {
    field: 'firstName',
    headerName: 'First name',
    flex: 1,
    minWidth: 120,
    filter: 'agTextColumnFilter',
  },
  {
    field: 'lastName',
    headerName: 'Last name',
    flex: 1,
    minWidth: 120,
    filter: 'agTextColumnFilter',
  },
  {
    field: 'email',
    headerName: 'Email',
    flex: 1,
    minWidth: 200,
    filter: 'agTextColumnFilter',
  },
  {
    field: 'department',
    headerName: 'Department',
    width: 130,
    filter: 'agSetColumnFilter',
  },
  {
    field: 'position',
    headerName: 'Position',
    flex: 1,
    minWidth: 160,
    filter: 'agTextColumnFilter',
  },
  {
    field: 'salary',
    headerName: 'Salary',
    width: 120,
    type: 'numericColumn',
    valueFormatter: (params) => formatCurrency(params.value),
    filter: 'agNumberColumnFilter',
  },
  {
    field: 'hireDate',
    headerName: 'Hire date',
    width: 120,
    valueFormatter: (params) => formatDate(params.value),
    filter: 'agDateColumnFilter',
  },
  {
    field: 'age',
    headerName: 'Age',
    width: 80,
    type: 'numericColumn',
    filter: 'agNumberColumnFilter',
  },
  {
    field: 'location',
    headerName: 'Location',
    width: 110,
    filter: 'agSetColumnFilter',
  },
  {
    field: 'performanceRating',
    headerName: 'Rating',
    width: 90,
    type: 'numericColumn',
    valueFormatter: (params) => formatRating(params.value),
    filter: 'agNumberColumnFilter',
  },
  {
    field: 'projectsCompleted',
    headerName: 'Projects',
    width: 95,
    type: 'numericColumn',
    filter: 'agNumberColumnFilter',
  },
  {
    field: 'isActive',
    headerName: 'Active',
    width: 90,
    filter: 'agSetColumnFilter',
    valueFormatter: (params) => (params.value ? 'Yes' : 'No'),
  },
  {
    field: 'skills',
    headerName: 'Skills',
    flex: 1,
    minWidth: 180,
    valueFormatter: (params) => formatList(params.value),
    filter: 'agTextColumnFilter',
  },
  {
    field: 'manager',
    headerName: 'Manager',
    flex: 1,
    minWidth: 140,
    filter: 'agTextColumnFilter',
  },
];
