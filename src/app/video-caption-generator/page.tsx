import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getRobotsForPath } from "@/lib/seo-allowlist";
import {
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  Smartphone,
  HelpCircle,
  Check,
  Languages,
  Film,
  ArrowRight,
  Edit3,
  Video
} from "lucide-react";
import { CaptionStudio } from "@/components/tools/caption-studio/DynamicCaptionStudio";

export const metadata: Metadata = {
  title: "Free AI Video Subtitle Generator – Auto Caption Hindi English",
  description: "100% in-browser AI video caption generator with 0 bytes uploaded. Auto-transcribe Hindi and English speech, style subtitles, and export MP4s with no watermark or sign-up.",
  robots: getRobotsForPath("/video-caption-generator"),
  alternates: {
    canonical: "https://www.converterforall.com/video-caption-generator",
  },
  openGraph: {
    title: "Free AI Video Caption & Subtitle Generator | ConverterForAll",
    description: "100% in-browser AI video caption generator with 0 bytes uploaded. Auto-transcribe Hindi and English speech, edit text, customize styles, and export MP4s with no watermark or sign-up.",
    type: "website",
    url: "https://www.converterforall.com/video-caption-generator",
    siteName: "ConverterForAll",
    locale: "en_US",
    images: [
      {
        url: "https://www.converterforall.com/og?title=AI%20Video%20Caption%20Studio&cat=Video",
        width: 1200,
        height: 630,
        alt: "Free AI Video Caption & Subtitle Generator – ConverterForAll",
      }
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free AI Video Caption & Subtitle Generator | ConverterForAll",
    description: "100% in-browser AI video caption generator with 0 bytes uploaded, editable Hindi & English subtitles, and no watermark or sign-up.",
    images: ["https://www.converterforall.com/og?title=AI%20Video%20Caption%20Studio&cat=Video"],
  }
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.converterforall.com"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Free Video Caption Generator",
      "item": "https://www.converterforall.com/video-caption-generator"
    }
  ]
};

const softwareAppSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Free AI Video Subtitle Generator – Auto Caption Hindi English",
  "operatingSystem": "All",
  "applicationCategory": "MultimediaApplication",
  "browserRequirements": "Requires JavaScript, HTML5, and a modern browser with WebGPU or WebAssembly support.",
  "description": "Upload your video for free, automatically generate timed captions and subtitles, edit the words, style them, and export a finished video for Instagram, TikTok, YouTube, Facebook and more.",
  "url": "https://www.converterforall.com/video-caption-generator",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  }
};

interface QAItem {
  question: string;
  answer: string;
  link?: {
    href: string;
    prefix: string;
    label: string;
    suffix: string;
  };
}

const qaList: QAItem[] = [
  {
    question: "Is the video caption generator free without watermarks?",
    answer: "Yes. Caption Studio is free to use with no account, no sign-up, and no watermarks stamped onto your exported MP4 videos."
  },
  {
    question: "Are my video files uploaded to a cloud server?",
    answer: "No. Video decoding, speech-to-text transcription (using WebGPU with a WebAssembly fallback), caption rendering, and MP4 encoding run directly inside your browser so your footage stays on your device."
  },
  {
    question: "Why does the first run download AI model files?",
    answer: "Because speech recognition executes locally in your browser rather than on a remote server, your browser downloads the Whisper model weights once during the first run and caches them locally so later captioning runs start faster."
  },
  {
    question: "Can I edit timestamps, style captions, or convert SRT and VTT subtitle files?",
    answer: "Yes. You can click any caption line in the sidebar to edit text, split phrases, adjust start and end timestamps, and style text before exporting a burned-in H.264 MP4 video. If you already have standalone Subtitle Converter for .srt, .vtt, and .sbv files, you can open it directly.",
    link: {
      prefix: "Yes. You can click any caption line in the sidebar to edit text, split phrases, adjust start and end timestamps, and style text before exporting a burned-in H.264 MP4 video. If you already have standalone ",
      href: "/subtitle-converter",
      label: "Subtitle Converter",
      suffix: " for .srt, .vtt, and .sbv files, you can open it directly."
    }
  },
  {
    question: "What languages are supported?",
    answer: "Caption Studio includes language options for English, Auto-detect, Hindi (Devanagari script), Punjabi, Spanish, French, and German, and handles everyday mixed speech (such as Hinglish). You can edit any generated text in the sidebar before exporting."
  },
  {
    question: "What is the difference between captions and subtitles?",
    answer: "Captions and subtitles are often used interchangeably in everyday searches. Technically, subtitles transcribe or translate spoken dialogue for viewers, while closed captions also note sound cues for deaf or hard-of-hearing audiences. Caption Studio renders visible, burned-in captions onto your exported MP4 video."
  },
  {
    question: "Can I use this for Instagram Reels, YouTube Shorts, and TikTok?",
    answer: "Yes. Caption Studio supports vertical 9:16 clips, widescreen 16:9 videos, and square formats, and includes an optional Reels/TikTok safe-zone guide so captions are not covered by platform buttons."
  },
  {
    question: "How long can the uploaded video be, and which formats work?",
    answer: "Videos can be up to 60 seconds long in MP4, WebM, M4V, or QuickTime MOV format. Keeping clips at 60 seconds or under helps audio decoding, AI transcription, and MP4 encoding complete reliably inside browser memory, exporting a standard H.264 MP4 with AAC audio."
  }
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": qaList.map((item) => ({
    "@type": "Question",
    "name": item.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": item.answer
    }
  }))
};

export default function VideoCaptionGeneratorPage() {
  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-[#060b19] transition-colors duration-300 relative overflow-hidden py-4 sm:py-6">
      {/* Top Ambient Atmosphere Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[280px] bg-gradient-to-b from-blue-500/10 via-indigo-500/5 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* Structured Data: SoftwareApplication, FAQPage & BreadcrumbList */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Navigation & Header Section */}
        <div className="mb-3 sm:mb-4 print:hidden flex flex-col items-center text-center max-w-4xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center text-[11px] sm:text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 mb-2 transition-all bg-white dark:bg-[#0a1128]/80 px-3 py-1 rounded-full shadow-sm border border-slate-200/90 dark:border-slate-800"
          >
            <ArrowLeft className="mr-1.5 h-3 w-3" />
            <span>Back to Home</span>
          </Link>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] sm:text-xs font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/20 mb-2 shadow-sm">
            <Sparkles className="w-3 h-3" />
            <span>Free On-Device AI Caption &amp; Subtitle Studio</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mb-2 text-slate-900 dark:text-white leading-[1.15]">
            Free AI Video Caption &amp; Subtitle Generator
          </h1>

          {/* Core Above-the-Fold Value Proposition */}
          <p className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-3.5 py-1.5 mb-2.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 text-xs sm:text-sm font-semibold tracking-tight">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>100% In-Browser &bull; 0 Bytes Uploaded &bull; No Watermark &bull; No Sign-Up</span>
          </p>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed mb-2">
            Load your clip, generate timed Hindi or English captions on your device, edit words, customize styles, and export an MP4.
          </p>

          <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Best on desktop Chrome/Edge via WebCodecs; large files depend on device RAM.
          </p>
        </div>

        {/* PRIMARY TOOL AREA: Kept Prominently Above the Fold */}
        <div className="relative mb-5">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-[95%] max-w-5xl h-[85%] blur-[90px] opacity-25 dark:opacity-15 pointer-events-none">
            <div className="w-full h-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-sky-500 rounded-full" />
          </div>

          <div className="bg-white/90 dark:bg-[#080e22]/95 backdrop-blur-xl rounded-3xl p-3 sm:p-4 md:p-5 border border-slate-200/90 dark:border-slate-800 shadow-2xl relative z-10">
            <CaptionStudio />
          </div>
        </div>

        {/* Natural Search Intent Note: Caption vs Subtitle */}
        <div className="max-w-3xl mx-auto mb-16 text-center">
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed bg-white/60 dark:bg-[#0a1128]/60 p-3 rounded-2xl border border-slate-200/80 dark:border-slate-800">
            &ldquo;Caption&rdquo; and &ldquo;subtitle&rdquo; are often used interchangeably when people search for tools like this. Caption Studio turns spoken audio into timed text and renders that text directly onto the exported video.
          </p>
        </div>

        {/* 1. FREE POSITIONING SECTION */}
        <section className="mb-16 max-w-4xl mx-auto">
          <div className="bg-white dark:bg-[#0a1128]/80 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
              Free captions and subtitles for your videos
            </h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                Many online video tools advertise free subtitles only to lock your download behind an email sign-up, place a giant watermark across your footage, or demand a paid monthly plan once your video is ready.
              </p>
              <p>
                Caption Studio gives you a practical, free way to add captions to your videos:
              </p>
              <ul className="space-y-2.5 my-3 pl-2">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                  <span><strong>Generate captions for free:</strong> Create subtitles without typing everything manually line by line.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                  <span><strong>Edit the generated text before exporting:</strong> Fine-tune any misheard names, phrasing, or line breaks in the built-in editor.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                  <span><strong>Export your captioned video:</strong> Download a clean, full-resolution MP4 with hardcoded captions and no watermarks.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                  <span><strong>No account required:</strong> You do not need to register, log in, or provide payment details.</span>
                </li>
              </ul>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                To ensure dependable client-side performance across laptops and phones without crashing browser tab memory, videos are currently supported up to 60 seconds in standard MP4, WebM, or MOV formats.
              </p>
            </div>

            {/* Original Screenshots Showcase */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 pt-8 border-t border-slate-100 dark:border-slate-800">
              <div className="space-y-2">
                <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-900 aspect-video flex items-center justify-center">
                  <Image
                    src="/images/caption-studio/reels-caption-preview.jpg"
                    alt="Free AI video caption generator showing Hindi captions in the editor for vertical 9:16 reels"
                    width={480}
                    height={270}
                    className="object-contain w-full h-full"
                  />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
                  Free AI video caption generator showing Hindi captions in the editor
                </p>
              </div>

              <div className="space-y-2">
                <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-900 aspect-video flex items-center justify-center">
                  <Image
                    src="/images/caption-studio/highlight-caption-preview.jpg"
                    alt="Video subtitle generator showing caption styling controls and karaoke-style active word highlighting"
                    width={480}
                    height={270}
                    className="object-contain w-full h-full"
                  />
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
                  Video subtitle generator showing caption styling controls
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. SOCIAL PLATFORM INTENT SECTION */}
        <section className="mb-16 max-w-4xl mx-auto">
          <div className="bg-white dark:bg-[#0a1128]/80 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
              Create captioned videos for Reels, TikTok, YouTube and Facebook
            </h2>
            <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
              A large percentage of viewers watch social video feeds with audio muted while on the go. Adding hardcoded subtitles ensures your message gets across immediately. You can create a captioned MP4 ready to share on:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
                <div className="w-8 h-8 rounded-lg bg-pink-500/10 text-pink-600 dark:text-pink-400 flex items-center justify-center shrink-0">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">For Instagram Reels</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    Vertical 9:16 format with high-contrast text positioned safely above profile tags and descriptions.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">For TikTok videos</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    Fast-paced subtitle pacing with word highlighting that helps viewers keep up with spoken audio.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
                <div className="w-8 h-8 rounded-lg bg-red-500/10 text-red-600 dark:text-red-400 flex items-center justify-center shrink-0">
                  <Film className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">For YouTube Shorts &amp; Videos</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    Works for both 9:16 vertical shorts and traditional 16:9 widescreen videos, tutorials, and podcasts.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <Video className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">For Facebook videos</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    Square 1:1, vertical, and landscape video formats suitable for Facebook feed posts and stories.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. HINDI + ENGLISH + MULTILINGUAL SECTION */}
        <section className="mb-16 max-w-4xl mx-auto">
          <div className="bg-white dark:bg-[#0a1128]/80 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full mb-3 w-fit border border-blue-500/20">
              <Languages className="w-3.5 h-3.5" />
              <span>Language Support</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
              Hindi, English and more
            </h2>

            <div className="space-y-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                Caption Studio is powered by the Whisper speech recognition architecture, giving you practical language flexibility for modern content:
              </p>

              <div className="space-y-3 my-2">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                    Hindi speech to Devanagari captions
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Spoken Hindi is transcribed directly into Devanagari script. Embedded Google Devanagari fonts (such as Poppins, Noto Sans Devanagari, and Mukta) ensure complex conjuncts, vowels, and matras render correctly without broken character glitches.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                    English speech transcription
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    Transcribes spoken English and code-mixed conversational dialogue (Hinglish) with synchronized word-by-word timing for easy reading.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                    Additional supported languages
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    The underlying Whisper multilingual speech engine supports multiple languages across global speech datasets. Because automatic speech recognition can face challenges with heavy background noise or fast accents, you can always edit any words in the editor before final export.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. IMPORTANT USER BENEFIT: EDITING ADVANTAGE */}
        <section className="mb-16 max-w-4xl mx-auto">
          <div className="bg-white dark:bg-[#0a1128]/80 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold text-purple-600 dark:text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full mb-3 w-fit border border-purple-500/20">
              <Edit3 className="w-3.5 h-3.5" />
              <span>Interactive Editing</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
              AI gets a word wrong? Just edit it.
            </h2>

            <div className="space-y-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                Automatic speech transcription saves hours of tedious manual typing, but it is not magic. No AI tool gets every single word right 100% of the time. Background music, overlapping voices, strong accents, brand names, and regional slang can cause the model to misinterpret phrasing.
              </p>
              <p>
                That is why Caption Studio does not force you to accept raw AI output. The interactive editor sidebar lets you click any subtitle chunk to fix misheard words, add punctuation, split long sentences into punchy phrases, or merge short fragments together. You get the speed of automatic transcription combined with the accuracy of human review.
              </p>
            </div>
          </div>
        </section>

        {/* 5. HOW TO USE SECTION */}
        <section className="mb-16 bg-white dark:bg-[#0a1128]/80 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-8 sm:p-12 shadow-sm max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
              How to Generate Video Captions Online (Free &amp; Local)
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              A four-step browser workflow from raw video clip to captioned MP4 without server uploads.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center text-sm mb-3 shadow-md shadow-blue-500/25">
                1
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                Select Your Video File
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Drop or pick an MP4, MOV, WebM, or M4V video up to 60 seconds (or test with the built-in sample reel).
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white font-bold flex items-center justify-center text-sm mb-3 shadow-md shadow-indigo-500/25">
                2
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                Pick Spoken Language
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Choose English, Auto-detect, Hindi, Punjabi, Spanish, French, or German before or during transcription.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-sky-600 text-white font-bold flex items-center justify-center text-sm mb-3 shadow-md shadow-sky-500/25">
                3
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                Run Local AI Transcription
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                The Whisper model runs locally on your GPU/CPU (WebGPU with WASM fallback) so your video stays on your device.
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white font-bold flex items-center justify-center text-sm mb-3 shadow-md shadow-emerald-500/25">
                4
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                Edit, Style &amp; Export MP4
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Fix any words or timestamps in the sidebar, pick subtitle colors and safe zones, and export a watermark-free MP4.
              </p>
            </div>
          </div>
        </section>

        {/* 6. KEY FEATURES & LOCAL ARCHITECTURE */}
        <section className="mb-16 max-w-4xl mx-auto">
          <div className="bg-white dark:bg-[#0a1128]/80 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full mb-3 w-fit border border-emerald-500/20">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Browser-Based Privacy</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
              Key Features for Creators &amp; Editors
            </h2>

            <div className="space-y-4 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
              <ul className="space-y-2.5 pl-1">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                  <span><strong>No Server Uploads for Your Video:</strong> Video decoding, speech transcription (WebGPU/WASM), canvas caption rendering, and H.264 MP4 encoding all run inside your browser tab.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                  <span><strong>Supports English, Hindi &amp; Punjabi:</strong> Built for Indian Reels creators, educators, podcasters, and multilingual short-form video editors (up to 60 seconds per clip for stable browser memory).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-1" />
                  <span><strong>Editable Timing &amp; Safe-Zone Styling:</strong> Adjust words, line breaks, fonts, and Reels/TikTok safe zones, and if you already work with standalone subtitle files, convert them via our <Link href="/subtitle-converter" className="text-blue-600 dark:text-blue-400 hover:underline font-medium">Subtitle Converter</Link>.</span>
                </li>
              </ul>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Note on first run: The only external network requests load the AI speech model weights and web fonts from public CDNs once; afterward they remain cached in your browser storage for future sessions.
              </p>
            </div>
          </div>
        </section>

        {/* 7. CONTEXTUAL INTERNAL LINKS: Related Video Tools */}
        <section className="mb-16 max-w-4xl mx-auto">
          <div className="bg-white dark:bg-[#0a1128]/80 border border-slate-200/90 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
              Related video tools
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-6">
              Explore other helpful browser utilities to prepare, compress, or convert your media files:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <Link
                href="/trim-audio"
                className="group flex flex-col justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/50 transition-colors"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center justify-between">
                    <span>Trim &amp; cut audio clips</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500 transition-transform group-hover:translate-x-0.5" />
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Trim and cut audio clips cleanly in your browser before adding them to your videos.
                  </p>
                </div>
                <span className="text-[11px] text-blue-600 dark:text-blue-400 font-medium mt-3">Open Audio Trimmer →</span>
              </Link>

              <Link
                href="/video-compressor"
                className="group flex flex-col justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/50 transition-colors"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center justify-between">
                    <span>Compress a large video</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500 transition-transform group-hover:translate-x-0.5" />
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Reduce oversized video file sizes locally while keeping visual quality clear.
                  </p>
                </div>
                <span className="text-[11px] text-blue-600 dark:text-blue-400 font-medium mt-3">Open Video Compressor →</span>
              </Link>

              <Link
                href="/subtitle-converter"
                className="group flex flex-col justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/50 transition-colors"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center justify-between">
                    <span>Convert subtitle files</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500 transition-transform group-hover:translate-x-0.5" />
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Convert between SRT, VTT, and SBV subtitle formats without losing timing accuracy.
                  </p>
                </div>
                <span className="text-[11px] text-blue-600 dark:text-blue-400 font-medium mt-3">Open Subtitle Converter →</span>
              </Link>

              <Link
                href="/unicode-to-krutidev"
                className="group flex flex-col justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/50 transition-colors"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center justify-between">
                    <span>Unicode to Krutidev</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500 transition-transform group-hover:translate-x-0.5" />
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Convert modern Unicode Hindi script into legacy Krutidev font format.
                  </p>
                </div>
                <span className="text-[11px] text-blue-600 dark:text-blue-400 font-medium mt-3">Open font converter →</span>
              </Link>

              <Link
                href="/tools"
                className="group flex flex-col justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/50 transition-colors"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex items-center justify-between">
                    <span>Browse all tools</span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500 transition-transform group-hover:translate-x-0.5" />
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Explore our curated directory of browser-based exam, font, and media utilities.
                  </p>
                </div>
                <span className="text-[11px] text-blue-600 dark:text-blue-400 font-medium mt-3">View all tools →</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 8. EXPANDED Q&A SECTION: Questions about video captions and subtitles */}
        <section className="max-w-4xl mx-auto mb-14">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full mb-3 border border-blue-500/20">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Questions &amp; Answers</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Questions about video captions and subtitles
            </h2>
          </div>

          <div className="space-y-4">
            {qaList.map((item, index) => (
              <div
                key={index}
                className="bg-white dark:bg-[#0a1128]/80 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm"
              >
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2 flex items-start gap-2">
                  <span className="text-blue-600 dark:text-blue-400 shrink-0">Q:</span>
                  <span>{item.question}</span>
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pl-6">
                  {item.link ? (
                    <>
                      {item.link.prefix}
                      <Link
                        href={item.link.href}
                        className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                      >
                        {item.link.label}
                      </Link>
                      {item.link.suffix}
                    </>
                  ) : (
                    item.answer
                  )}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
