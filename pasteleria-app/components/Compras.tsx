'use client';

export default function Compras({ userId }: { userId: string }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">🛒 Gestión de Compras</h2>
      <div className="card">
        <p className="text-gray-600">
          Aquí podrás registrar compras de ingredientes. El stock se actualiza automáticamente.
        </p>
        <p className="text-sm text-gray-500 mt-4">
          💡 <strong>Tip:</strong> Esta sección está simplificada. Podés expandirla siguiendo el patrón de Ingredientes.
        </p>
      </div>
    </div>
  );
}
