import { confirmAction } from "../../../../utils/confirmAction";
import { executeWithToast } from "../../../../utils/toast";
import type { EditEnterpriseMutationRequest } from "../../types/request/editEnterpriseMutationRequest";
import type { EditEnterpriseRequestDTO } from "../../types/request/editEnterpriseRequestDTO";
import type { EditEnterpriseResponseDTO } from "../../types/response/editEnterpriseResponseDTO";
import { buildEnterprisePatchPayload } from "../utils/buildEnterprisePatchPayload";

type EditEnterprise = (
    request: EditEnterpriseMutationRequest
) => Promise<EditEnterpriseResponseDTO>;

export async function handleEditEnterprise(
    idEnterprise: string,
    originalEnterpriseData: EditEnterpriseRequestDTO,
    enterpriseFormData: EditEnterpriseRequestDTO,
    editEnterprise: EditEnterprise
): Promise<boolean> {
    const payload = buildEnterprisePatchPayload(
        originalEnterpriseData,
        enterpriseFormData
    );

    if (Object.keys(payload).length === 0) {
        return false;
    }

    const confirmed = await confirmAction(
        "Confirmar edição",
        "Deseja salvar as alterações realizadas nesta empresa?"
    );

    if (!confirmed) {
        return false;
    }

    await executeWithToast<EditEnterpriseResponseDTO>(
        () => editEnterprise({
            idEnterprise,
            playload: payload,
        }),
        "Editando empresa...",
        "Empresa editada com sucesso!"
    );

    return true;
}
