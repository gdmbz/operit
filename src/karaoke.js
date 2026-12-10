// karaoke.js: brush-font karaoke. 时间码直接取自 assets/song.lrc（单位：秒）。
// LY = [[start, end, "line", opts?]].  end 取下一句的开头，让句子首尾相接。
const LY = [
  [0.36, 2.81, '随形'],
  [2.81, 5.79, '我不再迷茫'],
  [5.79, 9.30, '思念是唯一的行囊'],
  [9.30, 12.23, '漫天的星光'],
  [12.23, 15.67, '有一颗是你的愿望'],
  [15.67, 18.86, '山风吹耳过'],
  [18.86, 22.09, '这条路多执着'],
  [22.09, 25.67, '头顶繁星在闪烁'],
  [25.67, 28.80, '你在许愿诉说'],
  [28.80, 32.15, '前面有流星坠落'],
  [32.15, 35.72, '怀疑当初的执着'],
  [35.72, 38.11, '穿过这森林'],
  [38.11, 40.15, '哼着轻快的歌曲', { sing: 1.6 }],
  [40.15, 42.61, '看变化的四季'],
  [42.61, 44.85, '跟着这旋律'],
  [44.85, 47.36, '冲上湛蓝的天际'],
  [47.36, 49.48, '随太阳升起'],
  [49.48, 51.14, '用每个刹那', { sing: 1.4 }],
  [51.14, 53.57, '来陪你写下'],
  [53.57, 56.30, '岁月的童话'],
  [56.30, 57.95, '这世界再大', { sing: 1.4 }],
  [57.95, 60.55, '大不过牵挂'],
  [60.55, 63.12, '爱不过一句话'],
  [63.12, 66.33, '每一声心跳'],
  [66.33, 69.53, '每呼吸一秒'],
  [69.53, 72.40, '去找寻自己的骄傲'],
  [72.40, 76.30, '看得到花开的美好', { sing: 3.0 }],
  [76.30, 80.40, '我迎着风大声唱', { sing: 3.0 }],
  [80.40, 84.30, '征途是星辰和海洋', { sing: 3.0 }],
  [84.30, 88.30, '我不怕未来不畏过往', { sing: 3.0 }],
  [88.30, 92.12, '勇往直前飞向你身旁', { sing: 3.0 }],
  [92.12, 95.31, '奶油香年糕甜'],
  [95.31, 98.65, '肚皮撑的圆又圆'],
  [98.65, 101.95, '拍照片跷跷板'],
  [101.95, 105.14, '圣诞村里去野餐']
];

const KFONT = '"Ma Shan Zheng", "Kaiti SC", "STKaiti", serif';
window.EXTRA_FONTS = [[`64px ${KFONT}`, LY.map(l => l[2]).join('')]];
window.overlayHook = (c, t) => {
  const i = LY.findIndex(l => t >= l[0] && t < l[1]);
  const P = LY.find(l => l[3] && l[3].hold && t >= l[1] && t < l[1] + l[3].hold);
  if (P) {
    const a = t - P[1], k = ease(a / .15);
    kLine(c, P, t, 1024 - 108 * k, 1 - .3 * k, 1 - ease((a - (P[3].hold - .3)) / .3), true);
  }
  if (i >= 0) kLine(c, LY[i], t, 1024, 1, 1, false);
};
function kLine(c, L, t, y, sc, alpha, held) {
  const [a, b, txt, opt = {}] = L;
  const grow = held ? 1 : easeOut((t - a) / .18) * (opt.hold ? 1 : 1 - ease((t - (b - .1)) / .1));
  if (grow < .02 || alpha <= .01) return;
  const sing = opt.sing ?? (b - a);
  const fill = clamp((t - a) / sing);
  c.save();
  c.translate(960, y);
  c.scale(sc * grow, sc * grow);
  c.textAlign = 'center';
  c.textBaseline = 'alphabetic';
  c.font = `64px ${KFONT}`;
  const w = c.measureText(txt).width;
  const x0 = -w / 2;
  // 未唱部分：淡墨
  c.globalAlpha = alpha * .34;
  c.fillStyle = '#2B2233';
  c.fillText(txt, 0, 0);
  // 已唱部分：逐字裁切，用暖墨色
  if (fill > 0) {
    c.save();
    c.beginPath();
    c.rect(x0 - 8, -80, (w + 16) * fill, 120);
    c.clip();
    c.globalAlpha = alpha;
    c.fillStyle = '#A84D33';
    c.fillText(txt, 0, 0);
    c.restore();
  }
  // 底部一条淡笔刷进度线
  c.globalAlpha = alpha * .5;
  c.fillStyle = '#A84D33';
  c.fillRect(x0, 22, w * fill, 2.5);
  c.restore();
}