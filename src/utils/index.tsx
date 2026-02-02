import { FrequentItem } from "@/types";
import { useMemo } from "react";

export function usePaginatedData<T>(data: T[], page: number, pageSize = 10): T[] {
    return useMemo(() => {
        const start = (page - 1) * pageSize;
        const end = start + pageSize;

        console.log(`Pagination: Showing items ${start + 1}-${Math.min(end, data.length)} of ${data.length}`);

        return data.slice(start, end);
    }, [data, page, pageSize]);
}

export function debounce<T extends (...args: any[]) => any>(
    func: T,
    delay: number
): (...args: Parameters<T>) => void {
    let timeoutId: NodeJS.Timeout;

    return function (...args: Parameters<T>) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}


export function normalizeFrequent(data: any[]): FrequentItem[] {
    return data.map((item) => ({
        id: item.id,
        title: item.title,
        cat: item.cat,
        subCat: item.subCat ?? item.table_name ?? "",
        freq: item.freq,
        unit: item.unit,
        src: item.src,
        sData: item.sData || item.datatype || 'N',
    }));
}

export function getCoverageBadges(sData: string | undefined): { label: string; color: string }[] {
    const badges: { label: string; color: string }[] = [];
    const coverage = sData || 'N';

    if (coverage.includes('S')) {
        badges.push({ label: 'S', color: '#e879f9' });
    }

    if (coverage.includes('N')) {
        badges.push({ label: 'N', color: '#93c5fd' });
    }
    if (coverage.includes('R')) {
        badges.push({ label: 'R', color: '#fbbf24' });
    }

    if (coverage.includes('D')) {
        badges.push({ label: 'D', color: '#fca5a5' });
    }

    if (badges.length === 0) {
        badges.push({ label: 'N', color: '#93c5fd' });
    }

    return badges;
}


