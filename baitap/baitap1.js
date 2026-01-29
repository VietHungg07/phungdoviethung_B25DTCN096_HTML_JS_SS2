let bookName = prompt("Nhập tên sách: ").trim();
let bookAuthor = prompt ("Nhập tên tác giả: ").trim();
let year = prompt("Nhập năm xuất bản");

let bookOld = new Date().getFullYear - year;

console.log("Tên sách:",bookName);
console.log("Tác giả:",bookAuthor);

// điều kiện
if(bookOld == 0){
    console.log("Đây là sách mới !!!");
}else if(bookOld <= 5 ){
    console.log("Sách Khá mới !!!");
}else{
    console.log("Sách đã cũ !!!"); 
}