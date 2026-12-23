import { ClipLoader } from "react-spinners";
import styles from "./Loading.module.css";

export function Loading() {
    return (
        <div className={styles.container} role="status" aria-label="Carregando empresas">
            <ClipLoader
                color="var(--primary-color)"
                size={42}
                aria-hidden="true"
            />
            <span className={styles.text}>Carregando empresas...</span>
        </div>
    );
}
