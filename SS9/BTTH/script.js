const names = [
  "Iphone 15",
  "Samsung S23",
  "Oppo Reno",
  "Xiaomi 13",
  "Nokia C20",
];
const prices = [1000, 1500, 450, 750, 50];
const stocks = [10, 5, 0, 8, 15];

const printMenu = () => {
  const menu = `---HỆ THỐNG QUẢN LÝ KHO HÀNG---
    1.Lọc sản phẩm cao cấp(>500)
    2.Kiểm định trạng thái dữ liệu(Hết hàng/Giá sàn)
    3.Phân tích giá trị vốn hóa(Tổng tài sản)
    4.Triển khia chiến dịch chiết khấu (Giảm 10%)
    5.Truy vấn sản phẩm theo từ khóa
    6.Báo csoa tình trạng tồn kho
    7.Thoát chương trình
    
    Vui lòng nhập lựa chọn của bạn 1 -> 7:`;

  return prompt(menu);
};

//Chức năng 1: Lọc danh mục sản phẩm cao cấp
const filterPremiumProductCategories = () => {
  const product = names.filter((name, location) => {
    return prices[location] > 500;
  });

  if (product.length === 0) {
    alert(`Không có sản phẩm nào giá trên 500`);
    return;
  }

  let result = `Danh sách sản phẩm cao cấp (>500):\n`;
  product.forEach((name) => {
    result += `${name} `;
  });
  alert(result);
};

//Chức năng 2: Kiểm định trạng thái dữ liệu
const dataStateVerification = () => {
  const hasOutOfStock = stocks.some((stock) => stock === 0);
  const allAboveFloorPrice = prices.every((price) => price > 100);

  let message = `KIỂM ĐỊNH TRẠNG THÁI DỮ LIỆU:\n`;
  message += `- Có sản phẩm hết hàng: ${hasOutOfStock ? "CÓ" : "KHÔNG"}\n`;
  message += `- Tất cả sản phẩm đều giá > 100: ${allAboveFloorPrice ? "ĐÚNG" : "SAI"}\n`;
  alert(message);
};

//Chức năng 3: Phân tích giá trị vốn hóa
const marketCapitalizationAnalysis = () => {
  const total = prices.reduce((sum, price, i) => sum + price * stocks[i], 0);
  alert(`TỔNG GIÁ TRỊ TÀI SẢN TRONG KHO: ${total} USD`);
};

//Chức năng 4: Triển khai chiến dịch chiết khấu
const applyDiscount = () => {
  prices.forEach((price, i) => {
    price[i] = Math.round(price * 0.9);
  });
  alert(`ĐÃ GIẢM 10% CHO TOÀN BỘ SẢN PHẨM!
    Giá đã được cập nhật.`);
};

//Chức năng 5: Truy vấn sản phẩm theo từ khóa
const searchByKeyword = () => {
  const keyword = prompt(`Nhập từ khóa tìm kiếm`);

  if (!keyword || keyword.trim() === "") {
    alert(`Nhập từ khóa tìm kiếm`);
    return;
  }

  const lowerKeyword = keyword.toLowerCase().trim();

  const result = names
    .map((name, i) => ({ name, price: prices[i], stocks: stocks[i] }))
    .filter((item) => item.name.toLowerCase().includes(lowerKeyword));

  if (result.length === 0) {
    alert(`Không tìm thấy sản phẩm nào chứa "${keyword}"`);
    return;
  }

  let output = `KẾT QUẢ TÌM KIẾM ${keyword}\n`;
  result.forEach((item) => {
    output += `${item.name} - Giá: ${item.price} - Tồn kho: ${item.stocks}`;
  });

  alert(output);
};

//Chức năng 6: Báo cáo tình trạng tồn kho
const reportInventory = () => {
  const report = names.map((name, i) => {
    const status = stocks[i] > 0 ? "Còn hàng" : "Hết hàng";
    return `${name}: ${status} (SL: ${stocks[i]})`;
  });
  alert(`BÁO CÁO TỒN KHO
    ${report.join(`\n`)}`);
};

const main = () => {
  let choice;
  do {
    choice = printMenu();
    switch (choice) {
      case "1":
        filterPremiumProductCategories();
        break;
      case "2":
        dataStateVerification();
        break;
      case "3":
        marketCapitalizationAnalysis();
        break;
      case "4":
        applyDiscount();
        break;
      case "5":
        searchByKeyword();
        break;
      case "6":
        reportInventory();
        break;
      case "7":
        alert("Cảm ơn bạn đã sử dụng chương trình!\nTạm biệt!");
        break;
      default:
        alert("Lựa chọn không hợp lệ! Vui lòng chọn từ 1 đến 7.");
    }
  } while (choice !== "7");
};

main();
