import { confirmAction } from "../../../../utils/confirmAction";
import { executeWithToast } from "../../../../utils/toast";

export async function handleDeleteEnterprise(idEnterprise: string, deleteEnterprise: (idEnterprise: string) => Promise<void>): Promise<void> {

    const confirmed = await confirmAction("Excluir categoria", "Você deseja excluir essa categoria?");

    if(!confirmed) return;
    
    await executeWithToast(() => deleteEnterprise(idEnterprise), "Excluindo empresa...", "Empresa excluida com  sucesso!");
}