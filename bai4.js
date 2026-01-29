// Dữ liệu mẫu (mảng duy nhất)
let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Văn B-Hậu vệ",
    "P003-Lê Văn C-Tiền vệ",
    "P004-Phạm Văn D-Tiền đạo",
    "P005-Nguyễn Văn E-Tiền đạo",
    "P006-Võ Văn F-Tiền đạo"
];

// a. In danh sách đội bóng
function printTeamRoster() {
    console.log("DANH SÁCH ĐỘI BÓNG:");
    players.forEach(function(player, index) {
        let parts = player.split("-");
        console.log(
            (index + 1) + ". " +
            parts[0] + " | " +
            parts[1] + " | " +
            parts[2]
        );
    });
}

// b. Đếm số cầu thủ theo vị trí
function countPlayerByPostion(players) {
    let result = {};

    players.forEach(function(player) {
        let position = player.split("-")[2];
        result[position] = (result[position] || 0) + 1;
    });

    return result;
}

// d. Kiểm tra có thủ môn hay không
function hasGoalkeeper() {
    return players.some(function(player) {
        return player.split("-")[2] === "Thủ môn";
    });
}

// ================== CHẠY CHƯƠNG TRÌNH ==================
printTeamRoster();

console.log("SỐ LƯỢNG CẦU THỦ THEO VỊ TRÍ:");
console.log(countPlayerByPostion(players));

console.log("ĐỘI CÓ THỦ MÔN KHÔNG?");
console.log(hasGoalkeeper());
