export type ProgramType = 'Curso' | 'Bootcamp' | 'Diplomado' | 'Maestría';
export type Modality = 'Síncrono' | 'Asíncrono' | 'Híbrido';

export interface Teacher {
  name: string;
  role: string;
  bio: string;
}

export interface Program {
  id: string;
  slug: string;
  name: string;
  institution: string;
  type: ProgramType;
  modality: Modality;
  hours: number;
  durationMonths?: number;
  price: number;
  currency: string;
  country: string;
  teacher: Teacher;
  tags: string[];
  description: string;
  content: string[];
}

export interface SearchFilters {
  query: string;
  type: string;
  modality: string;
  minPrice: number;
  maxPrice: number;
  maxHours: number;
}

export interface EventPayload {
  session_id: string;
  event_name: 'search_performed' | 'view_program_clicked' | 'lead_submitted';
  timestamp: number;
  metadata: Record<string, unknown>;
}

export interface LeadInput {
  name: string;
  email: string;
  phone?: string;
  country: string;
  interest: string;
  consent: boolean;
  programId: string;
}
