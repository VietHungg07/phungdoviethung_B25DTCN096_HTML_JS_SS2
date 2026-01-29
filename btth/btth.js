/* 
    1. nhập thông tin lưu vào các biến

*/
let userName = prompt("Mời nhập tên người dùng").toUpperCase( );
let role= prompt ("Mời nhập vai trò admin | student | guest").toLowerCase();
let accountBalance = prompt("Mời nhập số dư tài khoản");
let cardStatus =prompt("Mời nhập trạng thái thẻ");
let date =prompt("Số ngày quá hạn trả sách");








console.log("Người dùng: ",userName);









//Kiểm tra quyền truy cập dựa vào biến vai trò.
if(role == "admin"){
    console.log(`Chào ${role} bạn có toàn quyền hệ thống`);        
}else if (role == "student"){
    console.log(`Chào ${role} bạn có thể mượn sách`);    
}else if (role == "guest"){
    console.log(`Chào ${role} bạn chỉ có thể đọc sách tại chỗ `);  
}else{
    console.log("Lỗi vai trò");    
}


//Kiểm tra điều kiện mượn sách
let check =  userName!=null && (role=="admin" || role=="student") && accountBalance>0 && cardStatus == "true";
if(check){
    console.log("Đủ điều kiện mượn sách");
}else{
    console.log("Không đủ điều kiện");
}


// tính phí trả sách dựa vào ngày quá hạn
if(date==0){
    console.log("Cảm ơn bạn đã đúng hạn !");
}
else if( date >=1 && date <=5 ){
    console.log("Tổng tiền phạt: ",date*5000);
}else if( date <=10 ){
    console.log("Tổng tiền phạt: ",date*10000);
}else if( date > 10 ){
    console.log("Phạt 200.000, khóa tài khoản");
    card_status = false;
}else{
    console.log(`${date} không hợp lệ`); 
}