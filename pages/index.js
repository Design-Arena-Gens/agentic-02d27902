import { useEffect, useMemo, useState } from 'react';
import Head from 'next/head';
import styles from '@/styles/Home.module.css';

const STORY_DURATION = 20;
const FRAME_MS = 200;

export default function Home() {
  const [elapsed, setElapsed] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const scenes = useMemo(
    () => [
      {
        start: 0,
        end: 5,
        title: 'ثانیه ۰ تا ۵ · سپیده‌ی قدم‌ها',
        text: 'سپیده زده و جوان نظامی با لباس خاکی در سکوت صبحگاهی وارد مزرعه‌ی ساده‌ی پیرمرد می‌شود؛ دست روی سینه می‌گذارد و با احترام سلام می‌کند.'
      },
      {
        start: 5,
        end: 10,
        title: 'ثانیه ۵ تا ۱۰ · همدلی در گل و خاک',
        text: 'پیرمرد سطل آب را به سختی بلند می‌کند. جوان، غبار چکمه‌هایش را فراموش کرده، آستین بالا می‌زند و زمین ترک خورده را با بیل نرم می‌کند.'
      },
      {
        start: 10,
        end: 15,
        title: 'ثانیه ۱۰ تا ۱۵ · بذر امید',
        text: 'با هم نهال‌های تازه را می‌کارند؛ پیرمرد لبخندی از جنس خاطره می‌زند و زیر لب دعایی برای سلامتی جوان زمزمه می‌کند.'
      },
      {
        start: 15,
        end: 20,
        title: 'ثانیه ۱۵ تا ۲۰ · قول برای فردا',
        text: 'آفتاب بالا آمده؛ جوان کلاهش را برمی‌دارد و قول می‌دهد فردا برای برداشت دوباره برگردد. دست پیرمرد را می‌فشارد و نگاهش از مرز مزرعه عبور می‌کند.'
      }
    ],
    []
  );

  useEffect(() => {
    if (!isPlaying) {
      return;
    }

    const intervalId = setInterval(() => {
      setElapsed((value) => {
        if (value >= STORY_DURATION) {
          setIsPlaying(false);
          return STORY_DURATION;
        }
        return value + FRAME_MS / 1000;
      });
    }, FRAME_MS);

    return () => clearInterval(intervalId);
  }, [isPlaying]);

  useEffect(() => {
    setElapsed(0);
    setIsPlaying(true);
  }, []);

  const activeScene = scenes.find((scene) => elapsed >= scene.start && elapsed < scene.end) ?? scenes[scenes.length - 1];
  const progress = Math.min(100, (elapsed / STORY_DURATION) * 100);

  return (
    <>
      <Head>
        <title>استوری ۲۰ ثانیه‌ای مزرعه</title>
        <meta name="description" content="روایت ۲۰ ثانیه‌ای جوان نظامی که به پیرمردی در مزرعه کمک می‌کند." />
      </Head>
      <main className={styles.page}>
        <section className={styles.header}>
          <h1 className={styles.title}>استوری ۲۰ ثانیه‌ای</h1>
          <div className={styles.duration}>
            <span>⏱️</span>
            <span>{Math.floor(STORY_DURATION)} ثانیه</span>
          </div>
        </section>

        <div className={styles.timeline}>
          <div className={styles.progress} style={{ width: `${progress}%` }} />
        </div>

        <div className={styles.sceneTimeline}>
          {scenes.map((scene) => (
            <span key={scene.start}>{scene.start}s</span>
          ))}
          <span>{STORY_DURATION}s</span>
        </div>

        <article className={styles.scene}>
          <h2 className={styles.sceneTitle}>{activeScene.title}</h2>
          <p className={styles.sceneBody}>{activeScene.text}</p>
        </article>

        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.button} ${styles.buttonGhost}`}
            onClick={() => {
              setElapsed(0);
              setIsPlaying(true);
            }}
          >
            شروع دوباره
          </button>
          <button
            type="button"
            className={`${styles.button} ${styles.buttonPrimary}`}
            onClick={() => setIsPlaying((value) => !value)}
          >
            {isPlaying ? 'توقف' : 'ادامه'}
          </button>
        </div>
      </main>
    </>
  );
}
