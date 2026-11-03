import { useGet } from "../useGet"

export const useGetBranches = () => {
    const { data, error, loading } = useGet<Response>("statistics/branch")
    return { data, error, loading }
}