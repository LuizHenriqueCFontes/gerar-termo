import { useState } from "react";
import type { CreateEnterpriseRequestDTO } from "../../types/request/CreateEnterpriseRequestDTO";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { enterpriseService } from "../../service/enterpriseService";

export function useCreateEnterprise() {
    const queryClient = useQueryClient();

    const [enterpriseData, setEnterpriseData] = useState<CreateEnterpriseRequestDTO>({legalName: "", cnpj: "", address: "", cep: "", city: "", state: ""});

    const handleSetEnterpriseData = (field: keyof CreateEnterpriseRequestDTO, value: string) => (
        setEnterpriseData((prev) => ({
            ...prev,
            [field]: value
        }))
    );

    const createEnterprise = useMutation({
        mutationFn: enterpriseService.createEnterprise,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["pageListEnterprise"]
            })
        }
    });

    return  {
        enterpriseData,
        handleSetEnterpriseData,

        createEnterprise: createEnterprise.mutateAsync
    }
}