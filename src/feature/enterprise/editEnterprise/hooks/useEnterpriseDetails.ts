import { useQuery } from "@tanstack/react-query";
import { enterpriseService } from "../../service/enterpriseService";

export function useEnterpriseDetails(idEnterprise: string) {
    return useQuery({
        queryKey: ["enterpriseDetails", idEnterprise],
        queryFn: () => enterpriseService.enterpriseDetails(idEnterprise),
        enabled: Boolean(idEnterprise),
    });
}
