export interface AuthUser {
  id: string;
  email: string;
  nom?: string;
  prenom?: string;
}

export interface AuthResponse {
  accessToken: string;
  user: AuthUser;
}

export interface Classe {
  _id: string;
  nomClasse: string;
}

/** `classeid` is populated with the class on read, or its id on write. */
export interface Etudiant {
  _id: string;
  nom: string;
  prenom: string;
  age: number;
  classeid: Classe | null;
}

export interface EtudiantInput {
  nom: string;
  prenom: string;
  age: number;
  classeid: string;
}

export interface ClasseInput {
  nomClasse: string;
}
