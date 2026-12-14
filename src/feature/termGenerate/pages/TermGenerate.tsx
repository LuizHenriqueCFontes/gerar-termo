import { FilePlusCorner, FileText, House, IdCard, Monitor, PackageSearch, User, UserGroup, Zap } from "lucide-react";
import { Input } from "../../../shared/components/Input/Input";
import { useTermGenerate } from "../hooks/useTermGenerate";
import { useListEnterprise } from "../../enterprise/listEnterprise/hooks/useListEnterprise";
import Select from "../../../shared/components/Select/Select";
import { useState } from "react";
import { Button } from "../../../shared/components/Button/Button";
import { handleTermGenerate } from "../action/handleTermGenerate";
import styles from "./TermGenerate.module.css";

export default function TermGenerate() {

    const { handleSetEmployeData, employeData, handleSetEquipmentData, equipmentData, termGenerate } = useTermGenerate();

    const [enterprise, setEnterprise] = useState("");

    const { listEnterprise } = useListEnterprise();

    async function submitTerm(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        await handleTermGenerate(enterprise, employeData, equipmentData, termGenerate);
    }


    return(
        <section className={styles.container}>
            <title>Gerar Termo</title>

            <div className={styles.titleContainer}>
                <div>
                    <FileText className={styles.iconTitle}/>
                </div>

                <div>
                    <h1 className={styles.title}>Emitir Termo de Responsabilidade</h1>
                    <p className={styles.descriptionTitle}>Preencha as informações abaixo para gerar o termo de responsabilidade do equipamento</p>
                </div>
            </div>

            <div>
                <div className={`${styles.formContainer} ${styles.employeContainer}`}>
                    <div>
                        <UserGroup className={styles.formIcon}/>
                    </div>

                    <h1 className={styles.formTitle}>Dados do Colaborador</h1>
                </div>

                <form className={styles.form} onSubmit={(event) => submitTerm(event)}>
                    <div className={styles.divContainer}>
                        <Input id="name"
                        label="Nome do Colaborador"
                        required
                        icon={User}
                        placeholder="Digite o nome completo"
                        value={employeData.name}
                        onChange={(value) => handleSetEmployeData("name", value)}/>

                        <Input id="cpf"
                        label="CPF do Colaborador"
                        required
                        icon={IdCard}
                        placeholder="Digite o CPF"
                        value={employeData.cpf}
                        onChange={(value) => handleSetEmployeData("cpf", value)}/>
                    </div>

                    <div className={styles.divContainer}>
                        <div className={styles.selectContainer}>
                            <label className={styles.labelContainer} htmlFor="enterprise">Empresa <span className={styles.span}>*</span></label>

                            <Select className={styles.select} id="enterprise" placeholder="Selecione uma empresa" value={enterprise} onChangeValue={setEnterprise} options={
                                listEnterprise.map((enterprise) => ({
                                    label: enterprise.legalName,
                                    secondLabel: enterprise.cnpj,
                                    value: enterprise.idEnterprise
                                }))
                            }/>
                        </div>

                        <Input id="address"
                        label="Endereço do Colaborador"
                        required
                        icon={House}
                        placeholder="Digite o endereço completo"
                        value={employeData.address}
                        onChange={(value) => handleSetEmployeData("address", value)}/>
                    </div>

                    <hr className={styles.divider}/>

                    <div className={styles.formContainer}>
                        <div>
                            <Monitor className={styles.formIcon}/>
                        </div>

                        <h1 className={styles.formTitle}>Dados do equipamento</h1>
                    </div>

                    <div className={styles.divContainer}>
                        <Input id="modelEquipment"
                        label="Modelo do Equipamento"
                        required
                        icon={PackageSearch}
                        placeholder="ex.: ASUS PROCESSADOR ADM RYZEN 5 40, 8GB DE MEMÓRIA RAM, SSD 256GB"
                        value={equipmentData.notebookModel}
                        onChange={(value) => handleSetEquipmentData("notebookModel", value)}/>

                        <Input id="chargeEquipment"
                        label="Fonte do equipamento"
                        required
                        icon={Zap}
                        placeholder="ex.: ASUS ORIGINAL"
                        value={equipmentData.notebookCharger}
                        onChange={(value) => handleSetEquipmentData("notebookCharger", value)}/>
                    </div>

                    <Button className={styles.btn} type="submit" variant="primary" icon={FilePlusCorner}>Gerar Termo</Button>

                </form>
            </div>
        </section>
    );

}