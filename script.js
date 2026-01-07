// 在这里修改参加抽奖的名字
const names = ["张三", "李四", "王五", "小红", "大明", "中奖锦鲤"];

let timer = null;
const btn = document.getElementById('start-btn');
const display = document.getElementById('name-display');

btn.onclick = function() {
    if (timer) {
        // 停止抽奖
        clearInterval(timer);
        timer = null;
        btn.innerText = "开始抽取";
        display.style.color = "#d32f2f"; // 中奖变红
    } else {
        // 开始抽奖
        btn.innerText = "停止";
        display.style.color = "#e67e22";
        timer = setInterval(() => {
            const index = Math.floor(Math.random() * names.length);
            display.innerText = names[index];
        }, 50); // 50毫秒换一个名字
    }
};
