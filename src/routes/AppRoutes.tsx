import { Route, Routes } from "react-router-dom";
import MainLayout from "../layout/MainLayout/MainLayout";
import CreateEnterprise from "../feature/enterprise/createEnterprise/pages/CreateEnterprisePage";
import ListEnterprise from "../feature/enterprise/listEnterprise/pages/ListEnterprise";
import TermGenerate from "../feature/termGenerate/pages/TermGenerate";
import EditEnterprisePage from "../feature/enterprise/editEnterprise/pages/EditEnterprisePage";

export default function AppRoutes() {
    return(
        <Routes>

            <Route element={<MainLayout />}>
                <Route path="/empresa/listar" element={<ListEnterprise />}/>
                <Route path="/empresa/criar" element={<CreateEnterprise />}/>
                <Route path="/empresa/editar/:idEnterprise" element={<EditEnterprisePage />}/>


                <Route path="/" element={<TermGenerate />}/>
            </Route>

        </Routes>

    );
}