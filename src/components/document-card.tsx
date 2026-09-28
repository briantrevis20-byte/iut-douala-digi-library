import { Link } from "@tanstack/react-router";
import { CalendarDays, Download, FileText } from "lucide-react";
import type { Document } from "@/types";
import { Button } from "./ui/button";
export function DocumentCard({document}:{document:Document}){return <article className="document-card"><span className={`category ${document.categorie.couleur}`}>{document.categorie.nom}</span><h2>{document.titre}</h2><p className="text-sm">{document.auteur}</p><div className="mt-auto space-y-1 text-sm text-muted-foreground"><p className="flex items-center gap-2"><FileText size={16}/>{document.taille}</p><p className="flex items-center gap-2"><CalendarDays size={16}/>{document.annee}–{document.annee+1}</p></div><div className="mt-3 grid grid-cols-2 gap-2"><Link to="/documents/$documentId" params={{documentId:document.id}} className="btn-primary">Consulter</Link><Button variant="outline"><Download size={16}/>Télécharger</Button></div></article>}
