
import { Company, Job, Inquiry, Applicant, MDProfile, Product } from '../types';
import { COMPANIES, JOBS, APPLICANTS, MD_DATA, MOCK_INQUIRIES } from '../constants';

const API_URL = 'http://localhost:5000/api';

// Persistence Keys
const KEYS = {
    COMPANIES: 'o2_companies',
    JOBS: 'o2_jobs',
    APPLICANTS: 'o2_applicants',
    INQUIRIES: 'o2_inquiries',
    MD_PROFILE: 'o2_md_profile',
    PRODUCTS: 'o2_products'
};

// Initial state from constants or localStorage
const getInitial = <T>(key: string, defaultValue: T): T => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
};

let localCompanies = getInitial<Company[]>(KEYS.COMPANIES, COMPANIES);
let localJobs = getInitial<Job[]>(KEYS.JOBS, JOBS);
let localApplicants = getInitial<Applicant[]>(KEYS.APPLICANTS, APPLICANTS);
let localInquiries = getInitial<Inquiry[]>(KEYS.INQUIRIES, MOCK_INQUIRIES);
let localMDProfile = getInitial<MDProfile>(KEYS.MD_PROFILE, MD_DATA);
let localProducts = getInitial<Product[]>(KEYS.PRODUCTS, []);

const sync = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
};

export type ApiMode = 'live' | 'demo';
let currentMode: ApiMode = 'live';

async function request<T>(endpoint: string, options?: RequestInit, fallbackData?: any): Promise<T> {
    try {
        const response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            signal: AbortSignal.timeout(3000) // 3s timeout for backend check
        });
        if (!response.ok) {
            throw new Error(`API Error: ${response.statusText}`);
        }
        currentMode = 'live';
        return response.json();
    } catch (error) {
        currentMode = 'demo';
        console.warn(`Backend unreachable at ${endpoint}. Operating in Demo Mode (LocalStorage).`);

        if (fallbackData !== undefined) {
            await new Promise(resolve => setTimeout(resolve, 300));
            return Promise.resolve(fallbackData);
        }
        throw error;
    }
}

export const api = {
    getMode: () => currentMode,

    // Companies
    getCompanies: () => request<Company[]>('/companies', undefined, localCompanies),
    createCompany: (data: Company) => {
        localCompanies.push(data);
        sync(KEYS.COMPANIES, localCompanies);
        return request('/companies', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        }, { message: 'Company created (Demo Mode)', id: data.id });
    },
    updateCompany: (id: string, data: Company) => {
        localCompanies = localCompanies.map(c => c.id === id ? data : c);
        sync(KEYS.COMPANIES, localCompanies);
        return request(`/companies/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        }, { message: 'Company updated (Demo Mode)' });
    },

    // Jobs
    getJobs: () => request<Job[]>('/jobs', undefined, localJobs),
    createJob: (data: Job) => {
        localJobs.push(data);
        sync(KEYS.JOBS, localJobs);
        return request('/jobs', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        }, { message: 'Job posted (Demo Mode)' });
    },
    updateJob: (id: string, data: Job) => {
        localJobs = localJobs.map(j => j.id === id ? data : j);
        sync(KEYS.JOBS, localJobs);
        return request(`/jobs/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        }, { message: 'Job updated (Demo Mode)' });
    },
    deleteJob: (id: string) => {
        localJobs = localJobs.filter(j => j.id !== id);
        sync(KEYS.JOBS, localJobs);
        return request(`/jobs/${id}`, {
            method: 'DELETE'
        }, { message: 'Job deleted (Demo Mode)' });
    },

    // Applicants
    getApplicants: () => request<Applicant[]>('/applicants', undefined, localApplicants),
    createApplicant: (data: Applicant) => {
        localApplicants.push(data);
        sync(KEYS.APPLICANTS, localApplicants);
        return request('/applicants', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        }, { message: 'Application received (Demo Mode)' });
    },
    updateApplicantStatus: (id: string, status: string) => {
        localApplicants = localApplicants.map(a => a.id === id ? { ...a, status: status as any } : a);
        sync(KEYS.APPLICANTS, localApplicants);
        return request(`/applicants/${id}/status`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status })
        }, { message: 'Status updated (Demo Mode)' });
    },
    deleteApplicant: (id: string) => {
        localApplicants = localApplicants.filter(a => a.id !== id);
        sync(KEYS.APPLICANTS, localApplicants);
        return request(`/applicants/${id}`, {
            method: 'DELETE'
        }, { message: 'Applicant deleted (Demo Mode)' });
    },

    // Inquiries
    getInquiries: () => request<Inquiry[]>('/inquiries', undefined, localInquiries),
    submitInquiry: (data: Inquiry) => {
        localInquiries.push(data);
        sync(KEYS.INQUIRIES, localInquiries);
        return request('/inquiries', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        }, { message: 'Inquiry saved (Demo Mode)' });
    },
    deleteInquiry: (id: string) => {
        localInquiries = localInquiries.filter(i => i.id !== id);
        sync(KEYS.INQUIRIES, localInquiries);
        return request(`/inquiries/${id}`, {
            method: 'DELETE'
        }, { message: 'Deleted (Demo Mode)' });
    },

    // MD Profile
    getMDProfile: () => request<MDProfile>('/md-profile', undefined, localMDProfile),
    updateMDProfile: (data: MDProfile) => {
        localMDProfile = data;
        sync(KEYS.MD_PROFILE, localMDProfile);
        return request('/md-profile', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        }, { message: 'Profile updated (Demo Mode)' });
    },

    // Products
    getProducts: (companyId: string) => request<Product[]>(`/products?companyId=${companyId}`, undefined, localProducts.filter(p => p.companyId === companyId)),

    createProduct: (data: Product) => {
        // Fallback ID generator for maximum compatibility (Date + Random)
        const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
        const newProduct = { ...data, id: generateId() };
        localProducts.push(newProduct);
        sync(KEYS.PRODUCTS, localProducts);

        return request('/products', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        }, { message: 'Product created (Demo Mode)', id: newProduct.id });
    },

    updateProduct: (id: string, data: Product) => {
        localProducts = localProducts.map(p => p.id === id ? { ...data, id } : p);
        sync(KEYS.PRODUCTS, localProducts);

        return request(`/products/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        }, { message: 'Product updated (Demo Mode)' });
    },

    deleteProduct: (id: string) => {
        localProducts = localProducts.filter(p => p.id !== id);
        sync(KEYS.PRODUCTS, localProducts);

        return request(`/products/${id}`, {
            method: 'DELETE'
        }, { message: 'Product deleted (Demo Mode)' });
    },
};
