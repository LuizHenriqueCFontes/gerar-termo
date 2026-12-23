import { useNavigate } from "react-router-dom";
import type { DetailsEnterpriseResponseDTO } from "../../types/response/detailsEnterpriseResponseDTO";
import { handleEditEnterprise } from "../action/handleEditEnterprise";
import { useEditEnterprise } from "./useEditEnterprise";

export function useEditEnterpriseForm(
    enterprise: DetailsEnterpriseResponseDTO,
    idEnterprise: string
) {
    const navigate = useNavigate();
    const {
        enterpriseFormData,
        originalEnterpriseData,
        handleEditEnterprise: handleEditEnterpriseField,
        editEnterprise,
    } = useEditEnterprise(enterprise);

    async function submitEnterprise(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        const edited = await handleEditEnterprise(
            idEnterprise,
            originalEnterpriseData,
            enterpriseFormData,
            editEnterprise
        );

        if (edited) {
            navigate("/empresa/listar");
        }
    }

    function handleCancel() {
        navigate("/empresa/listar");
    }

    return {
        enterpriseFormData,
        handleEditEnterpriseField,
        submitEnterprise,
        handleCancel,
    };
}
