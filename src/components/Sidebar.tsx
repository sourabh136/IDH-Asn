"use client";

import { IoCaretForwardSharp } from "react-icons/io5";
export default function Sidebar({ categories, dataset, onDatasetChange }: any) {
    return (
        <div>
            <div className="mb-4 p-2 br-10" style={{ background: "#cedbf5" }}>
                <label className="text-muted mb-2 d-block fs-13">
                    Category:
                </label>
                <select
                    className="m-0 p-0 form-select bg-transparent border-0 text-dark focus-none fw-semibold"
                    value={dataset}
                    onChange={(e) => onDatasetChange(e.target.value)}
                >
                    <option value="DEFAULT">India & States</option>
                    <option value="IMF">IMF</option>
                </select>
            </div>

            <div className="br-10 p-2 fs-14" style={{ background: "#f5f8fd" }}>
                <div className="mb-3">
                    <div
                        className="c-p fw-semibold py-3 px-2 bg-white br-5"
                        style={{
                            color: "#334155",
                        }}
                    >
                        Homepage
                    </div>
                </div>
                <ul className="list-unstyled" >
                    {Object.keys(categories).map((cat) => {
                        return (
                            <li key={cat} className="mb-1">
                                <div
                                    className="c-p d-flex align-items-center justify-content-between py-2 px-2 c-p br-5"
                                    style={{
                                        color: "#475569",
                                    }}
                                >
                                    <span className="d-flex align-items-center gap-2">
                                        <IoCaretForwardSharp size={14} />
                                        {cat}
                                    </span>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>

        </div>
    );
}