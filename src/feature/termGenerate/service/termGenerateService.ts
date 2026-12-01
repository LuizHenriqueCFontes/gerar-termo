import { api } from "../../../service/api";
import type { EquipmentRequestDTO } from "../types/equipmentRequestDTO";

const BASE_ENDPOINT = "/terms";

export const termGenerateService = {
    generateTerm: async (request: EquipmentRequestDTO): Promise<Blob> => {

        const endpoint = `${BASE_ENDPOINT}/generate`;

        const { data } = await api.post<Promise<Blob>>(endpoint, request);

        return data;
    }
}