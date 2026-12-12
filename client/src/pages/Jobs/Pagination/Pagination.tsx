import { useState } from "react";

import styles from "./pagination.module.css";

interface PaginationProps {
    page: number;
    pageMax: number;
    setPage: (page: number) => void;
}

const Pagination = ({ page, pageMax, setPage }: PaginationProps) => {

    const [pageInput, setPageInput] = useState<string>("");

    function getPages() {
        const startsFrom = Math.max(1, page - 2);
        const startArray = Array.from({ length: 4 }, (_, i) => i + startsFrom);
        return startArray.filter((n: number) => n <= pageMax)
    }

    function changePageInput(value: string) {
        if (/^\d{0,3}$/.test(value)) {
            setPageInput(value);
        }
    }

    function changePage(e: React.KeyboardEvent) {
        if (e.key === "Enter") {
            const pageFromInput = Number(pageInput);
            if (!pageInput || pageFromInput < 1 || pageFromInput > pageMax) return;
            setPageInput("");

            if (page === pageFromInput) return;
            setPage(pageFromInput);
        }
    }

    return (
        <div className={styles.pagination}>
            {page > 1 &&
                <div
                    className={styles.page_button}
                    onClick={() => setPage(page - 1)}
                >
                    {"<"}
                </div>
            }
            {getPages().map((n: number) =>
                <div
                    className={n === page
                        ? `${styles.page_button} ${styles.page_button_selected}`
                        : styles.page_button
                    }
                    key={`${n}pagepag`}
                    onClick={() => setPage(n)}
                >
                    {n}
                </div>
            )}
            <div
                className={styles.page_button}
            >
                <input
                    className={styles.page_input}
                    type="text"
                    inputMode="numeric"
                    maxLength={3}
                    value={pageInput}
                    onChange={(e) => changePageInput(e.target.value)}
                    onKeyDown={(e) => changePage(e)}
                    placeholder="..."
                />
            </div>
            {page < pageMax &&
                <div
                    className={styles.page_button}
                    onClick={() => setPage(page + 1)}
                >
                    {">"}
                </div>
            }
        </div>
    )
}

export default Pagination;