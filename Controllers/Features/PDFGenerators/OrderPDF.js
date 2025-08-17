function OrderPDF(order) {
  // Extract order details
  const { n_command, createdAt, supplements = [], materials = [], user, address, city, region, country, postal, phone } = order;

  // Generate supplement rows
  let supRows = supplements.length
    ? supplements.map(item => `
        <tr>
          <td class="py-2 px-4 border-b">${item.name}</td>
          <td class="py-2 px-4 border-b text-center">${item.qty}</td>
          <td class="py-2 px-4 border-b text-right">MAD ${item.price.toFixed(2)}</td>
          <td class="py-2 px-4 border-b text-right"MAD ${(item.price * item.qty).toFixed(2)}</td>
        </tr>
      `).join('')
    : '<tr><td colspan="4" class="py-2 px-4 text-center">No supplements</td></tr>';

  let matRows = materials.length
    ? materials.map(item => `
        <tr>
          <td class="py-2 px-4 border-b">${item.name}</td>
          <td class="py-2 px-4 border-b text-center">${item.qty}</td>
          <td class="py-2 px-4 border-b text-right">MAD ${item.price.toFixed(2)}</td>
          <td class="py-2 px-4 border-b text-right">MAD ${(item.price * item.qty).toFixed(2)}</td>
        </tr>
      `).join('')
    : '<tr><td colspan="4" class="py-2 px-4 text-center">No materials</td></tr>';

  const totalSup = supplements.reduce((sum, item) => sum + (item.price * item.qty), 0).toFixed(2);
  const totalMat = materials.reduce((sum, item) => sum + (item.price * item.qty), 0).toFixed(2);
  const grandTotal = (parseFloat(totalSup) + parseFloat(totalMat)).toFixed(2);

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Shopping Order</title>
      <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
      <style>
        @page {
          size: A4;
          margin: 20mm;
        }
        body {
          font-family: Arial, sans-serif;
        }
        .signature-area {
          border-top: 1px solid black;
          margin-top: 20px;
          padding-top: 10px;
          text-align: center;
          height: 60px;
        }
      </style>
    </head>
    <body class="bg-gray-100">
      <div class="p-6 max-w-4xl mx-auto bg-white shadow-lg rounded-lg">
        <h1 class="text-3xl font-bold mb-4 text-gray-900">Order Confirmation</h1>

        <div class="mb-6">
          <p class="text-xl font-semibold text-gray-800">Order ID: <span class="text-gray-600">#${n_command}</span></p>
          <p class="text-lg text-gray-600">Date: <span class="text-gray-600">${createdAt}</span></p>
          <p class="text-lg text-gray-600">Approved At: <span class="text-gray-600">${new Date()}</span></p>
        </div>

        <div class="mb-6">
          <p class="text-lg font-semibold text-gray-800">Customer Information</p>
          <p class="text-gray-600">Name: ${user.name}</p>
          <p class="text-gray-600">Email: ${user.email}</p>
        </div>

        <div class="mb-6">
          <p class="text-lg font-semibold text-gray-800">Shipping Address</p>
          <p class="text-gray-600">Address: ${address}</p>
          <p class="text-gray-600">City: ${city}</p>
          <p class="text-gray-600">Region: ${region}</p>
          <p class="text-gray-600">Postal Code: ${postal}</p>
          <p class="text-gray-600">Country: ${country}</p>
          <p class="text-gray-600">Phone: ${phone}</p>
        </div>

        <table class="min-w-full bg-white border border-gray-200 mb-6">
          <thead>
            <tr>
              <th class="py-2 px-4 border-b text-left text-gray-600">Item</th>
              <th class="py-2 px-4 border-b text-left text-gray-600">Quantity</th>
              <th class="py-2 px-4 border-b text-left text-gray-600">Price</th>
              <th class="py-2 px-4 border-b text-left text-gray-600">Total</th>
            </tr>
          </thead>
          <tbody>
            ${matRows}
            ${supRows}
          </tbody>
        </table>

        <div class="mt-4">
          <div class="flex justify-between text-lg font-semibold">
            <span class="text-gray-800">Total (Materials)</span>
            <span class="text-gray-800">MAD ${totalMat}</span>
          </div>
          <div class="flex justify-between text-lg font-semibold mt-1">
            <span class="text-gray-800">Total (Supplements)</span>
            <span class="text-gray-800">MAD ${totalSup}</span>
          </div>
          <div class="flex justify-between text-lg font-semibold mt-2">
            <span class="text-gray-800">Grand Total</span>
            <span class="text-gray-800">MAD ${grandTotal}</span>
          </div>
        </div>

        <div class="signature-area">
          <p class="text-lg font-semibold text-gray-800">Signature:</p>
          <p class="text-gray-600">__________________________</p>
        </div>

        <div class="mt-6 text-center text-gray-600">
          <p>Thank you for shopping with PumpShot!</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

module.exports = OrderPDF;
