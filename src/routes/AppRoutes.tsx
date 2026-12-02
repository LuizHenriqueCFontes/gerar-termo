import { Route, Routes } from "react-router-dom";
import MainLayout from "../layout/MainLayout/MainLayout";
import CreateEnterprise from "../feature/enterprise/createEnterprise/pages/CreateEnterprisePage";
import TermGenerate from "../feature/termGenerate/pages/TermGenerate";

export default function AppRoutes() {
    return(
        <Routes>

            <Route element={<MainLayout />}>
                <Route path="/empresa/criar" element={<CreateEnterprise />}/>


                <Route path="/termo/gerar" element={<TermGenerate />}/>
            </Route>

        </Routes>

    );
}