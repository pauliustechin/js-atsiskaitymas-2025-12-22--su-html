// 3. Normalize and modify product names 1 point

// Transform each product name into a clean, formatted version:

// Expected output structure
// [
//   "super phone 3000",
//   "mega laptop",
//   "wifi router",
//   "portable charger",
//   "usb cable",
// ];
// Rules to apply to each string
// Trim leading and trailing spaces
// Replace hyphens (-) with spaces
// Convert everything to lowercase


const products = [
  "  Super PHONE 3000 ",
  "mega-laptop",
  "WiFi ROUTER",
  "portable-charger ",
  "USB cable",
];

function normalizeProductNames(products){
    const newArr = products.map((product) => {
        return product.trim().toLowerCase().replace("-", " ");
    })

    return newArr;
}

const productArray = normalizeProductNames(products);

console.log(productArray);