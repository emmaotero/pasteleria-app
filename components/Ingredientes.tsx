'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

interface Ingrediente {
  id: number;
  nombre: string;
  stock: number;
  unidad: string;
  costo_unitario: number;
  punto_reorden: number | null;
  categoria: string | null;
}

export default function Ingredientes({ userId }: { userId: string }) {
  const [ingredientes, setIngredientes] = useState<Ingrediente[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    nombre: '',
    stock: 0,
    unidad: 'gramos',
    costo_unitario: 0,
    punto_reorden: 100,
    categoria: '',
  });

  useEffect(() => {
    loadIngredientes();
  }, [userId]);

  const loadIngredientes = async () => {
    try {
      const { data, error } = await supabase
        .from('ingredientes')
        .select('*')
        .eq('user_id', userId)
        .order('nombre');

      if (error) throw error;
      setIngredientes(data || []);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingId) {
        // Actualizar
        const { error } = await supabase
          .from('ingredientes')
          .update(formData)
          .eq('id', editingId);

        if (error) throw error;
      } else {
        // Crear
        const { error } = await supabase
          .from('ingredientes')
          .insert([{ ...formData, user_id: userId }]);

        if (error) throw error;
      }

      resetForm();
      loadIngredientes();
    } catch (error: any) {
      alert('Error: ' + error.message);
    }
  };

  const handleEdit = (ingrediente: Ingrediente) => {
    setFormData({
      nombre: ingrediente.nombre,
      stock: ingrediente.stock,
      unidad: ingrediente.unidad,
      costo_unitario: ingrediente.costo_unitario,
      punto_reorden: ingrediente.punto_reorden || 100,
      categoria: ingrediente.categoria || '',
    });
    setEditingId(ingrediente.id);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('¿Eliminar este ingrediente?')) return;

    try {
      const { error } = await supabase.from('ingredientes').delete().eq('id', id);
      if (error) throw error;
      loadIngredientes();
    } catch (error: any) {
      alert('Error: ' + error.message);
    }
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      stock: 0,
      unidad: 'gramos',
      costo_unitario: 0,
      punto_reorden: 100,
      categoria: '',
    });
    setEditingId(null);
    setShowForm(false);
  };

  const getStockBadge = (stock: number, puntoReorden: number | null) => {
    if (stock < 0) {
      return <span className="stock-badge-danger">⚠️ FALTA: {stock}</span>;
    } else if (stock < (puntoReorden || 10)) {
      return <span className="stock-badge-warning">⚡ BAJO: {stock}</span>;
    } else {
      return <span className="stock-badge-ok">✓ {stock}</span>;
    }
  };

  if (loading) {
    return <div className="text-center py-12">Cargando...</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">🥚 Gestión de Ingredientes</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary"
        >
          {showForm ? 'Cancelar' : '+ Nuevo Ingrediente'}
        </button>
      </div>

      {/* Formulario */}
      {showForm && (
        <div className="card mb-6">
          <h3 className="text-lg font-semibold mb-4">
            {editingId ? 'Editar Ingrediente' : 'Nuevo Ingrediente'}
          </h3>
          <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre *
              </label>
              <input
                type="text"
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                required
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Stock Inicial *
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: parseFloat(e.target.value) })}
                required
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Unidad
              </label>
              <select
                value={formData.unidad}
                onChange={(e) => setFormData({ ...formData, unidad: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
              >
                <option>gramos</option>
                <option>kilogramos</option>
                <option>unidades</option>
                <option>litros</option>
                <option>mililitros</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Costo Unitario ($)
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.costo_unitario}
                onChange={(e) =>
                  setFormData({ ...formData, costo_unitario: parseFloat(e.target.value) })
                }
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Punto de Reorden
              </label>
              <input
                type="number"
                value={formData.punto_reorden}
                onChange={(e) =>
                  setFormData({ ...formData, punto_reorden: parseInt(e.target.value) })
                }
                className="w-full px-3 py-2 border rounded-lg"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Categoría
              </label>
              <input
                type="text"
                value={formData.categoria}
                onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg"
                placeholder="Ej: Lácteos, Harinas..."
              />
            </div>

            <div className="md:col-span-3 flex gap-2">
              <button type="submit" className="btn-primary">
                {editingId ? 'Actualizar' : 'Guardar'}
              </button>
              <button type="button" onClick={resetForm} className="btn-secondary">
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Lista de ingredientes */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Nombre
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Stock
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Unidad
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Costo
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Categoría
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {ingredientes.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                  No hay ingredientes. ¡Agregá el primero!
                </td>
              </tr>
            ) : (
              ingredientes.map((ing) => (
                <tr key={ing.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{ing.nombre}</td>
                  <td className="px-6 py-4">
                    {getStockBadge(ing.stock, ing.punto_reorden)}
                  </td>
                  <td className="px-6 py-4 text-gray-700">{ing.unidad}</td>
                  <td className="px-6 py-4 text-gray-700">
                    ${ing.costo_unitario?.toFixed(2) || '0.00'}
                  </td>
                  <td className="px-6 py-4 text-gray-700">
                    {ing.categoria || '-'}
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button
                      onClick={() => handleEdit(ing)}
                      className="text-blue-600 hover:text-blue-800 font-medium"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(ing.id)}
                      className="text-red-600 hover:text-red-800 font-medium"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
