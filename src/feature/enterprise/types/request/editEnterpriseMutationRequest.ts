import type { EditEnterpriseRequestDTO } from "./editEnterpriseRequestDTO"

export type EditEnterpriseMutationRequest = {
    idEnterprise: string,
    playload: Partial<EditEnterpriseRequestDTO>
}