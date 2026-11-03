import { useGet } from "../useGet"

interface Result {
    date: string;
    total: number
}

interface Response {
    message: string
    success: boolean
    result: Result[]
}

export const useStatisticsCompany = (time: string) => {
    const { data, error, loading } = useGet<Response>("statistics/company", { time })
    return { data, error, loading }
}