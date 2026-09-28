import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { onDemoMode } from "@/services/dataSource";
const DemoContext=createContext({isDemoMode:false,markDemo:()=>{}});
export function DataProvider({children}:{children:ReactNode}){const[isDemoMode,setDemo]=useState(false);useEffect(()=>onDemoMode(()=>setDemo(true)),[]);return <DemoContext.Provider value={{isDemoMode,markDemo:()=>setDemo(true)}}>{children}</DemoContext.Provider>}
export const useDemoMode=()=>useContext(DemoContext);
