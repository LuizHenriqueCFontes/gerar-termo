import {
    Building2,
    Building,
    ChevronLeft,
    ChevronRight,
    IdCard,
    Pencil,
    Plus,
    Trash2
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useListEnterprise } from "../hooks/useListEnterprise";
import { handleDeleteEnterprise } from "../action/handleDeleteEnterprise";
import { Loading } from "../../../../shared/components/Loading/Loading";
import styles from "./ListEnterprise.module.css";

const PAGE_SIZE = 10;

export default function ListEnterprise() {
    const [page, setPage] = useState(0);
    const {
        pageListEnterprise,
        loadingEnterprise,
        deleteEnterprise,
        first,
        last,
        number,
        totalElements,
        totalPages
    } = useListEnterprise({ page, size: PAGE_SIZE });

    return(
        <section className={styles.container}>
            <title>Empresas</title>

            <div className={styles.header}>
                <div className={styles.titleContainer}>
                    <div className={styles.iconContainer}>
                        <Building2 className={styles.titleIcon}/>
                    </div>

                    <div>
                        <h1 className={styles.title}>Empresas</h1>
                        <p className={styles.description}>Consulte as empresas cadastradas no sistema.</p>
                    </div>
                </div>

                <Link to="/empresa/criar" className={styles.createLink}>
                    <Plus className={styles.createIcon}/>
                    Cadastrar empresa
                </Link>
            </div>

            <hr className={styles.divider}/>

            {loadingEnterprise ? (
                <Loading />
            ) : (
                <>
                    <div className={styles.listHeader}>
                        <h2 className={styles.listTitle}>Empresas cadastradas</h2>
                        <span className={styles.count}>
                            {totalElements} {totalElements === 1 ? "empresa" : "empresas"}
                        </span>
                    </div>

                    {pageListEnterprise.length > 0 ? (
                        <div className={styles.tableContainer}>
                            <table className={styles.table}>
                                <thead>
                                    <tr>
                                        <th scope="col">Razão Social</th>
                                        <th scope="col" className={styles.alternativePosition}>CNPJ</th>
                                        <th scope="col" className={styles.alternativePosition}>Ações</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {pageListEnterprise.map((enterprise) => (
                                        <tr key={enterprise.idEnterprise}>
                                            <td>
                                                <span className={styles.companyName}>
                                                    <Building className={styles.rowIcon}/>
                                                    {enterprise.legalName}
                                                </span>
                                            </td>
                                            <td className={styles.alternativePosition}>{enterprise.cnpj}</td>
                                            <td>
                                                <div className={styles.actions}>
                                                    <Link
                                                        to={`/empresa/editar/${enterprise.idEnterprise}`}
                                                        className={styles.editLink}
                                                    >
                                                        <Pencil className={styles.editIcon}/>
                                                        Editar
                                                    </Link>
                                                    <button
                                                        type="button"
                                                        className={styles.deleteButton}
                                                        onClick={() =>
                                                            handleDeleteEnterprise(
                                                                enterprise.idEnterprise,
                                                                deleteEnterprise
                                                            )
                                                        }
                                                        aria-label={`Excluir empresa ${enterprise.legalName}`}
                                                    >
                                                        <Trash2 className={styles.deleteIcon}/>
                                                        <span>Excluir</span>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className={styles.emptyState}>
                            <div className={styles.emptyIconContainer}>
                                <IdCard className={styles.emptyIcon}/>
                            </div>
                            <h3 className={styles.emptyTitle}>Nenhuma empresa cadastrada</h3>
                            <p className={styles.emptyDescription}>
                                Cadastre uma empresa para que ela apareça nesta listagem.
                            </p>
                            <Link to="/empresa/criar" className={styles.emptyLink}>
                                Cadastrar primeira empresa
                            </Link>
                        </div>
                    )}

                    {totalPages > 1 && (
                        <nav className={styles.pagination} aria-label="Paginação de empresas">
                            <button
                                type="button"
                                className={styles.paginationButton}
                                onClick={() => setPage((currentPage) => currentPage - 1)}
                                disabled={first}
                                aria-label="Página anterior"
                            >
                                <ChevronLeft className={styles.paginationIcon}/>
                                Anterior
                            </button>

                            <span className={styles.paginationInfo}>
                                Página {(number ?? page) + 1} de {totalPages}
                            </span>

                            <button
                                type="button"
                                className={styles.paginationButton}
                                onClick={() => setPage((currentPage) => currentPage + 1)}
                                disabled={last}
                                aria-label="Próxima página"
                            >
                                Próxima
                                <ChevronRight className={styles.paginationIcon}/>
                            </button>
                        </nav>
                    )}
                </>
            )}
        </section>
    );
}