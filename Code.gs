// Google Apps Script for handling form submissions
// This script saves form responses to a Google Sheet

function doGet(e) {
  try {
    const name = e.parameter.name || '';
    const email = e.parameter.email || '';
    const phone = e.parameter.phone || '';
    
    // Append to sheet
    appendToSheet(name, email, phone);
    
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: 'Response submitted successfully'
    })).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  try {
    // For POST requests, get parameters from the body
    const name = e.parameter.name || '';
    const email = e.parameter.email || '';
    const phone = e.parameter.phone || '';
    
    // Append to sheet
    appendToSheet(name, email, phone);
    
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: 'Response submitted successfully'
    })).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function appendToSheet(name, email, phone) {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName('Responses');
  
  // Create sheet if it doesn't exist
  if (!sheet) {
    sheet = spreadsheet.insertSheet('Responses');
    
    // Add headers with bold formatting
    const headerRange = sheet.getRange(1, 1, 1, 4);
    headerRange.setValues([['Timestamp', 'Name', 'Email', 'Phone']]);
    
    // Make header bold
    headerRange.setFontWeight('bold');
    
    // Set column widths for better readability
    sheet.setColumnWidth(1, 150);
    sheet.setColumnWidth(2, 150);
    sheet.setColumnWidth(3, 200);
    sheet.setColumnWidth(4, 150);
  }
  
  // Get the next empty row
  const lastRow = sheet.getLastRow();
  const nextRow = lastRow + 1;
  
  // Create timestamp
  const timestamp = new Date().toLocaleString();
  
  // Append the new row
  sheet.getRange(nextRow, 1, 1, 4).setValues([[timestamp, name, email, phone]]);
}
