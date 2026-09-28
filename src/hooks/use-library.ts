import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { dataSource } from "@/services/dataSource";
import type { Document, DocumentFilters } from "@/types";
export const useDocuments=(filters:DocumentFilters={})=>useQuery({queryKey:["documents",filters],queryFn:()=>dataSource.documents(filters)});
export const useDocument=(id:string)=>useQuery({queryKey:["document",id],queryFn:()=>dataSource.document(id)});
export const useCategories=()=>useQuery({queryKey:["categories"],queryFn:dataSource.categories});
export const useStats=()=>useQuery({queryKey:["stats"],queryFn:dataSource.stats});
export const useUsers=()=>useQuery({queryKey:["users"],queryFn:dataSource.users});
export function useSubmitDocument(){const qc=useQueryClient();return useMutation({mutationFn:(document:Document)=>dataSource.submit(document),onSuccess:()=>qc.invalidateQueries({queryKey:["documents"]})})}
export function useValidateDocument(){const qc=useQueryClient();return useMutation({mutationFn:({id,status,reason}:{id:string;status:"publie"|"rejete";reason?:string})=>dataSource.validate(id,status,reason),onSuccess:()=>qc.invalidateQueries({queryKey:["documents"]})})}
