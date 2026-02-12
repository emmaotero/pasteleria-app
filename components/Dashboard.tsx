'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import Ingredientes from './Ingredientes';
import Compras from './Compras';
import Productos from './Productos';
import Pedidos from './Pedidos';
import Reportes from './Reportes';

interface DashboardProps {
  user: any;
}

export default function Dashboard({ user }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('inicio');
  const [userProfile, setUserProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUserProfile();
  }, [user]);

  const loadUserProfile = async () => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error) throw error;
      setUserProfile(data);
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando perfil...</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'inicio', label: '🏠 Inicio', icon: '🏠' },
    { id: 'ingredientes', label: '🥚 Ingredientes', icon: '🥚' },
    { id: 'compras', label: '🛒 Compras', icon: '🛒' },
    { id: 'productos', label: '🍰 Productos', icon: '🍰' },
    { id: 'pedidos', label: '📦 Pedidos', icon: '📦' },
    { id: 'reportes', label: '📊 Reportes', icon: '📊' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-orange-50 to-yellow-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <span className="text-3xl">🍰</span>
                {userProfile?.nombre_negocio || 'Mi Pastelería'}
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                {user.email}
              </p>
            </div>

            <div className="flex items-center gap-4">
              {/* Estado de cuenta */}
              <div className="text-right">
                <div className="flex items-center gap-2">
                  {userProfile?.estado === 'activo' && (
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                      ✓ Cuenta Activa
                    </span>
                  )}
                  {userProfile?.estado === 'prueba' && (
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                      ⚡ Período de Prueba
                    </span>
                  )}
                </div>
                {userProfile?.fecha_vencimiento && (
                  <p className="text-xs text-gray-500 mt-1">
                    Vence: {new Date(userProfile.fecha_vencimiento).toLocaleDateString('es-AR')}
                  </p>
                )}
              </div>

              <button
                onClick={handleLogout}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium transition-all"
              >
                Salir
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-6 font-medium text-sm whitespace-nowrap border-b-2 transition-all ${
                  activeTab === tab.id
                    ? 'border-primary text-primary bg-pink-50'
                    : 'border-transparent text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="container mx-auto px-4 py-8">
        {activeTab === 'inicio' && <InicioTab userProfile={userProfile} userId={user.id} />}
        {activeTab === 'ingredientes' && <Ingredientes userId={user.id} />}
        {activeTab === 'compras' && <Compras userId={user.id} />}
        {activeTab === 'productos' && <Productos userId={user.id} />}
        {activeTab === 'pedidos' && <Pedidos userId={user.id} />}
        {activeTab === 'reportes' && <Reportes userId={user.id} />}
      </main>
    </div>
  );
}

// Componente de la pestaña de Inicio
function InicioTab({ userProfile, userId }: { userProfile: any; userId: string }) {
  const [stats, setStats] = useState({
    totalIngredientes: 0,
    ingredientesBajos: 0,
    pedidosHoy: 0,
    ventasHoy: 0,
  });

  useEffect(() => {
    loadStats();
  }, [userId]);

  const loadStats = async () => {
    try {
      // Total ingredientes
      const { data: ingredientes } = await supabase
        .from('ingredientes')
        .select('*')
        .eq('user_id', userId);

      // Ingredientes con stock bajo
      const ingredientesBajos = ingredientes?.filter((i) => i.stock < (i.punto_reorden || 10)) || [];

      // Pedidos de hoy
      const hoy = new Date().toISOString().split('T')[0];
      const { data: pedidos } = await supabase
        .from('pedidos')
        .select('*')
        .eq('user_id', userId)
        .gte('fecha', hoy);

      const ventasHoy = pedidos?.filter((p) => p.tipo === 'venta').reduce((sum, p) => sum + (p.total || 0), 0) || 0;

      setStats({
        totalIngredientes: ingredientes?.length || 0,
        ingredientesBajos: ingredientesBajos.length,
        pedidosHoy: pedidos?.length || 0,
        ventasHoy,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        ¡Bienvenido/a! 👋
      </h2>

      {/* Métricas rápidas */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Ingredientes</p>
              <p className="text-3xl font-bold text-gray-800 mt-2">{stats.totalIngredientes}</p>
            </div>
            <div className="text-4xl">🥚</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-orange-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Stock Bajo</p>
              <p className="text-3xl font-bold text-orange-600 mt-2">{stats.ingredientesBajos}</p>
            </div>
            <div className="text-4xl">⚠️</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Pedidos Hoy</p>
              <p className="text-3xl font-bold text-green-600 mt-2">{stats.pedidosHoy}</p>
            </div>
            <div className="text-4xl">📦</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-primary">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Ventas Hoy</p>
              <p className="text-3xl font-bold text-primary mt-2">${stats.ventasHoy.toLocaleString()}</p>
            </div>
            <div className="text-4xl">💰</div>
          </div>
        </div>
      </div>

      {/* Guía rápida */}
      <div className="bg-white rounded-xl shadow-md p-8">
        <h3 className="text-xl font-bold text-gray-800 mb-4">🚀 Guía Rápida</h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="border-l-4 border-blue-500 pl-4">
            <h4 className="font-semibold text-gray-800 mb-2">1. Configurá tus Ingredientes</h4>
            <p className="text-gray-600 text-sm">
              Agregá todos los ingredientes que usás con su stock inicial y punto de reorden.
            </p>
          </div>

          <div className="border-l-4 border-orange-500 pl-4">
            <h4 className="font-semibold text-gray-800 mb-2">2. Registrá tus Compras</h4>
            <p className="text-gray-600 text-sm">
              Cada vez que comprás ingredientes, registralo para actualizar el stock automáticamente.
            </p>
          </div>

          <div className="border-l-4 border-purple-500 pl-4">
            <h4 className="font-semibold text-gray-800 mb-2">3. Creá tus Productos</h4>
            <p className="text-gray-600 text-sm">
              Define tus productos con sus recetas (ingredientes necesarios) y precios de venta.
            </p>
          </div>

          <div className="border-l-4 border-green-500 pl-4">
            <h4 className="font-semibold text-gray-800 mb-2">4. Gestioná Pedidos</h4>
            <p className="text-gray-600 text-sm">
              Registrá ventas, regalos y muestras. El stock se descuenta automáticamente.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
