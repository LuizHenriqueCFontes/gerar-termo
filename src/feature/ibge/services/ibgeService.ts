import type { IbgeCity, IbgeState } from "../types/ibgeTypes";
import { ibgeApi } from "./ibgeApi";

const BASE_ENDPOINT = "/estados";

export const ibgeService = {

    getStates: async (): Promise<IbgeState[]> => {

        const endpoint = `${BASE_ENDPOINT}`;

        const { data } = await ibgeApi.get<IbgeState[]>(endpoint, {
            params: {
                orderBy: "nome"
            }
        });

        return data;
        
    },

    getCities: async (stateId: number): Promise<IbgeCity[]> => {
        const endpoint = `${BASE_ENDPOINT}/${stateId}/municipios`;

        const { data } = await ibgeApi.get<IbgeCity[]>(endpoint, {
            params: {
                orderBy: "nome"
            }
        })

        return data;
    }
}