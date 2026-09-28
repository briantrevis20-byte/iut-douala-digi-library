import { apiFetch, ApiError } from "./api";
import { documents as seedDocuments } from "@/data/mock/documents";
import { categories } from "@/data/mock/categories";
import { stats } from "@/data/mock/stats";
import { users } from "@/data/mock/users";
import { notifications as seedNotifications } from "@/data/mock/notifications";
import type { AppNotification, AuthResponse, Document, DocumentFilters, Paginated, Stats, User } from "@/types";
let demoDocuments=[...seedDocuments]; let demoNotifications=[...seedNotifications]; let demoListener=()=>{};
export const onDemoMode=(fn:()=>void)=>{demoListener=fn};
const fallbackAllowed=(e:unknown)=>!(e instanceof ApiError) || e.status>=500;
async function withFallback<T>(live:()=>Promise<T>, fallback:()=>T){try{return await live()}catch(e){if(!fallbackAllowed(e))throw e; demoListener(); return fallback()}}
function filterDocuments(filters:DocumentFilters={}){ const search=filters.search?.toLocaleLowerCase("fr"); return demoDocuments.filter(d=>(!search||[d.titre,d.auteur,d.filiere,d.codeCours,...d.motsCles].join(" ").toLocaleLowerCase("fr").includes(search))&&(!filters.category||d.categorie.id===filters.category)&&(!filters.year||String(d.annee)===filters.year)&&(!filters.type||d.categorie.id===filters.type)&&(!filters.access||d.accessLevel===filters.access)&&(!filters.status||d.status===filters.status)&&(!filters.authorId||d.submittedBy===filters.authorId)); }
export const dataSource={
 documents: async(filters:DocumentFilters={}):Promise<Paginated<Document>>=>withFallback(()=>apiFetch(`/documents?${new URLSearchParams(Object.entries(filters).filter(([,v])=>v!==undefined).map(([k,v])=>[k,String(v)])).toString()}`),()=>{const all=filterDocuments(filters),page=filters.page||1,pageSize=filters.pageSize||12;return{results:all.slice((page-1)*pageSize,page*pageSize),count:all.length,page,pageSize}}),
 document: async(id:string)=>withFallback(()=>apiFetch<Document>(`/documents/${id}`),()=>demoDocuments.find(d=>d.id===id)),
 categories: async()=>withFallback(()=>apiFetch<typeof categories>("/categories"),()=>categories),
 stats: async()=>withFallback(()=>apiFetch<Stats>("/stats"),()=>stats),
 login: async(email:string,password:string):Promise<AuthResponse>=>withFallback(()=>apiFetch("/auth/login",{method:"POST",body:JSON.stringify({email,password})}),()=>{const user=users.find(u=>u.email===email) ?? {id:"u1",nom:"Ariane Martin",email:"etudiant@iut-douala.cm",role:"etudiant"}; return {access:"demo-token",refresh:"demo-refresh",user}}),
 register: async(nom:string,email:string,password:string):Promise<AuthResponse>=>withFallback(()=>apiFetch("/auth/register",{method:"POST",body:JSON.stringify({nom,email,password})}),()=>({access:"demo-token",refresh:"demo-refresh",user:{id:`demo-${Date.now()}`,nom,email,role:"etudiant"}})),
 submit: async(document:Document)=>withFallback(()=>apiFetch<Document>("/documents",{method:"POST",body:JSON.stringify(document)}),()=>{demoDocuments=[document,...demoDocuments];return document}),
 validate: async(id:string,status:"publie"|"rejete",reason?:string)=>withFallback(()=>apiFetch<Document>(`/documents/${id}/validate`,{method:"PATCH",body:JSON.stringify({status,reason})}),()=>{const current=demoDocuments.find(d=>d.id===id);if(!current)throw new Error("Document introuvable");const updated: Document=reason?{...current,status,reason}:{...current,status};demoDocuments=demoDocuments.map(d=>d.id===id?updated:d);if(current.submittedBy){const n:AppNotification={id:`n-${Date.now()}`,userId:current.submittedBy,documentId:id,titre:current.titre,status,createdAt:new Date().toISOString(),read:false,...(reason&&status==="rejete"?{reason}:{})};demoNotifications=[n,...demoNotifications]}return updated}),
 notifications: async(userId:string):Promise<AppNotification[]>=>withFallback(()=>apiFetch("/notifications"),()=>demoNotifications.filter(n=>n.userId===userId)),
 markNotificationsRead: async(userId:string)=>withFallback(()=>apiFetch<{ok:boolean}>("/notifications/read",{method:"POST"}),()=>{demoNotifications=demoNotifications.map(n=>n.userId===userId?{...n,read:true}:n);return{ok:true}}),
 users: async():Promise<User[]>=>withFallback(()=>apiFetch("/users"),()=>users),
};
