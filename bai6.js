// Dữ liệu mẫu (mảng duy nhất)
let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Văn B-Hậu vệ",
    "P003-Lê Văn C-Tiền vệ",
    "P004-Phạm Văn D-Tiền đạo",
    "P005-Nguyễn Văn E-Tiền đạo",
    "P006-Võ Văn F-Hậu vệ"
];

// a. Trả về tên cầu thủ có tên ngắn nhất
function getShortestPlayerName() {
    let shortestName = players[0].split("-")[1];

    players.forEach(player => {
        let name = player.split("-")[1];
        if (name.length < shortestName.length) {
            shortestName = name;
        }
    });

    return shortestName;
}

// b. Đếm cầu thủ có tên vị trí dài hơn độ dài cho trước
function countPlayersWithPositionLengthGreaterThan(length) {
    return players.filter(player => {
        let position = player.split("-")[2];
        return position.length > length;
    }).length;
}

// ================== CHẠY CHƯƠNG TRÌNH ==================
console.log("Tên cầu thủ ngắn nhất:");
console.log(getShortestPlayerName());

console.log("Số cầu thủ có tên vị trí dài hơn 7 ký tự:");
console.log(countPlayersWithPositionLengthGreaterThan(7));
