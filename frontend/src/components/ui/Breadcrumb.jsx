import Link from "next/link";
import styles from "./ui.module.css";

export default function Breadcrumb({ items }) {
    return <nav aria-label="Navegação estrutural" className={styles.breadcrumb}>
        {items.map((item, index) => <span key={item.href || item.label}>
            {index > 0 && <span aria-hidden="true" className={styles.separator}>/</span>}
            {item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
        </span>)}
    </nav>;
}
