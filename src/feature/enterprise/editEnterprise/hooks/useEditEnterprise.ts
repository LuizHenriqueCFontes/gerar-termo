import { useMutation, useQueryClient } from "@tanstack/react-query";
import { enterpriseService } from "../../service/enterpriseService";
import type { EditEnterpriseMutationRequest } from "../../types/request/editEnterpriseMutationRequest";
import type { DetailsEnterpriseResponseDTO } from "../../types/response/detailsEnterpriseResponseDTO";
import { useState } from "react";
import type { EditEnterpriseRequestDTO } from "../../types/request/editEnterpriseRequestDTO";

export function useEditEnterprise(enterprise: DetailsEnterpriseResponseDTO) {
    const queryClient = useQueryClient();

    const createEnterpriseData = (): EditEnterpriseRequestDTO => ({
        legalName: enterprise.legalName,
        cnpj: enterprise.cnpj,
        address: enterprise.address,
        cep: enterprise.cep,
        city: enterprise.city,
            state: enterprise.state
    });

    const [originalEnterpriseData] = useState<EditEnterpriseRequestDTO>(createEnterpriseData);
    const [enterpriseFormData, setEnterpriseFormData] = useState<EditEnterpriseRequestDTO>(createEnterpriseData);

    const handleEditEnterprise = (field: keyof EditEnterpriseRequestDTO, value: string) => (
        setEnterpriseFormData((prev) => ({
            ...prev,
            [field]: value
        }))
    )


    const editEnterprise = useMutation({
        mutationFn: (request: EditEnterpriseMutationRequest) => enterpriseService.editEnterprise(request.idEnterprise, request.playload),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["pageListEnterprise"]
            });

            queryClient.invalidateQueries({
                queryKey: ["enterpriseDetails"]
            });
        }
    })

    return {
        enterpriseFormData,
        originalEnterpriseData,
        handleEditEnterprise,
        editEnterprise: editEnterprise.mutateAsync
    }
}