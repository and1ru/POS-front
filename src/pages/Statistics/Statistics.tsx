import { useState } from "react";
import { FilterDate } from "../../components/FilterDate/FilterDate";
import { FilterEntity } from "../../components/FilterEntity/FilterEntity";
import { StatisticsEmployeeBar } from "../../components/statisticsEmployee/statisticsEmployee";
import { StatisticsBranches } from "../../components/StatisticsBranches/StatisticsBranches";
import { StatisticsProducts } from "../../components/StatisticsProducts/StatisticsProducts";
import { StatisticsCompany } from "../../components/StatisticsCompany/StatisticsCompany";

export const Statistics = () => {
  const [time, setTime] = useState("all")
  const [entity, setEntity] = useState("all")
  const [name, setName] = useState("")

  const handleName = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setName(value)
  }

  return (
    <main className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Estadísticas
      </h1>
      <section className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm mb-8">
        <h2 className="text-lg font-semibold text-gray-700 mb-6">
          Filtros
        </h2>
        <form className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {entity !== "all" &&
            <input
              onChange={handleName}
              type="text"
              placeholder="Buscar..."
              className="border border-gray-300 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
            />
          }

          <FilterEntity
            entity={entity}
            onChange={setEntity}
          />
          <FilterDate
            date={time}
            onChange={setTime}
          />
        </form>
      </section>
      <section>
        {
          entity === "products" ?
            <StatisticsProducts
              name={name}
              time={time}
            /> : null
        }

        {
          entity === "employees" ?
            <StatisticsEmployeeBar
              time={time}
              name={name}
            /> : null
        }
        {
          entity === "branches" ?
            <StatisticsBranches
              name={name}
              time={time}
            /> : null
        }
        {
          entity === "company" ?
            <StatisticsCompany
              time={time}
            /> : null
        }
      </section>
    </main>
  );
};