// Arbeitszeiten: pure data helpers for monthly reports.
// Rendering and database access remain in app.js until their dependencies are extracted safely.
window.RAWorkHours = Object.freeze({
  reportData(shifts, month, employeeId) {
    return shifts.filter(s => String(s.work_date || '').startsWith(month) && (employeeId === 'all' || s.employee_id === employeeId));
  },
  reportEmployees(employees, rows) {
    return employees.map(employee => {
      const employeeRows = rows.filter(row => row.employee_id === employee.id);
      return { ...employee, rows: employeeRows, total: employeeRows.reduce((sum, row) => sum + Number(row.hours), 0), days: new Set(employeeRows.map(row => row.work_date)).size };
    }).filter(employee => employee.rows.length);
  }
});
