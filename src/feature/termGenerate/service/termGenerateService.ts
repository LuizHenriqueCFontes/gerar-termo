import { api } from "../../../service/api";
import type { GenerateTermRequestDTO } from "../types/generateTermRequestDTO";

const BASE_ENDPOINT = "/terms";

export const termGenerateService = {
    generateTerm: async (request: GenerateTermRequestDTO): Promise<Blob> => {

        const endpoint = `${BASE_ENDPOINT}/generate`;

        const { data } = await api.post<Promise<Blob>>(endpoint, request, {
            responseType: "blob"
        });

        return data;
    }
}