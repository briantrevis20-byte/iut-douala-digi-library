export type UserRole = "etudiant" | "enseignant" | "bibliothecaire" | "admin";
export type DocumentStatus = "en_attente" | "publie" | "rejete";
export type AccessLevel = "public" | "libre" | "reserve";
export interface User { id: string; nom: string; email: string; role: UserRole }
export interface Category { id: string; nom: string; couleur: "cyan" | "or" | "gris" }
export interface Document { id: string; titre: string; auteur: string; categorie: Category; filiere: string; annee: number; motsCles: string[]; accessLevel: AccessLevel; status: DocumentStatus; fileUrl: string; taille: string; codeCours: string; description: string; submittedBy?: string; reason?: string }
export interface Stats { documents: number; utilisateurs: number; telechargements: number; enAttente: number; parMois: { mois: string; total: number }[]; parCategorie: { nom: string; total: number }[] }
export interface Paginated<T> { results: T[]; count: number; page: number; pageSize: number }
export interface DocumentFilters { search?: string; category?: string; year?: string; type?: string; access?: string; status?: DocumentStatus; authorId?: string; page?: number; pageSize?: number }
export interface AuthResponse { access: string; refresh: string; user: User }
export interface AppNotification { id: string; userId: string; documentId: string; titre: string; status: "publie" | "rejete"; reason?: string; createdAt: string; read: boolean }
