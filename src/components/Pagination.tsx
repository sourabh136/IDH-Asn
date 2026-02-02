"use client";

import { IoChevronBack, IoChevronForward } from "react-icons/io5";

type Props = {
    page: number;
    total: number;
    onChange: (page: number) => void;
};

export default function Pagination({ page, total, onChange }: Props) {
    const totalPages = Math.ceil(total / 10);

    // ✅ Smart pagination: Show pages around current page
    const getPageNumbers = () => {
        const pages: (number | string)[] = [];
        const delta = 2; // Show 2 pages before and after current page

        // Always show first page
        pages.push(1);

        // Calculate range around current page
        let start = Math.max(2, page - delta);
        let end = Math.min(totalPages - 1, page + delta);

        // Add ellipsis after first page if needed
        if (start > 2) {
            pages.push('...');
        }

        // Add pages around current page
        for (let i = start; i <= end; i++) {
            pages.push(i);
        }

        // Add ellipsis before last page if needed
        if (end < totalPages - 1) {
            pages.push('...');
        }

        // Always show last page (if more than 1 page)
        if (totalPages > 1) {
            pages.push(totalPages);
        }

        return pages;
    };

    const pageNumbers = getPageNumbers();

    return (
        <div className="d-flex align-items-center justify-content-between">
            <div style={{ fontSize: "14px", color: "#64748b" }}>
                Showing {((page - 1) * 10) + 1} to {Math.min(page * 10, total)} of {total.toLocaleString()} results
            </div>

            <div className="d-flex align-items-center gap-2">
                {/* Previous Button */}
                <button
                    className="btn btn-light border"
                    disabled={page === 1}
                    onClick={() => onChange(page - 1)}
                    style={{
                        borderRadius: "6px",
                        padding: "6px 12px",
                        fontSize: "14px",
                        opacity: page === 1 ? 0.5 : 1,
                        cursor: page === 1 ? 'not-allowed' : 'pointer'
                    }}
                >
                    <IoChevronBack size={16} className="me-1" />
                    Previous
                </button>

                {/* Page Numbers */}
                <div className="d-flex gap-1">
                    {pageNumbers.map((pageNum, index) => {
                        if (pageNum === '...') {
                            return (
                                <span
                                    key={`ellipsis-${index}`}
                                    className="d-flex align-items-center px-2"
                                    style={{
                                        fontSize: "14px",
                                        color: "#64748b"
                                    }}
                                >
                                    ...
                                </span>
                            );
                        }

                        const isCurrentPage = page === pageNum;

                        return (
                            <button
                                key={pageNum}
                                className={`btn ${isCurrentPage ? 'btn-primary' : 'btn-light border'}`}
                                onClick={() => onChange(pageNum as number)}
                                style={{
                                    borderRadius: "6px",
                                    minWidth: "36px",
                                    height: "36px",
                                    padding: "0 8px",
                                    fontSize: "14px",
                                    fontWeight: isCurrentPage ? 600 : 400
                                }}
                            >
                                {pageNum}
                            </button>
                        );
                    })}
                </div>

                {/* Next Button */}
                <button
                    className="btn btn-light border"
                    disabled={page === totalPages}
                    onClick={() => onChange(page + 1)}
                    style={{
                        borderRadius: "6px",
                        padding: "6px 12px",
                        fontSize: "14px",
                        opacity: page === totalPages ? 0.5 : 1,
                        cursor: page === totalPages ? 'not-allowed' : 'pointer'
                    }}
                >
                    Next
                    <IoChevronForward size={16} className="ms-1" />
                </button>
            </div>
        </div>
    );
}