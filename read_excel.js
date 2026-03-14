const path = require('path');
// Try to use xlsx if available, otherwise use a simple COM approach
let XLSX;
try {
    XLSX = require('xlsx');
} catch(e) {
    // Install it first
    require('child_process').execSync('npm install xlsx', { stdio: 'inherit' });
    XLSX = require('xlsx');
}

const file = 'D:\\HWZN_Work\\Dawar\\توزيع_عيديات_دوار_السعادة (6).xlsx';
const wb = XLSX.readFile(file);
const sheetName = wb.SheetNames[0];
const ws = wb.Sheets[sheetName];
const data = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });

console.log('SHEET:', sheetName);
console.log('ROWS:', data.length);
data.forEach((row, i) => {
    console.log(`ROW${i}:`, JSON.stringify(row));
});
