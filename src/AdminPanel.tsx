import { useState } from 'react';
import Invoice from './Invoice';
import { COMPANY_INFO, SERVICE_CATALOG } from './types';
import type { CompanyInfo, Invoice as InvoiceType, Service } from './types';

function AdminPanel() {
  const [showInvoice, setShowInvoice] = useState(false);
  
  const [invoiceData, setInvoiceData] = useState<InvoiceType>({
    invoiceNumber: 'INV-001',
    date: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    customer: {
      name: '',
      phone: '',
      gst: '',
      address: '',
    },
    services: [],
    notes: '',
  });

  const [selectedCategory, setSelectedCategory] = useState<string>('SOFTWARE');
  const [selectedService, setSelectedService] = useState<string>('');
  const [customServiceDetails, setCustomServiceDetails] = useState('');
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>({
    ...COMPANY_INFO,
    bank: { ...COMPANY_INFO.bank },
  });

  const currentServices = SERVICE_CATALOG[selectedCategory as keyof typeof SERVICE_CATALOG] || [];

  const handleInvoiceChange = (field: string, value: string) => {
    setInvoiceData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleCustomerChange = (field: string, value: string) => {
    setInvoiceData((prev) => ({
      ...prev,
      customer: {
        ...prev.customer,
        [field]: value,
      },
    }));
  };

  const handleAddService = () => {
    if (selectedCategory === 'OTHER') {
      const details = customServiceDetails.trim();
      if (!details) return;

      const newService: Service = {
        id: `custom-${Date.now()}`,
        name: details,
        hsn: '',
        quantity: 1,
        rate: 0,
        tax: 18,
      };

      setInvoiceData((prev) => ({
        ...prev,
        services: [...prev.services, newService],
      }));

      setCustomServiceDetails('');
      return;
    }

    if (!selectedService) return;

    const service = currentServices.find((s) => s.id === selectedService);
    if (!service) return;

    const newService: Service = {
      id: selectedService,
      name: service.name,
      hsn: ('hsn' in service ? service.hsn : service.sac) || '',
      quantity: 1,
      rate: 0,
      tax: 18,
    };

    setInvoiceData((prev) => ({
      ...prev,
      services: [...prev.services, newService],
    }));

    setSelectedService('');
  };

  const handleServiceChange = (index: number, field: string, value: string | number) => {
    setInvoiceData((prev) => {
      const newServices = [...prev.services];
      if (field === 'quantity' || field === 'rate' || field === 'tax') {
        (newServices[index] as any)[field] = Number(value);
      } else {
        (newServices[index] as any)[field] = value;
      }
      return { ...prev, services: newServices };
    });
  };

  const handleRemoveService = (index: number) => {
    setInvoiceData((prev) => ({
      ...prev,
      services: prev.services.filter((_, i) => i !== index),
    }));
  };

  const handleCompanyChange = (field: keyof Omit<CompanyInfo, 'bank'>, value: string) => {
    setCompanyInfo((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleBankChange = (field: keyof CompanyInfo['bank'], value: string) => {
    setCompanyInfo((prev) => ({
      ...prev,
      bank: {
        ...prev.bank,
        [field]: value,
      },
    }));
  };

  const calculateTotal = () => {
    return invoiceData.services.reduce((sum, service) => {
      const subtotal = service.quantity * service.rate;
      const tax = subtotal * ((service.tax || 0) / 100);
      return sum + subtotal + tax;
    }, 0);
  };

  const inputClass =
    'w-full rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring';
  const labelClass = 'mb-1 block text-sm font-medium text-foreground';

  return (
    <div className="min-h-screen bg-muted/30 p-4 md:p-8">
      {showInvoice ? (
        <div className="mx-auto max-w-7xl">
          <button
            className="no-print mb-4 rounded-md border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-muted"
            onClick={() => setShowInvoice(false)}
          >
            ← Back to Admin Panel
          </button>
          <Invoice invoiceData={invoiceData} companyInfo={companyInfo} />
        </div>
      ) : (
        <div className="mx-auto max-w-7xl space-y-4">
          <div className="rounded-lg border border-border bg-card p-5">
            <h1 className="text-2xl font-bold">📋 Invoice Generator</h1>
            <p className="text-sm text-muted-foreground">Create professional invoices with HSN/SAC codes</p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {/* Left Column - Form */}
            <div className="space-y-4">
              {/* Invoice Details */}
              <div className="rounded-lg border border-border bg-card p-4">
                <h3 className="mb-3 text-base font-semibold">Invoice Details</h3>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                  <div>
                    <label className={labelClass}>Invoice Number</label>
                    <input
                      className={inputClass}
                      type="text"
                      value={invoiceData.invoiceNumber}
                      onChange={(e) => handleInvoiceChange('invoiceNumber', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Date</label>
                    <input
                      className={inputClass}
                      type="date"
                      value={invoiceData.date}
                      onChange={(e) => handleInvoiceChange('date', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Due Date</label>
                    <input
                      className={inputClass}
                      type="date"
                      value={invoiceData.dueDate}
                      onChange={(e) => handleInvoiceChange('dueDate', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Customer Details */}
              <div className="rounded-lg border border-border bg-card p-4">
                <h3 className="mb-3 text-base font-semibold">Customer Details</h3>
                <div className="mb-3">
                  <label className={labelClass}>Customer Name *</label>
                  <input
                    className={inputClass}
                    type="text"
                    placeholder="Enter customer name"
                    value={invoiceData.customer.name}
                    onChange={(e) => handleCustomerChange('name', e.target.value)}
                  />
                </div>
                <div className="mb-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div>
                    <label className={labelClass}>Phone</label>
                    <input
                      className={inputClass}
                      type="tel"
                      placeholder="Phone number"
                      value={invoiceData.customer.phone}
                      onChange={(e) => handleCustomerChange('phone', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>GST</label>
                    <input
                      className={inputClass}
                      type="text"
                      placeholder="GST number"
                      value={invoiceData.customer.gst}
                      onChange={(e) => handleCustomerChange('gst', e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Address</label>
                  <textarea
                    className={`${inputClass} min-h-24`}
                    placeholder="Customer address"
                    value={invoiceData.customer.address}
                    onChange={(e) => handleCustomerChange('address', e.target.value)}
                  />
                </div>
              </div>

              {/* Add Services */}
              <div className="rounded-lg border border-border bg-card p-4">
                <h3 className="mb-3 text-base font-semibold">Add Services</h3>
                <div className="mb-3">
                  <label className={labelClass}>Category</label>
                  <select
                    className={inputClass}
                    value={selectedCategory}
                    onChange={(e) => {
                      setSelectedCategory(e.target.value);
                      setSelectedService('');
                      setCustomServiceDetails('');
                    }}
                  >
                    <option value="MOBILE">Mobile Sales & Service</option>
                    <option value="COMPUTER">Computer Sales & Service</option>
                    <option value="ASSEMBLY">Assembling & Technical Services</option>
                    <option value="SOFTWARE">Software / IT / Technology Services</option>
                    <option value="DIGITAL">Digital Services</option>
                    <option value="ELECTRONICS">Sales of Electronics & Gadgets</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>

                {selectedCategory === 'OTHER' ? (
                  <div className="mb-3">
                    <label className={labelClass}>Custom Details *</label>
                    <input
                      className={inputClass}
                      type="text"
                      placeholder="Enter custom service details"
                      value={customServiceDetails}
                      onChange={(e) => setCustomServiceDetails(e.target.value)}
                    />
                  </div>
                ) : (
                  <div className="mb-3">
                    <label className={labelClass}>Service *</label>
                    <select
                      className={inputClass}
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                    >
                      <option value="">-- Select Service --</option>
                      {currentServices.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.name} ({'hsn' in service ? service.hsn : service.sac})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <button
                  className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                  onClick={handleAddService}
                  disabled={selectedCategory === 'OTHER' ? !customServiceDetails.trim() : !selectedService}
                >
                  + Add Service
                </button>
              </div>

            </div>

            {/* Right Column - Company & Bank */}
            <div className="space-y-4">
              {/* Company & Bank Details */}
              <div className="rounded-lg border border-border bg-card p-4">
                <h3 className="mb-3 text-base font-semibold">Company & Bank Details</h3>
                <div className="mb-3">
                  <label className={labelClass}>Company Name</label>
                  <input
                    className={inputClass}
                    type="text"
                    value={companyInfo.name}
                    onChange={(e) => handleCompanyChange('name', e.target.value)}
                  />
                </div>
                <div className="mb-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div>
                    <label className={labelClass}>Company GST</label>
                    <input
                      className={inputClass}
                      type="text"
                      value={companyInfo.gst}
                      onChange={(e) => handleCompanyChange('gst', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Company Phone</label>
                    <input
                      className={inputClass}
                      type="text"
                      value={companyInfo.phone}
                      onChange={(e) => handleCompanyChange('phone', e.target.value)}
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <label className={labelClass}>Company Email</label>
                  <input
                    className={inputClass}
                    type="email"
                    value={companyInfo.email}
                    onChange={(e) => handleCompanyChange('email', e.target.value)}
                  />
                </div>
                <div className="mb-3">
                  <label className={labelClass}>Company Address</label>
                  <textarea
                    className={`${inputClass} min-h-24`}
                    value={companyInfo.address}
                    onChange={(e) => handleCompanyChange('address', e.target.value)}
                  />
                </div>

                <h4 className="mb-2 mt-4 text-sm font-semibold">Bank Details</h4>
                <div className="mb-3">
                  <label className={labelClass}>Account Name</label>
                  <input
                    className={inputClass}
                    type="text"
                    value={companyInfo.bank.name}
                    onChange={(e) => handleBankChange('name', e.target.value)}
                  />
                </div>
                <div className="mb-3 grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div>
                    <label className={labelClass}>Account Number</label>
                    <input
                      className={inputClass}
                      type="text"
                      value={companyInfo.bank.account}
                      onChange={(e) => handleBankChange('account', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>IFSC</label>
                    <input
                      className={inputClass}
                      type="text"
                      value={companyInfo.bank.ifsc}
                      onChange={(e) => handleBankChange('ifsc', e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Branch</label>
                  <input
                    className={inputClass}
                    type="text"
                    value={companyInfo.bank.branch}
                    onChange={(e) => handleBankChange('branch', e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Full Width - Services List */}
            <div className="md:col-span-2">
              <div className="rounded-lg border border-border bg-card p-4">
                <h3 className="mb-3 text-base font-semibold">Services in Invoice ({invoiceData.services.length})</h3>

                {invoiceData.services.length === 0 ? (
                  <p className="text-sm text-muted-foreground">No services added yet</p>
                ) : (
                  <div className="space-y-3">
                    {invoiceData.services.map((service, index) => (
                      <div key={index} className="rounded-md border border-border p-3">
                        <div className="mb-1 flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold">{service.name}</span>
                          <button
                            className="rounded border border-border px-2 py-1 text-xs hover:bg-muted"
                            onClick={() => handleRemoveService(index)}
                          >
                            ✕
                          </button>
                        </div>
                        <div className="mb-2 text-xs text-muted-foreground">
                          {service.hsn?.includes('/') ? 'SAC' : 'HSN'}: {service.hsn}
                        </div>
                        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
                          <div>
                            <label className={labelClass}>Qty</label>
                            <input
                              className={inputClass}
                              type="number"
                              min="1"
                              value={service.quantity}
                              onChange={(e) =>
                                handleServiceChange(index, 'quantity', e.target.value)
                              }
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Rate (₹)</label>
                            <input
                              className={inputClass}
                              type="number"
                              min="0"
                              step="0.01"
                              value={service.rate}
                              onChange={(e) =>
                                handleServiceChange(index, 'rate', e.target.value)
                              }
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Tax %</label>
                            <input
                              className={inputClass}
                              type="number"
                              min="0"
                              step="1"
                              value={service.tax}
                              onChange={(e) =>
                                handleServiceChange(index, 'tax', e.target.value)
                              }
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Total</label>
                            <div className="rounded-md border border-border bg-muted px-3 py-2 text-sm font-semibold">
                              ₹
                              {(
                                service.quantity * service.rate +
                                (service.quantity * service.rate * (service.tax || 0)) / 100
                              ).toFixed(2)}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Summary */}
                <div className="mt-4 rounded-md border border-border p-3">
                  <div className="flex items-center justify-between py-1 text-sm">
                    <span>Subtotal:</span>
                    <span>
                      ₹
                      {invoiceData.services
                        .reduce((sum, s) => sum + s.quantity * s.rate, 0)
                        .toFixed(2)}
                    </span>
                  </div>
                    <div className="flex items-center justify-between py-1 text-sm">
                    <span>Tax:</span>
                    <span>
                      ₹
                      {invoiceData.services
                        .reduce(
                          (sum, s) =>
                            sum +
                            (s.quantity * s.rate * (s.tax || 0)) / 100,
                          0
                        )
                        .toFixed(2)}
                    </span>
                  </div>
                    <div className="mt-2 flex items-center justify-between border-t border-border pt-2 text-base font-semibold">
                    <span>Total Amount:</span>
                    <span>₹{calculateTotal().toFixed(2)}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                  <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                      className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                    onClick={() => setShowInvoice(true)}
                    disabled={!invoiceData.customer.name || invoiceData.services.length === 0}
                  >
                    👁️ Preview Invoice
                  </button>
                  <button
                      className="rounded-md border border-border bg-background px-4 py-2 text-sm font-medium hover:bg-muted"
                    onClick={() =>
                      (() => {
                        setInvoiceData({
                          invoiceNumber: 'INV-001',
                          date: new Date().toISOString().split('T')[0],
                          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
                            .toISOString()
                            .split('T')[0],
                          customer: {
                            name: '',
                            phone: '',
                            gst: '',
                            address: '',
                          },
                          services: [],
                          notes: '',
                        });
                        setCompanyInfo({
                          ...COMPANY_INFO,
                          bank: { ...COMPANY_INFO.bank },
                        });
                      })()
                    }
                  >
                    🔄 Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminPanel;
