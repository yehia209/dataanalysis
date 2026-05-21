import { create } from 'zustand';
import { supabase } from '@/lib/supabase';
import type { AuthState, UserProfile } from '@/types';

interface AuthActions {
  setUser: (user: UserProfile | null) => void;
  setLoading: (loading: boolean) => void;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  refreshSession: () => Promise<void>;
  initialize: () => Promise<void>;
}

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>((set, get) => ({
  user: null, session: null, isLoading: true, isAuthenticated: false,

  setUser: (user) => set({ user, isAuthenticated: !!user }),
  setLoading: (isLoading) => set({ isLoading }),

  signIn: async (email, password) => {
    set({ isLoading: true });
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { error: error.message };
      const { data: profile } = await supabase.from('users').select('*').eq('id', data.user.id).single();
      if (profile) set({ user: profile as UserProfile, session: data.session, isAuthenticated: true, isLoading: false });
      return {};
    } catch (err: any) {
      set({ isLoading: false });
      return { error: err.message || 'حدث خطأ أثناء تسجيل الدخول' };
    }
  },

  signUp: async (email, password, fullName) => {
    set({ isLoading: true });
    try {
      const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: fullName } } });
      if (error) return { error: error.message };
      if (data.user) {
        const { error: profileError } = await supabase.from('users').insert({
          id: data.user.id, email, full_name: fullName, role: 'student',
        });
        if (profileError) return { error: profileError.message };
      }
      set({ isLoading: false });
      return {};
    } catch (err: any) {
      set({ isLoading: false });
      return { error: err.message || 'حدث خطأ أثناء إنشاء الحساب' };
    }
  },

  signOut: async () => {
    await supabase.auth.signOut();
    set({ user: null, session: null, isAuthenticated: false, isLoading: false });
  },

  refreshSession: async () => {
    try {
      const { data: { session }, error } = await supabase.auth.getSession();
      if (error || !session) { set({ user: null, session: null, isAuthenticated: false, isLoading: false }); return; }
      const { data: profile } = await supabase.from('users').select('*').eq('id', session.user.id).single();
      if (profile) set({ user: profile as UserProfile, session, isAuthenticated: true, isLoading: false });
    } catch { set({ user: null, session: null, isAuthenticated: false, isLoading: false }); }
  },

  initialize: async () => {
    set({ isLoading: true });
    await get().refreshSession();
  },
}));
