import Papa from 'papaparse';
import * as XLSX from 'xlsx';

/**
 * Export data to CSV file
 */
export function exportToCSV<T extends Record<string, any>>(
  data: T[],
  filename: string,
  columns?: { key: keyof T; label: string }[]
) {
  // Transform data if columns are specified
  const exportData = columns
    ? data.map(row => {
        const transformed: Record<string, any> = {};
        columns.forEach(col => {
          transformed[col.label] = row[col.key];
        });
        return transformed;
      })
    : data;

  const csv = Papa.unparse(exportData);
  downloadFile(csv, `${filename}.csv`, 'text/csv');
}

/**
 * Export data to Excel file
 */
export function exportToExcel<T extends Record<string, any>>(
  data: T[],
  filename: string,
  columns?: { key: keyof T; label: string }[]
) {
  // Transform data if columns are specified
  const exportData = columns
    ? data.map(row => {
        const transformed: Record<string, any> = {};
        columns.forEach(col => {
          transformed[col.label] = row[col.key];
        });
        return transformed;
      })
    : data;

  const worksheet = XLSX.utils.json_to_sheet(exportData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Data');
  
  XLSX.writeFile(workbook, `${filename}.xlsx`);
}

/**
 * Helper function to download a file
 */
function downloadFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
