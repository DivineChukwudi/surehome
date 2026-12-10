import type { Database } from '@/integrations/supabase/types';
import hero from '@/assets/hero.asset.json';
import house from '@/assets/house.asset.json';
import interior from '@/assets/interior.asset.json';
import villa from '@/assets/villa.asset.json';
import land from '@/assets/land.asset.json';
export type Listing = Database['public']['Tables']['listings']['Row'];
export const images = { hero:hero.url, house:house.url, interior:interior.url, villa:villa.url, land:land.url };
export const districts = ['Berea','Butha-Buthe','Leribe','Mafeteng','Maseru',"Mohale’s Hoek",'Mokhotlong',"Qacha’s Nek",'Quthing','Thaba-Tseka'];
export const FREE_LISTINGS = 3;
export const LISTING_DAYS = 30;
export function expiryDate(date = new Date()) { return new Date(date.getTime() + LISTING_DAYS * 86400000).toISOString(); }
export function canCreateListing(count:number) { return count < FREE_LISTINGS; }
export const money = (price:number, currency='LSL') => `${currency === 'ZAR' ? 'R' : 'M'} ${price.toLocaleString('en-ZA')}`;
export const trustLabels:Record<string,string> = { unverified:'Not yet verified', phone_verified:'Phone verified', id_verified:'ID verified', visited:'Property visited' };
export const photo = (l:Listing) => l.photos[0] || (l.listing_type==='land' ? images.land : l.bedrooms===2 ? images.interior : l.listing_type==='sale' ? images.villa : images.house);
export function pageHead(title:string,description:string,image?:string) { return {meta:[{title:`${title} | Surehome`},{name:'description',content:description},{property:'og:title',content:`${title} | Surehome`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'},...(image?.startsWith('https://')?[{property:'og:image',content:image},{name:'twitter:image',content:image}]:[])]}; }
export type Filters = { type:string; district:string; area:string; min:string; max:string; beds:string; property:string; sort:string };
export const emptyFilters:Filters = {type:'rent',district:'',area:'',min:'',max:'',beds:'',property:'',sort:'newest'};
export function filterListings(listings:Listing[], f:Filters) { return listings.filter(l => (!f.type || l.listing_type===f.type) && (!f.district || l.district===f.district) && (!f.area || `${l.area} ${l.title}`.toLowerCase().includes(f.area.toLowerCase())) && (!f.min || l.price>=Number(f.min)) && (!f.max || l.price<=Number(f.max)) && (!f.beds || (l.bedrooms||0)>=Number(f.beds)) && (!f.property || l.property_type===f.property)).sort((a,b)=> f.sort==='low' ? a.price-b.price : f.sort==='high' ? b.price-a.price : b.created_at.localeCompare(a.created_at)); }
