import { useAuthContext } from "../../context/authContext/authContext";

export const GreetingDashboard = () => {
  const { authContext: { name, role } } = useAuthContext()

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-blue-600">
            Panel de {role}
          </p>

          <h1 className="mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            ¡Hola, {name}!
          </h1>

          <p className="mt-2 text-sm text-gray-500 sm:text-base">
            Aquí tienes el resumen de tu jornada de hoy.
          </p>
        </div>
      </div>
    </section>
  );
};
