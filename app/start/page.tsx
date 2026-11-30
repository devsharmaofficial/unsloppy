import {Suspense} from 'react';
import BriefBuilder from '@/components/brief-builder';
export const metadata={title:'Start a little thing'};
export default function Page(){return <Suspense fallback={<main id="main" className="page-loading">Opening your brief…</main>}><BriefBuilder/></Suspense>;}
