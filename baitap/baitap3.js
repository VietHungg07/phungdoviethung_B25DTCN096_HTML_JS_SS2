let bookName = prompt("Nhập tên sách").trim();
let type = prompt("Nhập thể loại (Khoa học | Lịch sử | Văn học | Truyện)").trim().toUpperCase();
let bookStatus = prompt("Tình trạng (Còn | Đã mượn)").trim().toUpperCase();


if(type == "KHOA HỌC"){
    if( bookStatus == "CÒN"){
        console.log("Sách này có sẵn trong thư viện");
    }else if ( bookStatus == "ĐÃ MƯỢN"){
        console.log("Sách đã được mượn");
    }
}else if (type == "LỊCH SỬ"){
    if( bookStatus == "CÒN"){
        console.log("Sách này có sẵn trong thư viện");
    }else if ( bookStatus == "ĐÃ MƯỢN"){
        console.log("Sách đã được mượn");
    }
}else if(type == "VĂN HỌC"){
        console.log("Sách này có thể đọc giải trí");     
}else if(type =="TRUYỆN"){
         console.log("Sách này có thể đọc giải trí");
}