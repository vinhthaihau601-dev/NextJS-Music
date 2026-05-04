// app/page.tsx hoặc app/home/page.tsx
import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'DPR IAN Music Player 🎵',
}

export default async function Home() {
  return (
    <div className="relative p-5 w-full h-full flex justify-center items-center">
      <Image
        fill
        src="https://dpr-media-bucket.s3.ap-northeast-2.amazonaws.com/wp-content/uploads/2024/01/19170823/logo.png"
        alt="DPR IAN Music Player"
        className="transition-all duration-500 object-contain p-10"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
    </div>
  )
}
