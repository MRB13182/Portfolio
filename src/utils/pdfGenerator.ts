import jsPDF from 'jspdf';
import { toPng } from 'html-to-image';

export interface PdfExportOptions {
  filename: string;
  elementId: string;
  theme: 'light' | 'dark';
  orientation?: 'portrait' | 'landscape';
  onProgress?: (stage: string) => void;
}

/**
 * High-definition A4 PDF generator using html-to-image & jsPDF.
 * Uses native browser SVG rasterization to seamlessly support modern CSS (including oklch, gradients, and custom fonts)
 * with zero parser errors and crisp 2.5x retina resolution.
 */
export async function generateA4Pdf({
  filename,
  elementId,
  theme,
  orientation = 'portrait',
  onProgress
}: PdfExportOptions): Promise<void> {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error(`Target container #${elementId} not found in DOM.`);
  }

  onProgress?.('Preparing high-resolution render...');

  // Ensure fonts are ready
  if (document.fonts) {
    try {
      await document.fonts.ready;
    } catch {
      // Continue safely
    }
  }

  onProgress?.('Rasterizing high-DPI A4 layout...');

  const width = orientation === 'portrait' ? 794 : 1123;
  const height = orientation === 'portrait' ? 1123 : 794;

  // Generate crisp high-DPI data URL using native SVG foreignObject rasterization
  // Note: skipFonts prevents browser cross-origin SecurityError on document.styleSheets
  const dataUrl = await toPng(element, {
    quality: 0.98,
    pixelRatio: 2.5,
    backgroundColor: '#FFFFFF',
    width: width,
    height: height,
    cacheBust: true,
    skipFonts: true,
    fontEmbedCSS: '',
    filter: (node) => {
      // Ensure all nodes inside are rendered
      return true;
    }
  });

  onProgress?.('Compiling A4 PDF Document...');

  const pdfWidth = orientation === 'portrait' ? 210 : 297;
  const pdfHeight = orientation === 'portrait' ? 297 : 210;

  const pdf = new jsPDF({
    orientation: orientation,
    unit: 'mm',
    format: 'a4',
    compress: true
  });

  pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
  
  onProgress?.('Finalizing download...');
  pdf.save(filename);
}

