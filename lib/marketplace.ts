export const categories = [
  { id: 'writing', name: 'Words', title: 'Make it sound like me', description: 'Posts, bios & the words you can’t quite find.', icon: 'pen', color: 'yellow' },
  { id: 'photo', name: 'Photos', title: 'Make this photo a keeper', description: 'Thoughtful edits. Still completely you.', icon: 'image', color: 'blue' },
  { id: 'design', name: 'Design', title: 'Give my idea a look', description: 'Icons, stories & little visual identities.', icon: 'shapes', color: 'pink' },
  { id: 'video', name: 'Video', title: 'Find the right feeling', description: 'A better cut, a little motion, the right sound.', icon: 'film', color: 'green' },
] as const;
export type Category = typeof categories[number]['id'];
export type Creator = { id: string; name: string; initials: string; role: string; category: Category; color: string; style: string[]; line: string; bio: string; price: number; turnaround: string; deliverable: string; work: string; languages: string[] };
// Fictional profiles for exploring the product; never presented as real providers.
export const creators: Creator[] = [
  { id:'maya', name:'Maya R.', initials:'MR', role:'Writer & good listener', category:'writing',color:'yellow',style:['Conversational','Warm'],line:'Your thoughts. Your voice. Better words.',bio:'My favorite briefs start with “this is a bit of a ramble.” I find the story in your notes and keep the little details that make it yours.',price:18,turnaround:'2 days',deliverable:'One post or bio, up to 300 words, with one revision.',work:'words',languages:['English','Hindi'] },
  { id:'leo',name:'Leo K.',initials:'LK',role:'Photo editor',category:'photo',color:'blue',style:['Natural','Film-like'],line:'A little warmth. A lot of feeling.',bio:'I work with light, color, and texture. My edits keep the real moment intact, with a softer finish inspired by film photography.',price:22,turnaround:'2 days',deliverable:'One photo, color graded and retouched, with one revision.',work:'photo',languages:['English'] },
  { id:'ines',name:'Ines C.',initials:'IC',role:'Visual designer',category:'design',color:'pink',style:['Playful','Bold'],line:'Small designs with their own personality.',bio:'I love the little things: a memorable icon, an unexpected type pairing, a story worth saving. Bring a rough idea and a few references.',price:35,turnaround:'3 days',deliverable:'One story layout or icon refinement, with one revision.',work:'design',languages:['English','Spanish'] },
  { id:'sam',name:'Sam T.',initials:'ST',role:'Video & motion editor',category:'video',color:'green',style:['Cinematic','Minimal'],line:'The right cut changes everything.',bio:'I find the rhythm in short videos. A considered transition, a well-timed cut, and a licensed soundtrack can make a simple moment sing.',price:30,turnaround:'3 days',deliverable:'One edit of a supplied clip, up to 30 seconds, with one revision.',work:'video',languages:['English'] },
  { id:'jules',name:'Jules A.',initials:'JA',role:'Writer & editor',category:'writing',color:'pink',style:['Direct','Witty'],line:'Good stories don’t need big words.',bio:'For posts that sound like a conversation and bios that feel like a person. I turn your own experiences into clear, specific writing.',price:24,turnaround:'2 days',deliverable:'One post up to 400 words, with one revision.',work:'journal',languages:['English','French'] },
  { id:'noor',name:'Noor S.',initials:'NS',role:'Brand & type designer',category:'design',color:'yellow',style:['Editorial','Minimal'],line:'A clear idea, beautifully put together.',bio:'Typography, spacing, and thoughtful details. I help your existing idea find a visual direction that feels considered from the first glance.',price:40,turnaround:'3 days',deliverable:'One graphic or existing logo refinement, with one revision.',work:'type',languages:['English','Urdu'] },
];
export const findCreator = (id?: string) => creators.find(c => c.id === id);
export const categoryName = (id: string) => categories.find(c=>c.id===id)?.name ?? 'Creative task';
export type Attachment = {id:string;name:string;size:number;type:string};
export type Brief = {category:Category|'';title:string;description:string;vibe:string;creatorId:string;budget:string;attachments:Attachment[]};
export const emptyBrief: Brief = {category:'',title:'',description:'',vibe:'Warm & natural',creatorId:'',budget:'25',attachments:[]};
export type Project = Brief & {id:string;createdAt:string;status:'Draft'|'Ready'|'Archived';notes:{id:string;text:string;at:string}[];serverOrderId?:string};
export function estimate(brief: Brief) {return findCreator(brief.creatorId)?.price ?? Number(brief.budget);}
export function downloadText(name:string,text:string) {const url=URL.createObjectURL(new Blob([text],{type:'text/plain'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
