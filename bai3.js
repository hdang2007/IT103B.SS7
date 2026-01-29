// Mảng lưu danh sách cầu thủ
let players = [];

// Nhập số lượng cầu thủ
let n = parseInt(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"));

// Vòng lặp nhập cầu thủ
for (let i = 0; i < n; i++) {
    let code;
    let name;
    let positionNumber;
    let position;

    // Nhập mã cầu thủ (phải duy nhất)
    while (true) {
        code = prompt("Nhập mã cầu thủ:");
        let isDuplicate = false;

        for (let j = 0; j < players.length; j++) {
            if (players[j].split("-")[0] === code) {
                isDuplicate = true;
                break;
            }
        }

        if (!isDuplicate && code !== "") {
            break;
        }
        alert("Mã cầu thủ bị trùng hoặc rỗng. Nhập lại!");
    }

    // Nhập tên cầu thủ (không rỗng)
    while (true) {
        name = prompt("Nhập tên cầu thủ:");
        if (name.trim() !== "") {
            break;
        }
        alert("Tên cầu thủ không được để trống!");
    }

    // Nhập vị trí
    while (true) {
        positionNumber = prompt(
            "Chọn vị trí:\n1. Thủ môn\n2. Hậu vệ\n3. Tiền vệ\n4. Tiền đạo"
        );

        if (positionNumber === "1") {
            position = "Thủ môn";
            break;
        } else if (positionNumber === "2") {
            position = "Hậu vệ";
            break;
        } else if (positionNumber === "3") {
            position = "Tiền vệ";
            break;
        } else if (positionNumber === "4") {
            position = "Tiền đạo";
            break;
        } else {
            alert("Vị trí không hợp lệ, chọn lại!");
        }
    }

    // Ghép chuỗi và thêm vào mảng
    players.push(code + "-" + name + "-" + position);
}
