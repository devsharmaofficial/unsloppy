import {notFound} from 'next/navigation';
import {findCreator} from '@/lib/marketplace';
import Profile from '@/components/profile';
export default async function Page({params}:{params:Promise<{id:string}>}){const {id}=await params;const creator=findCreator(id);if(!creator)notFound();return <Profile creator={creator}/>;}
