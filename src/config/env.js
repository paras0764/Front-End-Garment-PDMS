export const appConfig = {
  googleApiKey: import.meta.env.VITE_GOOGLE_API_KEY || '',
  googleSheetId: import.meta.env.VITE_GOOGLE_SHEET_ID || '',
  lotImageSheetId: import.meta.env.VITE_LOT_IMAGE_SHEET_ID || '1yHVieyNb7A5rds3oBEaUlfxxgG04QetLpb8T9g_xQPw',
  lotImageSheetName: import.meta.env.VITE_LOT_IMAGE_SHEET_NAME || 'Sheet34',
  lotImageRange: import.meta.env.VITE_LOT_IMAGE_RANGE || 'B:C',
  poSheetId: import.meta.env.VITE_PO_SHEET_ID || '1fKSwGBIpzWEFk566WRQ4bzQ0anJlmasoY8TwrTLQHXI',
  poDataRange: import.meta.env.VITE_PO_DATA_RANGE || 'PO_Items!A:I',
  indexSheetId: import.meta.env.VITE_INDEX_SHEET_ID || '1Hj3JeJEKB43aYYWv8gk2UhdU6BWuEQfCg5pBlTdBMNA',
  indexRange: import.meta.env.VITE_INDEX_RANGE || 'Index!A1:Z',
  cuttingSheetId: import.meta.env.VITE_CUTTING_SHEET_ID || '1Hj3JeJEKB43aYYWv8gk2UhdU6BWuEQfCg5pBlTdBMNA',
  cuttingTab: import.meta.env.VITE_CUTTING_TAB || 'Cutting',
};
