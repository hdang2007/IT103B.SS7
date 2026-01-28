// ===== Dữ liệu ban đầu (khai báo cứng) =====
let playerIds = ["P001", "P002", "P003"];
let playerNames = ["Nguyễn Văn A", "Trần Văn B", "Lê Văn C"];
let playerJerseyNumbers = [1, 5, 10];

// ===== Function in danh sách đội bóng =====
function printTeamRoster() {
    console.log("Danh sách cầu thủ hiện tại:");
    for (let i = 0; i < playerIds.length; i++) {
        console.log(
            (i + 1) + ". " +
            playerIds[i] + " - " +
            playerNames[i] + " - Số áo: " +
            playerJerseyNumbers[i]
        );
    }
}

// ===== Function cập nhật tên và số áo =====
function updatePlayerNameAndJersey(playerId, newName, newJerseyNumber) {
    for (let i = 0; i < playerIds.length; i++) {
        if (playerIds[i] === playerId) {
            playerNames[i] = newName;
            playerJerseyNumbers[i] = newJerseyNumber;
            return true;
        }
    }
    return false;
}

// ===== In danh sách ban đầu =====
printTeamRoster();

// ===== Nhập mã cầu thủ cần cập nhật =====
let inputId = prompt("Nhập mã cầu thủ muốn cập nhật (ví dụ: P001):");

// ===== Kiểm tra và cập nhật =====
let newName, newJersey;
let isValidJersey;

if (inputId !== null) {
    newName = prompt("Nhập tên mới cho cầu thủ:");

    // Nhập số áo (1–99)
    do {
        newJersey = parseInt(prompt("Nhập số áo mới (1–99):"));
        isValidJersey = newJersey >= 1 && newJersey <= 99;
    } while (!isValidJersey);

    let result = updatePlayerNameAndJersey(inputId, newName, newJersey);

    if (result) {
        console.log("✅ Cập nhật cầu thủ thành công!");
        printTeamRoster();
    } else {
        console.log("❌ Không tìm thấy cầu thủ với mã này!");
    }
}
