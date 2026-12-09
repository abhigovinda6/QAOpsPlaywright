import ExcelJS from "exceljs";
import { test, expect } from "@playwright/test";

const filePath = "/Users/abhishekgovindarajulu/Downloads/download.xlsx";

async function readExcel(filePath, sheetName, searchText) {
  let output = { row: -1, column: -1 };
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(filePath);
  const worksheet = workbook.getWorksheet(sheetName);

  worksheet.eachRow((row, rowNumber) => {
    row.eachCell((cell, colNumber) => {
      if (cell.value === searchText) {
        output.row = rowNumber;
        output.column = colNumber;
      }
    });
  });
  return output;
}

async function writeExcel(filePath, sheetName, searchText, replaceText, change) {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(filePath);
  const worksheet = workbook.getWorksheet(sheetName);
  const output = await readExcel(filePath, sheetName, searchText);
  if (output.row === -1) {
    throw new Error(`"${searchText}" not found in sheet "${sheetName}"`);
  }
  const cell = worksheet.getCell(output.row, output.column + change.colChange);
  cell.value = replaceText;
  await workbook.xlsx.writeFile(filePath);
}

test("Upload download excel validation", async ({ page }) => {
  const textSearch = "Mango";
  const updateValue = "350";

  await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");

  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download" }).click();
  const dl = await download; //At this point dl is just a handle to that temp file. Nothing has put it at
  await dl.saveAs(filePath); //This copies the temp file to the path you chose, so ExcelJS can open it, edit it, and you can upload it again

  // ✅ Ensure the edit finishes before upload
  await writeExcel(filePath, "Sheet1", textSearch, updateValue, { rowChange: 0, colChange: 2 });

  await page.locator("#fileinput").setInputFiles(filePath);

  const desiredRow = await page.getByRole("row").filter({ has: page.getByText(textSearch) });
  await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updateValue);
});
