// ===== Khai báo 2 mảng song song =====
let playerIds = [];
let playerPositions = [];

// ===== Hàm chuyển số vị trí thành tên =====
function getPositionName(pos) {
    if (pos === 1) return "Thủ môn";
    if (pos === 2) return "Hậu vệ";
    if (pos === 3) return "Tiền vệ";
    if (pos === 4) return "Tiền đạo";
    return "Không xác định";
}

// ===== Hàm in danh sách đội bóng =====
function printTeamRoster() {
    console.log("Đội bóng hiện tại (" + playerIds.length + " cầu thủ):");
    for (let i = 0; i < playerIds.length; i++) {
        console.log(
            (i + 1) + ". " + playerIds[i] + " - " + getPositionName(playerPositions[i])
        );
    }
}

// ===== Hàm tìm cầu thủ theo vị trí =====
function findPlayersByPosition(position) {
    let indexes = [];
    for (let i = 0; i < playerPositions.length; i++) {
        if (playerPositions[i] === position) {
            indexes.push(i);
        }
    }
    return indexes;
}

// ===== Nhập số lượng cầu thủ =====
let n = parseInt(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"));

// ===== Nhập thông tin từng cầu thủ =====
for (let i = 0; i < n; i++) {
    console.log("Nhập cầu thủ " + (i + 1) + ":");

    // Nhập mã cầu thủ (phải duy nhất)
    let id;
    let isDuplicate;
    do {
        id = prompt("Mã cầu thủ:");
        isDuplicate = false;

        for (let j = 0; j < playerIds.length; j++) {
            if (playerIds[j] === id) {
                isDuplicate = true;
                alert("Mã cầu thủ đã tồn tại, vui lòng nhập lại!");
                break;
            }
        }
    } while (isDuplicate);

    // Nhập vị trí
    let position;
    do {
        position = parseInt(
            prompt("Vị trí (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo):")
        );
    } while (position < 1 || position > 4);

    // Lưu vào 2 mảng song song
    playerIds.push(id);
    playerPositions.push(position);
}

// ===== Nhập vị trí cần đếm =====
let searchPos = parseInt(
    prompt("Nhập vị trí cầu thủ muốn đếm (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo):")
);

// ===== In danh sách đội bóng =====
printTeamRoster();

// ===== Đếm cầu thủ theo vị trí =====
let result = findPlayersByPosition(searchPos);

console.log(
    "Số cầu thủ ở vị trí " + getPositionName(searchPos) + ": " + result.length
);

console.log("Các chỉ số (index) của cầu thủ ở vị trí này:", result);
