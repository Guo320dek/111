# 明天吃什么 — 设计文档

> 抽签 × 美食探险风格，随机生成"明天吃什么"的 Web 应用

---

## 1. 概述

一款单页 Web 应用，以"转盘抽签"为核心交互，从 100+ 道全球菜品池中随机抽取一道菜作为明日推荐，附带食运签名和推荐理由。整体风格强调仪式感、美食氛围和惊喜感。

**技术栈：** React 18 + Vite + Framer Motion + Howler.js + Canvas/SVG 转盘

---

## 2. 阶段流程

```
[打开应用] → [大池随机取8-12道 → 渲染转盘] → [点击"开始"] → [转盘旋转3-4秒] → [揭晓卡片翻转]
```

两个 UI 阶段通过 `stage` 状态切换：
- `stage === 'wheel'` → WheelStage（转盘）
- `stage === 'reveal'` → RevealStage（揭晓卡片）

---

## 3. 菜品数据

### 3.1 数据结构

```ts
interface Dish {
  id: string;
  name: string;           // "北京烤鸭"
  emoji: string;          // "🦆"
  category: string;       // "中餐·京菜"
  region: 'chinese' | 'japanese' | 'korean' | 'southeast-asian' | 'western' | 'snack-drink';
  fortuneLevel: '大吉' | '吉' | '中吉' | '小吉';
  fortuneText: string;    // "鸿运当头，好事成双"
  reason: string;         // 推荐理由
}
```

### 3.2 菜品池规模

| 分类 | 数量 | 示例 |
|---|---|---|
| 中餐（川鲁粤苏浙闽湘徽+家常） | 40道 | 🦆北京烤鸭、🌶️麻婆豆腐、🥟小笼包 |
| 日韩 | 15道 | 🍣三文鱼刺身、🍜豚骨拉面、🥩韩式烤肉 |
| 东南亚 | 10道 | 🍜越南河粉、🍛泰式绿咖喱、🍢沙爹肉串 |
| 欧美 | 15道 | 🍕玛格丽特披萨、🥐可颂、🌮墨西哥塔可 |
| 小吃甜点饮品 | 20道 | 🧋珍珠奶茶、🍦抹茶冰淇淋、🧇华夫饼 |

**总计 100+ 道**，后续可继续扩充。

### 3.3 抽签逻辑

1. 从全量菜品池中**无放回随机**取 8-12 道
2. 填入转盘格子
3. 转盘旋转，指针停止位置对应的菜品即为最终结果
4. 揭晓该菜品的完整信息

每次刷新/重新抽签都会重新随机抽取转盘内容，避免重复感。

---

## 4. 组件树

```
App
├── WheelStage                    ← stage === 'wheel'
│   ├── WheelCanvas               ← Canvas 绘制转盘（8-12格）
│   ├── PointerIcon               ← 固定指针（顶部/右侧）
│   └── SpinButton                ← 开始按钮（转盘中央或下方）
│
├── TransitionOverlay             ← 阶段切换过渡动画
│
└── RevealStage                   ← stage === 'reveal'
    ├── RevealCard                ← 3D翻转卡片
    │   ├── DishEmoji & Particles ← 大号emoji + 粒子特效
    │   ├── DishName              ← 推荐菜名
    │   ├── FortuneSign           ← 食运等级 + 签名
    │   ├── CategoryTag           ← 菜系标签
    │   └── ReasonText            ← 推荐理由
    └── RetryButton               ← "再抽一次"
```

---

## 5. 动画设计

| 环节 | 动画描述 | 实现方式 |
|---|---|---|
| 转盘入场 | 转盘从底部弹入，弹性缓出 | Framer Motion `spring` |
| 转盘旋转 | 随机目标角度，先快后慢，持续 3-4s | CSS `transform: rotate()` + `cubic-bezier(0.2, 0.8, 0.3, 1)` |
| 格子高亮 | 指针经过时格子短暂脉冲，停下后选中格子持续脉冲 | Canvas 重绘 + Framer Motion |
| 阶段过渡 | 转盘缩小 + 淡出，卡片从中心弹出 | `AnimatePresence` |
| 卡片翻转 | 3D Y 轴翻转，背面→正面 | `rotateY` |
| 信息逐条出现 | emoji 弹跳 → 菜名滑入 → 食运打字机 → 理由展开 | `staggerChildren` |
| 食运金光 | 食运签名出现时金色光晕闪烁 | CSS `box-shadow` + `filter` |
| Emoji 雨 | 选中菜品 emoji 从顶部飘落（10-15个） | 绝对定位 + Framer Motion `y` + `rotate` |

---

## 6. 音效设计

使用 Howler.js 管理音效，素材来源 Mixkit / Freesound 免费音效。

| 时机 | 音效 | 类型 |
|---|---|---|
| 点击"开始" | 短鼓点 + 转盘启动声 | game |
| 旋转中（每过一格） | 咔嗒声 | game |
| 转盘减速（最后3格） | 咔嗒声变慢变重 | game |
| 选中揭晓 | 铜锣声 | chinese |
| 食运展示 | 轻快笛子/古筝短乐 | chinese |
| 再抽一次 | 编钟余韵淡出 + 转盘重新入场 | chinese→game |

音效文件存放于 `public/sounds/` 目录。

---

## 7. 视觉风格

### 7.1 配色

| 用途 | 色值 | 说明 |
|---|---|---|
| 主背景 | 深红/酒红渐变 `#2d0a0a → #1a0000` | 中国风深沉底色 |
| 转盘主体 | 金棕色 `#c89b3c` / 深木色 | 仿木签筒质感 |
| 卡片背景 | 米白/象牙色 `#f5f0e8` | 仿宣纸质感 |
| 强调色 | 金色 `#ffd700`、朱红 `#c41e3a` | 按钮、高亮 |
| 文字 | 深褐 `#3b2f2f` | 正文 |

### 7.2 字体

- 标题/菜名：中文字体优先 `serif`（宋体/楷体风格），增加传统感
- 正文：系统默认无衬线

### 7.3 氛围元素

- 背景淡淡的中式纹理（云纹/回纹）
- 粒子/光点飘浮
- 食物 emoji 作为装饰元素
- 卡片毛玻璃/阴影体现"签纸"质感

---

## 8. 文件结构

```
what-to-eat-tomorrow/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── public/
│   └── sounds/
│       ├── spin-start.mp3
│       ├── tick.mp3
│       ├── tick-slow.mp3
│       ├── reveal-gong.mp3
│       └── fortune-melody.mp3
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── data/
│   │   └── dishes.ts            ← 菜品池数据
│   ├── hooks/
│   │   ├── useSound.ts          ← 音效管理 hook
│   │   └── useWheel.ts          ← 转盘状态管理（候选菜品、旋转角度、选中结果）
│   ├── components/
│   │   ├── WheelStage/
│   │   │   ├── WheelStage.tsx
│   │   │   ├── WheelCanvas.tsx   ← Canvas 转盘绘制
│   │   │   └── SpinButton.tsx
│   │   ├── RevealStage/
│   │   │   ├── RevealStage.tsx
│   │   │   ├── RevealCard.tsx
│   │   │   ├── FortuneSign.tsx
│   │   │   └── EmojiRain.tsx
│   │   └── shared/
│   │       └── TransitionOverlay.tsx
│   └── utils/
│       ├── random.ts            ← 随机抽取逻辑
│       └── audio.ts             ← Howler 音效初始化
└── docs/
    └── superpowers/
        └── specs/
            └── 2026-07-21-what-to-eat-design.md
```

---

## 9. 边界情况 & 状态处理

| 场景 | 处理 |
|---|---|
| 首次加载 | 立即从大池随机抽取候选，渲染转盘 |
| 旋转中再次点击 | 按钮 disabled，防止重复触发 |
| 音效加载失败 | 静默降级，不影响交互 |
| 浏览器不支持 Web Audio | 静默降级 |
| 再抽一次 | 重置状态，重新随机候选 → 回到 WheelStage |
| 移动端适配 | 转盘大小响应式，卡片布局自适应 |
| Canvas 不支持 | 降级为纯 CSS 转盘（SVG） |

---

## 10. 自检清单

- [x] 无 TBD / TODO 占位符
- [x] 组件树与数据流一致
- [x] 单一项目范围内，无需分解
- [x] 无歧义需求
- [x] 边界情况已覆盖
