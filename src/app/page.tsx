'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { BadgeCheck, Code, Menu, X } from 'lucide-react';
import StarrySkyCanvas from '../../components/StarrySkyCanvas';
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";



const MotionImage = motion(Image);

const getBarColor = (name: string) => {
  switch (name) {
    case 'Solidity':
      return 'from-teal-300 via-cyan-400 to-emerald-400';
    case 'Next.js':
      return 'from-cyan-400 via-blue-500 to-blue-300';
    case 'TailwindCSS':
      return 'from-cyan-300 via-cyan-400 to-cyan-500';
    case 'Hardhat':
      return 'from-yellow-300 via-yellow-400 to-yellow-500';
    case 'Ethers.js':
      return 'from-purple-400 via-violet-500 to-purple-300';
    case 'Framer Motion':
      return 'from-pink-400 via-pink-500 to-pink-300';
    default:
      return 'from-cyan-400 to-blue-400';
  }
};

const CursorGlow = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  useEffect(() => {
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);
  return (
    <div
      className="fixed w-8 h-8 rounded-full pointer-events-none z-[1000] bg-cyan-400/20 mix-blend-difference animate-glow -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
    />
  );
};

const LANGUAGES = {
  id: {
    about: 'Tentang Saya',
    aboutDesc: `Saya Hansel, lulusan Binus yang sekarang fokus di Web3 dan smart contract. 
Awalnya saya penasaran gimana blockchain bisa bikin sistem lebih transparan dan adil. 
Selain main di backend blockchain, saya juga suka bikin frontend yang enak dipakai 
dan terasa lebih hidup pakai Next.js, Tailwind, dan Framer Motion. 
Buat saya, gabungan skill ini seru banget karena bisa kerjain proyek dari sisi teknologi sampai pengalaman pengguna.`,
    projects: 'Galeri Proyek',
    contact: 'Kontak',
    resume: '⬇️ Unduh Resume',
    switch: 'Ganti ke Bahasa Inggris',
    skill: '⚙️ Skill',
    contactDesc: 'Ingin bekerja sama atau berdiskusi? Kirim pesan melalui email atau sosial media saya!',
    projectDesc: [
      'Aplikasi jual beli mobil online. Dibuat pakai HTML & CSS murni, fokus ke tampilan depan.',
      'Marketplace elektronik online. Dibuat dengan Laravel + TailwindCSS, tampilan responsif & menarik.',
      'Aplikasi manajemen aset IT. Ada fitur ticketing, laporan, sampai chat antar karyawan. Dibangun dengan Laravel + Tailwind.',
      'Aplikasi untuk mint & transfer token crypto. Pakai Solidity, Hardhat, Ethers.js, dan UI responsif dengan Next.js + Tailwind.',
      'Aplikasi pemesanan kopi online. Dibuat dengan HTML, CSS, dan JavaScript.'
    ],
    title: "Pengalaman Magang",
  company: "Mayora",
  date: "(Februari 2024 – Februari 2025)",
  role: "IT Infrastructure Intern",
  tasks: [
    "Monitoring dan troubleshooting sistem",
    "Dukungan hardware & software",
    "Pembuatan dokumentasi infrastruktur IT",
  ],
  },
  en: {
    about: 'About Me',
    aboutDesc: `I’m Hansel, a Binus graduate now focusing on Web3 and smart contracts. 
I first got curious about how blockchain could make systems more transparent and fair. 
Besides blockchain backend, I also enjoy building clean, interactive frontends 
using Next.js, Tailwind, and Framer Motion. 
For me, this mix is fun because I can handle projects from the tech side all the way to the user experience.`,
    projects: 'Project Gallery',
    contact: 'Contact',
    resume: '⬇️ Download Resume',
    switch: 'Change to Chinese',
    skill: '⚙️ Skills',
    contactDesc: 'Want to collaborate or chat? Reach out via email or social media!',
    projectDesc: [
      'Online car marketplace. Built with pure HTML & CSS, focused on the frontend.',
      'Electronic marketplace. Made with Laravel + TailwindCSS for responsive UI.',
      'IT asset management app. Includes ticketing, reporting, and employee chat. Built with Laravel + Tailwind.',
      'Crypto app for minting & transferring tokens. Uses Solidity, Hardhat, Ethers.js, with UI built on Next.js + Tailwind.',
      'Coffee shop ordering app. Made with HTML, CSS, and JavaScript.'
    ],
       title: "Internship",
      company: "Mayora",
      date: "(Feb 2024 – Feb 2025)",
      role: "IT Infrastructure Intern",
      tasks: [
        "System monitoring & troubleshooting",
        "Hardware & software support",
        "IT infrastructure documentation",
      ],
  },
  zh: {
    about: '关于我',
    aboutDesc: `我是 Hansel, 毕业于 Binus, 现在专注于 Web3 和智能合约。 
最开始是好奇区块链怎么让系统更透明、更公平。 
除了区块链后端，我也喜欢做前端，用 Next.js、Tailwind 和 Framer Motion 做交互。 
我觉得这个组合很有趣，可以从技术到用户体验都自己完成。`,
    projects: '项目展示',
    contact: '联系我',
    resume: '⬇️ 下载简历',
    switch: '切换到印尼语',
    skill: '⚙️ 技能',
    contactDesc: '想合作或交流？欢迎通过邮件或社交媒体联系我！',
    projectDesc: [
      '线上二手车交易网站。用纯 HTML 和 CSS 搭建，主要做前端展示。',
      '电子产品电商平台。用 Laravel + TailwindCSS 搭建，响应式界面。',
      'IT 资产管理系统。支持工单、报告和员工聊天。用 Laravel + Tailwind 开发。',
      '加密应用，可以 mint 和转账代币。用 Solidity、Hardhat、Ethers.js 开发, UI 用 Next.js + Tailwind。',
      '咖啡店点单应用。用 HTML、CSS、JavaScript 编写。'
    ],
     title: "实习经历",
      company: "Mayora",
      date: "(2024年2月 – 2025年2月)",
      role: "IT基础设施实习生",
      tasks: [
        "系统监控与故障排除",
        "硬件与软件支持",
        "IT基础设施文档编写",
      ],
  }
};

export default function Home() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const { scrollY } = useScroll();
  const rocketY = useTransform(scrollY, [0, 1000], [0, 600]); // (masih dipakai untuk animasi roket)
  const scrollProgress = useTransform(scrollY, [0, 1000], [0, 100]);

  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const [activeSection, setActiveSection] = useState('about');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lang, setLang] = useState<'id' | 'en' | 'zh'>('id');
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const aboutRef = useRef<HTMLElement | null>(null);
  const projectsRef = useRef<HTMLElement | null>(null);
  const contactRef = useRef<HTMLElement | null>(null);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    (playing ? audio.pause : audio.play).call(audio);
    setPlaying(!playing);
  };

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.isIntersecting && setActiveSection(entry.target.id));
      },
      { threshold: 0.5 }
    );
    const sections = [aboutRef, projectsRef, contactRef];
    sections.forEach((ref) => ref.current && observer.observe(ref.current));
    return () => sections.forEach((ref) => ref.current && observer.unobserve(ref.current as Element));
  }, []);

  const nextLang = lang === 'id' ? 'en' : lang === 'en' ? 'zh' : 'id';
  const t = LANGUAGES[lang];

  const skills = [
    { name: 'Solidity', icon: <BadgeCheck className="w-4 h-4 text-green-400" />, level: 9 },
    { name: 'Next.js', icon: <Code className="w-4 h-4 text-blue-400" />, level: 8 },
    { name: 'TailwindCSS', icon: <Code className="w-4 h-4 text-cyan-400" />, level: 8 },
    { name: 'Hardhat', icon: <Code className="w-4 h-4 text-yellow-400" />, level: 7 },
    { name: 'Ethers.js', icon: <Code className="w-4 h-4 text-purple-400" />, level: 7 },
    { name: 'Framer Motion', icon: <Code className="w-4 h-4 text-pink-400" />, level: 6 }
  ];
  
  const projectData = [
    {
      title: 'Car Dealer',
      description: t.projectDesc[0],
      images: ['/project1.1.png', '/project1.2.png', '/project1.3.png'],
      links: [{ label: 'GitHub', href: '#' }]
    },
    {
      title: 'Electronic Marketplace',
      description: t.projectDesc[1],
      images: ['/project2.1.png', '/project2.2.png', '/project2.3.png'],
      links: [{ label: 'GitHub', href: '#' }]
    },
    {
      title: 'Asset Management',
      description: t.projectDesc[2],
      images: [
        '/project3.1.png',
        '/project3.2.png',
        '/project3.3.png',
        '/project3.5.png',
        '/project3.6.png',
        '/project3.7.png',
        '/project3.9.png',
        '/project3.10.png',
        '/project3.11.png',
        '/project3.12.png',
        '/project3.13.png',
        '/project3.14.png',
        '/project3.15.png',
        '/project3.16.png',
        '/project3.17.png',
        '/project3.18.png',
        '/project3.19.png',
        '/project3.20.png'
      ],
      links: [{ label: 'GitHub', href: '#' }]
    },
    {
      title: 'Mint and Transfer Crypto',
      description: t.projectDesc[3],
      images: ['/project4.1.png', '/project4.2.png', '/project4.3.png', '/project4.4.png', '/project4.5.png', '/project4.6.png', '/project4.7.png'],
      links: [{ label: 'GitHub', href: '#' }]
    },
    {
      title: 'Coffee Shop',
      description: t.projectDesc[4],
      images: ['/project5.1.png', '/project5.2.png', '/project5.3.png', '/project5.4.png'],
      links: [{ label: 'GitHub', href: '#' }]
    }
  ];
  useEffect(() => {
  // Fungsi update body height
  const handleResize = () => {
    document.body.style.height = `${window.innerHeight}px`;
  };

  handleResize(); // set awal saat mount

  window.addEventListener('resize', handleResize); // update saat resize
  return () => window.removeEventListener('resize', handleResize); // cleanup
}, []);


  return (
    <main className="relative min-h-screen bg-black text-white overflow-x-hidden custom-scrollbar starry-bg">

      <StarrySkyCanvas />
      <CursorGlow />

      {/* Progress bar top */}
      <motion.div
        style={{ width: scrollProgress }}
        className="fixed top-0 left-0 h-1 z-[60] bg-gradient-to-r from-cyan-400 via-pink-500 to-purple-500 animate-neon-bar"
      />

      {/* Floating to-top button (tetap responsif) */}
    <motion.button
  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
  whileHover={{ scale: 1.08 }}
  style={{ y: rocketY }}
  className="fixed bottom-[2.5vh] right-[3vw] z-50 w-14 h-14 flex items-center justify-center bg-black/50 backdrop-blur-lg rounded-full border border-white/20 shadow-lg cursor-pointer"
  aria-label="Back to top"
>
  <Image src="/rocket.png" alt="rocket" width={36} height={36} />
</motion.button>


      {/* Background grid */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle,#ffffff0f_1px,transparent_1px)] bg-[length:24px_24px] animate-[moveBackground_20s_linear_infinite]" />

      {/* ======= MOBILE TOPBAR (drawer trigger) ======= */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-[56px] z-40 flex items-center justify-between px-4 bg-[#0b1220]/80 backdrop-blur-md border-b border-white/10">
        <button
          onClick={() => setDrawerOpen(true)}
          className="p-2 rounded-lg border border-white/10"
          aria-label="Open navigation"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-3">
          <Image src="/Hansel_cartoon.png" alt="Hansel" width={32} height={32} className="rounded-full border border-cyan-400/50" />
          <div className="text-[clamp(1rem,2.5vw,1.25rem)] font-semibold">Hansel</div>
        </div>
        <button
          onClick={() => setLang(nextLang)}
          className="text-xs text-cyan-300 px-2 py-1 rounded-full border border-white/10"
        >
          🌐 {LANGUAGES[lang].switch}
        </button>
      </div>

      {/* ======= SIDEBAR DESKTOP ======= */}
      <aside className="fixed top-0 left-0 h-full w-[260px] bg-[#111827]/80 backdrop-blur-md border-r border-white/10 z-40 hidden md:flex flex-col items-center p-[clamp(1rem,3vw,2rem)]">
        <Image
          src="/Hansel_cartoon.png"
          alt="Hansel"
          width={96}
          height={96}
          className="rounded-full border-2 border-cyan-400 shadow-lg animate-neon"
        />
        <h1 className="text-[clamp(1.25rem,1.8vw,1.75rem)] font-bold mt-4 text-center">Hansel</h1>
        <p className="text-[clamp(0.75rem,1vw,0.9rem)] text-blue-300 mt-1 text-center">Smart Contract & Web Developer</p>

        <button onClick={toggleAudio} className="mt-4 px-3 py-2 text-sm bg-white text-black rounded-full">
          {playing ? '⏸️ Stop Musik' : '▶️ Mainkan Musik'}
        </button>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="mt-2 w-full"
          aria-label="Volume"
        />
        <audio ref={audioRef} src="/soundintro.mp3" loop preload="auto" />

        <a href="/cv.pdf" download className="mt-4 px-3 py-2 text-sm bg-cyan-500 text-white rounded-full">{t.resume}</a>
        <button onClick={() => setLang(nextLang)} className="mt-2 text-xs text-cyan-300">🌐 {t.switch}</button>

        <nav className="mt-6 space-y-2 text-sm text-cyan-200 w-full">
          {['about', 'projects', 'contact'].map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={`block px-3 py-1 border-l-4 ${
                activeSection === id ? 'border-white text-white font-semibold' : 'border-transparent hover:text-white'
              }`}
            >
              {t[id as 'about' | 'projects' | 'contact']}
            </a>
          ))}
        </nav>
      </aside>

      {/* ======= DRAWER MOBILE ======= */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            className="fixed inset-0 z-50 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/70" onClick={() => setDrawerOpen(false)} />
            {/* Panel */}
            <motion.div
              className="absolute top-0 left-0 h-full w-[80vw] max-w-[320px] bg-[#111827] border-r border-white/10 p-4 overflow-y-auto"
              initial={{ x: -400 }}
              animate={{ x: 0 }}
              exit={{ x: -400 }}
              transition={{ type: 'tween', duration: 0.25 }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Image src="/Hansel_cartoon.png" alt="Hansel" width={40} height={40} className="rounded-full border border-cyan-400/50" />
                  <div className="font-semibold">Hansel</div>
                </div>
                <button onClick={() => setDrawerOpen(false)} className="p-2 rounded-lg border border-white/10" aria-label="Close navigation">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <button onClick={toggleAudio} className="w-full px-3 py-2 text-sm bg-white text-black rounded-lg">
                {playing ? '⏸️ Stop Musik' : '▶️ Mainkan Musik'}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="mt-2 w-full"
                aria-label="Volume"
              />
              <audio ref={audioRef} src="/soundintro.mp3" loop preload="auto" />

              <a href="/resume.pdf" download className="mt-4 block text-center px-3 py-2 text-sm bg-cyan-500 text-white rounded-lg">
                {t.resume}
              </a>
              <button onClick={() => setLang(nextLang)} className="mt-2 w-full text-xs text-cyan-300 border border-white/10 rounded-lg py-2">
                🌐 {t.switch}
              </button>

              <nav className="mt-6 space-y-2 text-cyan-200">
                {['about', 'projects', 'contact'].map((id) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={() => setDrawerOpen(false)}
                    className={`block px-3 py-2 rounded-lg ${
                      activeSection === id ? 'bg-white/10 text-white' : 'hover:bg-white/5'
                    }`}
                  >
                    {t[id as 'about' | 'projects' | 'contact']}
                  </a>
                ))}
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ======= CONTENT WRAPPER ======= */}
      <div className="ml-0 md:ml-[260px] px-[5vw] pt-[64px] md:pt-0 py-[8vh] space-y-[clamp(3rem,8vh,8rem)]">
        {/* ABOUT */}
     <section id="about" ref={aboutRef} className="grid md:grid-cols-2 gap-8 items-start">
  {/* Kiri: Teks */}
  <div>
    <h2 className="text-[clamp(1.6rem,3.2vw,2.6rem)] font-bold text-cyan-100 mb-[2vh]">
      {t.about}
    </h2>
    <p className="text-cyan-200 leading-relaxed text-[clamp(0.95rem,1.4vw,1.15rem)] ">
      {t.aboutDesc}
    </p>
  </div>

  {/* Kanan: Fakta Singkat / Box Info */}
<div className="bg-black/40 p-6 rounded-xl shadow-lg text-left">
  <h3 className="text-xl font-semibold text-cyan-400 mb-3">{t.title}</h3>
  <p className="text-gray-300 mb-1">
    💼 <span className="font-medium text-cyan-300">{t.company}</span> 
    <span className="text-gray-500"> {t.date}</span>
  </p>
  <p className="text-gray-300 mb-2">
    Role: <span className="text-cyan-400">{t.role}</span>
  </p>
  <ul className="list-disc list-inside text-gray-400 space-y-1 text-sm">
    <li className="text-cyan-300">{t.tasks[0]}</li>
    <li className="text-cyan-300">{t.tasks[1]}</li>
    <li className="text-cyan-300">{t.tasks[2]}</li>
  </ul>
</div>

</section>

        {/* SKILLS (auto-fit grid) */}
        <section>
          <h2 className="text-[clamp(1.6rem,3.2vw,2.6rem)] font-bold text-cyan-100 mb-[3vh]">{t.skill}</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[clamp(12px,2vw,20px)]">
            {skills.map((skill, index) => (
              <div key={index} className="p-4 rounded-xl bg-white/5 backdrop-blur-sm">
                <div className="flex justify-between mb-2 text-sm font-medium text-cyan-100">
                  <span className="flex items-center gap-2">{skill.icon}{skill.name}</span>
                  <span className="text-cyan-400">{skill.level}/10</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2.5">
                  <div
                    className={`h-2.5 rounded-full transition-all duration-700 bg-gradient-to-r bar-glow ${getBarColor(skill.name)}`}
                    style={{ width: `${(skill.level / 10) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS (auto-fit grid, modal responsif) */}
        <section id="projects" ref={projectsRef}>
          <h2 className="text-[clamp(1.6rem,3.2vw,2.6rem)] font-bold text-cyan-100 mb-[3vh]">{t.projects}</h2>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-[clamp(14px,2.5vw,24px)]">
            {projectData.map((project, i) => (
              <motion.div
                key={i}
                className="bg-white/10 backdrop-blur-md border border-cyan-400/20 rounded-xl p-4 cursor-pointer shadow-[0_0_15px_rgba(0,255,255,0.12)] hover:shadow-[0_0_22px_rgba(0,255,255,0.35)] transition-all"
                whileHover={{ scale: 1.03 }}
                onClick={() => { setSelectedProject(i); setSelectedImageIndex(0); }}
              >
              <Image
            src={project.images[0]}
            alt={project.title}
                width={600}
              height={400}
              className="rounded-lg mb-3 w-full aspect-[16/10] object-cover border border-cyan-300/20"
/>
                <h3 className="text-[clamp(1.05rem,1.6vw,1.25rem)] font-semibold mb-1 bg-gradient-to-r from-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
                  {project.title}
                </h3>
                <p className="text-[clamp(0.85rem,1.2vw,0.95rem)] text-gray-300">{project.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Modal */}
          <AnimatePresence>
            {selectedProject !== null && (
              <motion.div
                className="fixed inset-0 flex items-center justify-center z-[70]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
              >
                {/* overlay */}
                <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-fuchsia-500/20 to-purple-600/20 animate-pulse opacity-60" />

                <motion.div
                  className="relative w-[min(92vw,1100px)] max-h-[90vh] p-[clamp(14px,2vw,24px)] flex flex-col items-center rounded-2xl border border-cyan-400/40 bg-black/70 backdrop-blur-lg shadow-[0_0_25px_rgba(0,255,255,0.4),0_0_40px_rgba(255,0,255,0.3)]"
                  onClick={(e) => e.stopPropagation()}
                  initial={{ scale: 0.9, opacity: 0, rotateX: -10 }}
                  animate={{ scale: 1, opacity: 1, rotateX: 0 }}
                  exit={{ scale: 0.9, opacity: 0, rotateX: 10 }}
                  transition={{ duration: 0.3 }}
                >
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-3 right-3 z-10 px-3 py-1 rounded-full bg-gradient-to-r from-pink-500 to-cyan-400 text-white font-bold shadow-lg"
                    aria-label="Close"
                  >
                    ✕
                  </button>

                  {/* Image viewer */}
                  <div className="relative w-full max-h-[65vh] flex items-center justify-center">
                 <MotionImage
  key={projectData[selectedProject].images[selectedImageIndex]}
  src={projectData[selectedProject].images[selectedImageIndex]}
  alt="Selected project"
  width={1000}
  height={700}
  className="max-h-[65vh] w-full object-contain rounded-lg border border-cyan-300/30 shadow-[0_0_20px_rgba(0,255,255,0.3)] select-none"
  initial={{ opacity: 0, scale: 0.98 }}
  animate={{ opacity: 1, scale: 1 }}
  exit={{ opacity: 0, scale: 0.98 }}
  transition={{ duration: 0.25 }}
/>

                    {/* left / right hotzones */}
                    <div
                      className="absolute left-0 top-0 w-1/2 h-full cursor-pointer"
                      onClick={() =>
                        setSelectedImageIndex((prev) =>
                          (prev - 1 + projectData[selectedProject].images.length) %
                          projectData[selectedProject].images.length
                        )
                      }
                    />
                    <div
                      className="absolute right-0 top-0 w-1/2 h-full cursor-pointer"
                      onClick={() =>
                        setSelectedImageIndex((prev) =>
                          (prev + 1) % projectData[selectedProject].images.length
                        )
                      }
                    />
                  </div>

                  {/* Thumbnails */}
                 <div className="flex justify-center gap-3 mt-4 w-full overflow-x-auto pb-1">
  {projectData[selectedProject].images.map((img, index) => (
    <button
      key={index}
      onClick={() => setSelectedImageIndex(index)}
      className={`relative rounded-lg border-2 transition-all duration-300 ${
        selectedImageIndex === index
          ? "border-cyan-400 shadow-[0_0_12px_#00eaff]"
          : "border-transparent hover:border-cyan-300/60"
      }`}
      aria-label={`Thumbnail ${index + 1}`}
    >
      <div className="w-20 h-16 relative">
        <Image
          src={img}
          alt={`Thumbnail ${index}`}
          fill
          className="object-cover rounded-md"
          sizes="80px"
        />
      </div>
    </button>
  ))}
</div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

{/* Contact Section */}
<section id="contact" className="relative py-20 text-center">
  <h2 className="text-4xl font-bold text-cyan-100 mb-8">Contact</h2>

  <div className="flex justify-center gap-6">
    {/* GitHub */}
    <a
      href="https://github.com/Hansel12345llll"
      target="_blank"
      rel="noopener noreferrer"
      className="p-4 rounded-xl bg-white/5 border border-cyan-400/20 shadow-[0_0_15px_rgba(0,255,255,0.2)] hover:shadow-[0_0_25px_rgba(0,255,255,0.5)] text-gray-300 hover:text-cyan-400 transition-all text-4xl flex items-center justify-center"
    >
      <FaGithub />
    </a>

    {/* LinkedIn */}
    <a
      href="https://linkedin.com/in/hansel-linuwih-238929254"
      target="_blank"
      rel="noopener noreferrer"
      className="p-4 rounded-xl bg-white/5 border border-cyan-400/20 shadow-[0_0_15px_rgba(0,255,255,0.2)] hover:shadow-[0_0_25px_rgba(0,255,255,0.5)] text-gray-300 hover:text-cyan-400 transition-all text-4xl flex items-center justify-center"
    >
      <FaLinkedin />
    </a>

    {/* Instagram */}
    <a
      href="https://instagram.com/hanselchristlie"
      target="_blank"
      rel="noopener noreferrer"
      className="p-4 rounded-xl bg-white/5 border border-cyan-400/20 shadow-[0_0_15px_rgba(0,255,255,0.2)] hover:shadow-[0_0_25px_rgba(0,255,255,0.5)] text-gray-300 hover:text-cyan-400 transition-all text-4xl flex items-center justify-center"
    >
      <FaInstagram />
    </a>
  </div>
</section>

      </div>

      <style jsx global>{`
        html { scroll-behavior: smooth; }
        @keyframes moveBackground {
          0% { background-position: 0 0; }
          100% { background-position: 1000px 1000px; }
        }
        .animate-spin-slow { animation: spin-slow 6s linear infinite; }
        @keyframes glow { 0%,100% { transform: scale(1); opacity: .4; } 50% { transform: scale(1.2); opacity: 1; } }
        .animate-glow { animation: glow 2s ease-in-out infinite; }
        @keyframes neonPulse {
          0%,100% { box-shadow: 0 0 6px #0ff, 0 0 12px #0ff, 0 0 18px #0ff, 0 0 24px #0ff; opacity:.9; transform:scale(1); }
          50% { box-shadow: 0 0 12px #0ff, 0 0 24px #0ff, 0 0 36px #0ff, 0 0 48px #0ff; opacity:1; transform:scale(1.05); }
        }
        .animate-neon { animation: neonPulse 2.5s ease-in-out infinite; }
        @keyframes neonBar {
          0%,100% { box-shadow: 0 0 6px #0ff, 0 0 12px #f0f, 0 0 18px #f0f; }
          50% { box-shadow: 0 0 12px #0ff, 0 0 24px #f0f, 0 0 36px #f0f; }
        }
        .animate-neon-bar { animation: neonBar 2.5s ease-in-out infinite; }

        /* Scrollbar */
        
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #00eaff, #00b7ff);
          box-shadow: 0 0 10px #00eaff;
          border-radius: 10px;
        }
        ::-webkit-scrollbar { width: 12px; }
        ::-webkit-scrollbar-track { background: #0a0a0a; }
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #00ffff, #ff00ff);
          border-radius: 10px; border: 2px solid #0a0a0a;
          box-shadow: 0 0 8px #00ffff, 0 0 16px #ff00ff;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #00eaff, #ff66ff);
          box-shadow: 0 0 12px #00ffff, 0 0 24px #ff00ff;
        }
        .hover\\:shadow-cyan-500\\/30:hover { box-shadow: 0 0 15px #22d3ee66; }

        /* Starry background */
        @keyframes twinkle { 0%,100% { opacity:.5; transform:scale(1);} 50% { opacity:.2; transform:scale(1.2);} }
        .starry-bg { position: relative; z-index: 0; }
        .starry-bg::before {
          content: ''; position: absolute; inset: 0; z-index: -10; pointer-events: none;
          background-image:
            radial-gradient(1px 1px at 5% 10%, #ffffffcc 80%, transparent 100%),
            radial-gradient(1px 1px at 15% 80%, #ffffffaa 80%, transparent 100%),
            radial-gradient(1px 1px at 20% 20%, #ffffff99 80%, transparent 100%),
            radial-gradient(1px 1px at 25% 60%, #ffffff77 80%, transparent 100%),
            radial-gradient(1px 1px at 30% 10%, #ffffff55 80%, transparent 100%),
            radial-gradient(1px 1px at 35% 90%, #ffffff88 80%, transparent 100%),
            radial-gradient(1px 1px at 40% 40%, #ffffffbb 80%, transparent 100%),
            radial-gradient(1px 1px at 45% 70%, #ffffffcc 80%, transparent 100%),
            radial-gradient(1px 1px at 50% 5%, #ffffff99 80%, transparent 100%),
            radial-gradient(1px 1px at 60% 85%, #ffffffaa 80%, transparent 100%),
            radial-gradient(1px 1px at 65% 15%, #ffffffcc 80%, transparent 100%),
            radial-gradient(1px 1px at 70% 70%, #ffffff77 80%, transparent 100%),
            radial-gradient(1px 1px at 75% 25%, #ffffff66 80%, transparent 100%),
            radial-gradient(1px 1px at 80% 80%, #ffffffbb 80%, transparent 100%),
            radial-gradient(1px 1px at 85% 10%, #ffffff88 80%, transparent 100%),
            radial-gradient(1px 1px at 90% 90%, #ffffffaa 80%, transparent 100%);
          background-repeat: no-repeat; animation: twinkle 6s ease-in-out infinite alternate; opacity:.6;
        }
        @media (max-width: 768px) {
          .starry-bg::before {
            background: radial-gradient(1px 1px at 50% 50%, #ffffff99 90%, transparent 100%); opacity:.3;
          }
                 ::-webkit-scrollbar {
    display: none; /* sembunyikan scrollbar di mobile */
  }
        }
    
        /* Glow for bars */
        .bar-glow { box-shadow: 0 0 8px rgba(0,255,255,0.4), 0 0 16px rgba(255,0,255,0.3); }
      `}</style>
    </main>
  );
}
