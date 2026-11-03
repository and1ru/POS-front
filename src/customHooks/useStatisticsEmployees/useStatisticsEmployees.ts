import { useGet } from "../useGet"

interface Employee {
    id:number;
    name:string;
    dataKey:string
}

interface ChartData {
    date: string;
    [key: string]: string | number;
}

interface Response {
    message:string
    success:boolean
    result: {
        keys: Employee[];
        chartData: ChartData[];
    };
}

export const useStatisticsEmployees = (time:string) => {
    const { data, error, loading } = useGet<Response>("statistics/employee", {time})
    return { data, error, loading }
}