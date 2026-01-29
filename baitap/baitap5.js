let bookName = prompt("Nhập tên sách:").trim();
let bookStatus = prompt("Tình trạng( Có sẵn | Đã mượn ):").trim().toUpperCase();
let year = prompt("Năm xuất bản:");

let bookOld = new Date().getFullYear() - year;

if (bookStatus == "CÓ SẴN"){
    if (bookOld <= 5) {
        console.log("Sách này mới và có sẵn để mượn");
    }  else if (bookOld > 5) {
        console.log("Sách này có sẵn nhưng đã lâu năm");
    }
} else if (bookStatus == "MƯỢN") {
    if (bookOld <= 10) {
        console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
    }  else if (bookOld > 10) {
        console.log("Sách này đã mượn và khá cũ");
    }
}