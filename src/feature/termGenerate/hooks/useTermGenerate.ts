import { useState } from "react";
import type { EmployeRequestDTO } from "../types/employeRequestDTO";
import type { EquipmentRequestDTO } from "../types/equipmentRequestDTO";
import { useMutation } from "@tanstack/react-query";
import { termGenerateService } from "../service/termGenerateService";

export function useTermGenerate() {
    const [employeData, setEmployeData] = useState<EmployeRequestDTO>({name: "", cpf: "", address: ""});

    const [equipmentData, setEquipmentData] = useState<EquipmentRequestDTO>({notebookModel: "", notebookCharger: ""});

    const handleSetEmployeData = (field: keyof EmployeRequestDTO, value: string) => (
        setEmployeData((prev) => ({
            ...prev,
            [field]: value
        }))
    );

    const handleSetEquipmentData = (field: keyof EquipmentRequestDTO, value: string) => (
        setEquipmentData((prev) => ({
            ...prev,
            [field]: value
        }))
    );

    const termGenerate = useMutation({
        mutationFn: termGenerateService.generateTerm
    });

    return {
        employeData,
        handleSetEmployeData,

        equipmentData,
        handleSetEquipmentData,

        termGenerate: termGenerate.mutateAsync
    }
}