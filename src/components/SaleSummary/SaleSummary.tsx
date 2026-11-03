import { useHistory } from "../../customHooks/useHistory/useHistory";

export const SaleSummary = () => {
    const { data, error } = useHistory("today")
    if (error || !data) return <p>error</p>
    return (
        <section className="my-10">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Number of sales */}
                <article className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500">
                                Ventas de hoy
                            </p>

                            <p className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
                                {data.result.length}
                            </p>

                            <p className="mt-2 text-sm text-gray-500">
                                Transacciones realizadas
                            </p>
                        </div>

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                className="h-6 w-6"
                            >
                                <path d="M6 2h12l2 5H4l2-5Z" />
                                <path d="M4 7v13h16V7" />
                                <path d="M9 11h6" />
                                <path d="M9 15h6" />
                            </svg>
                        </div>
                    </div>
                </article>

                {/* Total revenue */}
                <article className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <p className="text-sm font-medium text-gray-500">
                                Total vendido hoy
                            </p>

                            <p className="mt-3 break-words text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                                {data.result.reduce((total, sale) => total + sale.total_price, 0)}
                            </p>

                            <p className="mt-2 text-sm text-gray-500">
                                Ingresos de la jornada
                            </p>
                        </div>

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                className="h-6 w-6"
                            >
                                <rect x="2" y="6" width="20" height="13" rx="2" />
                                <path d="M2 10h20" />
                                <path d="M6 15h4" />
                            </svg>
                        </div>
                    </div>
                </article>
            </div>
        </section>
    );
};
