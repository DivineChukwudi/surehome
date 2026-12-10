import { createFileRoute } from '@tanstack/react-router';
import { StaticPage } from '@/components/static-page';
import { pageHead } from '@/lib/marketplace';
export const Route=createFileRoute('/privacy')({head:()=>pageHead('Privacy policy','How Surehome handles account, listing, payment and verification information.'),component:()=> <StaticPage title="Privacy policy"><p>We collect the information needed to create accounts, publish listings and review payments.</p><h2>Private information</h2><p>Identity documents, payment records and reports are visible only to their owner and authorised administrators.</p><h2>Analytics</h2><p>We record listing views, searches, shares and WhatsApp clicks to improve the marketplace.</p></StaticPage>});
