import {
    Building2,
    BuildingComplex,
    CornerUpRight,
    IdCard,
    MailOpen,
    Map,
    MapPinHouse,
    Save,
} from "lucide-react";
import { Navigate } from "react-router-dom";
import { Button } from "../../../../shared/components/Button/Button";
import { Input } from "../../../../shared/components/Input/Input";
import type { DetailsEnterpriseResponseDTO } from "../../types/response/detailsEnterpriseResponseDTO";
import { useEditEnterpriseForm } from "../hooks/useEditEnterpriseForm";
import { useEditEnterprisePage } from "../hooks/useEditEnterprisePage";
import styles from "./EditEnterprise.module.css";

export default function EditEnterprisePage() {
    const { enterpriseId, enterpriseDetails } = useEditEnterprisePage();

    if (!enterpriseId) {
        return <Navigate to="/empresa/listar" replace />;
    }

    return (
        <section className={styles.container}>
            <title>Editar Empresa</title>

            <div className={styles.titleContainer}>
                <div className={styles.iconContainer}>
                    <Building2 className={styles.icon} />
                </div>

                <div>
                    <h1 className={styles.title}>Editar Empresa</h1>
                    <p className={styles.description}>
                        Atualize os dados da empresa cadastrada.
                    </p>
                </div>
            </div>

            <hr className={styles.divider} />

            {enterpriseDetails.isLoading ? (
                <p className={styles.feedback}>Carregando dados da empresa...</p>
            ) : enterpriseDetails.isError || !enterpriseDetails.data ? (
                <p className={styles.feedback}>
                    Não foi possível carregar os dados da empresa.
                </p>
            ) : (
                <EditEnterpriseForm
                    enterprise={enterpriseDetails.data}
                    idEnterprise={enterpriseId}
                />
            )}
        </section>
    );
}

function EditEnterpriseForm({
    enterprise,
    idEnterprise,
}: {
    enterprise: DetailsEnterpriseResponseDTO;
    idEnterprise: string;
}) {
    const {
        enterpriseFormData,
        handleEditEnterpriseField,
        submitEnterprise,
        handleCancel,
    } = useEditEnterpriseForm(enterprise, idEnterprise);

    return (
        <form onSubmit={submitEnterprise} className={styles.form}>
                    <Input
                        id="legal-name"
                        label="Razão Social"
                        icon={Building2}
                        placeholder="Digite a razão social da empresa"
                        required
                        type="text"
                        value={enterpriseFormData.legalName}
                        onChange={(value) =>
                            handleEditEnterpriseField("legalName", value)
                        }
                    />

                    <Input
                        id="cnpj"
                        label="CNPJ"
                        icon={IdCard}
                        placeholder="Digite o CNPJ da empresa"
                        required
                        type="text"
                        value={enterpriseFormData.cnpj}
                        onChange={(value) =>
                            handleEditEnterpriseField("cnpj", value)
                        }
                    />

                    <Input
                        id="address"
                        label="Endereço"
                        icon={MapPinHouse}
                        placeholder="Digite o endereço da empresa"
                        required
                        type="text"
                        value={enterpriseFormData.address}
                        onChange={(value) =>
                            handleEditEnterpriseField("address", value)
                        }
                    />

                    <div className={styles.inputsContainer}>
                        <Input
                            id="cep"
                            label="CEP"
                            icon={MailOpen}
                            placeholder="Digite o CEP"
                            required
                            type="text"
                            value={enterpriseFormData.cep}
                            onChange={(value) =>
                                handleEditEnterpriseField("cep", value)
                            }
                        />

                        <Input
                            id="city"
                            label="Cidade"
                            icon={BuildingComplex}
                            placeholder="Digite a cidade"
                            required
                            type="text"
                            value={enterpriseFormData.city}
                            onChange={(value) =>
                                handleEditEnterpriseField("city", value)
                            }
                        />
                    </div>

                    <Input
                        id="state"
                        label="Estado"
                        icon={Map}
                        placeholder="Informe o estado"
                        required
                        type="text"
                        value={enterpriseFormData.state}
                        onChange={(value) =>
                            handleEditEnterpriseField("state", value)
                        }
                    />

                    <div className={styles.btnContainer}>
                        <Button
                            className={styles.btn}
                            icon={Save}
                            type="submit"
                            variant="primary"
                        >
                            Salvar alterações
                        </Button>

                        <Button
                            onClick={handleCancel}
                            icon={CornerUpRight}
                            variant="secondary"
                        >
                            Cancelar
                        </Button>
                    </div>
        </form>
    );
}
