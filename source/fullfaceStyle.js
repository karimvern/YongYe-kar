import card from './packages/main/card.js';

// 自建整卡面卡：卡定义里写 fullface: true，这里按卡名注入样式；
// 不修改十周年UI，只影响带标记的卡
export function initFullfaceStyle() {
    const fullfaceCards = Object.keys(card.card).filter(name => card.card[name]?.fullface);
    if (!fullfaceCards.length) {
        return;
    }
    document.getElementById('yongye-fullface-style')?.remove();
    const style = document.createElement('style');
    style.id = 'yongye-fullface-style';
    style.textContent = fullfaceCards
        .map(
            name => `
.card[data-card-name="${name}"] > .top-name {
    display: none !important;
}
.card[data-card-name="${name}"][data-suit="heart"] > .suit-num,
.card[data-card-name="${name}"][data-suit="diamond"] > .suit-num {
    color: #df0101;
    text-shadow: 0 0 3px #fff, 0 0 8px #fff;
}
.card[data-card-name="${name}"][data-suit="club"] > .suit-num,
.card[data-card-name="${name}"][data-suit="spade"] > .suit-num {
    color: #010101;
    text-shadow: 0 0 3px #fff, 0 0 8px #fff;
}`,
        )
        .join('\n');
    document.head.appendChild(style);
}
