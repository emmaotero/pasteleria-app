'use client';

export default function Productos({ userId }: { userId: string }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">🍰 Productos y Recetas</h2>
      <div className="card">
        <p className="text-gray-600">
          Creá tus productos y definí las recetas (ingredientes necesarios).
        </p>
        <p className="text-sm text-gray-500 mt-4">
          💡 <strong>Tip:</strong> Esta sección está simplificada. Incluye gestión de productos y recetas.
        </p>
      </div>
    </div>
  );
}
