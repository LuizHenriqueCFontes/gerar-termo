import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { enterpriseService } from "../../service/enterpriseService";
import type { Pageable } from "../../../../shared/types/pageable";

export function useListEnterprise(pageable?: Pageable) {

    const queryClient = useQueryClient();

    const FIVE_MINUTES = 1000 * 60 * 5;

    const pageListEnterprise = useQuery({
        queryKey: ["pageListEnterprise", pageable],
        queryFn: () => enterpriseService.pageListEnterprise(pageable),
        staleTime: FIVE_MINUTES
    });

    const listEnterprise = useQuery({
        queryKey: ["listEnterprise"],
        queryFn: enterpriseService.listEnterprise
    });

    const deleteEnterprise = useMutation({
        mutationFn: enterpriseService.deteleteEnterprise,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["pageListEnterprise"]
            })
        }
    })

    return {
        pageListEnterprise: pageListEnterprise.data?.content ?? [],
        listEnterprise: listEnterprise.data ?? [],
        loadingEnterprise: pageListEnterprise.isPending,

        first: pageListEnterprise.data?.first,
        last: pageListEnterprise.data?.last,
        number: pageListEnterprise.data?.number,
        size: pageListEnterprise.data?.size,
        totalElements: pageListEnterprise.data?.totalElements ?? 0,
        totalPages: pageListEnterprise.data?.totalPages ?? 0,

        deleteEnterprise: deleteEnterprise.mutateAsync
    }


}