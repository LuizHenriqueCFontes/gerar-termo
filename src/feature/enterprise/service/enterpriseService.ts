import { api } from "../../../service/api";
import type { Pageable } from "../../../shared/types/pageable";
import type { PageResponse } from "../../../shared/types/pageResponse";
import type { CreateEnterpriseRequestDTO } from "../types/request/CreateEnterpriseRequestDTO";
import type { EditEnterpriseRequestDTO } from "../types/request/editEnterpriseRequestDTO";
import type { CreateEnterpriseResponseDTO } from "../types/response/createEnterpriseResponseDTO";
import type { DetailsEnterpriseResponseDTO } from "../types/response/detailsEnterpriseResponseDTO";
import type { EditEnterpriseResponseDTO } from "../types/response/editEnterpriseResponseDTO";
import type { ListEnterpriseResponseDTO } from "../types/response/listEnterpriseResponseDTO";
import type { PageListEnterpriseResponseDTO } from "../types/response/pageListEnterpriseResponseDTO";

const BASE_ENDPOINT = "/enterprise";

export const enterpriseService = {
    createEnterprise: async(request: CreateEnterpriseRequestDTO): Promise<CreateEnterpriseResponseDTO> => {

        const endpoint = `${BASE_ENDPOINT}`;

        const { data } = await api.post<CreateEnterpriseResponseDTO>(endpoint, request);

        return data;
    },

    listEnterprise: async (): Promise<ListEnterpriseResponseDTO[]> => {
        const endpoint = `${BASE_ENDPOINT}/list`;

        const { data } = await api.get<ListEnterpriseResponseDTO[]>(endpoint);

        return data;
    },

    enterpriseDetails: async (idEnterprise: string): Promise<DetailsEnterpriseResponseDTO> => {
        const endpoint = `${BASE_ENDPOINT}/${idEnterprise}`;

        const { data } = await api.get<DetailsEnterpriseResponseDTO>(endpoint);

        return data;
    },

    pageListEnterprise: async (pageable?: Pageable): Promise<PageResponse<PageListEnterpriseResponseDTO>> => {
      const endpoint = `${BASE_ENDPOINT}/page`;

      const { data } = await api.get<PageResponse<PageListEnterpriseResponseDTO>>(endpoint, {
        params: {
            page: pageable?.page,
            size: pageable?.size
        }
      })

      return data;
        
    },

    editEnterprise: async (idEnterprise: string, request: Partial<EditEnterpriseRequestDTO>): Promise<EditEnterpriseResponseDTO> => {
    
        const endpoint = `${BASE_ENDPOINT}/${idEnterprise}`;

        const { data } =  await api.patch<EditEnterpriseResponseDTO>(endpoint, request);

        return data;
    },

    deteleteEnterprise: async (idEnterprise: string): Promise<void> => {
        const endpoint = `${BASE_ENDPOINT}/${idEnterprise}`;

        api.delete<void>(endpoint);
    }


}