import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
export const getMarketplace = createServerFn({method:'GET'}).handler(async () => {
 const url=process.env['SUPABASE_URL']; const key=process.env['SUPABASE_PUBLISHABLE_KEY'];
 if(!url || !key) throw new Error('Property service is unavailable');
 const client=createClient<Database>(url,key,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(input,init)=>{const h=new Headers(init?.headers);if(h.get('Authorization')===`Bearer ${key}`)h.delete('Authorization');h.set('apikey',key);return fetch(input,{...init,headers:h});}}});
 const [listings,profiles,settings]=await Promise.all([client.from('listings').select('*').eq('status','published').gt('expires_at',new Date().toISOString()).order('created_at',{ascending:false}),client.from('profiles').select('*'),client.from('settings').select('*')]);
 if(listings.error)throw new Error('We could not load properties. Please try again.');
 const rows=await Promise.all((listings.data||[]).map(async l=>({...l,photos:await Promise.all(l.photos.map(async p=>p.startsWith('/')?p:(await client.storage.from('listing-photos').createSignedUrl(p,604800)).data?.signedUrl||''))})));
 return {listings:rows,profiles:profiles.data||[],settings:settings.data||[]};
});
