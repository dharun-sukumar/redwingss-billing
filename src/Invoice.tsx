import { useRef } from 'react';
import type { CompanyInfo, Invoice as InvoiceType } from './types';
import logoMain from './assets/logo-main.png';

interface InvoiceProps {
  invoiceData: InvoiceType;
  companyInfo: CompanyInfo;
}

function Invoice({ invoiceData, companyInfo }: InvoiceProps) {
  const invoiceRef = useRef<HTMLDivElement>(null);

  const formatDate = (dateString: string) => {
    const date = new Date(`${dateString}T00:00:00`);
    const day = String(date.getDate()).padStart(2, '0');
    const month = date.toLocaleString('default', { month: 'long' });
    const year = date.getFullYear();
    const superScript =
      day === '1' || day === '21' || day === '31'
        ? 'st'
        : day === '2' || day === '22'
          ? 'nd'
          : day === '3' || day === '23'
            ? 'rd'
            : 'th';
    return { day, superScript, month, year };
  };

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

  const handlePrint = () => {
    window.print();
  };

  const dateInfo = formatDate(invoiceData.date);
  const dueDateInfo = formatDate(invoiceData.dueDate);
  return (
    <div className="printable-invoice-wrapper flex min-h-screen flex-col items-center overflow-x-auto bg-[#f5f5f5] px-5 py-10 font-[Arial,sans-serif] print:block print:min-h-0 print:bg-white print:p-0">
      <div
        ref={invoiceRef}
        className="printable-invoice mx-auto box-border w-[210mm] min-h-[297mm] max-w-[210mm] bg-white p-10 shadow-[0_2px_8px_rgba(0,0,0,0.1)] print:shadow-none"
      >
        <div className="mb-[30px] flex items-center justify-between border-b-[3px] border-b-[#1B1B4D] pb-[15px] max-md:flex-col max-md:items-start max-md:gap-[15px] print:flex-row print:items-center print:justify-between print:gap-0">
          <div className="flex items-center">
            <div className="h-20 w-[120px]">
              <img src={logoMain} alt="Red Wingss Techverse Logo" />
            </div>
          </div>
          <div>
            <h1 className="m-0 text-5xl font-bold text-[#1B1B4D] max-md:text-4xl">INVOICE</h1>
          </div>
        </div>

        <div className="mb-5 text-sm leading-[1.8]">
          <p className="my-[5px]"><strong className="font-semibold">Date:</strong> {dateInfo.day}<sup className="align-super text-[0.8em]">{dateInfo.superScript}</sup> {dateInfo.month} {dateInfo.year}</p>
          <p className="my-[5px]"><strong className="font-semibold">Invoice No:</strong> {invoiceData.invoiceNumber}</p>
          <p className="my-[5px]"><strong className="font-semibold">GST:</strong> {companyInfo.gst}</p>
        </div>

        <div className="mb-[30px]">
          <h3 className="mb-[10px] text-sm font-bold">Invoice To</h3>
          <h4 className="mb-2 text-base font-bold text-black">{invoiceData.customer.name}</h4>
          <p className="m-0 text-[13px] leading-[1.6] text-[#333]">
            {invoiceData.customer.phone && <>PH : {invoiceData.customer.phone}<br/></>}
            {invoiceData.customer.gst && <>GST: {invoiceData.customer.gst}<br/></>}
            {invoiceData.customer.address && invoiceData.customer.address}
          </p>
        </div>

        <div className="my-[30px] w-full [border-collapse:collapse] break-inside-avoid">
          <table className="printable-table w-full table-auto border border-black text-[13px] [border-collapse:collapse]">
            <colgroup>
              <col style={{ width: '50%' }} />
              <col style={{ width: '25%' }} />
              <col style={{ width: '25%' }} />
            </colgroup>
            <thead className="bg-[#f9f9f9]">
              <tr>
                <th className="border border-black bg-white p-3 text-center font-bold max-md:p-2">Services</th>
                <th className="border border-black bg-white p-3 text-center font-bold max-md:p-2">HSN/SAC</th>
                <th className="border border-black bg-white p-3 text-center font-bold max-md:p-2">Price</th>
              </tr>
            </thead>
            <tbody>
              {invoiceData.services.map((item, index) => (
                <tr key={`${item.id}-${index}`}>
                  <td className="h-[30px] whitespace-normal break-words border border-black p-3 text-left max-md:p-2">
                    {item.name} (Qty: {item.quantity} @ ₹{item.rate.toFixed(2)})
                  </td>
                  <td className="h-[30px] border border-black p-3 text-center max-md:p-2">{item.hsn}</td>
                  <td className="h-[30px] border border-black p-3 pr-[15px] text-right max-md:p-2">
                    ₹{((item.quantity * item.rate * (100 + (item.tax || 0))) / 100).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="my-5 flex justify-end break-inside-avoid">
          <div className="flex w-full border border-black">
            <span className="flex-1 border-r border-black bg-[#1B1B4D] p-[15px] text-center text-sm font-bold text-white">TOTAL AMOUNT</span>
            <span className="basis-1/4 bg-[#E31C23] p-[15px] text-center text-sm font-bold text-white">₹ {totalAmount.toFixed(2)}</span>
          </div>
        </div>

        <div className="my-[15px] text-[13px] break-inside-avoid">
          <p className="m-0"><strong className="font-semibold">Payment Due Date:</strong> {dueDateInfo.day}<sup className="align-super text-[0.8em]">{dueDateInfo.superScript}</sup> {dueDateInfo.month} {dueDateInfo.year}</p>
        </div>

        <div className="mt-[25px] flex gap-10 border-t border-t-[#ccc] pt-[15px] break-inside-avoid max-md:flex-col max-md:gap-5 print:block">
          <div className="flex-1">
            <h4 className="mb-3 text-[13px] font-bold uppercase">PAYMENT INFORMATION</h4>
            <p className="my-2 text-xs leading-[1.6]">Bank Account Name : <span className="font-bold text-[#E31C23]">{companyInfo.bank.name}</span></p>
            <p className="my-2 text-xs leading-[1.6]">Account Number : {companyInfo.bank.account}</p>
            <p className="my-2 text-xs leading-[1.6]">IFSC Code : {companyInfo.bank.ifsc}</p>
            <p className="my-2 text-xs leading-[1.6]">Branch Location : {companyInfo.bank.branch}</p>
          </div>
          <div className="flex-1">
            <h4 className="mb-3 text-[13px] font-bold uppercase">ADDRESS</h4>
            <p className="my-2 text-xs leading-[1.6]">{companyInfo.address}<br/>
            Email ID: {companyInfo.email}<br/>
            Contact No. : {companyInfo.phone}</p>
          </div>
        </div>
      </div>

      <button
        className="no-print mt-[30px] cursor-pointer rounded-[5px] border-none bg-[#1B1B4D] px-[30px] py-3 text-base font-bold text-white transition-colors duration-300 hover:bg-[#E31C23] print:hidden"
        onClick={handlePrint}
      >
        🖨️ Print Bill
      </button>
    </div>
  );
}

export default Invoice;
