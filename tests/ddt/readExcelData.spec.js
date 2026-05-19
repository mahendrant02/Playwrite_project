import {test}from"@playwright/test"
import excel from "exceljs"
import path from "node:path"

// test("ReadExcel", async () => {

// let book =new excel.Workbook()

// await book.xlsx.readFile(
//     path.join(__dirname,"../../TestData/Exceldata.xlsx")
// )
// let sheet =book.getWorksheet("Sheet1")
// let  data= sheet.getRow(1).getCell(1).toString()
// console.log(data)
// })


test("create excel and enter data", async () => {

    // Create workbook
    let book = new excel.Workbook()

    // Create new sheet
    let sheet = book.addWorksheet("Sheet1")

    // Add header row
    sheet.addRow(["Username", "Password"])

    // Add data rows
    sheet.addRow(["admin", "admin123"])
    sheet.addRow(["mahi", "test123"])

    // Add values using cells
    sheet.getCell("A4").value = "playwright"
    sheet.getCell("B4").value = "exceljs"

    // Save excel file
    await book.xlsx.writeFile(
        path.join(__dirname, "../../TestData/NewExcelData.xlsx")
    )

    console.log("Excel file created successfully")

})