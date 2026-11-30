import {Suspense} from 'react';
import Explore from '@/components/explore';
export const metadata={title:'Find your person'};
export default function Page(){return <Suspense fallback={<main id="main" className="container page-loading">Finding your people…</main>}><Explore/></Suspense>;}
