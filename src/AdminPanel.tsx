import { useState } from 'react';
import './AdminPanel.css';
import Invoice from './Invoice';
import { SERVICE_CATALOG } from './types';
import type { Invoice as InvoiceType, Service } from './types';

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

  const calculateTotal = () => {
    return invoiceData.services.reduce((sum, service) => {
      const subtotal = service.quantity * service.rate;
      const tax = subtotal * ((service.tax || 0) / 100);
      return sum + subtotal + tax;
    }, 0);
  };

  return (
    <div className="admin-layout">
      {showInvoice ? (
        <div className="invoice-view">
          <button
            className="back-button"
            onClick={() => setShowInvoice(false)}
          >
            ← Back to Admin Panel
          </button>
          <Invoice invoiceData={invoiceData} />
        </div>
      ) : (
        <div className="admin-panel">
          <div className="admin-header">
            <h1>📋 Invoice Generator</h1>
            <p>Create professional invoices with HSN/SAC codes</p>
          </div>

          <div className="admin-container">
            {/* Left Column - Form */}
            <div className="form-section">
              {/* Invoice Details */}
              <div className="form-group-box">
                <h3>Invoice Details</h3>
                <div className="form-row">
                  <div className="form-field">
                    <label>Invoice Number</label>
                    <input
                      type="text"
                      value={invoiceData.invoiceNumber}
                      onChange={(e) => handleInvoiceChange('invoiceNumber', e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label>Date</label>
                    <input
                      type="date"
                      value={invoiceData.date}
                      onChange={(e) => handleInvoiceChange('date', e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label>Due Date</label>
                    <input
                      type="date"
                      value={invoiceData.dueDate}
                      onChange={(e) => handleInvoiceChange('dueDate', e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Customer Details */}
              <div className="form-group-box">
                <h3>Customer Details</h3>
                <div className="form-field">
                  <label>Customer Name *</label>
                  <input
                    type="text"
                    placeholder="Enter customer name"
                    value={invoiceData.customer.name}
                    onChange={(e) => handleCustomerChange('name', e.target.value)}
                  />
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label>Phone</label>
                    <input
                      type="tel"
                      placeholder="Phone number"
                      value={invoiceData.customer.phone}
                      onChange={(e) => handleCustomerChange('phone', e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label>GST</label>
                    <input
                      type="text"
                      placeholder="GST number"
                      value={invoiceData.customer.gst}
                      onChange={(e) => handleCustomerChange('gst', e.target.value)}
                    />
                  </div>
                </div>
                <div className="form-field">
                  <label>Address</label>
                  <textarea
                    placeholder="Customer address"
                    value={invoiceData.customer.address}
                    onChange={(e) => handleCustomerChange('address', e.target.value)}
                  />
                </div>
              </div>

              {/* Add Services */}
              <div className="form-group-box">
                <h3>Add Services</h3>
                <div className="form-field">
                  <label>Category</label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => {
                      setSelectedCategory(e.target.value);
                      setSelectedService('');
                    }}
                  >
                    <option value="MOBILE">Mobile Sales & Service</option>
                    <option value="COMPUTER">Computer Sales & Service</option>
                    <option value="ASSEMBLY">Assembling & Technical Services</option>
                    <option value="SOFTWARE">Software / IT / Technology Services</option>
                    <option value="DIGITAL">Digital Services</option>
                    <option value="ELECTRONICS">Sales of Electronics & Gadgets</option>
                  </select>
                </div>

                <div className="form-field">
                  <label>Service *</label>
                  <select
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

                <button className="add-service-btn" onClick={handleAddService}>
                  + Add Service
                </button>
              </div>
            </div>

            {/* Right Column - Services List */}
            <div className="services-section">
              <div className="services-box">
                <h3>Services in Invoice ({invoiceData.services.length})</h3>

                {invoiceData.services.length === 0 ? (
                  <p className="empty-message">No services added yet</p>
                ) : (
                  <div className="services-list">
                    {invoiceData.services.map((service, index) => (
                      <div key={index} className="service-item">
                        <div className="service-header">
                          <span className="service-name">{service.name}</span>
                          <button
                            className="remove-btn"
                            onClick={() => handleRemoveService(index)}
                          >
                            ✕
                          </button>
                        </div>
                        <div className="service-code">
                          {service.hsn?.includes('/') ? 'SAC' : 'HSN'}: {service.hsn}
                        </div>
                        <div className="service-inputs">
                          <div className="input-group">
                            <label>Qty</label>
                            <input
                              type="number"
                              min="1"
                              value={service.quantity}
                              onChange={(e) =>
                                handleServiceChange(index, 'quantity', e.target.value)
                              }
                            />
                          </div>
                          <div className="input-group">
                            <label>Rate (₹)</label>
                            <input
                              type="number"
                              min="0"
                              step="0.01"
                              value={service.rate}
                              onChange={(e) =>
                                handleServiceChange(index, 'rate', e.target.value)
                              }
                            />
                          </div>
                          <div className="input-group">
                            <label>Tax %</label>
                            <input
                              type="number"
                              min="0"
                              step="1"
                              value={service.tax}
                              onChange={(e) =>
                                handleServiceChange(index, 'tax', e.target.value)
                              }
                            />
                          </div>
                          <div className="service-total">
                            <label>Total</label>
                            <div className="total-value">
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
                <div className="summary-box">
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <span>
                      ₹
                      {invoiceData.services
                        .reduce((sum, s) => sum + s.quantity * s.rate, 0)
                        .toFixed(2)}
                    </span>
                  </div>
                  <div className="summary-row">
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
                  <div className="summary-row total">
                    <span>Total Amount:</span>
                    <span>₹{calculateTotal().toFixed(2)}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="action-buttons">
                  <button
                    className="preview-btn"
                    onClick={() => setShowInvoice(true)}
                    disabled={!invoiceData.customer.name || invoiceData.services.length === 0}
                  >
                    👁️ Preview Invoice
                  </button>
                  <button
                    className="reset-btn"
                    onClick={() =>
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
                      })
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
