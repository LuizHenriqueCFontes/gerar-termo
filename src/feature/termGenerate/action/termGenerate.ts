import { executeWithToast } from "../../../utils/toast";
import type { EmployeRequestDTO } from "../types/employeRequestDTO";
import type { EquipmentRequestDTO } from "../types/equipmentRequestDTO";
import type { GenerateTermRequestDTO } from "../types/generateTermRequestDTO";

export async function handleTermGenerate(enterprise: string, employeData: EmployeRequestDTO, equipmentData: EquipmentRequestDTO, termGenerate: (request: GenerateTermRequestDTO) => Promise<Blob>): Promise<Blob> {

    const request: GenerateTermRequestDTO = {
        idEnterprise: enterprise,
        employe: employeData,
        equipment: equipmentData
    }

    const document = await executeWithToast(() => termGenerate(request), "Gerando Termo...", "Termo Gerado com Sucesso!");
    
    return document
}