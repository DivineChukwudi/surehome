import { createFileRoute } from '@tanstack/react-router';
import { StaticPage } from '@/components/static-page';
import { pageHead } from '@/lib/marketplace';
export const Route=createFileRoute('/terms')({head:()=>pageHead('Terms of use','The terms for using Surehome to find and list property.'),component:()=> <StaticPage title="Terms of use"><p>Surehome connects people with property owners and agents. You are responsible for checking a property and documents before making any payment or agreement.</p><h2>Listings</h2><p>Your first three listings are free. Listings run for 30 days and can be renewed. Featured placement is paid.</p><h2>Removal</h2><p>We may remove listings that are misleading, unsafe or unlawful.</p></StaticPage>});
