import { useHistory } from "../../customHooks/useHistory/useHistory";
import { HistoryCard } from "../HistoryCard/HistoryCard";

export const HistoryDashboard = () => {
    const { data, error } = useHistory("today")
    if (error || !data) return <p>error</p>
    return (
        <section className="rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="flex flex-col gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                    <h2 className="text-lg font-bold text-gray-900">
                        Historial de ventas
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Consulta las ventas realizadas durante el día.
                    </p>
                </div>

                <span className="w-fit rounded-full bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700">
                    {data?.result.length} registros
                </span>
            </div>

            <div className="space-y-3 p-4 sm:p-6">
                {data?.result.length > 0 ? (
                    data?.result.map((sale) => (
                        <HistoryCard
                            key={sale.id}
                            id={sale.id}
                            total={sale.total_price}
                            date={sale.date}
                            quantity={sale.quantity}
                            products={sale.products}
                        />
                    ))
                ) : (
                    <div className="flex flex-col items-center justify-center py-14 text-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                className="h-7 w-7"
                            >
                                <rect x="3" y="4" width="18" height="17" rx="2" />
                                <path d="M16 2v4M8 2v4M3 10h18" />
                            </svg>
                        </div>

                        <h3 className="mt-4 text-base font-semibold text-gray-900">
                            No hay ventas todavía
                        </h3>

                        <p className="mt-1 max-w-sm text-sm text-gray-500">
                            Las ventas realizadas hoy aparecerán aquí.
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
};
