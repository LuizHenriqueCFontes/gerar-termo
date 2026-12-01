import { useState } from "react";
import type { EmployeRequestDTO } from "../types/employeRequestDTO";

export function useTermGenerate() {
    const [employeData, setEmployeData] = useState<EmployeRequestDTO>({name: "", cpf: "", address: ""});

    const handleSetEmployeData = (field: keyof EmployeRequestDTO, value: string) => (
        setEmployeData((prev) => ({
            ...prev,
            [field]: value
        }))
    );

    return {
        employeData,
        handleSetEmployeData
    }
}