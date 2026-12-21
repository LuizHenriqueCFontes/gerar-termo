import { useQuery } from "@tanstack/react-query";
import { enterpriseService } from "../../service/enterpriseService";
import type { Pageable } from "../../../../shared/types/pageable";

export function useListEnterprise(pageable?: Pageable) {

    const FIVE_MINUTES = 1000 * 60 * 5;

    const listEnterprise = useQuery({
        queryKey: ["listEnterprise", pageable],
        queryFn: () => enterpriseService.pageListEnterprise(pageable),
        staleTime: FIVE_MINUTES
    })

    return {
        listEnterprise: listEnterprise.data?.content ?? [],
        loadingEnterprise: listEnterprise.isPending,

        first: listEnterprise.data?.first,
        last: listEnterprise.data?.last,
        number: listEnterprise.data?.number,
        size: listEnterprise.data?.size,
        totalElements: listEnterprise.data?.totalElements ?? 0,
        totalPages: listEnterprise.data?.totalPages ?? 0
    }


}