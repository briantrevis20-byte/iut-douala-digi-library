import { createContext, useContext, useState, type ReactNode } from "react";
import { useMutation } from "@tanstack/react-query";
import { dataSource } from "@/services/dataSource";
import type { User } from "@/types";
interface AuthContextValue{user:User|null;login:(email:string,password:string)=>Promise<User>;register:(nom:string,email:string,password:string)=>Promise<User>;logout:()=>void}
const AuthContext=createContext<AuthContextValue|undefined>(undefined);
function savedUser(){if(typeof window==="undefined")return null;try{return JSON.parse(sessionStorage.getItem("biblio-user")||"null") as User|null}catch{return null}}
export function AuthProvider({children}:{children:ReactNode}){const[user,setUser]=useState<User|null>(savedUser);const loginMutation=useMutation({mutationFn:({email,password}:{email:string,password:string})=>dataSource.login(email,password)});const registerMutation=useMutation({mutationFn:({nom,email,password}:{nom:string,email:string,password:string})=>dataSource.register(nom,email,password)});const persist=(result:{access:string;user:User})=>{setUser(result.user);sessionStorage.setItem("biblio-user",JSON.stringify(result.user));sessionStorage.setItem("biblio-token",result.access);return result.user};return <AuthContext.Provider value={{user,login:async(email,password)=>persist(await loginMutation.mutateAsync({email,password})),register:async(nom,email,password)=>persist(await registerMutation.mutateAsync({nom,email,password})),logout:()=>{setUser(null);sessionStorage.removeItem("biblio-user");sessionStorage.removeItem("biblio-token")}}}>{children}</AuthContext.Provider>}
export function useAuth(){const value=useContext(AuthContext);if(!value)throw new Error("AuthProvider manquant");return value}
