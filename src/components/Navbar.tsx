"use client";

import { logo } from "@/assets";
import Image from "next/image";
import React from "react";

const navItems = [
    {
        label: 'Database',
        hasDropdown: true,
        dropdownItems: [],
    },
    { label: 'Calendar', hasDropdown: false, path: '/calendar' },
    { label: 'Help', hasDropdown: false, path: '/help' },
    { label: 'Login', hasDropdown: false, hasIcon: true, path: '/login' }
];

export default function Navbar() {
    return (
        <nav
            className="fs-14 d-flex justify-content-between align-items-center bg-1c1463 p-3 gap-5">
            <Image src={logo} alt="Logo"
                width={150}
                height={50}
                loading="eager"
                unoptimized
                priority
            />
            <div
                style={{ minWidth: "330px" }}
                className="w-50 d-flex align-items-center bg-white rounded-2 shadow-sm px-2 py-1">
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#6c757d"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.35-4.35"></path>
                </svg>
                <div
                    style={{
                        borderLeft: '1px solid #6c757d'
                    }}
                    className="mx-2 flex-grow-1 bg-transparent">

                    <input
                        className="border-0 flex-grow-1 px-2 bg-transparent"
                        placeholder="Search for data and analytics"
                        style={{
                            outline: 'none', width: '100%',
                            borderLeft: '1px solid #6c757d'
                        }}
                    />
                </div>
                <button
                    className="btn btn-white border px-4 py-1 rounded-2 ms-2"
                    style={{ color: '#6c757d' }}
                >
                    Search
                </button>
            </div>

            <div className="d-flex align-items-center text-white">
                {navItems?.map((item, index) => (
                    <React.Fragment key={index}>
                        {item.hasDropdown ? (
                            <div className="dropdown me-4">
                                <button
                                    className="btn text-white d-flex align-items-center p-0 border-0"
                                    type="button"
                                    data-bs-toggle="dropdown"
                                    style={{ background: 'transparent', fontSize: '15px' }}
                                >
                                    {item.label}
                                    <svg
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        className="ms-1"
                                    >
                                        <polyline points="6 9 12 15 18 9"></polyline>
                                    </svg>
                                </button>
                                <ul className="dropdown-menu">
                                    {item.dropdownItems?.map((dropItem, dropIndex) => (
                                        <li key={dropIndex}>
                                            <a className="dropdown-item" href="#">{dropItem}</a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ) : (
                            <a
                                href={item.path}
                                className={`text-white text-decoration-none d-flex align-items-center ${index < navItems.length - 1 ? 'me-4' : ''}`}
                                style={{ fontSize: '15px' }}
                            >
                                {item.hasIcon && (
                                    <svg
                                        width="18"
                                        height="18"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        className="me-2"
                                    >
                                        <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
                                        <polyline points="10 17 15 12 10 7"></polyline>
                                        <line x1="15" y1="12" x2="3" y2="12"></line>
                                    </svg>
                                )}
                                {item.label}
                            </a>
                        )}
                    </React.Fragment>
                ))}
            </div>
        </nav>
    );
}
