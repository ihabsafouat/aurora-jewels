/**
 * Aurora order notifications — Google Apps Script web app.
 *
 * What it does when the website sends an order:
 *   1. adds a row to the "Orders" sheet of this spreadsheet (your full order log)
 *   2. emails you a summary
 *   3. sends the same summary to your Telegram
 *
 * Set these in: Project Settings (gear icon) → Script properties
 *   TELEGRAM_TOKEN    the bot token from @BotFather
 *   TELEGRAM_CHAT_ID  your chat id (see the setup guide)
 *   NOTIFY_EMAIL      where to email orders (you can list several, comma-separated)
 *   SHARED_SECRET     optional: a word that must match the site's ORDER_WEBHOOK_SECRET
 *
 * Leave any property out to skip that channel (e.g. no TELEGRAM_TOKEN → no Telegram).
 */

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var props = PropertiesService.getScriptProperties();

    var secret = props.getProperty('SHARED_SECRET');
    if (secret && String(data.secret || '') !== secret) {
      return ContentService.createTextOutput('forbidden');
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName('Orders') || ss.insertSheet('Orders');
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Date', 'Order ID', 'Name', 'Phone', 'City', 'Address',
                       'Items', 'Delivery (DH)', 'Total (DH)']);
      sheet.setFrozenRows(1);
    }

    var items = (data.items || []).map(function (i) {
      return i.qty + ' x ' + i.name + (i.price ? ' (' + i.price + ' DH)' : ' (gift)');
    }).join(' | ');

    // Leading apostrophe keeps the phone's leading 0 as text in the sheet.
    sheet.appendRow([new Date(), data.id || '', data.name || '', "'" + (data.phone || ''),
                     data.city || '', data.address || '', items,
                     data.shippingFee || 0, data.total || 0]);

    var summary =
      'Order ' + (data.id || '') + '\n' +
      (data.name || '') + ' — ' + (data.phone || '') + '\n' +
      (data.city || '') + ': ' + (data.address || '') + '\n' +
      items + '\n' +
      'Delivery: ' + (data.shippingFee || 0) + ' DH | Total: ' + (data.total || 0) + ' DH (paiement à la livraison)';

    var email = props.getProperty('NOTIFY_EMAIL');
    if (email) {
      MailApp.sendEmail(email, 'New Aurora order — ' + (data.id || ''), summary);
    }

    var token = props.getProperty('TELEGRAM_TOKEN');
    var chat = props.getProperty('TELEGRAM_CHAT_ID');
    if (token && chat) {
      UrlFetchApp.fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
        method: 'post',
        payload: { chat_id: chat, text: '🌸 New order\n' + summary },
        muteHttpExceptions: true
      });
    }

    return ContentService.createTextOutput('ok');
  } catch (err) {
    return ContentService.createTextOutput('error: ' + err);
  }
}

function doGet() {
  return ContentService.createTextOutput('Aurora order webhook is running.');
}
