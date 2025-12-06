// src/types.ts (Actualizado)

// Solo necesitamos el campo de la API Key para la acción principal
export interface ApiKeyData {
    apiKey: string;
}
  
// Mantenemos el tipo Ave
export interface Ave {
    id: string;
    familia: string;
    nombreCientifico: string;
    ubicacion: string;
    descubridor: string;
    imageUrl: string;
    audioUrl?: string;
}