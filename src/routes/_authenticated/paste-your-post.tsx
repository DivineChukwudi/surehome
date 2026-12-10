import { createFileRoute } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { pageHead } from '@/lib/marketplace';
export const Route=createFileRoute('/_authenticated/paste-your-post')({head:()=>pageHead('Paste your post','Prepare a Surehome listing from an existing property post.'),component:()=> <main className="page-container"><div className="form-panel"><h1>Already posted it?</h1><p>Paste your property post below. Automatic listing creation is coming soon.</p><textarea className="form-input min-h-60" placeholder="Paste your post here…"/><Button className="form-submit mt-5" disabled>Auto-fill · Coming soon</Button></div></main>});
