import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const generateTicketPDF = async (ticketRef, filename = 'travel-ticket.pdf') => {
  if (!ticketRef?.current) return;

  const canvas = await html2canvas(ticketRef.current, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
  });

  const imgData = canvas.toDataURL('image/png');

  const pdf = new jsPDF('p', 'mm', 'a4');
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

  pdf.addImage(imgData, 'PNG', 0, 10, pdfWidth, pdfHeight);
  pdf.save(filename);
};

export default generateTicketPDF;