import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          nombre_negocio: string;
          nombre_contacto: string | null;
          telefono: string | null;
          estado: 'activo' | 'suspendido' | 'prueba';
          fecha_creacion: string;
          fecha_vencimiento: string | null;
          notas: string | null;
        };
      };
      ingredientes: {
        Row: {
          id: number;
          user_id: string;
          nombre: string;
          stock: number;
          unidad: string;
          costo_unitario: number;
          punto_reorden: number | null;
          categoria: string | null;
        };
      };
      compras: {
        Row: {
          id: number;
          user_id: string;
          fecha: string;
          ingrediente: string;
          cantidad: number;
          precio_unitario: number;
          total: number;
          proveedor: string | null;
        };
      };
      productos: {
        Row: {
          id: number;
          user_id: string;
          nombre: string;
          descripcion: string | null;
          precio_venta: number;
          categoria: string | null;
          activo: boolean;
        };
      };
      recetas: {
        Row: {
          id: number;
          producto_id: number;
          ingrediente: string;
          cantidad: number;
        };
      };
      pedidos: {
        Row: {
          id: number;
          user_id: string;
          fecha: string;
          producto: string;
          cantidad: number;
          precio_unitario: number;
          total: number;
          tipo: 'venta' | 'regalo' | 'muestra';
          cliente: string | null;
          notas: string | null;
        };
      };
    };
  };
};
