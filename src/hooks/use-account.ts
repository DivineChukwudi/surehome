import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
export function useAccount() { return useQuery({queryKey:['account'],queryFn:async()=>{const {data:{user}}=await supabase.auth.getUser(); return user;},staleTime:30000}); }
