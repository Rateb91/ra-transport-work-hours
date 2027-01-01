import { supabase } from '../lib/supabaseClient';

export async function getAuthorizedSession() {
  const { data: { session }, error } = await supabase.auth.getSession();
  if (error) throw error;
  if (!session?.user) return { user: null, role: null, permissions: {} };

  const { data: roleRow, error: roleError } = await supabase
    .from('app_user_roles')
    .select('role, permissions, is_active')
    .eq('user_id', session.user.id)
    .maybeSingle();

  if (roleError) throw roleError;
  if (!roleRow || !roleRow.is_active) {
    await supabase.auth.signOut();
    throw new Error('Dein Benutzerkonto ist nicht freigeschaltet.');
  }

  return {
    user: session.user,
    role: roleRow.role,
    permissions: roleRow.permissions || {}
  };
}

export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return getAuthorizedSession();
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}
