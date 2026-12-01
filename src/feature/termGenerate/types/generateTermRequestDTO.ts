import type { EmployeRequestDTO } from "./employeRequestDTO"
import type { EquipmentRequestDTO } from "./equipmentRequestDTO"

export type GenerateTermRequestDTO = {
    idEnterprise: string,
    employe: EmployeRequestDTO,
    equipment: EquipmentRequestDTO
}