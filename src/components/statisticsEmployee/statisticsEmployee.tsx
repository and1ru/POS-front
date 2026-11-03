import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useStatisticsEmployees } from "../../customHooks/useStatisticsEmployees/useStatisticsEmployees";
import {
    AXIS_TICK,
    ChartCard,
    ChartStatus,
    ChartTooltip,
    COLORS,
    formatCompact,
    GRID_STROKE,
    legendProps,
} from "../../helper/chartTheme";

interface Props {
    time: string;
}

const TITLE = "Comparativo por empleado";
const SUBTITLE = "Total de cada empleado en cada fecha";

export const StatisticsEmployeeBar = ({ time }: Props) => {
    const { data, error } = useStatisticsEmployees(time);

    if (error || !data) {
        return (
            <ChartCard title={TITLE} subtitle={SUBTITLE}>
                <ChartStatus kind={error ? "error" : "loading"} />
            </ChartCard>
        );
    }

    const { chartData, keys } = data.result;

    if (chartData.length === 0) {
        return (
            <ChartCard title={TITLE} subtitle={SUBTITLE}>
                <ChartStatus kind="empty" />
            </ChartCard>
        );
    }

    return (
        <ChartCard title={TITLE} subtitle={SUBTITLE}>
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    data={chartData}
                    margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
                    barGap={4}
                    barCategoryGap="25%"
                >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={GRID_STROKE} />

                    <XAxis dataKey="date" tick={AXIS_TICK} axisLine={false} tickLine={false} tickMargin={8} />
                    <YAxis
                        tick={AXIS_TICK}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={formatCompact}
                        width={52}
                    />

                    <Tooltip content={<ChartTooltip />} cursor={{ fill: "#f1f5f9" }} />
                    <Legend {...legendProps} />

                    {keys.map((emp, i) => (
                        <Bar
                            key={emp.dataKey}
                            dataKey={emp.dataKey}
                            name={emp.name}
                            fill={COLORS[i % COLORS.length]}
                            radius={[6, 6, 0, 0]}
                            maxBarSize={40}
                        />
                    ))}
                </BarChart>
            </ResponsiveContainer>
        </ChartCard>
    );
};
