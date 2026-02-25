import { useCallback, memo } from 'react';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-quartz.css';
import { EMPLOYEE_COLUMN_DEFS } from '../../utils/columnDefs';
import './EmployeeGrid.css';

const DEFAULT_COL_DEF = {
  sortable: true,
  resizable: true,
  filter: true,
  minWidth: 80,
};

const getRowId = (params) => String(params.data.id);

function EmployeeGridInner({ rowData }) {
  const onGridReady = useCallback((params) => {
    params.api?.sizeColumnsToFit();
  }, []);

  return (
    <div
      className="employee-grid-wrapper ag-theme-quartz employee-grid-theme"
      style={{ height: 500, width: '100%' }}
    >
      <AgGridReact
        key={rowData?.length ?? 0}
        rowData={rowData}
        columnDefs={EMPLOYEE_COLUMN_DEFS}
        defaultColDef={DEFAULT_COL_DEF}
        rowSelection="single"
        suppressRowClickSelection={false}
        animateRows
        domLayout="normal"
        getRowId={getRowId}
        onGridReady={onGridReady}
        pagination={false}
        suppressCellFocus={false}
      />
    </div>
  );
}

export const EmployeeGrid = memo(function EmployeeGrid({ rowData = [] }) {
  return <EmployeeGridInner rowData={rowData} />;
});
