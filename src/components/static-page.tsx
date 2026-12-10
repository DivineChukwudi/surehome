import type { ReactNode } from 'react';
export function StaticPage({title,children}:{title:string;children:ReactNode}){return <main className="page-container prose-page"><h1>{title}</h1>{children}</main>}
