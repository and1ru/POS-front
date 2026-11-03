import { useGet } from "../useGet"

export const useGetBranches = () => {
    const { data, error, loading } = useGet<Response>("statistics/products")
    return { data, error, loading }
}