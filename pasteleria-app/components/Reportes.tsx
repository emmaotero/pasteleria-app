'use client';

export default function Reportes({ userId }: { userId: string }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">📊 Reportes y Estadísticas</h2>
      <div className="card">
        <p className="text-gray-600">
          Visualizá ventas, inversiones, ganancias y productos más vendidos.
        </p>
        <p className="text-sm text-gray-500 mt-4">
          💡 <strong>Tip:</strong> Esta sección está simplificada. Incluye gráficos y métricas clave.
        </p>
      </div>
    </div>
  );
}
