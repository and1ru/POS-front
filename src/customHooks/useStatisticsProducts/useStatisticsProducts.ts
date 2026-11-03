import { useGet } from "../useGet"

interface ChartData {
    date: string;
    [key: string]: string | number;
}

interface Response {
    message:string
    success:boolean
    result: {
        keys: string[];
        chartData: ChartData[];
    };
}

export const useStatisticsProducts = (time:string, name?:string) => {
    const { data, error, loading } = useGet<Response>("statistics/products", {time, name})
    return { data, error, loading }
}