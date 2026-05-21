import React, { useState } from 'react';
import { ReceiptZone } from './ReceiptZone';
import * as XLSX from 'xlsx';

function ExportButton({ receiptList }) {
  function handleClick() {
    const rows = receiptList.map((receipt) => ({
      Description: receipt.description,
      Amount: receipt.amount,
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, 'Receipts');
    XLSX.writeFile(workbook, 'Receipts_Export.xlsx');
  }

  return (
    <div>
      <button onClick={handleClick} disabled={receiptList.length === 0}>
        Export to Excel
      </button>
    </div>
  );
}

export default ExportButton;
