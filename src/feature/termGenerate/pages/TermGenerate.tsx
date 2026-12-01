import { FileText, IdCard, User, UserGroup } from "lucide-react";
import { Input } from "../../../shared/components/Input/Input";
import { useTermGenerate } from "../hooks/useTermGenerate";

export default function TermGenerate() {

    const { handleSetEmployeData, employeData } = useTermGenerate();


    return(
        <section>
            <div>
                <FileText />

                <div>
                    <h1>Emitir Termo de Responsabilidade</h1>
                    <p>Preencha as informações abaixo para gerar o termo de responsabilidade do equipamento</p>
                </div>
            </div>

            <div>
                <div>
                    <UserGroup />

                    <h1>Dados do Colaborador</h1>
                </div>

                <form>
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

                    




                </form>
            </div>
        </section>
    );

}