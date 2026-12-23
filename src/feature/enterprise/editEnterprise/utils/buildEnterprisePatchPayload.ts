import type { EditEnterpriseRequestDTO } from "../../types/request/editEnterpriseRequestDTO";

export function buildEnterprisePatchPayload(
    originalEnterpriseData: EditEnterpriseRequestDTO,
    enterpriseFormData: EditEnterpriseRequestDTO
): Partial<EditEnterpriseRequestDTO> {
    const payload: Partial<EditEnterpriseRequestDTO> = {};

    const fields = Object.keys(originalEnterpriseData) as Array<keyof EditEnterpriseRequestDTO>;

    fields.forEach((field) => {
        if (originalEnterpriseData[field] !== enterpriseFormData[field]) {
            payload[field] = enterpriseFormData[field];
        }
    });

    return payload;
}
