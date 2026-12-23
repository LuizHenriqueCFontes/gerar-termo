import { useParams } from "react-router-dom";
import { useEnterpriseDetails } from "./useEnterpriseDetails";

export function useEditEnterprisePage() {
    const { idEnterprise } = useParams();
    const enterpriseId = idEnterprise ?? "";
    const enterpriseDetails = useEnterpriseDetails(enterpriseId);

    return {
        enterpriseId,
        enterpriseDetails,
    };
}
