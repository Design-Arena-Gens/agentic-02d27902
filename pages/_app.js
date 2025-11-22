import '@/styles/globals.css';
import { Vazirmatn } from 'next/font/google';

const vazirmatn = Vazirmatn({
  subsets: ['arabic'],
  weight: ['400', '600', '700'],
  variable: '--font-vazirmatn'
});

export default function App({ Component, pageProps }) {
  return (
    <div className={vazirmatn.className}>
      <Component {...pageProps} />
    </div>
  );
}
