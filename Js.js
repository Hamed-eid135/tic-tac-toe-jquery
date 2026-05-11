let gameState = ["", "", "", "", "", "", "", "", ""];
const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // أفقي
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // عمودي
    [0, 4, 8], [2, 4, 6]             // قطري
]; 

let currentPlayer = "X";
let gameActive = true; 
let players = [];

// 1. كبسة ابدأ اللعب
$("#StartGame").on("click", () => {
    let p1Name = $("#player1").val(); 
    let p2Name = $("#player2").val(); 
    
    if(p1Name !== "" && p2Name !== "") {
        players = [p1Name, p2Name];
        
        // تصفير البيانات للبدء من جديد
        gameState = ["", "", "", "", "", "", "", "", ""];
        gameActive = true;
        currentPlayer = "X";

        $("#sgin_in").hide();
        $("#h1cg").html(`بدأ التحدي: <span class="text-indigo-600">${players[0]}</span> ضد <span class="text-rose-600">${players[1]}</span>`); 
        
        // إنشاء الشبكة (Grid)
        $("#grid").remove(); 
        $("#resetBtn").remove();

        let gridHtml = $(`<div id="grid" class="grid grid-cols-3 gap-3 mt-8 p-3 rounded-2xl bg-slate-100 shadow-inner"> </div> `);
        
        for (let i = 0; i < 9; i++) {
            gridHtml.append(`<div class="cell h-24 bg-white rounded-xl shadow-sm flex items-center justify-center text-4xl font-black cursor-pointer hover:bg-indigo-50 transition-all" data-index="${i}"></div>`);
        }
        $("#app").append(gridHtml); 
    } else {
        alert("لازم تكتب اسم اللاعبين قبل بداية اللعب");
    }
});

// 2. منطق الكبسة على المربعات
$(document).on("click", ".cell", function() {
    let cell = $(this);
    let index = cell.data("index");

    if (cell.text().trim() !== "" || !gameActive) return;

    gameState[index] = currentPlayer;
    cell.text(currentPlayer);
    cell.addClass(currentPlayer === 'X' ? "text-indigo-600" : "text-rose-600");

    let roundWon = false;
    for (let i = 0; i < winPatterns.length; i++) {
        const wincon = winPatterns[i];
        let a = gameState[wincon[0]];
        let b = gameState[wincon[1]];
        let c = gameState[wincon[2]];

        if(a === "" || b === "" || c === "") continue;
        if(a === b && b === c) {
            roundWon = true; 
            break; 
        }
    }

    if(roundWon) {
        $("#h1cg").html(`<span class="text-green-600 animate-bounce">🎉 كفو! فاز ${currentPlayer === 'X' ? players[0] : players[1]}</span>`);
        gameActive = false;
        showResetButton();
        return;
    } else if(!gameState.includes("")) {
        $("#h1cg").text("تعادل! صعبة اللعبة 🤝");
        gameActive = false;
        showResetButton();
        return;
    }

    currentPlayer = (currentPlayer === "X") ? "O" : "X";
});

// دالة إظهار زر إعادة اللعب
function showResetButton() {
    if($("#resetBtn").length === 0) {
        $("#app").append(`<button id="resetBtn" class="w-full mt-4 bg-slate-800 text-white py-3 rounded-xl font-bold hover:bg-slate-900 transition-all">العب مرة ثانية</button>`);
    }
}

// كبسة إعادة التشغيل
$(document).on("click", "#resetBtn", function() {
    $("#sgin_in").show();
    $("#grid").remove();
    $(this).remove();
    $("#h1cg").html('مستعد للتحدي؟ <span class="text-indigo-600">ابدأ اللعب </span>');
});