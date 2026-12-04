export const categories = [
  { id: 'writing', name: 'Words', title: 'Make it sound like me', description: 'Posts, bios & the words you can’t quite find.', icon: 'pen', color: 'yellow' },
  { id: 'photo', name: 'Photos', title: 'Make this photo a keeper', description: 'Thoughtful edits. Still completely you.', icon: 'image', color: 'blue' },
  { id: 'design', name: 'Design', title: 'Give my idea a look', description: 'Icons, stories & little visual identities.', icon: 'shapes', color: 'pink' },
  { id: 'video', name: 'Video', title: 'Find the right feeling', description: 'A better cut, a little motion, the right sound.', icon: 'film', color: 'green' },
] as const;
export type Category = typeof categories[number]['id'];
export type Creator = { id: string; name: string; initials: string; role: string; category: Category; color: string; style: string[]; line: string; bio: string; price: number; turnaround: string; deliverable: string; work: string; languages: string[] };
// Fictional profiles for exploring the product; never presented as real providers.
export const creators: Creator[] = [];
export const findCreator = (id?: string) => creators.find(c => c.id === id);
export const categoryName = (id: string) => categories.find(c=>c.id===id)?.name ?? 'Creative task';
export type Attachment = {id:string;name:string;size:number;type:string};
export type Brief = {category:Category|'';title:string;description:string;vibe:string;creatorId:string;budget:string;attachments:Attachment[]};
export const emptyBrief: Brief = {category:'',title:'',description:'',vibe:'Warm & natural',creatorId:'',budget:'25',attachments:[]};
export type Project = Brief & {id:string;createdAt:string;status:'Draft'|'Ready'|'Archived';notes:{id:string;text:string;at:string}[];serverOrderId?:string};
export function estimate(brief: Brief) {return findCreator(brief.creatorId)?.price ?? Number(brief.budget);}
export function downloadText(name:string,text:string) {const url=URL.createObjectURL(new Blob([text],{type:'text/plain'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
