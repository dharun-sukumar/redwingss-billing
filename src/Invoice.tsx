import { useRef } from 'react';
import './Invoice.css';
import type { Invoice as InvoiceType } from './types';
import { COMPANY_INFO } from './types';
import logoMain from './assets/logo-main.png';

interface InvoiceProps {
  invoiceData: InvoiceType;
}

function Invoice({ invoiceData }: InvoiceProps) {
  const invoiceRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    const printWindow = window.open('', '', 'height=1200,width=900');
    if (printWindow && invoiceRef.current) {
      printWindow.document.write(
        `<!DOCTYPE html>
        <html>
        <head>
          <title>Invoice - ${invoiceData.invoiceNumber}</title>
          <link rel="stylesheet" href="${window.location.origin}/src/Invoice.css">
          <style>
            body { margin: 0; padding: 20px; font-family: Arial, sans-serif; }
            @media print {
              body { margin: 0; padding: 20px; }
            }
          </style>
        </head>
        <body>`
      );
      printWindow.document.write(invoiceRef.current.innerHTML);
      printWindow.document.write('</body></html>');
      printWindow.document.close();
      setTimeout(() => {
        printWindow.print();
        printWindow.close();
      }, 250);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString + 'T00:00:00');
    const day = String(date.getDate()).padStart(2, '0');
    const month = date.toLocaleString('default', { month: 'long' });
    const year = date.getFullYear();
    const superScript = day === '1' || day === '21' || day === '31' ? 'st' : day === '2' || day === '22' ? 'nd' : day === '3' || day === '23' ? 'rd' : 'th';
    return { day, superScript, month, year };
  };

  const dateInfo = formatDate(invoiceData.date);
  const dueDateInfo = formatDate(invoiceData.dueDate);

  const calculateSubtotal = () => {
    return invoiceData.services.reduce((sum, service) => sum + service.quantity * service.rate, 0);
  };

  const calculateTax = () => {
    return invoiceData.services.reduce(
      (sum, service) => sum + (service.quantity * service.rate * (service.tax || 0)) / 100,
      0
    );
  };

  const totalAmount = calculateSubtotal() + calculateTax();

  return (
    <div className="invoice-container">
      <div ref={invoiceRef} className="invoice">
        {/* Header */}
        <div className="invoice-header">
          <div className="logo-section">
            <div className="logo">
              <img src={logoMain} alt="Red Wingss Techverse Logo" />
            </div>
          </div>
          <div className="invoice-title">
            <h1>INVOICE</h1>
          </div>
        </div>

        {/* Invoice Details */}
        <div className="invoice-details">
          <p><strong>Date:</strong> {dateInfo.day}<sup>{dateInfo.superScript}</sup> {dateInfo.month} {dateInfo.year}</p>
          <p><strong>Invoice No:</strong> {invoiceData.invoiceNumber}</p>
          <p><strong>GST:</strong> {COMPANY_INFO.gst}</p>
        </div>

        {/* Invoice To Section */}
        <div className="invoice-to">
          <h3>Invoice To</h3>
          <h4>{invoiceData.customer.name}</h4>
          <p className="company-details">
            {invoiceData.customer.phone && <>PH : {invoiceData.customer.phone}<br/></>}
            {invoiceData.customer.gst && <>GST: {invoiceData.customer.gst}<br/></>}
            {invoiceData.customer.address && invoiceData.customer.address}
          </p>
        </div>

        {/* Services Table */}
        <div className="invoice-table">
          <table>
            <thead>
              <tr>
                <th className="services-header">Services</th>
                <th className="hsn-header">HSN/SAC</th>
                <th className="price-header">Price</th>
              </tr>
            </thead>
            <tbody>
              {invoiceData.services.map((item, index) => (
                <tr key={index}>
                  <td className="service-cell">{item.name} (Qty: {item.quantity} @ ₹{item.rate.toFixed(2)})</td>
                  <td className="hsn-cell">{item.hsn}</td>
                  <td className="price-cell">
                    ₹{((item.quantity * item.rate * (100 + (item.tax || 0))) / 100).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Total Amount */}
        <div className="total-section">
          <div className="total-row">
            <span className="total-label">TOTAL AMOUNT</span>
            <span className="total-amount">₹ {totalAmount.toFixed(2)}</span>
          </div>
        </div>

        {/* Due Date */}
        <div className="due-date">
          <p><strong>Payment Due Date:</strong> {dueDateInfo.day}<sup>{dueDateInfo.superScript}</sup> {dueDateInfo.month} {dueDateInfo.year}</p>
        </div>

        {/* Payment & Address Section */}
        <div className="payment-section">
          <div className="payment-info">
            <h4>PAYMENT INFORMATION</h4>
            <p><strong>Bank Account Name :</strong> <span className="red-text">{COMPANY_INFO.bank.name}</span></p>
            <p><strong>Account Number :</strong> {COMPANY_INFO.bank.account}</p>
            <p><strong>IFSC Code :</strong> {COMPANY_INFO.bank.ifsc}</p>
            <p><strong>Branch Location :</strong> {COMPANY_INFO.bank.branch}</p>
          </div>
          <div className="address-info">
            <h4>ADDRESS</h4>
            <p>{COMPANY_INFO.address}<br/>
            Email ID: {COMPANY_INFO.email}<br/>
            Contact No. : {COMPANY_INFO.phone}</p>
          </div>
        </div>
      </div>

      {/* Print Button */}
      <button className="print-btn" onClick={handlePrint}>
        🖨️ Print Bill
      </button>
    </div>
  );
}

export default Invoice;
