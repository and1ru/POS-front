import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { colors } from "../../helper/colors";
import { useStatisticsCompany } from "../../customHooks/useStatisticsCompany/useStatisticsCompany";

interface Props {
    time: string;
}

export const StatisticsCompany = ({ time }: Props) => {
    const { data, error } = useStatisticsCompany(time)
    if (error || !data) {
        return <p>error</p>
    }

    return (
        <section className="h-90 w-full rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.result}>
                    <CartesianGrid
                        strokeDasharray="5 5"
                        stroke="#48e"
                        vertical={false}
                    />

                    <XAxis dataKey="date" />
                    <YAxis />

                    <Bar 
                        dataKey="total" 
                        name="Total" 
                        radius={[4, 4, 0, 0]}
                        fill={colors[0]}
                    >
                        {data.result.map((row) => (
                            <Cell key={row.date}  />
                        ))}
                    </Bar>

                    <Tooltip />
                </BarChart>
            </ResponsiveContainer>
        </section>
    );
};
