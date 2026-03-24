export interface Service {
  id: string;
  name: string;
  hsn?: string;
  quantity: number;
  rate: number;
  tax?: number;
}

export interface Customer {
  name: string;
  phone: string;
  gst: string;
  address: string;
}

export interface Invoice {
  invoiceNumber: string;
  date: string;
  dueDate: string;
  customer: Customer;
  services: Service[];
  notes?: string;
}

export interface CompanyBankInfo {
  name: string;
  account: string;
  ifsc: string;
  branch: string;
}

export interface CompanyInfo {
  name: string;
  gst: string;
  address: string;
  phone: string;
  email: string;
  bank: CompanyBankInfo;
}

// Service catalog with HSN/SAC codes
export const SERVICE_CATALOG = {
  MOBILE: [
    { id: 'mobile-phones', name: 'Mobile Phones (Sales)', hsn: '8517 12 90', category: 'Mobile Sales & Service' },
    { id: 'mobile-chargers', name: 'Mobile Chargers', hsn: '8504', category: 'Mobile Sales & Service' },
    { id: 'mobile-earphones', name: 'Earphones/Headphones', hsn: '8518', category: 'Mobile Sales & Service' },
    { id: 'mobile-covers', name: 'Covers/Cases', hsn: '3926 / 4202', category: 'Mobile Sales & Service' },
    { id: 'mobile-glass', name: 'Tempered Glass', hsn: '7007', category: 'Mobile Sales & Service' },
    { id: 'mobile-repair', name: 'Mobile Service/Repair', sac: '9987 99', category: 'Mobile Sales & Service' },
  ],
  COMPUTER: [
    { id: 'laptops', name: 'Laptops/Desktops/CPU', hsn: '8471', category: 'Computer Sales & Service' },
    { id: 'monitors', name: 'Monitors', hsn: '8528', category: 'Computer Sales & Service' },
    { id: 'keyboards', name: 'Keyboards/Mouse', hsn: '8471', category: 'Computer Sales & Service' },
    { id: 'printers', name: 'Printers', hsn: '8443', category: 'Computer Sales & Service' },
    { id: 'ram', name: 'RAM', hsn: '8473', category: 'Computer Sales & Service' },
    { id: 'storage', name: 'SSD/HDD', hsn: '8471', category: 'Computer Sales & Service' },
    { id: 'smps', name: 'SMPS', hsn: '8504', category: 'Computer Sales & Service' },
    { id: 'cabinet', name: 'Cabinet', hsn: '8473', category: 'Computer Sales & Service' },
    { id: 'computer-repair', name: 'Computer Repair Service', sac: '9983 / 9987', category: 'Computer Sales & Service' },
  ],
  ASSEMBLY: [
    { id: 'pc-assembly', name: 'PC Assembly Charges', sac: '9983 / 9987', category: 'Assembling & Technical Services' },
    { id: 'technical-support', name: 'Technical Support Services', sac: '998314', category: 'Assembling & Technical Services' },
  ],
  SOFTWARE: [
    { id: 'software-dev', name: 'IT Software Development', sac: '9983 12', category: 'Software / IT / Technology Services' },
    { id: 'web-app', name: 'Website & App Development', sac: '9983', category: 'Software / IT / Technology Services' },
    { id: 'ui-ux', name: 'UI/UX Design', sac: '9983', category: 'Software / IT / Technology Services' },
    { id: 'automation', name: 'Automation & Workflow Setup (UiPath/n8n)', sac: '9983', category: 'Software / IT / Technology Services' },
    { id: 'cloud', name: 'Cloud Services & Server Setup', sac: '9983', category: 'Software / IT / Technology Services' },
    { id: 'ai-ml', name: 'AI/ML Services', sac: '9983', category: 'Software / IT / Technology Services' },
  ],
  DIGITAL: [
    { id: 'digital-marketing', name: 'Digital Marketing', sac: '9983', category: 'Digital Services' },
    { id: 'branding', name: 'Branding, Graphic Design', sac: '9983', category: 'Digital Services' },
    { id: 'photography', name: 'Photography/Video Editing', sac: '9983', category: 'Digital Services' },
  ],
  ELECTRONICS: [
    { id: 'cctv', name: 'CCTV Camera', hsn: '8525', category: 'Sales of Electronics & Gadgets' },
    { id: 'networking', name: 'Networking Devices (Routers/Switch)', hsn: '8517', category: 'Sales of Electronics & Gadgets' },
    { id: 'pos', name: 'POS Machines & Accessories', hsn: '8471', category: 'Sales of Electronics & Gadgets' },
  ],
};

export const COMPANY_INFO: CompanyInfo = {
  name: 'RED WINGSS TECHVERSE PRIVATE LIMITED',
  gst: '33AARFM3201C1ZT',
  address: '53, SR Nagar, Kumaran Clg opp, Mangalam Road, Tiruppur 641687',
  phone: '+91 84388 77210',
  email: 'redwingstechtm@gmail.com',
  bank: {
    name: 'RED WINGSS TECHVERSE PRIVATE LIMITED',
    account: '44495845312',
    ifsc: 'SBIN0000935',
    branch: 'SBI Main Branch, Tiruppur',
  },
};
