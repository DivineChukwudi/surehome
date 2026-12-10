import { createFileRoute } from '@tanstack/react-router';
import { StaticPage } from '@/components/static-page';
import { pageHead } from '@/lib/marketplace';
export const Route=createFileRoute('/report-a-scam')({head:()=>pageHead('Report a scam','Learn how to spot and report suspicious property listings on Surehome.'),component:()=> <StaticPage title="Help keep Surehome safe."><p><strong>Never pay a deposit before viewing the place.</strong></p><h2>Warning signs</h2><ul><li>You are pressured to pay before a viewing.</li><li>The price is far below similar places.</li><li>The contact refuses to meet or show documents.</li></ul><h2>How to report</h2><p>Open the property and choose “Report listing”. Our team reviews every report.</p></StaticPage>});
