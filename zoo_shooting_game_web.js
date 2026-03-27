// 动物园射击大赛 - 网页版

// 定义小动物及其奖励
// 格式：[emoji, 奖励金额, 概率权重]
const animals = [
    ["🐶", 0.0, 15],    // 狗
    ["🐱", 0.0, 15],    // 猫
    ["🐭", 0.0, 15],    // 老鼠
    ["🐹", 0.0, 15],    // 仓鼠
    ["🐰", 0.0, 15],    // 兔子
    ["🦊", 0.5, 12],    // 狐狸
    ["🐻", 0.5, 12],    // 熊
    ["🐼", 0.5, 12],    // 熊猫
    ["🐨", 0.5, 12],    // 考拉
    ["🐯", 1.0, 10],    // 老虎
    ["🦁", 1.0, 10],    // 狮子
    ["🐮", 1.0, 10],    // 牛
    ["🐷", 1.0, 10],    // 猪
    ["🐸", 2.0, 8],     // 青蛙
    ["🐵", 2.0, 8],     // 猴子
    ["🐔", 3.0, 5],     // 鸡
    ["🐧", 4.0, 3],     // 企鹅
    ["🐦", 5.0, 3],     // 鸟
    ["🐺", 8.0, 2],     // 狼
    ["🐉", 10.0, 2],    // 龙（大奖）
];

// 计算总权重
const totalWeight = animals.reduce((sum, animal) => sum + animal[2], 0);

// 游戏状态
let balance = 10.0;
let remainingAttempts = 0;
let isAnimating = false;

// DOM元素
const balanceDisplay = document.getElementById('balance-display');
const attemptsDisplay = document.getElementById('attempts-display');
const animalDisplay = document.getElementById('animal-display');
const rewardDisplay = document.getElementById('reward-display');
const startGameBtn = document.getElementById('start-game-btn');
const shootBtn = document.getElementById('shoot-btn');
const restartBtn = document.getElementById('restart-btn');
const exitBtn = document.getElementById('exit-btn');
const messageModal = document.getElementById('message-modal');
const modalMessage = document.getElementById('modal-message');
const modalClose = document.getElementById('modal-close');

// 更新余额显示
function updateBalance() {
    balanceDisplay.textContent = `💵 当前余额：${balance.toFixed(2)}元`;
}

// 更新剩余次数显示
function updateAttempts() {
    attemptsDisplay.textContent = `🎯 剩余次数：${remainingAttempts}次`;
}

// 显示消息弹窗
function showMessage(message) {
    modalMessage.textContent = message;
    messageModal.style.display = 'block';
}

// 关闭消息弹窗
function closeMessage() {
    messageModal.style.display = 'none';
}

// 开始一局游戏
function startGame() {
    if (balance< 10) {
        showMessage('余额不足10元，无法开始一局游戏！');
        return;
    }
    
    // 扣除一局费用
    balance -= 10;
    updateBalance();
    
    // 设置剩余次数
    remainingAttempts = 5;
    updateAttempts();
    
    // 启用射击按钮，禁用开始一局按钮
    shootBtn.disabled = false;
    startGameBtn.disabled = true;
    
    // 显示提示
    setTimeout(() => {
        showMessage('一局游戏开始！你有5次射击机会，祝你好运！');
    }, 100);
}

// 执行射击操作
function shoot() {
    if (remainingAttempts<= 0) {
        showMessage('本局游戏次数已用完！');
        shootBtn.disabled = true;
        startGameBtn.disabled = balance >= 10 ? false : true;
        return;
    }
    
    if (isAnimating) return;
    isAnimating = true;
    
    // 禁用按钮，防止重复点击
    shootBtn.disabled = true;
    
    // 开始射击动画
    animalDisplay.textContent = '🎯';
    
    setTimeout(() =>{
        animalDisplay.textContent = '🎯🎯';
        
        setTimeout(() => {
            animalDisplay.textContent = '🎯🎯🎯';
            
            setTimeout(() => {
                showShootResult();
            }, 200);
        }, 200);
    }, 200);
}

// 显示射击结果
function showShootResult() {
    // 随机选择动物
    const randNum = Math.floor(Math.random() * totalWeight) + 1;
    let currentWeight = 0;
    let selectedAnimal = null;
    let selectedReward = 0;
    
    for (const [animal, reward, weight] of animals) {
        currentWeight += weight;
        if (randNum<= currentWeight) {
            selectedAnimal = animal;
            selectedReward = reward;
            break;
        }
    }
    
    // 显示结果
    animalDisplay.textContent = selectedAnimal;
    rewardDisplay.textContent = `💰 获得奖励：${selectedReward.toFixed(1)}元`;
    
    // 增加余额
    balance += selectedReward;
    updateBalance();
    
    // 减少剩余次数
    remainingAttempts -= 1;
    updateAttempts();
    
    // 检查是否用完次数
    if (remainingAttempts === 0) {
        shootBtn.disabled = true;
        startGameBtn.disabled = balance >= 10 ? false : true;
        
        // 检查余额是否足够再玩一局
        if (balance< 10) {
            setTimeout(() =>{
                showMessage('余额不足10元，无法再玩一局！');
            }, 100);
        } else {
            setTimeout(() => {
                showMessage('本局游戏次数已用完！');
            }, 100);
        }
    } else {
        // 启用射击按钮，允许继续射击
        setTimeout(() => {
            shootBtn.disabled = false;
            isAnimating = false;
        }, 500);
    }
    
    // 延迟显示中奖提示
    if (selectedReward >= 8) {
        setTimeout(() => {
            showMessage(`🎉 恭喜你射中了${selectedAnimal}！获得${selectedReward.toFixed(1)}元大奖！`);
        }, 100);
    } else {
        isAnimating = false;
    }
}

// 重新开始游戏
function restartGame() {
    // 重置游戏状态
    balance = 10.0;
    remainingAttempts = 0;
    isAnimating = false;
    
    // 更新显示
    updateBalance();
    updateAttempts();
    animalDisplay.textContent = '🎯 准备就绪！';
    rewardDisplay.textContent = '💰 等待抽奖...';
    
    // 更新按钮状态
    startGameBtn.disabled = false;
    shootBtn.disabled = true;
    
    showMessage('游戏已重新开始！');
}

// 退出游戏
function exitGame() {
    if (confirm('确定要退出游戏吗？')) {
        window.close();
    }
}

// 事件监听
startGameBtn.addEventListener('click', startGame);
shootBtn.addEventListener('click', shoot);
restartBtn.addEventListener('click', restartGame);
exitBtn.addEventListener('click', exitGame);
modalClose.addEventListener('click', closeMessage);

// 点击弹窗外部关闭
messageModal.addEventListener('click', (e) => {
    if (e.target === messageModal) {
        closeMessage();
    }
});

// 初始化显示
updateBalance();
updateAttempts();