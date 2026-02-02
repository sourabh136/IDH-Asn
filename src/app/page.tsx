"use client";

import { useState, useMemo, useCallback } from "react";
import Sidebar from "@/components/Sidebar";
import Pagination from "@/components/Pagination";
import response1 from "@/utils/response1.json";
import response2 from "@/utils/response2.json";
import { getCoverageBadges, normalizeFrequent, usePaginatedData } from "@/utils";
import { MdArrowBackIos } from "react-icons/md";
import { IoSearch, IoBookmarkOutline, IoFunnelOutline } from "react-icons/io5";
import { BsCart3, BsShare, BsGraphUp } from "react-icons/bs";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { LuBookmarkMinus, LuSquarePlus } from "react-icons/lu";
import { TiPinOutline } from "react-icons/ti";

export default function CataloguePage() {
  const [dataset, setDataset] = useState<"DEFAULT" | "IMF">("DEFAULT");
  const [page, setPage] = useState(1);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const source = useMemo(() => {
    try {
      return dataset === "IMF" ? response2 : response1;
    } catch (err) {
      console.error("Error loading data source:", err);
      setError("Failed to load data source");
      return response1;
    }
  }, [dataset]);

  const normalized = useMemo(() => {
    setPage(1);
    return normalizeFrequent(source.frequent);
  }, [dataset]);

  const paginated = useMemo(() => {
    try {
      if (!normalized || normalized.length === 0) {
        return [];
      }
      return usePaginatedData(normalized, page);
    } catch (err) {
      console.error("Error paginating data:", err);
      setError("Failed to paginate data");
      return [];
    }
  }, [normalized, page]);

  const handleDatasetChange = useCallback((newDataset: "DEFAULT" | "IMF") => {
    try {
      setError(null);
      setIsLoading(true);
      setDataset(newDataset);
      setTimeout(() => setIsLoading(false), 100);
    } catch (err) {
      console.error("Error changing dataset:", err);
      setError("Failed to switch dataset");
      setIsLoading(false);
    }
  }, []);

  const handlePageChange = useCallback((newPage: number) => {
    try {
      if (newPage < 1 || newPage > Math.ceil(normalized.length / 10)) {
        throw new Error("Invalid page number");
      }
      setPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      console.error("Error changing page:", err);
      setError("Failed to change page");
    }
  }, [normalized]);


  return (
    <div className="m-4">
      <div className="d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center">
          <MdArrowBackIos size={18} className="me-2" style={{ color: "#64748b" }} />
          <h5 className="mb-0 fw-semibold" style={{ fontSize: "18px" }}>Economic Monitor</h5>
        </div>

        <div className="d-flex align-items-center gap-2">
          <button className="btn btn-light border-0 p-2" style={{ borderRadius: "6px" }}>
            <IoSearch size={20} />
          </button>
          <button className="btn btn-light border-0 p-2" style={{ borderRadius: "6px" }}>
            <IoBookmarkOutline size={20} />
          </button>
          <button className="btn btn-light border-0 p-2 position-relative" style={{ borderRadius: "6px" }}>
            <IoFunnelOutline size={20} />
          </button>
          <button className="btn btn-light border-0 p-2" style={{ borderRadius: "6px" }}>
            <span className="small me-1">Selected (2)</span>
          </button>
          <button className="btn btn-light border-0 p-2" style={{ borderRadius: "6px" }}>
            <BsCart3 size={20} />
          </button>
          <button className="btn btn-light border-0 p-2" style={{ borderRadius: "6px" }}>
            <BsShare size={20} />
          </button>
          <button className="btn btn-dark px-3 py-2" style={{ borderRadius: "6px", fontSize: "14px" }}>
            <BsGraphUp size={16} className="me-2" />
            View Graph
          </button>
        </div>
      </div>

      <div className="d-flex my-3 gap-3" style={{ minHeight: "80vh" }}>
        <div style={{ width: 280 }}>
          <Sidebar
            categories={source.categories}
            dataset={dataset}
            onDatasetChange={setDataset}
          />
        </div>

        <div className="flex-grow-1">
          <div className="p-2 px-3 br-10" style={{ background: "#f7f7f7" }}>
            <div className="row align-items-center text-1c1463 fw-bold" >
              <div className="col-4">
                <span >New Releases</span>{" "}
                <span style={{ color: "#3b82f6" }}>({normalized.length})</span>
              </div>
              <div className="col-2">Range</div>
              <div className="col-1">Unit</div>
              <div className="col-2">Coverage</div>
              <div className="col-3">Actions</div>
            </div>
          </div>

          <div className="py-2">
            {paginated?.map((item, idx) => {
              const badges = getCoverageBadges(item.sData);
              return (
                <div
                  key={item.id}
                  className="mb-2 p-3 rounded"
                  style={{
                    transition: "all 0.2s"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#f5f8fd";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                  }}
                >
                  <div className="row">
                    <div className="col-4">
                      <div className="fw-semibold mb-1" style={{ fontSize: "14px", color: "#1e293b" }}>
                        {item.title}
                      </div>
                      <div className="d-flex ">
                        <span className="p-1 br-5" style={{ fontSize: "13px", color: "#0ea5e9", background: "#e9f8ff" }}>
                          {item.cat}
                        </span>
                      </div>
                    </div>

                    <div className="col-2 fs-6">
                      <div className="f">
                        Jan 2011 - Apr 2024
                      </div>
                      <div className="fs-14">
                        {item.freq}
                      </div>
                    </div>

                    <div className="col-1">
                      <div>
                        {item.unit}
                      </div>
                    </div>

                    <div className="col-2">
                      <div className="d-flex gap-1">
                        {badges?.map((badge, badgeIndex) => (
                          <span
                            key={badgeIndex}
                            className="badge fs-15"
                            style={{
                              backgroundColor: badge.color + "20",
                              color: badge.color,
                              fontWeight: 600,
                              padding: "3px 8px",
                              borderRadius: "4px"
                            }}
                          >
                            {badge.label}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="col-2">
                      <div className="d-flex align-items-center gap-2">
                        <LuBookmarkMinus size={18} style={{ color: "#64748b" }} />
                        <LuSquarePlus size={18} style={{ color: "#64748b" }} />
                        <TiPinOutline
                          size={20}
                          style={{
                            color: "#64748b",
                            transform: "scaleX(-1)"
                          }}
                        />
                      </div>
                    </div>

                    <div className="col-1">
                      <HiOutlineDotsVertical size={18} style={{ color: "#64748b" }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="px-4 py-3">
            <Pagination
              page={page}
              total={normalized.length}
              onChange={setPage}
            />
          </div>
        </div>
      </div>
    </div>

  );
}