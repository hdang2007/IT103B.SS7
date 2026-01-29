// Dữ liệu mẫu (mảng duy nhất)
let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Văn B-Hậu vệ",
    "P003-Lê Văn C-Tiền vệ",
    "P004-Phạm Văn D-Tiền đạo",
    "P005-Nguyễn Văn E-Tiền đạo",
    "P006-Võ Văn F-Hậu vệ"
];

// a. Lấy tất cả vị trí duy nhất
function getAllPositions() {
    let positions = players.map(player => player.split("-")[2]);
    return [...new Set(positions)];
}

// b. Tìm cầu thủ có tên dài nhất
function findPlayersWithLongestName() {
    let longestName = "";

    players.forEach(player => {
        let name = player.split("-")[1];
        if (name.length > longestName.length) {
            longestName = name;
        }
    });

    return longestName;
}

// c. Đếm cầu thủ có tên bắt đầu bằng chữ cái cho trước
function countPlayersStartingWithLetter(letter) {
    return players.filter(player => {
        let name = player.split("-")[1];
        return name.toLowerCase().startsWith(letter.toLowerCase());
    }).length;
}

// ================== CHẠY CHƯƠNG TRÌNH ==================
console.log("Các vị trí trong đội:");
console.log(getAllPositions());

console.log("Cầu thủ có tên dài nhất:");
console.log(findPlayersWithLongestName());

console.log("Số cầu thủ có tên bắt đầu bằng chữ N:");
console.log(countPlayersStartingWithLetter("N"));
