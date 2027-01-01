import { supabase } from '../lib/supabaseClient';

export async function getDashboardSummary() {
  const [employeesResult, toursResult, shiftsResult] = await Promise.all([
    supabase.from('employees').select('id, employee_number, name, active').eq('active', true).order('employee_number'),
    supabase.from('tours').select('id', { count: 'exact', head: true }).eq('active', true),
    supabase.from('work_shifts').select('id', { count: 'exact', head: true })
  ]);

  for (const result of [employeesResult, toursResult, shiftsResult]) {
    if (result.error) throw result.error;
  }

  return {
    employees: employeesResult.data || [],
    activeTours: toursResult.count || 0,
    recordedShifts: shiftsResult.count || 0
  };
}
