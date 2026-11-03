import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useStatisticsBranches } from "../../customHooks/useStatisticsBranches/useStatisticsBranches";
import { colors } from "../../helper/colors";

interface Props {
    time:string;
    name:string
}

export const StatisticsBranches = ({time, name}:Props) => {
    const { data, error } = useStatisticsBranches(time, name)
    if (error || !data) {
        return <p>error</p>
    }

    const { chartData, keys } = data.result

  return (
    <section className="h-90 w-full rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                        <CartesianGrid 
                            strokeDasharray="5 5"
                            stroke="#48e"
                            vertical={false}
                        />
    
                        <XAxis dataKey="date" />
                        <YAxis />
    
                        { keys.map((key:string, index) => (
                            <Bar 
                                key={key}
                                name={key} 
                                dataKey={(row) => row[key]}
                                radius={[4,4,0,0]}
                                fill={colors[index]}
                            />
                        ))}
    
                        <Tooltip />
                        <Legend />
                    </BarChart>
                </ResponsiveContainer>
            </section>
  );
};
