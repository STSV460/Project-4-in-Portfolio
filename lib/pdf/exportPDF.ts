import type { PageSize } from '@/types';

const PAGE_DIMS: Record<PageSize, { width: number; height: number; mmW: number; mmH: number }> = {
  A4: { width: 794, height: 1123, mmW: 210, mmH: 297 },
  Letter: { width: 816, height: 1056, mmW: 215.9, mmH: 279.4 },
};

export async function exportToPDF(
  element: HTMLElement,
  pageSize: PageSize,
  filename = 'resume.pdf'
): Promise<void> {
  const html2canvas = (await import('html2canvas')).default;
  const { jsPDF } = await import('jspdf');

  const dims = PAGE_DIMS[pageSize];

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    allowTaint: false,
    logging: false,
    width: dims.width,
    windowWidth: dims.width,
    backgroundColor: '#ffffff',
  });

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: pageSize === 'A4' ? 'a4' : 'letter',
  });

  const imgData = canvas.toDataURL('image/jpeg', 0.95);
  const pageHeightPx = dims.height * 2; // scale:2
  const totalPages = Math.ceil(canvas.height / pageHeightPx);

  for (let i = 0; i < totalPages; i++) {
    if (i > 0) pdf.addPage();

    const srcY = i * pageHeightPx;
    const srcH = Math.min(pageHeightPx, canvas.height - srcY);

    const sliceCanvas = document.createElement('canvas');
    sliceCanvas.width = canvas.width;
    sliceCanvas.height = srcH;
    const ctx = sliceCanvas.getContext('2d')!;
    ctx.drawImage(canvas, 0, srcY, canvas.width, srcH, 0, 0, canvas.width, srcH);

    const sliceData = sliceCanvas.toDataURL('image/jpeg', 0.95);
    const sliceHeightMM = (srcH / (dims.height * 2)) * dims.mmH;
    pdf.addImage(sliceData, 'JPEG', 0, 0, dims.mmW, sliceHeightMM);
  }

  pdf.save(filename);
  void imgData;
}
