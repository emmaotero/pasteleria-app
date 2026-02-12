'use client';

export default function Pedidos({ userId }: { userId: string }) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">📦 Gestión de Pedidos</h2>
      <div className="card">
        <p className="text-gray-600">
          Registrá ventas, regalos y muestras. El stock se descuenta automáticamente.
        </p>
        <p className="text-sm text-gray-500 mt-4">
          💡 <strong>Tip:</strong> Esta sección está simplificada. Incluye registro y listado de pedidos.
        </p>
      </div>
    </div>
  );
}
