export type OCRResult = {
  text: string;
  merchant?: string;
  total?: number;
  date?: string;
};

export async function runOCR(file: File): Promise<OCRResult> {
  const filename = file.name.toLowerCase();
  if (filename.includes("tokped")) {
    return {
      text: "Tokopedia - Total 85.000",
      merchant: "Tokopedia",
      total: 85000,
      date: new Date().toISOString()
    };
  }

  return {
    text: "Struk belanja - Total 45.000",
    merchant: "Merchant",
    total: 45000,
    date: new Date().toISOString()
  };
}
