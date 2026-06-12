import React from 'react';
import {Audio} from '@remotion/media';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

type Stats = {
  learned: number;
  streak: number;
  accuracy: number;
  today: string;
};

export type WordPalCyberPromoProps = {
  brandName: string;
  tagline: string;
  durationSeconds: number;
  primaryWord: string;
  stats: Stats;
};

export const wordPalCyberPromoDefaults = {
  brandName: 'WordPal',
  tagline: 'Learn. Review. Retain.',
  durationSeconds: 20,
  primaryWord: 'retain',
  stats: {
    learned: 357,
    streak: 7,
    accuracy: 87,
    today: '25/30',
  },
} satisfies WordPalCyberPromoProps;

const c = {
  ink: '#151727',
  text: '#222433',
  sub: '#6B7280',
  faint: '#E8ECF1',
  bg: '#F8F5EF',
  paper: '#FFFFFF',
  mint: '#7FD1AE',
  mintDark: '#27936F',
  blue: '#6E93D6',
  yellow: '#EAC46C',
  coral: '#DF8D88',
  black: '#10131D',
};

const clamp = {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
} as const;

const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
const easeIn = Easing.bezier(0.7, 0, 0.84, 0);
const easeInOut = Easing.bezier(0.45, 0, 0.55, 1);
const pop = Easing.bezier(0.34, 1.56, 0.64, 1);

const sec = (s: number, fps: number) => Math.round(s * fps);

const tween = (
  frame: number,
  start: number,
  end: number,
  easing = easeOut,
) =>
  interpolate(frame, [start, end], [0, 1], {
    ...clamp,
    easing,
  });

const sceneOpacity = (frame: number, start: number, holdEnd: number, end: number) =>
  interpolate(frame, [start, start + 16, holdEnd, end], [0, 1, 1, 0], {
    ...clamp,
    easing: easeOut,
  });

const n = (value: number, from: number, to: number) =>
  interpolate(value, [0, 1], [from, to], clamp);

const fadeUp = (amount: number) => ({
  opacity: amount,
  transform: `translateY(${n(amount, 42, 0)}px)`,
});

const baseFont =
  'SF Pro Display, Noto Sans SC, Source Han Sans SC, Microsoft YaHei, Arial, sans-serif';

const Background = ({frame}: {frame: number}) => {
  const sweep = interpolate(frame % 120, [0, 120], [-360, 1460]);

  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, #FBFAF5 0%, #F4F7F4 52%, #EEF2F8 100%)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: sweep,
          top: 0,
          width: 210,
          height: '100%',
          transform: 'skewX(-15deg)',
          background:
            'linear-gradient(90deg, transparent, rgba(255,255,255,0.58), transparent)',
          opacity: 0.65,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.15), transparent 28%, rgba(255,255,255,0.18))',
        }}
      />
    </AbsoluteFill>
  );
};

const WordPalMark = ({size = 86}: {size?: number}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size * 0.28,
      display: 'grid',
      placeItems: 'center',
      color: '#0E6D58',
      background: `linear-gradient(145deg, #D8FFF0 0%, ${c.mint} 64%, #55B894 100%)`,
      boxShadow:
        'inset 0 2px 0 rgba(255,255,255,0.72), 0 18px 42px rgba(127,209,174,0.24)',
    }}
  >
    <svg width={size * 0.58} height={size * 0.58} viewBox="0 0 24 24">
      <path
        d="M7 5.5h10a2 2 0 0 1 2 2v11l-7-3-7 3v-11a2 2 0 0 1 2-2Z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.2"
      />
      <path
        d="M9 9h6M9 12h5"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2.2"
      />
    </svg>
  </div>
);

const FeatureTitle = ({
  eyebrow,
  title,
  body,
  progress,
  align = 'left',
}: {
  eyebrow: string;
  title: string;
  body?: string;
  progress: number;
  align?: 'left' | 'center';
}) => (
  <div
    style={{
      ...fadeUp(progress),
      textAlign: align,
      width: align === 'center' ? '100%' : 760,
    }}
  >
    <div
      style={{
        color: c.mintDark,
        fontSize: 25,
        fontWeight: 900,
        letterSpacing: 0,
      }}
    >
      {eyebrow}
    </div>
    <h1
      style={{
        margin: '18px 0 0',
        color: c.ink,
        fontSize: align === 'center' ? 82 : 74,
        lineHeight: 1.04,
        fontWeight: 950,
        letterSpacing: 0,
      }}
    >
      {title}
    </h1>
    {body ? (
      <p
        style={{
          margin: '26px 0 0',
          color: c.sub,
          fontSize: 28,
          lineHeight: 1.45,
          fontWeight: 650,
        }}
      >
        {body}
      </p>
    ) : null}
  </div>
);

const PhoneFrame = ({
  children,
  progress,
  y = 0,
  scale = 1,
}: {
  children: React.ReactNode;
  progress: number;
  y?: number;
  scale?: number;
}) => (
  <div
    style={{
      position: 'absolute',
      left: '50%',
      top: '50%',
      width: 632,
      height: 1368,
      padding: 16,
      borderRadius: 72,
      background:
        'linear-gradient(145deg, #2A303B 0%, #111722 56%, #3D4552 100%)',
      boxShadow:
        '0 54px 130px rgba(21,23,39,0.22), inset 0 2px 0 rgba(255,255,255,0.28)',
      transform: `translate(-50%, calc(-50% + ${y + n(progress, 120, 0)}px)) scale(${scale * n(progress, 0.88, 1)})`,
      opacity: progress,
      overflow: 'hidden',
    }}
  >
    <div
      style={{
        position: 'absolute',
        top: 20,
        left: '50%',
        width: 198,
        height: 32,
        borderRadius: 999,
        background: '#0B1018',
        transform: 'translateX(-50%)',
        zIndex: 8,
      }}
    />
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        borderRadius: 58,
        overflow: 'hidden',
        background: c.bg,
      }}
    >
      <div
        style={{
          position: 'absolute',
          zIndex: 12,
          left: 34,
          right: 34,
          top: 26,
          display: 'flex',
          justifyContent: 'space-between',
          color: 'rgba(21,23,39,0.7)',
          fontSize: 18,
          fontWeight: 900,
        }}
      >
        <span>9:41</span>
        <span>5G 100%</span>
      </div>
      {children}
    </div>
  </div>
);

const Tap = ({
  x,
  y,
  progress,
  label,
}: {
  x: number;
  y: number;
  progress: number;
  label?: string;
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: 92,
      height: 92,
      opacity: progress,
      transform: `translate(-50%, -50%) scale(${n(progress, 0.6, 1)})`,
      pointerEvents: 'none',
    }}
  >
    <div
      style={{
        position: 'absolute',
        inset: 0,
        borderRadius: '50%',
        border: `4px solid ${c.mint}`,
        opacity: 0.35,
        transform: `scale(${n(progress, 0.3, 1.25)})`,
      }}
    />
    <div
      style={{
        position: 'absolute',
        left: 24,
        top: 18,
        width: 40,
        height: 40,
        borderRadius: '50%',
        background: c.mint,
        boxShadow: '0 12px 32px rgba(39,147,111,0.32)',
      }}
    />
    {label ? (
      <div
        style={{
          position: 'absolute',
          left: 64,
          top: 54,
          width: 170,
          padding: '10px 14px',
          borderRadius: 16,
          background: c.ink,
          color: 'white',
          fontSize: 20,
          fontWeight: 850,
        }}
      >
        {label}
      </div>
    ) : null}
  </div>
);

const IntroScene = ({
  frame,
  brandName,
}: {
  frame: number;
  brandName: string;
}) => {
  const {fps} = useVideoConfig();
  const a = tween(frame, 0, sec(0.8, fps), pop);
  const line = tween(frame, sec(0.65, fps), sec(1.65, fps), easeInOut);
  const wordsIn = tween(frame, sec(1.1, fps), sec(2.2, fps), easeOut);
  const exit = tween(frame, sec(2.75, fps), sec(3.35, fps), easeIn);

  return (
    <AbsoluteFill
      style={{
        padding: '168px 86px',
        opacity: 1 - exit,
        transform: `translateY(${-80 * exit}px)`,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 22, opacity: a}}>
        <WordPalMark size={78} />
        <span style={{fontSize: 42, fontWeight: 950, color: c.ink}}>
          {brandName}
        </span>
      </div>
      <div style={{marginTop: 210}}>
        <FeatureTitle
          eyebrow="AI-STYLE PRODUCT DEMO"
          title="背单词，不靠硬记"
          body="从一句话进入学习，用一次点击完成理解、反馈和复习安排。"
          progress={a}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 86,
          right: 86,
          bottom: 238,
          height: 180,
          borderRadius: 36,
          background: 'rgba(255,255,255,0.72)',
          boxShadow: '0 28px 70px rgba(21,23,39,0.08)',
          border: '1px solid rgba(255,255,255,0.8)',
          padding: '38px 42px',
          overflow: 'hidden',
          opacity: wordsIn,
        }}
      >
        <p
          style={{
            margin: 0,
            color: c.ink,
            fontFamily: 'Georgia, Times New Roman, serif',
            fontSize: 34,
            lineHeight: 1.3,
            fontWeight: 800,
          }}
        >
          It is never too late to be what you might have been.
        </p>
        <div
          style={{
            marginTop: 24,
            width: `${line * 100}%`,
            height: 8,
            borderRadius: 999,
            background: `linear-gradient(90deg, ${c.mint}, ${c.blue})`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

const HomeScreen = ({
  frame,
  stats,
}: {
  frame: number;
  stats: Stats;
}) => {
  const {fps} = useVideoConfig();
  const cards = tween(frame, sec(3.35, fps), sec(4.45, fps), easeOut);
  const ring = tween(frame, sec(3.9, fps), sec(5.1, fps), easeOut);

  return (
    <AbsoluteFill style={{padding: '92px 30px 30px'}}>
      <div style={{display: 'flex', justifyContent: 'space-between'}}>
        <div>
          <div style={{fontSize: 20, color: c.sub, fontWeight: 800}}>
            Welcome back
          </div>
          <div style={{fontSize: 44, fontWeight: 950, marginTop: 8}}>
            Today
          </div>
        </div>
        <WordPalMark size={64} />
      </div>
      <div
        style={{
          marginTop: 34,
          padding: 30,
          borderRadius: 36,
          background: c.paper,
          boxShadow: '0 24px 52px rgba(21,23,39,0.08)',
          ...fadeUp(cards),
        }}
      >
        <div style={{display: 'grid', gridTemplateColumns: '118px 1fr', gap: 24}}>
          <div
            style={{
              width: 108,
              height: 108,
              borderRadius: '50%',
              display: 'grid',
              placeItems: 'center',
              background: `conic-gradient(${c.mint} 0 ${stats.accuracy * ring}%, #E8ECF1 ${stats.accuracy * ring}% 100%)`,
            }}
          >
            <div
              style={{
                width: 74,
                height: 74,
                borderRadius: '50%',
                display: 'grid',
                placeItems: 'center',
                background: 'white',
                fontSize: 21,
                fontWeight: 950,
              }}
            >
              {Math.round(stats.accuracy * ring)}%
            </div>
          </div>
          <div>
            <strong style={{fontSize: 42, lineHeight: 1}}>{stats.today}</strong>
            <p style={{margin: '10px 0 0', color: c.sub, fontSize: 22, fontWeight: 700}}>
              今日学习进度
            </p>
            <div
              style={{
                marginTop: 24,
                height: 10,
                borderRadius: 999,
                background: '#E9EDF2',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${ring * 84}%`,
                  height: '100%',
                  borderRadius: 999,
                  background: c.mint,
                }}
              />
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          marginTop: 24,
          padding: 26,
          borderRadius: 36,
          minHeight: 252,
          color: 'white',
          background:
            'linear-gradient(135deg, rgba(21,23,39,0.92), rgba(37,94,82,0.8))',
          boxShadow: '0 26px 60px rgba(21,23,39,0.16)',
          ...fadeUp(tween(frame, sec(4.25, fps), sec(5.2, fps), easeOut)),
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            height: 36,
            alignItems: 'center',
            padding: '0 15px',
            borderRadius: 999,
            background: 'rgba(255,255,255,0.14)',
            fontSize: 17,
            fontWeight: 850,
          }}
        >
          每日一句
        </div>
        <p
          style={{
            margin: '34px 0 0',
            fontFamily: 'Georgia, Times New Roman, serif',
            fontSize: 32,
            lineHeight: 1.18,
            fontWeight: 800,
          }}
        >
          Never too late.
        </p>
        <div style={{marginTop: 30, display: 'flex', gap: 12}}>
          {['never', 'late', 'retain'].map((word) => (
            <span
              key={word}
              style={{
                padding: '8px 14px',
                borderRadius: 999,
                background: 'rgba(127,209,174,0.22)',
                color: '#D7FFF0',
                fontSize: 17,
                fontWeight: 850,
              }}
            >
              {word}
            </span>
          ))}
        </div>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 18,
          marginTop: 24,
          ...fadeUp(tween(frame, sec(4.7, fps), sec(5.55, fps), easeOut)),
        }}
      >
        <MiniBook title="CET4" count="12 words" color={c.mint} />
        <MiniBook title="IELTS" count="12 words" color={c.blue} />
      </div>
    </AbsoluteFill>
  );
};

const MiniBook = ({
  title,
  count,
  color,
}: {
  title: string;
  count: string;
  color: string;
}) => (
  <div
    style={{
      minHeight: 132,
      borderRadius: 28,
      padding: 22,
      background: 'rgba(255,255,255,0.78)',
      boxShadow: '0 18px 42px rgba(21,23,39,0.07)',
    }}
  >
    <div style={{width: 34, height: 8, borderRadius: 999, background: color}} />
    <strong style={{display: 'block', marginTop: 26, fontSize: 28}}>{title}</strong>
    <span style={{display: 'block', marginTop: 8, color: c.sub, fontSize: 18}}>
      {count}
    </span>
  </div>
);

const HomeScene = ({frame, stats}: {frame: number; stats: Stats}) => {
  const {fps} = useVideoConfig();
  const opacity = sceneOpacity(frame, sec(2.8, fps), sec(6.35, fps), sec(6.95, fps));
  const title = tween(frame, sec(2.95, fps), sec(3.65, fps), easeOut);
  const phone = tween(frame, sec(3.15, fps), sec(4.15, fps), easeOut);

  return (
    <AbsoluteFill style={{opacity}}>
      <div style={{position: 'absolute', left: 78, top: 122}}>
        <FeatureTitle
          eyebrow="STEP 01"
          title="先看到今天该学什么"
          body="首页只保留立即有用的信息：进度、句子和词书。"
          progress={title}
        />
      </div>
      <PhoneFrame progress={phone} y={120} scale={0.82}>
        <HomeScreen frame={frame} stats={stats} />
      </PhoneFrame>
      <Tap
        x={760}
        y={820}
        progress={tween(frame, sec(5.2, fps), sec(5.8, fps), pop)}
        label="进入学习"
      />
    </AbsoluteFill>
  );
};

const WordCardScreen = ({
  frame,
  primaryWord,
}: {
  frame: number;
  primaryWord: string;
}) => {
  const {fps} = useVideoConfig();
  const flip = tween(frame, sec(8.05, fps), sec(8.9, fps), easeInOut);
  const cardSlide = tween(frame, sec(7.05, fps), sec(7.85, fps), easeOut);
  const answer = tween(frame, sec(9.25, fps), sec(10.05, fps), pop);

  return (
    <AbsoluteFill style={{padding: '94px 30px 34px'}}>
      <div style={{display: 'flex', gap: 12, marginBottom: 22}}>
        {['CET4', '考研', 'IELTS'].map((tab, index) => (
          <div
            key={tab}
            style={{
              height: 38,
              padding: '0 18px',
              borderRadius: 999,
              display: 'grid',
              placeItems: 'center',
              color: index === 0 ? 'white' : c.sub,
              background: index === 0 ? c.mint : 'rgba(255,255,255,0.76)',
              fontSize: 18,
              fontWeight: 850,
            }}
          >
            {tab}
          </div>
        ))}
      </div>
      <div
        style={{
          position: 'relative',
          height: 650,
          borderRadius: 38,
          background: c.paper,
          boxShadow: '0 28px 72px rgba(21,23,39,0.11)',
          transform: `translateX(${n(cardSlide, 120, 0)}px) rotateY(${flip * 180}deg)`,
          opacity: cardSlide,
          transformStyle: 'preserve-3d',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            padding: 42,
            display: 'grid',
            placeItems: 'center',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 34,
              top: 34,
              padding: '8px 16px',
              borderRadius: 999,
              background: '#DDF8EC',
              color: c.mintDark,
              fontSize: 18,
              fontWeight: 900,
            }}
          >
            B2
          </div>
          <div>
            <h2
              style={{
                margin: 0,
                fontFamily: 'Georgia, Times New Roman, serif',
                fontSize: 76,
                lineHeight: 1,
                letterSpacing: 0,
              }}
            >
              {primaryWord}
            </h2>
            <p style={{margin: '24px 0 0', color: c.sub, fontSize: 28}}>
              /rɪˈteɪn/
            </p>
            <div
              style={{
                margin: '52px auto 0',
                width: 230,
                height: 46,
                borderRadius: 999,
                display: 'grid',
                placeItems: 'center',
                background: '#F4F6F8',
                color: c.sub,
                fontSize: 17,
                fontWeight: 900,
              }}
            >
              TAP TO FLIP
            </div>
          </div>
        </div>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            padding: 46,
            borderRadius: 38,
            color: 'white',
            background:
              'linear-gradient(160deg, rgba(21,23,39,0.96), rgba(24,85,73,0.92))',
          }}
        >
          <div style={{color: c.mint, fontSize: 19, fontWeight: 900}}>
            WORD DETAIL
          </div>
          <h2 style={{margin: '62px 0 0', fontSize: 54, lineHeight: 1.1}}>
            保留；记住
          </h2>
          <p style={{margin: '32px 0 0', color: '#DDEBE7', fontSize: 26, lineHeight: 1.45}}>
            Review rhythm helps you retain new words.
          </p>
          <div style={{display: 'flex', flexWrap: 'wrap', gap: 13, marginTop: 52}}>
            {['keep', 'preserve', 'remember'].map((tag) => (
              <span
                key={tag}
                style={{
                  padding: '9px 15px',
                  borderRadius: 999,
                  color: '#D7FFF0',
                  background: 'rgba(127,209,174,0.2)',
                  fontSize: 18,
                  fontWeight: 850,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 18,
          marginTop: 24,
          opacity: answer,
          transform: `translateY(${n(answer, 40, 0)}px)`,
        }}
      >
        <AnswerButton label="不认识" bg="#F6C3C6" color="#673132" />
        <AnswerButton label="认识" bg={c.mint} color="#143A30" />
      </div>
      <div
        style={{
          marginTop: 24,
          padding: '20px 24px',
          borderRadius: 26,
          background: 'rgba(255,255,255,0.82)',
          boxShadow: '0 16px 40px rgba(21,23,39,0.07)',
          opacity: answer,
          color: c.sub,
          fontSize: 19,
          fontWeight: 750,
        }}
      >
        选择反馈后，WordPal 会立刻安排下一次复习。
      </div>
    </AbsoluteFill>
  );
};

const AnswerButton = ({
  label,
  bg,
  color,
}: {
  label: string;
  bg: string;
  color: string;
}) => (
  <div
    style={{
      height: 86,
      borderRadius: 26,
      display: 'grid',
      placeItems: 'center',
      background: bg,
      color,
      fontSize: 25,
      fontWeight: 900,
      boxShadow: '0 18px 44px rgba(21,23,39,0.1)',
    }}
  >
    {label}
  </div>
);

const StudyScene = ({
  frame,
  primaryWord,
}: {
  frame: number;
  primaryWord: string;
}) => {
  const {fps} = useVideoConfig();
  const opacity = sceneOpacity(frame, sec(6.45, fps), sec(10.55, fps), sec(11.15, fps));
  const title = tween(frame, sec(6.55, fps), sec(7.35, fps), easeOut);
  const phone = tween(frame, sec(6.8, fps), sec(7.75, fps), easeOut);
  const tap = tween(frame, sec(7.72, fps), sec(8.15, fps), pop);

  return (
    <AbsoluteFill style={{opacity}}>
      <div style={{position: 'absolute', left: 78, top: 112}}>
        <FeatureTitle
          eyebrow="STEP 02"
          title="点击卡片，直接判断"
          body="没有解释性的堆字，只有一次清楚的交互。"
          progress={title}
        />
      </div>
      <PhoneFrame progress={phone} y={172} scale={0.86}>
        <WordCardScreen frame={frame} primaryWord={primaryWord} />
      </PhoneFrame>
      <Tap x={540} y={1010} progress={tap} label="查看释义" />
    </AbsoluteFill>
  );
};

const ReviewTimeline = ({frame}: {frame: number}) => {
  const {fps} = useVideoConfig();
  const draw = tween(frame, sec(11.45, fps), sec(12.95, fps), easeInOut);
  const action1 = tween(frame, sec(12.45, fps), sec(13.05, fps), pop);
  const action2 = tween(frame, sec(13.15, fps), sec(13.75, fps), pop);
  const action3 = tween(frame, sec(13.9, fps), sec(14.45, fps), pop);
  const path = 'M80 316 C210 118, 374 134, 500 294 S716 470, 860 190';

  return (
    <div
      style={{
        position: 'absolute',
        left: 70,
        right: 70,
        top: 520,
        height: 650,
        borderRadius: 46,
        background: 'rgba(255,255,255,0.78)',
        boxShadow: '0 30px 80px rgba(21,23,39,0.09)',
        overflow: 'hidden',
      }}
    >
      <svg width="940" height="650" viewBox="0 0 940 650">
        <path
          d={path}
          fill="none"
          stroke="#E6EAF0"
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path
          d={path}
          fill="none"
          stroke={c.mint}
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray="1120"
          strokeDashoffset={1120 - draw * 1120}
        />
      </svg>
      <ScheduleNode x={80} y={316} label="今天" accent={c.coral} progress={action1} />
      <ScheduleNode x={330} y={142} label="10 分钟后" accent={c.yellow} progress={action1} />
      <ScheduleNode x={594} y={314} label="2 天后" accent={c.mint} progress={action2} />
      <ScheduleNode x={860} y={190} label="7 天后" accent={c.blue} progress={action3} />
      <div
        style={{
          position: 'absolute',
          left: 54,
          right: 54,
          bottom: 46,
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 18,
        }}
      >
        <RuleCard value="10m" label="陌生词" progress={action1} />
        <RuleCard value="2d" label="有点模糊" progress={action2} />
        <RuleCard value="7d" label="已经认识" progress={action3} />
      </div>
    </div>
  );
};

const ScheduleNode = ({
  x,
  y,
  label,
  accent,
  progress,
}: {
  x: number;
  y: number;
  label: string;
  accent: string;
  progress: number;
}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      opacity: progress,
      transform: `translate(-50%, -50%) scale(${n(progress, 0.72, 1)})`,
    }}
  >
    <div
      style={{
        width: 26,
        height: 26,
        borderRadius: '50%',
        background: accent,
        boxShadow: `0 0 24px ${accent}`,
      }}
    />
    <div
      style={{
        marginTop: 15,
        minWidth: 122,
        padding: '11px 16px',
        borderRadius: 18,
        background: c.paper,
        color: c.ink,
        fontSize: 20,
        fontWeight: 900,
        boxShadow: '0 16px 34px rgba(21,23,39,0.09)',
      }}
    >
      {label}
    </div>
  </div>
);

const RuleCard = ({
  value,
  label,
  progress,
}: {
  value: string;
  label: string;
  progress: number;
}) => (
  <div
    style={{
      padding: '20px 10px',
      borderRadius: 24,
      background: '#F7F9FA',
      textAlign: 'center',
      opacity: progress,
      transform: `translateY(${n(progress, 36, 0)}px)`,
    }}
  >
    <strong style={{display: 'block', color: c.mintDark, fontSize: 34}}>{value}</strong>
    <span style={{display: 'block', marginTop: 6, color: c.sub, fontSize: 18, fontWeight: 800}}>
      {label}
    </span>
  </div>
);

const ReviewScene = ({frame}: {frame: number}) => {
  const {fps} = useVideoConfig();
  const opacity = sceneOpacity(frame, sec(10.75, fps), sec(15.35, fps), sec(15.9, fps));
  const title = tween(frame, sec(10.9, fps), sec(11.65, fps), easeOut);

  return (
    <AbsoluteFill style={{opacity}}>
      <div style={{position: 'absolute', left: 78, top: 120}}>
        <FeatureTitle
          eyebrow="STEP 03"
          title="复习自动排队"
          body="把“认识 / 模糊 / 不认识”变成下一次出现的时间。"
          progress={title}
        />
      </div>
      <ReviewTimeline frame={frame} />
    </AbsoluteFill>
  );
};

const ProgressScene = ({
  frame,
  stats,
}: {
  frame: number;
  stats: Stats;
}) => {
  const {fps} = useVideoConfig();
  const opacity = sceneOpacity(frame, sec(15.45, fps), sec(18.0, fps), sec(18.65, fps));
  const title = tween(frame, sec(15.2, fps), sec(15.9, fps), easeOut);
  const cards = tween(frame, sec(15.7, fps), sec(16.55, fps), pop);
  const chart = tween(frame, sec(16.45, fps), sec(17.7, fps), easeInOut);

  return (
    <AbsoluteFill style={{opacity}}>
      <div style={{position: 'absolute', left: 78, top: 116}}>
        <FeatureTitle
          eyebrow="STEP 04"
          title="进步被持续看见"
          body="学习结果不藏在设置里，而是每天给你明确反馈。"
          progress={title}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 78,
          right: 78,
          top: 540,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 22,
        }}
      >
        <Stat value={Math.round(stats.learned * cards).toString()} label="已掌握单词" color={c.mint} progress={cards} />
        <Stat value={`${Math.round(stats.accuracy * cards)}%`} label="正确率" color={c.blue} progress={cards} />
        <Stat value={Math.round(stats.streak * cards).toString()} label="连续学习天" color={c.yellow} progress={cards} />
        <Stat value={stats.today} label="今日进度" color={c.coral} progress={cards} />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 78,
          right: 78,
          bottom: 236,
          height: 360,
          borderRadius: 44,
          background: 'rgba(255,255,255,0.78)',
          boxShadow: '0 30px 80px rgba(21,23,39,0.09)',
          padding: 42,
        }}
      >
        <GrowthChart draw={chart} />
      </div>
    </AbsoluteFill>
  );
};

const Stat = ({
  value,
  label,
  color,
  progress,
}: {
  value: string;
  label: string;
  color: string;
  progress: number;
}) => (
  <div
    style={{
      minHeight: 178,
      borderRadius: 32,
      padding: 28,
      background: 'rgba(255,255,255,0.84)',
      boxShadow: '0 22px 58px rgba(21,23,39,0.08)',
      opacity: progress,
      transform: `translateY(${n(progress, 44, 0)}px)`,
    }}
  >
    <div style={{width: 48, height: 8, borderRadius: 999, background: color}} />
    <strong style={{display: 'block', marginTop: 30, color: c.ink, fontSize: 52, lineHeight: 1}}>
      {value}
    </strong>
    <span style={{display: 'block', marginTop: 12, color: c.sub, fontSize: 21, fontWeight: 800}}>
      {label}
    </span>
  </div>
);

const GrowthChart = ({draw}: {draw: number}) => {
  const points = [
    [0, 236],
    [110, 226],
    [218, 232],
    [340, 178],
    [470, 142],
    [610, 108],
    [742, 72],
    [852, 42],
  ];
  const path = `M${points[0][0]} ${points[0][1]} C 118 236, 130 226, 218 232 S 390 162, 470 142 S 676 82, 852 42`;

  return (
    <svg width="852" height="276" viewBox="0 0 852 276">
      {Array.from({length: 5}).map((_, index) => (
        <line
          key={index}
          x1="0"
          x2="852"
          y1={32 + index * 54}
          y2={32 + index * 54}
          stroke="rgba(21,23,39,0.08)"
          strokeWidth="2"
        />
      ))}
      <path
        d={path}
        fill="none"
        stroke={c.mint}
        strokeWidth="9"
        strokeLinecap="round"
        strokeDasharray="1040"
        strokeDashoffset={1040 - 1040 * draw}
      />
      {points.map(([x, y], index) => (
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={index === points.length - 1 ? 10 : 7}
          fill={index === points.length - 1 ? c.yellow : c.mint}
          opacity={draw}
        />
      ))}
    </svg>
  );
};

const OutroScene = ({
  frame,
  brandName,
  tagline,
}: {
  frame: number;
  brandName: string;
  tagline: string;
}) => {
  const {fps} = useVideoConfig();
  const opacity = tween(frame, sec(18.1, fps), sec(18.75, fps), easeOut);
  const line = tween(frame, sec(18.75, fps), sec(19.55, fps), easeInOut);

  return (
    <AbsoluteFill
      style={{
        display: 'grid',
        placeItems: 'center',
        opacity,
      }}
    >
      <div style={{display: 'grid', justifyItems: 'center', textAlign: 'center'}}>
        <WordPalMark size={172} />
        <h2
          style={{
            margin: '34px 0 0',
            color: c.ink,
            fontSize: 104,
            lineHeight: 1,
            fontWeight: 950,
            letterSpacing: 0,
          }}
        >
          {brandName}
        </h2>
        <p
          style={{
            margin: '24px 0 0',
            color: c.mintDark,
            fontSize: 36,
            fontWeight: 900,
          }}
        >
          {tagline}
        </p>
        <div
          style={{
            marginTop: 46,
            width: 520,
            height: 7,
            borderRadius: 999,
            background: '#E3E7EC',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${line * 100}%`,
              height: '100%',
              borderRadius: 999,
              background: `linear-gradient(90deg, ${c.mint}, ${c.blue})`,
            }}
          />
        </div>
        <p
          style={{
            margin: '42px 0 0',
            maxWidth: 690,
            color: c.sub,
            fontSize: 28,
            lineHeight: 1.48,
            fontWeight: 700,
          }}
        >
          每次学习都有动作，每次反馈都有结果。
        </p>
      </div>
    </AbsoluteFill>
  );
};

const ProgressBar = ({frame}: {frame: number}) => {
  const {fps} = useVideoConfig();
  const p = frame / sec(20, fps);

  return (
    <div
      style={{
        position: 'absolute',
        left: 54,
        right: 54,
        bottom: 52,
        display: 'grid',
        gridTemplateColumns: '96px 1fr 76px',
        alignItems: 'center',
        gap: 16,
        color: 'rgba(21,23,39,0.48)',
        fontSize: 17,
        fontWeight: 900,
      }}
    >
      <span>00:{(frame / fps).toFixed(1).padStart(4, '0')}</span>
      <div
        style={{
          height: 5,
          borderRadius: 999,
          background: 'rgba(21,23,39,0.08)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${p * 100}%`,
            height: '100%',
            borderRadius: 999,
            background: `linear-gradient(90deg, ${c.mint}, ${c.blue})`,
          }}
        />
      </div>
      <span style={{textAlign: 'right'}}>20s</span>
    </div>
  );
};

export const WordPalCyberPromo = ({
  brandName,
  tagline,
  primaryWord,
  stats,
}: WordPalCyberPromoProps) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        fontFamily: baseFont,
        color: c.ink,
        overflow: 'hidden',
      }}
    >
      <Background frame={frame} />
      <Sequence from={0} durationInFrames={sec(3.45, fps)} premountFor={sec(1, fps)}>
        <IntroScene frame={frame} brandName={brandName} />
      </Sequence>
      <Sequence from={sec(2.65, fps)} durationInFrames={sec(4.55, fps)} premountFor={sec(1, fps)}>
        <HomeScene frame={frame} stats={stats} />
      </Sequence>
      <Sequence from={sec(6.25, fps)} durationInFrames={sec(5.05, fps)} premountFor={sec(1, fps)}>
        <StudyScene frame={frame} primaryWord={primaryWord} />
      </Sequence>
      <Sequence from={sec(10.55, fps)} durationInFrames={sec(5.1, fps)} premountFor={sec(1, fps)}>
        <ReviewScene frame={frame} />
      </Sequence>
      <Sequence from={sec(14.95, fps)} durationInFrames={sec(3.85, fps)} premountFor={sec(1, fps)}>
        <ProgressScene frame={frame} stats={stats} />
      </Sequence>
      <Sequence from={sec(17.9, fps)} durationInFrames={sec(2.1, fps)} premountFor={sec(1, fps)}>
        <OutroScene frame={frame} brandName={brandName} tagline={tagline} />
      </Sequence>
      <ProgressBar frame={frame} />
      <Audio
        src={staticFile('audio/steady-ascent.mp3')}
        loop
        volume={(audioFrame) =>
          interpolate(
            audioFrame,
            [0, sec(1, fps), sec(18.6, fps), sec(20, fps)],
            [0, 0.32, 0.32, 0],
            clamp,
          )
        }
      />
      <Audio src={staticFile('audio/wordpal-sfx.wav')} volume={0.55} />
    </AbsoluteFill>
  );
};
