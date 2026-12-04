
// Đăng nhập
function login() {
    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;

    if (user === "admin" && pass === "123456") {
        window.location.href = "quiz.html";
    } else {
        document.getElementById("error").innerText =
            "Sai tài khoản hoặc mật khẩu!";
    }
}

// Đăng xuất
function logout() {
    window.location.href = "login.html";
}

// Câu hỏi
const questions = [
    {
        q: "Bạn phát hiện hai người bạn thân đang hiểu lầm nhau. Bạn sẽ làm gì trước tiên?",
        a: ["Chọn bên mà mình tin là đúng", "Lắng nghe riêng từng người trước khi kết luận", "Giả vờ không biết để tránh rắc rối", "Kể với một người khác để xin ý kiến"],
        correct: 1
    },
    {
        q: "Trong Death Note, năng lực đặc biệt của quyển sổ phụ thuộc chủ yếu vào điều gì?",
        a: ["Tên và khuôn mặt của người được ghi", "Chỉ cần biết ngày sinh", "Chỉ cần viết biệt danh", "Người viết phải chạm vào người đó"],
        correct: 0
    },
    {
        q: "Trong Spirited Away, cha mẹ của Chihiro bị biến thành gì?",
        a: ["Cừu", "Heo", "Chim", "Rồng"],
        correct: 1
    },
    {
        q: "Trong Interstellar, yếu tố nào khiến thời gian trôi khác nhau giữa các nơi?",
        a: ["Màu sắc của hành tinh", "Âm thanh trong không gian", "Nhiệt độ của ánh sáng", "Sự khác biệt về trọng lực và vận tốc"],
        correct: 3
    },
    {
        q: "Dãy số: 2, 6, 12, 20, 30, ?. Số tiếp theo là gì?",
        a: ["36", "40", "42", "44"],
        correct: 2
    }
];

let current = 0;
let answers = [];

// Chuyển trang trong quiz
function showPage(page) {
    ["intro", "quiz", "result"].forEach(id =>
        document.getElementById(id).classList.add("hidden")
    );

    document.getElementById(page).classList.remove("hidden");
}

// Bắt đầu
function startQuiz() {
    current = 0;
    answers = [];
    showPage("quiz");
    showQuestion();
}

// Hiển thị câu hỏi
function showQuestion() {
    let q = questions[current];

    document.getElementById("question").innerText = q.q;

    document.getElementById("answers").innerHTML =
        q.a.map((a, i) => `
            <label class="answer">
                <input type="radio" name="answer" value="${i}"
                ${answers[current] === i ? "checked" : ""}>
                ${a}
            </label>
        `).join("");
}

// Câu tiếp theo
function nextQuestion() {
    let selected = document.querySelector(
        'input[name="answer"]:checked'
    );

    if (!selected) {
        alert("Hãy chọn đáp án!");
        return;
    }

    answers[current] = Number(selected.value);

    if (current < questions.length - 1) {
        current++;
        showQuestion();
    } else {
        showResult();
    }
}

// Tính điểm
function showResult() {
    let correct = questions.filter(
        (q, i) => q.correct === answers[i]
    ).length;

    let wrong = questions.length - correct;
    let score = (correct / questions.length * 10).toFixed(1);

    showPage("result");

    document.getElementById("score").innerText = score + "/10";
    document.getElementById("correct").innerText = "Đúng: " + correct;
    document.getElementById("wrong").innerText = "Sai: " + wrong;

    let comment = "";

if (score == 10) {
    comment = "Brilliant!!";
} else if (score == 0) {
    comment = "Blunder??";
} else if (score >= 8) {
    comment = "Tuyệt!";
} else if (score >= 5) {
    comment = "Khá tốt ⭐";
} else if (score >= 3) {
    comment = "Cần cố gắng hơn ⭐";
} else {
    comment = "Hãy ôn tập thêm nhé!";
}

if (correct === questions.length) {
    document.getElementById("perfect").classList.remove("hidden");

    let sound = document.getElementById("perfect2");
    sound.currentTime = 0;
    sound.play();
} else {
    document.getElementById("perfect").classList.add("hidden");
}
if (correct == 0) {
    document.getElementById("imperfect").classList.remove("hidden")
} else {
    document.getElementById("imperfect").classList.add("hidden")
}
}

// Làm lại
function restart() {
    showPage("intro");
}

document.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", function() {
        let sound = document.getElementById("snap");

        sound.currentTime = 0;
        sound.play();
    });
});