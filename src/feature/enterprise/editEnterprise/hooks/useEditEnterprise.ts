import { useMutation, useQueryClient } from "@tanstack/react-query";
import { enterpriseService } from "../../service/enterpriseService";
import type { EditEnterpriseMutationRequest } from "../../types/request/editEnterpriseMutationRequest";

export function useEditEnterprise() {
    const queryClient = useQueryClient();


    const editEnterprise = useMutation({
        mutationFn: (request: EditEnterpriseMutationRequest) => enterpriseService.editEnterprise(request.idEnterprise, request.playload),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["listEnterprise"]
            })
        }
    })

    return {
        editEnterprise: editEnterprise.mutateAsync
    }
}