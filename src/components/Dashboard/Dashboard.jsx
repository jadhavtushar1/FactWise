import { useEmployees } from '../../hooks/useEmployees';
import { Header } from '../Header/Header';
import { StatsCards } from '../StatsCards/StatsCards';
import { EmployeeGrid } from '../EmployeeGrid/EmployeeGrid';
import './Dashboard.css';

export function Dashboard() {
  const { employees } = useEmployees();

  return (
    <div className="dashboard">
      <Header />
      <main className="dashboard__main">
        <div className="dashboard__content">
          <StatsCards employees={employees} />
          <section className="dashboard__grid-section" aria-label="Employee table">
            <h2 className="dashboard__section-title">Employees</h2>
            <EmployeeGrid rowData={employees} />
          </section>
        </div>
      </main>
    </div>
  );
}
