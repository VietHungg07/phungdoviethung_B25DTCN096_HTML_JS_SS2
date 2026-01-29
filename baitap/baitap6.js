let bookName = prompt("Tên sách").trim();
let user = prompt("Người mượn").trim();
let bookStatus = prompt("Tình trạng ( Có sẵn | Đã mượn | Không có ):").trim().toUpperCase();
let day = prompt("Số ngày mượn: ");
let libraryCard = prompt("Thẻ thư viện ( Có || Không): ").toUpperCase;

console.log("sách: ",bookName);
console.log("Tên người mượn: ",user);
console.log("Tình trạng: ",bookStatus);
console.log("số ngày mượn: ",day);

if (bookStatus == "CÓ SẴN") {
    if (libraryCard == "CÓ") {
        console.log("Chúc mừng, bạn có thể mượn sách này");
    } else {
        console.log("bạn không thể mượn sách khi chưa có thẻ");
    }
} else if (bookStatus == "ĐÃ MƯỢN") {
    if (day < 30) {
        if (libraryCard == "CÓ") {
            console.log("Sách đang được mượn, vui lòng đợi đến khi trả lại");
        } else {
            console.log("Bạn không thể mượn sách nếu không có thẻ thư viện");
        }
    }
} else if (bookStatus == "KHÔNG CÓ") {
    console.log("Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau");
} else {
    console.log("Thông tin không hợp lệ, vui lòng nhập lại");
}