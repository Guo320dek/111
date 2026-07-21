# 明天吃什么 — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a "What to Eat Tomorrow" fortune-telling web app with a spinning wheel that randomly selects a dish from a 100+ pool, then reveals it with a ceremonial card flip, fortune signature, and recommendation reason.

**Architecture:** Single-page React app with two stages (WheelStage → RevealStage). Canvas-drawn spinning wheel selects from 8-12 randomly-picked dishes. Framer Motion handles card flip reveal with staggered animations. Web Audio API generates procedural sound effects (no external audio files needed).

**Tech Stack:** React 18, TypeScript, Vite, Framer Motion, Canvas API, Web Audio API

## Global Constraints

- No external sound files — all audio generated via Web Audio API oscillators
- No external CSS frameworks — pure CSS with CSS custom properties
- Mobile-responsive (viewport-based sizing)
- All dish data in a single TypeScript file (`src/data/dishes.ts`)
- No `any` types, no `@ts-ignore`
- Canvas fallback: if Canvas fails, degrade gracefully

---

## File Structure

```
what-to-eat-tomorrow/
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── vite.config.ts
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   ├── data/
│   │   └── dishes.ts
│   ├── utils/
│   │   ├── random.ts
│   │   └── audio.ts
│   ├── hooks/
│   │   ├── useSound.ts
│   │   └── useWheel.ts
│   └── components/
│       ├── WheelStage.tsx
│       ├── WheelCanvas.tsx
│       ├── SpinButton.tsx
│       ├── RevealStage.tsx
│       ├── RevealCard.tsx
│       ├── FortuneSign.tsx
│       ├── EmojiRain.tsx
│       └── TransitionOverlay.tsx
```

---

### Task 1: Project Scaffolding

**Files:**
- Create: `package.json`, `tsconfig.json`, `tsconfig.app.json`, `vite.config.ts`, `index.html`, `src/main.tsx`, `src/index.css`

**Produces:**
- Runnable Vite + React + TypeScript dev server
- Framer Motion installed
- Clean project structure

- [ ] **Step 1: Initialize Vite project**

Run:
```bash
cd C:\Users\32774\what-to-eat-tomorrow
npm create vite@latest . -- --template react-ts
```

- [ ] **Step 2: Install dependencies**

Run:
```bash
npm install framer-motion
```

- [ ] **Step 3: Clean boilerplate**

Delete `src/App.css` default content, `src/assets/`. Modify `index.html`:

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>明天吃什么 🥢</title>
    <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🥢</text></svg>" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 4: Verify**

Run: `npm run dev`
Expected: Vite dev server starts, browser shows blank page with correct title.

---

### Task 2: Dish Data Pool (100+ dishes)

**Files:**
- Create: `src/data/dishes.ts`

**Produces:**
- `dishes: Dish[]` — exported array of 100+ dishes
- `Dish` type exported for use by all components

- [ ] **Step 1: Define Dish type**

```typescript
// src/data/dishes.ts

export interface Dish {
  id: number;
  name: string;
  emoji: string;
  category: string;
  region: 'chinese' | 'japanese-korean' | 'southeast-asian' | 'western' | 'snack-drink';
  fortuneLevel: '大吉' | '吉' | '中吉' | '小吉';
  fortuneText: string;
  reason: string;
}
```

- [ ] **Step 2: Write the dish pool**

Write 100 dishes as a typed array. Each dish has a unique `id` (1-100), descriptive `category`, fortune `level` + `text` (Chinese auspicious phrase), and a `reason` (2-3 sentences combining food characteristics with positive meaning).

Coverage:
- Chinese (40): 川鲁粤苏浙闽湘徽 + regional specialties + home cooking. Include: 北京烤鸭, 麻婆豆腐, 小笼包, 宫保鸡丁, 火锅, 兰州拉面, 糖醋里脊, 水煮鱼, 东坡肉, 叉烧, 白切鸡, 剁椒鱼头, 回锅肉, 生煎包, 肠粉, 煲仔饭, 担担面, 酸菜鱼, 毛血旺, 佛跳墙, 松鼠桂鱼, 龙井虾仁, 叫花鸡, 锅包肉, 地三鲜, 红烧肉, 葱油拌面, 油泼面, 螺蛳粉, 肉夹馍, 煎饼果子, 烤全羊, 大盘鸡, 过桥米线, 汽锅鸡, 烧鹅, 虾饺, 干炒牛河, 避风塘炒蟹, 清蒸鲈鱼
- Japanese/Korean (15): 三文鱼刺身, 豚骨拉面, 天妇罗, 鳗鱼饭, 寿喜烧, 大阪烧, 章鱼烧, 韩式烤肉, 石锅拌饭, 韩式炸鸡, 泡菜锅, 冷面, 参鸡汤, 辣炒年糕, 紫菜包饭
- Southeast Asian (10): 越南河粉, 泰式绿咖喱, 冬阴功汤, 海南鸡饭, 肉骨茶, 沙爹肉串, 印尼炒饭, 芒果糯米饭, 青木瓜沙拉, 槟城炒粿条
- Western (15): 玛格丽特披萨, 奶油培根意面, 法式可颂, 惠灵顿牛排, 西班牙海鲜饭, 墨西哥塔可, 美式汉堡, 凯撒沙拉, 班尼迪克蛋, 法式洋葱汤, 德式烤猪肘, 芝士焗龙虾, 提拉米苏, 苹果派, 马卡龙
- Snacks/Drinks/Desserts (20): 珍珠奶茶, 杨枝甘露, 双皮奶, 蛋挞, 冰淇淋, 抹茶千层, 华夫饼, 冰糖葫芦, 臭豆腐, 炸鸡排, 烤冷面, 关东煮, 鸡蛋仔, 豆花, 龟苓膏, 酸梅汤, 杏仁豆腐, 糖炒栗子, 红糖糍粑, 炸鲜奶

Each dish needs fortune text (e.g., "鸿运当头，好事成双") and reason (e.g., "金黄酥脆的鸭皮象征富贵满堂，薄如蝉翼的饼皮寓意事事顺遂...").

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: No type errors.

---

### Task 3: Random Selection Utility

**Files:**
- Create: `src/utils/random.ts`

**Produces:**
- `pickWheelDishes(pool: Dish[], count: number): Dish[]` — random selection without replacement
- `pickWinner(dishes: Dish[], angle: number, sliceAngle: number): Dish` — map rotation angle to dish index

- [ ] **Step 1: Write random.ts**

```typescript
// src/utils/random.ts
import type { Dish } from '../data/dishes';

/** Fisher-Yates shuffle, returns a new array */
function shuffle<T>(arr: readonly T[]): T[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Pick `count` random items without replacement */
export function pickWheelDishes(pool: readonly Dish[], count: number): Dish[] {
  return shuffle(pool).slice(0, count);
}

/** Determine which dish the wheel landed on given the final rotation angle */
export function pickWinner(dishes: readonly Dish[], angle: number): Dish {
  // Normalize angle to [0, 360)
  const normalized = ((angle % 360) + 360) % 360;
  const sliceDeg = 360 / dishes.length;
  // Pointer is at top (0°). The wheel rotates clockwise, so the dish under the
  // pointer is at position 360 - normalized, going counterclockwise from angle.
  const pointerPosition = (360 - normalized) % 360;
  const index = Math.floor(pointerPosition / sliceDeg);
  return dishes[index % dishes.length];
}

/** Generate a random spin target: base spins + random offset */
export function randomSpinTarget(): number {
  const baseSpins = 5 + Math.floor(Math.random() * 3); // 5-7 full rotations
  const baseDeg = baseSpins * 360;
  const offset = Math.random() * 360;
  return baseDeg + offset;
}
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: No type errors.

---

### Task 4: Audio System (Web Audio API)

**Files:**
- Create: `src/utils/audio.ts`
- Create: `src/hooks/useSound.ts`

**Produces:**
- Audio utility functions: `playTick()`, `playGong()`, `playMelody()`
- `useSound()` hook returning `{ playTick, playGong, playMelody }` with lazy AudioContext init

- [ ] **Step 1: Write audio.ts**

```typescript
// src/utils/audio.ts

let ctx: AudioContext | null = null;

function getCtx(): AudioContext {
  if (!ctx) {
    ctx = new AudioContext();
  }
  if (ctx.state === 'suspended') {
    ctx.resume();
  }
  return ctx;
}

/** Short percussive tick — wheel passing a segment */
export function playTick(): void {
  try {
    const c = getCtx();
    const t = c.currentTime;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1200, t);
    osc.frequency.exponentialRampToValueAtTime(400, t + 0.04);
    gain.gain.setValueAtTime(0.15, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
    osc.connect(gain).connect(c.destination);
    osc.start(t);
    osc.stop(t + 0.06);
  } catch { /* audio unavailable — silent degrade */ }
}

/** Low gong-like hit — reveal moment */
export function playGong(): void {
  try {
    const c = getCtx();
    const t = c.currentTime;
    // Low tone
    const osc = c.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(180, t);
    osc.frequency.exponentialRampToValueAtTime(80, t + 1.2);
    const gain = c.createGain();
    gain.gain.setValueAtTime(0.3, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 1.5);
    osc.connect(gain).connect(c.destination);
    osc.start(t);
    osc.stop(t + 1.5);
    // Overtones
    const osc2 = c.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(360, t);
    osc2.frequency.exponentialRampToValueAtTime(160, t + 0.8);
    const gain2 = c.createGain();
    gain2.gain.setValueAtTime(0.1, t);
    gain2.gain.exponentialRampToValueAtTime(0.001, t + 1.0);
    osc2.connect(gain2).connect(c.destination);
    osc2.start(t);
    osc2.stop(t + 1.0);
  } catch { /* silent degrade */ }
}

/** Short pentatonic melody — fortune display */
export function playMelody(): void {
  try {
    const c = getCtx();
    const t = c.currentTime;
    const notes = [523, 587, 659, 784, 880]; // C5 pentatonic
    notes.forEach((freq, i) => {
      const osc = c.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const gain = c.createGain();
      gain.gain.setValueAtTime(0, t + i * 0.12);
      gain.gain.linearRampToValueAtTime(0.12, t + i * 0.12 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.12 + 0.3);
      osc.connect(gain).connect(c.destination);
      osc.start(t + i * 0.12);
      osc.stop(t + i * 0.12 + 0.3);
    });
  } catch { /* silent degrade */ }
}
```

- [ ] **Step 2: Write useSound.ts**

```typescript
// src/hooks/useSound.ts
import { useCallback, useRef } from 'react';
import { playTick, playGong, playMelody } from '../utils/audio';

export function useSound() {
  const enabled = useRef(true);

  const tick = useCallback(() => { if (enabled.current) playTick(); }, []);
  const gong = useCallback(() => { if (enabled.current) playGong(); }, []);
  const melody = useCallback(() => { if (enabled.current) playMelody(); }, []);

  return { tick, gong, melody };
}
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit`
Expected: No type errors.

---

### Task 5: WheelCanvas Component

**Files:**
- Create: `src/components/WheelCanvas.tsx`

**Interfaces:**
- Consumes: `Dish` type from `src/data/dishes`
- Produces: `<WheelCanvas dishes={Dish[]} rotation={number} />` — renders a Canvas wheel

- [ ] **Step 1: Write WheelCanvas.tsx**

```typescript
// src/components/WheelCanvas.tsx
import { useRef, useEffect } from 'react';
import type { Dish } from '../data/dishes';

interface Props {
  dishes: Dish[];
  rotation: number; // current rotation in degrees
}

const COLORS = [
  '#c41e3a', '#d4842a', '#2d6a4f', '#b5838d',
  '#6b4e3d', '#a0522d', '#4a7c59', '#c9a96e',
  '#8b2500', '#556b2f', '#a67c00', '#5c4033',
];

export default function WheelCanvas({ dishes, rotation }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sliceAngle = 360 / dishes.length;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width;
    const center = size / 2;
    const radius = center - 10;

    // Clear
    ctx.clearRect(0, 0, size, size);

    // Draw slices
    dishes.forEach((dish, i) => {
      const startAngle = (i * sliceAngle - 90) * (Math.PI / 180);
      const endAngle = ((i + 1) * sliceAngle - 90) * (Math.PI / 180);

      // Slice fill
      ctx.beginPath();
      ctx.moveTo(center, center);
      ctx.arc(center, center, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = COLORS[i % COLORS.length];
      ctx.fill();
      ctx.strokeStyle = '#1a0000';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Dish text
      ctx.save();
      ctx.translate(center, center);
      const midAngle = startAngle + (endAngle - startAngle) / 2;
      ctx.rotate(midAngle);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fff';
      ctx.font = `bold ${Math.max(11, 200 / dishes.length)}px sans-serif`;
      ctx.fillText(dish.emoji, radius * 0.6, 6);
      ctx.font = `${Math.max(9, 160 / dishes.length)}px sans-serif`;
      ctx.fillText(dish.name, radius * 0.45, 22);
      ctx.restore();
    });

    // Center circle
    ctx.beginPath();
    ctx.arc(center, center, 30, 0, Math.PI * 2);
    ctx.fillStyle = '#1a0000';
    ctx.fill();
    ctx.strokeStyle = '#ffd700';
    ctx.lineWidth = 3;
    ctx.stroke();
  }, [dishes, sliceAngle]);

  return (
    <canvas
      ref={canvasRef}
      width={380}
      height={380}
      style={{
        transform: `rotate(${rotation}deg)`,
        transition: rotation === 0 ? 'none' : 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)',
        borderRadius: '50%',
        boxShadow: '0 0 40px rgba(255, 215, 0, 0.3), 0 0 80px rgba(255, 215, 0, 0.1)',
      }}
    />
  );
}
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit`
Expected: No type errors.

---

### Task 6: useWheel Hook + WheelStage + SpinButton

**Files:**
- Create: `src/hooks/useWheel.ts`
- Create: `src/components/WheelStage.tsx`
- Create: `src/components/SpinButton.tsx`

**Interfaces:**
- Consumes: `pickWheelDishes`, `randomSpinTarget`, `pickWinner` from `src/utils/random`, `Dish` type
- Produces: `useWheel()` → `{ dishes, rotation, isSpinning, selected, spin, reset }`

- [ ] **Step 1: Write useWheel.ts**

```typescript
// src/hooks/useWheel.ts
import { useState, useCallback, useRef } from 'react';
import type { Dish } from '../data/dishes';
import { dishes as dishPool } from '../data/dishes';
import { pickWheelDishes, randomSpinTarget, pickWinner } from '../utils/random';

export function useWheel() {
  const [wheelDishes, setWheelDishes] = useState<Dish[]>(() =>
    pickWheelDishes(dishPool, 10)
  );
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [selected, setSelected] = useState<Dish | null>(null);
  const prevRotation = useRef(0);

  const spin = useCallback(() => {
    if (isSpinning) return;
    setIsSpinning(true);
    setSelected(null);

    const target = prevRotation.current + randomSpinTarget();
    prevRotation.current = target;
    setRotation(target);

    setTimeout(() => {
      setIsSpinning(false);
      const winner = pickWinner(wheelDishes, target);
      setSelected(winner);
    }, 4100); // slightly longer than CSS transition
  }, [isSpinning, wheelDishes]);

  const reset = useCallback(() => {
    prevRotation.current = 0;
    setRotation(0);
    setIsSpinning(false);
    setSelected(null);
    setWheelDishes(pickWheelDishes(dishPool, 10));
  }, []);

  return { wheelDishes, rotation, isSpinning, selected, spin, reset };
}
```

- [ ] **Step 2: Write SpinButton.tsx**

```typescript
// src/components/SpinButton.tsx
import { motion } from 'framer-motion';

interface Props {
  onClick: () => void;
  disabled: boolean;
}

export default function SpinButton({ onClick, disabled }: Props) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? {} : { scale: 1.05 }}
      whileTap={disabled ? {} : { scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      style={{
        padding: '16px 48px',
        fontSize: '1.4rem',
        fontWeight: 'bold',
        background: disabled
          ? 'linear-gradient(135deg, #888, #666)'
          : 'linear-gradient(135deg, #ffd700, #c8a000)',
        color: disabled ? '#444' : '#2d0a0a',
        border: 'none',
        borderRadius: '50px',
        cursor: disabled ? 'not-allowed' : 'pointer',
        letterSpacing: '0.1em',
        boxShadow: disabled ? 'none' : '0 4px 20px rgba(255, 215, 0, 0.4)',
      }}
    >
      {disabled ? '✨ 选中中...' : '🎯 开始抽签'}
    </motion.button>
  );
}
```

- [ ] **Step 3: Write WheelStage.tsx**

```typescript
// src/components/WheelStage.tsx
import { motion } from 'framer-motion';
import type { Dish } from '../data/dishes';
import WheelCanvas from './WheelCanvas';
import SpinButton from './SpinButton';

interface Props {
  dishes: Dish[];
  rotation: number;
  isSpinning: boolean;
  onSpin: () => void;
}

export default function WheelStage({ dishes, rotation, isSpinning, onSpin }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '30px',
      }}
    >
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ color: '#ffd700', fontSize: '1.6rem', letterSpacing: '0.15em' }}
      >
        🥢 转动食运之轮 🥢
      </motion.h2>

      {/* Pointer */}
      <div style={{ position: 'relative' }}>
        <div style={{
          position: 'absolute',
          top: -15,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 0,
          height: 0,
          borderLeft: '14px solid transparent',
          borderRight: '14px solid transparent',
          borderTop: '28px solid #ffd700',
          zIndex: 10,
          filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))',
        }} />
        <WheelCanvas dishes={dishes} rotation={rotation} />
      </div>

      <SpinButton onClick={onSpin} disabled={isSpinning} />
    </motion.div>
  );
}
```

- [ ] **Step 4: Verify**

Run: `npx tsc --noEmit`
Expected: No type errors.

---

### Task 7: RevealStage Components

**Files:**
- Create: `src/components/RevealCard.tsx`
- Create: `src/components/FortuneSign.tsx`
- Create: `src/components/EmojiRain.tsx`
- Create: `src/components/RevealStage.tsx`
- Create: `src/components/TransitionOverlay.tsx`

**Interfaces:**
- Consumes: `Dish` type
- Produces: `<RevealStage dish={Dish} onRetry={() => void} />`

- [ ] **Step 1: Write FortuneSign.tsx**

```typescript
// src/components/FortuneSign.tsx
import { motion } from 'framer-motion';

interface Props {
  level: string;
  text: string;
}

const levelColors: Record<string, string> = {
  '大吉': '#ffd700',
  '吉': '#ff8c00',
  '中吉': '#c8a000',
  '小吉': '#888',
};

export default function FortuneSign({ level, text }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      style={{ textAlign: 'center', margin: '16px 0' }}
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.9, type: 'spring', stiffness: 300 }}
        style={{
          display: 'inline-block',
          padding: '6px 20px',
          border: `2px solid ${levelColors[level] || '#ffd700'}`,
          borderRadius: '20px',
          color: levelColors[level] || '#ffd700',
          fontSize: '1.1rem',
          fontWeight: 'bold',
          marginBottom: '10px',
          textShadow: `0 0 10px ${levelColors[level] || '#ffd700'}40`,
        }}
      >
        {level}
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        style={{
          fontSize: '1.3rem',
          color: '#3b2f2f',
          fontWeight: 600,
          letterSpacing: '0.1em',
        }}
      >
        「{text}」
      </motion.p>
    </motion.div>
  );
}
```

- [ ] **Step 2: Write EmojiRain.tsx**

```typescript
// src/components/EmojiRain.tsx
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  delay: number;
  size: number;
  rotation: number;
}

interface Props {
  emoji: string;
  active: boolean;
}

export default function EmojiRain({ emoji, active }: Props) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (active) {
      setParticles(
        Array.from({ length: 15 }, (_, i) => ({
          id: i,
          x: Math.random() * 100,
          delay: Math.random() * 1.5,
          size: 16 + Math.random() * 24,
          rotation: Math.random() * 360,
        }))
      );
    } else {
      setParticles([]);
    }
  }, [active, emoji]);

  return (
    <AnimatePresence>
      {active && particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: -60, x: `${p.x}vw`, opacity: 1, rotate: 0 }}
          animate={{ y: '110vh', opacity: 0, rotate: p.rotation }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2 + Math.random() * 2, delay: p.delay, ease: 'easeIn' }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            fontSize: `${p.size}px`,
            pointerEvents: 'none',
            zIndex: 100,
          }}
        >
          {emoji}
        </motion.div>
      ))}
    </AnimatePresence>
  );
}
```

- [ ] **Step 3: Write RevealCard.tsx**

```typescript
// src/components/RevealCard.tsx
import { motion } from 'framer-motion';
import type { Dish } from '../data/dishes';
import FortuneSign from './FortuneSign';

interface Props {
  dish: Dish;
}

export default function RevealCard({ dish }: Props) {
  return (
    <motion.div
      initial={{ rotateY: 90, opacity: 0 }}
      animate={{ rotateY: 0, opacity: 1 }}
      transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
      style={{
        perspective: '1000px',
      }}
    >
      <div style={{
        background: 'linear-gradient(135deg, #f5f0e8, #ede0cc)',
        borderRadius: '20px',
        padding: '40px 30px',
        maxWidth: '380px',
        width: '90vw',
        textAlign: 'center',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.5), 0 0 60px rgba(255, 215, 0, 0.15)',
        border: '2px solid #c9a96e',
      }}>
        {/* Emoji */}
        <motion.div
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
          style={{ fontSize: '5rem', marginBottom: '10px' }}
        >
          {dish.emoji}
        </motion.div>

        {/* Dish name */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          style={{
            fontSize: '2rem',
            color: '#2d0a0a',
            margin: '10px 0',
            fontWeight: 'bold',
          }}
        >
          明天吃
        </motion.h2>
        <motion.h1
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, type: 'spring', stiffness: 300 }}
          style={{
            fontSize: '2.8rem',
            color: '#c41e3a',
            margin: '5px 0 8px',
            fontWeight: 'bold',
            textShadow: '0 2px 4px rgba(196, 30, 58, 0.2)',
          }}
        >
          {dish.name}
        </motion.h1>

        {/* Category tag */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75 }}
          style={{
            display: 'inline-block',
            padding: '3px 12px',
            background: '#2d0a0a',
            color: '#ffd700',
            borderRadius: '10px',
            fontSize: '0.8rem',
            marginBottom: '12px',
          }}
        >
          {dish.category}
        </motion.span>

        {/* Fortune */}
        <FortuneSign level={dish.fortuneLevel} text={dish.fortuneText} />

        {/* Reason */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          style={{
            marginTop: '16px',
            padding: '16px',
            background: 'rgba(0, 0, 0, 0.04)',
            borderRadius: '12px',
            fontSize: '0.95rem',
            color: '#5c4033',
            lineHeight: 1.7,
            textAlign: 'left',
          }}
        >
          <span style={{ fontWeight: 'bold', color: '#2d0a0a' }}>💡 推荐理由：</span>
          {dish.reason}
        </motion.div>
      </div>
    </motion.div>
  );
}
```

- [ ] **Step 4: Write TransitionOverlay.tsx**

```typescript
// src/components/TransitionOverlay.tsx
import { motion } from 'framer-motion';

export default function TransitionOverlay() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'radial-gradient(circle, rgba(255,215,0,0.15), rgba(0,0,0,0.6))',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 50,
      }}
    >
      <motion.div
        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0] }}
        transition={{ duration: 0.6, repeat: Infinity }}
        style={{ fontSize: '3rem' }}
      >
        ✨
      </motion.div>
    </motion.div>
  );
}
```

- [ ] **Step 5: Write RevealStage.tsx**

```typescript
// src/components/RevealStage.tsx
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import type { Dish } from '../data/dishes';
import RevealCard from './RevealCard';
import EmojiRain from './EmojiRain';
import TransitionOverlay from './TransitionOverlay';

interface Props {
  dish: Dish;
  onRetry: () => void;
  onGong: () => void;
  onMelody: () => void;
}

export default function RevealStage({ dish, onRetry, onGong, onMelody }: Props) {
  const [showTransition, setShowTransition] = useState(true);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Stage enter: show transition flash, then reveal
    const t1 = setTimeout(() => {
      setShowTransition(false);
      setShowContent(true);
      onGong();
    }, 500);
    const t2 = setTimeout(() => {
      onMelody();
    }, 1500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px',
      }}
    >
      {showTransition && <TransitionOverlay />}

      {showContent && (
        <>
          <EmojiRain emoji={dish.emoji} active={showContent} />
          <RevealCard dish={dish} />

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onRetry}
            style={{
              marginTop: '10px',
              padding: '12px 40px',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              background: 'transparent',
              color: '#ffd700',
              border: '2px solid #ffd700',
              borderRadius: '50px',
              cursor: 'pointer',
              letterSpacing: '0.1em',
            }}
          >
            🔄 再抽一次
          </motion.button>
        </>
      )}
    </motion.div>
  );
}
```

- [ ] **Step 6: Verify**

Run: `npx tsc --noEmit`
Expected: No type errors.

---

### Task 8: App Integration & Global Styles

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/App.css`
- Modify: `src/index.css`

**Produces:**
- Complete app with stage switching, background, global styles

- [ ] **Step 1: Write index.css (global styles)**

```css
/* src/index.css */
*,
*::before,
*::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body, #root {
  height: 100%;
  width: 100%;
  overflow: hidden;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC',
    'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background: linear-gradient(135deg, #2d0a0a 0%, #1a0000 50%, #0d0505 100%);
  color: #f5f0e8;
}

/* Subtle background texture */
body::before {
  content: '';
  position: fixed;
  inset: 0;
  background:
    radial-gradient(circle at 20% 30%, rgba(255, 215, 0, 0.03) 0%, transparent 50%),
    radial-gradient(circle at 80% 70%, rgba(201, 169, 110, 0.04) 0%, transparent 50%),
    radial-gradient(circle at 50% 50%, rgba(196, 30, 58, 0.03) 0%, transparent 60%);
  pointer-events: none;
  z-index: 0;
}

#root {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Selection color */
::selection {
  background: #c41e3a;
  color: #ffd700;
}
```

- [ ] **Step 2: Write App.css**

```css
/* src/App.css */
.app {
  min-height: 100vh;
  min-height: 100dvh;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 20px;
  gap: 20px;
}

.app-title {
  font-size: 2rem;
  font-weight: bold;
  color: #ffd700;
  text-shadow: 0 2px 10px rgba(255, 215, 0, 0.3);
  letter-spacing: 0.2em;
  text-align: center;
}

.app-subtitle {
  font-size: 0.9rem;
  color: #b5838d;
  letter-spacing: 0.15em;
  margin-top: 4px;
}
```

- [ ] **Step 3: Write App.tsx**

```typescript
// src/App.tsx
import { AnimatePresence } from 'framer-motion';
import { useWheel } from './hooks/useWheel';
import { useSound } from './hooks/useSound';
import WheelStage from './components/WheelStage';
import RevealStage from './components/RevealStage';
import './App.css';

export default function App() {
  const { wheelDishes, rotation, isSpinning, selected, spin, reset } = useWheel();
  const { tick, gong, melody } = useSound();

  const handleSpin = () => {
    spin();
    // Initial tick on spin start
    tick();
  };

  const handleRetry = () => {
    reset();
  };

  return (
    <div className="app">
      <div style={{ textAlign: 'center', marginBottom: 10 }}>
        <h1 className="app-title">🥢 明天吃什么</h1>
        <p className="app-subtitle">食运之轮 · 为你揭晓明日美味</p>
      </div>

      <AnimatePresence mode="wait">
        {!selected ? (
          <WheelStage
            key="wheel"
            dishes={wheelDishes}
            rotation={rotation}
            isSpinning={isSpinning}
            onSpin={handleSpin}
          />
        ) : (
          <RevealStage
            key="reveal"
            dish={selected}
            onRetry={handleRetry}
            onGong={gong}
            onMelody={melody}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
```

- [ ] **Step 4: Verify build**

Run:
```bash
npm run build
```

Expected: Build succeeds, no errors.

- [ ] **Step 5: Run dev server and verify visually**

Run: `npm run dev`
Expected: App loads, wheel renders with dishes, clicking "开始抽签" spins the wheel.

---

### Task 9: Dish Data Content (complete all 100 dishes)

**Files:**
- Modify: `src/data/dishes.ts`

**Produces:**
- Complete `dishes` array with 100 fully-populated dishes

- [ ] **Step 1: Write all 100 dishes**

Complete the `dishes` array in `src/data/dishes.ts` with all 100 dishes. Each dish must have:
- Unique `id` (1-100)
- Meaningful `fortuneText` (4-8 character auspicious phrase in Chinese)
- Descriptive `reason` (2-3 sentences in Chinese, combining food traits with positive symbolism)

All 40 Chinese dishes, 15 Japanese/Korean, 10 Southeast Asian, 15 Western, 20 snacks/drinks/desserts as listed in Task 2.

Example format:
```typescript
export const dishes: Dish[] = [
  {
    id: 1,
    name: '北京烤鸭',
    emoji: '🦆',
    category: '中餐·京菜',
    region: 'chinese',
    fortuneLevel: '大吉',
    fortuneText: '鸿运当头，好事成双',
    reason: '金黄酥脆的鸭皮象征富贵满堂，薄如蝉翼的荷叶饼寓意包容万象。一口咬下，酥香与鲜嫩在口中交织，正如好运与美满双双而至。明天来一份北京烤鸭，让这份百年传承的京味为你的新一天镀上金色光芒。',
  },
  // ... 99 more
];
```

- [ ] **Step 2: Verify type check**

Run: `npx tsc --noEmit`
Expected: No type errors, 100 dishes accounted for.

---

### Task 10: Polish & Mobile Responsiveness

**Files:**
- Modify: `src/components/WheelCanvas.tsx`
- Modify: `src/App.css`

**Produces:**
- Responsive wheel size on mobile
- Optimized layout for small screens
- Extra visual polish (particles, hover effects)

- [ ] **Step 1: Make WheelCanvas responsive**

Update `WheelCanvas.tsx` to use a responsive canvas size:

```typescript
// Replace hardcoded width/height={380} with:
const [size, setSize] = useState(Math.min(window.innerWidth * 0.8, 380));

useEffect(() => {
  const handler = () => setSize(Math.min(window.innerWidth * 0.8, 380));
  window.addEventListener('resize', handler);
  return () => window.removeEventListener('resize', handler);
}, []);
```

And update the canvas `width` and `height` props to use `size`.

- [ ] **Step 2: Mobile layout tweaks in App.css**

Add responsive rules:
```css
@media (max-width: 480px) {
  .app-title {
    font-size: 1.5rem;
  }
  .app-subtitle {
    font-size: 0.75rem;
  }
  .app {
    padding: 12px;
    gap: 12px;
  }
}
```

- [ ] **Step 3: Add floating background particles to App.tsx**

Add subtle floating golden particles in the background:

```tsx
// In App.tsx, add:
import { useEffect, useState } from 'react';

function FloatingParticles() {
  const [particles] = useState(() =>
    Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 2 + Math.random() * 4,
      duration: 3 + Math.random() * 4,
      delay: Math.random() * 3,
    }))
  );
  // ... render floating dots with framer-motion
}
```

- [ ] **Step 4: Final build verification**

Run:
```bash
npm run build
```

Expected: Clean build, no errors, all files output to `dist/`.
