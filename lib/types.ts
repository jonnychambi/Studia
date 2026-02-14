export type ProgramType = 'curso' | 'bootcamp' | 'diplomado' | 'maestria';
export type ProgramModality = 'sincronico' | 'asincronico' | 'hibrido';
export type ProgramLevel = 'inicial' | 'intermedio' | 'avanzado';

export interface Docente {
  nombre: string;
  cargo: string;
  bio: string;
}

export interface Programa {
  id: string;
  slug: string;
  nombre: string;
  tipo: ProgramType;
  institucion_id: string;
  institucion_nombre: string;
  modalidad: ProgramModality;
  duracion_horas: number;
  duracion_meses?: number;
  precio: number;
  moneda: string;
  pais: string;
  nivel: ProgramLevel;
  rating?: number;
  destacado: boolean;
  patrocinado: boolean;
  descripcion: string;
  contenido: string[];
  docentes: Docente[];
  requisitos: string[];
  certificacion: string;
  url_oficial: string;
}

export interface Institucion {
  id: string;
  nombre: string;
  paises: string[];
  descripcion: string;
  sitio_web: string;
  logo_placeholder: string;
}
