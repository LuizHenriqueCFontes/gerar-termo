import { useQuery } from "@tanstack/react-query";
import { enterpriseService } from "../../service/enterpriseService";

export function useListEnterprise() {

    const FIVE_MINUTES = 1000 * 60 * 5;

    const listEnterprise = useQuery({
        queryKey: ["listEnterprise"],
        queryFn: () => enterpriseService.listEnterprise(),
        staleTime: FIVE_MINUTES
    })

    return {
        listEnterprise: listEnterprise.data ?? []
    }


}