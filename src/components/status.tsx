import type { AccessLevel, DocumentStatus } from "@/types";
export function StatusBadge({status}:{status:DocumentStatus}){const label={en_attente:"En attente",publie:"Publié",rejete:"Rejeté"}[status];return <span className={`badge ${status}`}>{label}</span>}
export function AccessBadge({level}:{level:AccessLevel}){return <span className="badge access">{{public:"Accès public",libre:"Téléchargement autorisé",reserve:"Accès réservé"}[level]}</span>}
export function LoadingGrid(){return <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{Array.from({length:6}).map((_,i)=><div key={i} className="h-52 animate-pulse rounded-[6px] border border-border bg-card"/>)}</div>}
export function EmptyState({message}:{message:string}){return <div className="empty-state">{message}</div>}
export function ErrorState({message}:{message:string}){return <div className="error-state" role="alert">{message}</div>}
