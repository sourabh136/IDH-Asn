export interface FrequentItem {
    id: string;
    title: string;
    cat: string;
    subCat: string;
    freq: string;
    unit: string;
    src: string;
    sData?: string;
}

export interface LoginFormData {
    email: string;
    password: string;
}