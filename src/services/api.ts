const BASE_URL = import.meta.env["VITE_API_URL"];
export class ApiError extends Error { constructor(public status:number, message:string){ super(message); } }
export async function apiFetch<T>(path:string, options:RequestInit = {}):Promise<T>{
 if(!BASE_URL) throw new TypeError("Backend indisponible");
 const controller=new AbortController(); const timer=setTimeout(()=>controller.abort(),5000);
 const token=typeof window!=="undefined" ? sessionStorage.getItem("biblio-token") : null;
 try { const response=await fetch(`${BASE_URL}${path}`,{...options,signal:controller.signal,headers:{...(options.body instanceof FormData?{}:{"Content-Type":"application/json"}),...(token?{Authorization:`Bearer ${token}`}:{ }),...options.headers}}); if(!response.ok) throw new ApiError(response.status,`Le serveur a répondu avec le code ${response.status}.`); return await response.json() as T; }
 finally { clearTimeout(timer); }
}
