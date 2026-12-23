import { executeWithToast } from "../../../utils/toast";
import type { EmployeRequestDTO } from "../types/employeRequestDTO";
import type { EquipmentRequestDTO } from "../types/equipmentRequestDTO";
import type { GenerateTermRequestDTO } from "../types/generateTermRequestDTO";
import { downloadBlob } from "../utils/downloadBlob";

export async function handleTermGenerate(enterprise: string, employeData: EmployeRequestDTO, equipmentData: EquipmentRequestDTO, termGenerate: (request: GenerateTermRequestDTO) => Promise<Blob>): Promise<void> {

    const request: GenerateTermRequestDTO = {
        idEnterprise: enterprise,
        employe: employeData,
        equipment: equipmentData
    }

    const document = await executeWithToast(() => termGenerate(request), "Gerando Termo...", "Termo Gerado com Sucesso!");
    
    downloadBlob(document, "termo_responsabilidade.docx");
}