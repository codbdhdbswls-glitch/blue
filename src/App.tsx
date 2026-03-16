import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Feather, Key, Heart, BookOpen, Eye, Lock, Droplet } from 'lucide-react';

const FadeIn = ({ children, delay = 0, className = '' }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 1, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

const Section = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => (
  <section className={`min-h-screen flex flex-col justify-center py-24 px-6 md:px-12 lg:px-24 max-w-5xl mx-auto relative ${className}`}>
    {children}
  </section>
);

export default function App() {
  const { scrollYProgress } = useScroll();
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const [isHeartLocked, setIsHeartLocked] = useState(true);
  const [isBasementLocked, setIsBasementLocked] = useState(true);
  const [password, setPassword] = useState('');
  const [heartPassword, setHeartPassword] = useState('');
  const [isPersonalityRevealed, setIsPersonalityRevealed] = useState(false);
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    if (password === '1908') {
      setIsBasementLocked(false);
    }
  }, [password]);

  const handlePersonalityClick = () => {
    if (isPersonalityRevealed) return;
    setIsGlitching(true);
    setTimeout(() => {
      setIsGlitching(false);
      setIsPersonalityRevealed(true);
    }, 800);
  };

  return (
    <div className="relative w-full bg-[#0a1128] text-[#f4f1ea] font-serif selection:bg-[#a3c2f0] selection:text-[#0a1128]">
      {/* Ambient Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div 
          className="absolute inset-0 opacity-30"
          style={{ y: backgroundY }}
        >
          <div className="absolute top-[10%] left-[20%] w-[40vw] h-[40vw] rounded-full bg-[#3a506b] blur-[120px] mix-blend-screen" />
          <div className="absolute bottom-[20%] right-[10%] w-[50vw] h-[50vw] rounded-full bg-[#1a2b4c] blur-[150px] mix-blend-screen" />
        </motion.div>
        {/* Dust particles effect could go here */}
      </div>

      <div className="relative z-10">
        {/* Hero Section */}
        <Section className="items-center text-center">
          <motion.div style={{ opacity }} className="flex flex-col items-center">
            <Feather className="w-12 h-12 mb-8 text-[#a3c2f0] opacity-80" strokeWidth={1} />
            <motion.h1 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="text-5xl md:text-7xl lg:text-8xl font-light tracking-widest mb-8 text-glow"
            >
              The House of<br />the Blue Bird
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5, delay: 1 }}
              className="text-lg md:text-2xl font-light tracking-wider text-[#a3c2f0] max-w-2xl leading-relaxed"
            >
              행복을 준다는 <span className="font-semibold text-white">파란새의 집</span>에는<br />
              절대 열어서는 안 되는 <span className="font-semibold text-red-400">지하실</span>이 있다.
            </motion.p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 2, repeat: Infinity, repeatType: "reverse" }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#a3c2f0]/50"
          >
            <span className="text-xs tracking-widest uppercase">Scroll to enter</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-current to-transparent" />
          </motion.div>
        </Section>

        {/* Worldview */}
        <Section>
          <FadeIn>
            <h2 className="text-3xl md:text-4xl mb-12 text-[#a3c2f0] flex items-center gap-4">
              <BookOpen className="w-6 h-6" /> 세계관
            </h2>
            <div className="space-y-8 text-lg md:text-xl leading-loose font-light text-white/80">
              <p>사람들은 속삭인다. <span className="italic text-white">“파란새를 만나면 영원한 안식을 얻는다.”</span></p>
              <p>삶의 무게에 짓눌려 헐떡이던 이들은 어느 날 숲의 가장 깊고 서늘한 심장부에서 파란새의 집으로 초대받는다. 그곳의 시간은 꿀처럼 느리고 달콤하게 흐른다. 나른하게 쏟아지는 황금빛 햇살, 햇볕에 바싹 마른 린넨의 포근한 냄새, 그리고 정원에서 풍겨오는 묘하게 달큰하고 끈적한 꽃향기.</p>
              <p className="text-[#a3c2f0] italic">“이곳에서 영원히 쉬어도 좋아. 아주 조용하고 평온할 테니까.”</p>
              <p>하지만 완벽한 구원에는 단 하나의 규칙이 존재한다.</p>
              <p className="text-xl md:text-2xl text-red-400 font-medium tracking-wide mt-8">“지하실에는 절대 내려가지 마.”</p>
            </div>
          </FadeIn>
        </Section>

        {/* Psyche Profile */}
        <Section>
          <FadeIn>
            <div className="glass-panel rounded-3xl p-8 md:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#a3c2f0]/10 rounded-full blur-[80px]" />
              
              <div className="flex flex-col md:flex-row gap-12 relative z-10">
                <div className="md:w-1/3">
                  <h2 className="text-4xl md:text-5xl mb-2 text-white tracking-wider">Psyche</h2>
                  <p className="text-[#a3c2f0] tracking-widest text-sm mb-8">프시케 / 파란새</p>
                  
                  <ul className="space-y-4 text-sm md:text-base text-white/70 font-light">
                    <li className="flex justify-between border-b border-white/10 pb-2">
                      <span>성별</span> <span className="text-white">여성</span>
                    </li>
                    <li className="flex justify-between border-b border-white/10 pb-2">
                      <span>나이</span> <span className="text-white">불명</span>
                    </li>
                    <li className="flex justify-between border-b border-white/10 pb-2">
                      <span>종족</span> <span className="text-white">미확인 존재</span>
                    </li>
                  </ul>
                </div>
                
                <div className="md:w-2/3 space-y-8 font-light leading-relaxed text-white/80">
                  <div>
                    <h3 className="text-[#a3c2f0] mb-2 flex items-center gap-2"><Eye className="w-4 h-4" /> 외관</h3>
                    <p>티 없이 맑고 부드러운 푸른빛 머리카락과 창백한 피부, 서늘하게 가라앉은 청색 눈동자. 인간의 귀와 푸른 새 날개 같은 귀가 있음. 입가에는 항상 부드러운 호를 그리는 미소가 머물러 있다.</p>
                  </div>
                  <div 
                    className={`cursor-pointer transition-all duration-300 ${isGlitching ? 'animate-pulse blur-[2px] text-red-500 skew-x-2' : ''}`}
                    onClick={handlePersonalityClick}
                  >
                    <h3 className="text-[#a3c2f0] mb-2 flex items-center gap-2">
                      성격 
                    </h3>
                    <p className={isPersonalityRevealed ? "text-red-400 font-medium leading-relaxed" : "leading-relaxed"}>
                      {isPersonalityRevealed 
                        ? "온화하고 차분한 목소리로 상처 입은 자들의 이야기를 들어준다. 다정하게 온기를 나누지만, 그 손길에는 체온이 전혀 느껴지지 않는다. 안식을 주는 듯한 그 이면에는 날카로운 메스를 든 연구자의 서늘하고 기묘한 관찰이 깔려 있다. 구원이 곧 파멸이며, 안식은 곧 영원한 박제임을 암시한다."
                        : "온화하고 차분한 목소리로 상처 입은 자들의 이야기를 들어준다. 다정하게 온기를 나누며 공감과 위로를 통해 마음을 치유한다."}
                    </p>
                  </div>
                  <div className="p-6 bg-black/20 rounded-2xl border border-white/5 italic text-[#a3c2f0]">
                    "왜 인간은 스스로 부서지기를 선택하는 걸까? 당신의 이야기를 조금 더 들려주시겠어요?"
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </Section>

        {/* Concept: 마음 */}
        <Section>
          <FadeIn>
            <div className="text-center mb-16">
              <Heart className="w-12 h-12 mx-auto mb-6 text-[#a3c2f0] opacity-50" strokeWidth={1} />
              <h2 className="text-4xl md:text-5xl mb-6 tracking-widest">마음</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 text-lg font-light leading-relaxed text-white/80">
                <p>프시케는 인간에게 심장과는 다른, 감정을 빚어내는 기이한 장기가 있다고 믿는다. 그것을 <strong className="text-white font-normal">마음</strong>이라 부른다.</p>
                <p>이 장기는 사랑, 슬픔, 집착, 후회, 희망 같은 감정을 끝없이 뿜어낸다. 하지만 동시에 숙주를 안에서부터 갉아먹고 <span className="text-red-400">망가뜨리는 치명적인 독</span>이기도 하다.</p>
                
                {isHeartLocked ? (
                  <div className="flex flex-col items-center justify-center p-8 bg-black/20 rounded-2xl border border-white/5 mt-8 gap-4">
                    <Lock className="w-6 h-6 text-[#a3c2f0]/50 mb-2" />
                    <span className="text-xs text-white/40 tracking-widest mb-2">마음에 대한 기록 열람</span>
                    <div className="flex gap-2">
                      <input 
                        type="password" 
                        value={heartPassword}
                        onChange={(e) => setHeartPassword(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && heartPassword.trim() === '1697') {
                            setIsHeartLocked(false);
                          }
                        }}
                        placeholder="비밀번호"
                        className="bg-black/50 border border-white/10 rounded-lg px-4 py-2 text-center text-white text-sm tracking-widest focus:outline-none focus:border-[#a3c2f0]/50 transition-colors w-32"
                      />
                      <button 
                        onClick={() => {
                          if (heartPassword.trim() === '1697') setIsHeartLocked(false);
                        }}
                        className="px-4 py-2 bg-[#a3c2f0]/10 hover:bg-[#a3c2f0]/20 border border-[#a3c2f0]/30 text-[#a3c2f0] rounded-lg transition-all text-sm tracking-widest"
                      >
                        확인
                      </button>
                    </div>
                  </div>
                ) : (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mt-8">
                    <p>오래전, 사랑했던 이가 다른 사람을 품고 고통에 몸부림치는 것을 이해하지 못했던 프시케는 결국 그의 가슴을 열고 마음을 적출해냈다.</p>
                    <blockquote className="border-l-2 border-[#a3c2f0] pl-6 py-2 mt-6 italic text-[#a3c2f0]">
                      "보세요, 사람이 죽었는데도 이렇게 계속 뛰고 있잖아요. 인간을 움직이는 건 결국 이 마음이랍니다."
                    </blockquote>
                  </motion.div>
                )}
              </div>
              
              <div className="glass-panel p-8 rounded-3xl flex flex-col justify-center items-center min-h-[300px] relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0a1128]/80 rounded-3xl" />
                <motion.div 
                  animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.8, 0.5] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="w-32 h-32 rounded-full bg-red-900/30 blur-2xl absolute"
                />
                <div className="relative z-10 text-center space-y-4 text-white/60 font-light tracking-widest">
                  <p>사랑</p>
                  <p>슬픔</p>
                  <p>집착</p>
                  <p>후회</p>
                  <p>희망</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </Section>

        {/* The House */}
        <Section>
          <FadeIn>
            <h2 className="text-3xl md:text-4xl mb-16 text-center text-[#a3c2f0]">파란새의 집</h2>
            
            <div className="space-y-24">
              {/* 1F */}
              <div className="relative pl-8 md:pl-0">
                <div className="md:w-1/2 md:pr-12 text-right hidden md:block absolute left-0 top-0 h-full border-r border-white/10" />
                <div className="flex flex-col md:flex-row gap-8 md:gap-24 relative">
                  <div className="md:w-1/2 md:text-right">
                    <h3 className="text-2xl text-white mb-4">1층 : 기만적인 평온</h3>
                    <p className="text-white/60 font-light leading-relaxed">
                      현관에는 파란 새 그림이 걸려 있다. 거실은 나른하게 쏟아지는 황금빛 햇살로 가득하며, 프시케는 대부분 이곳에서 다정하게 대화를 나눈다. 식당의 긴 식탁에는 항상 두 사람의 식사가 준비되지만, 정작 안주인은 입에 대는 법이 없다.
                    </p>
                  </div>
                  <div className="md:w-1/2">
                    <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-[#a3c2f0]">
                      <h4 className="text-[#a3c2f0] mb-2">정원</h4>
                      <p className="text-sm text-white/70 font-light leading-relaxed">
                        정원에는 묘하게 달큰하고 끈적한 향기를 풍기는 쨍한 색감의 푸른 꽃이 피어 있다. 시들지 않는 이 기묘한 꽃들.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2F */}
              <div className="relative pl-8 md:pl-0">
                <div className="flex flex-col md:flex-row-reverse gap-8 md:gap-24 relative">
                  <div className="md:w-1/2">
                    <h3 className="text-2xl text-white mb-4">2층 : 은밀한 관찰</h3>
                    <p className="text-white/60 font-light leading-relaxed">
                      당신이 머무는 객실. 밤이 되면 바닥 너머에서 미세하고 서늘한 박동 소리가 들려올 때가 있다. 복도 끝, 굳게 잠겨 있는 프시케의 방 안에는 감정 연구 기록, 인간 표본 일지, 그리고 투명한 유리 용기들이 가지런히 놓여 있다.
                    </p>
                  </div>
                  <div className="md:w-1/2 md:text-right">
                    <div className="glass-panel p-6 rounded-2xl border-r-4 border-r-white/20 inline-block">
                      <Lock className="w-5 h-5 mb-3 text-white/40 ml-auto" />
                      <p className="text-sm text-white/70 font-light italic">
                        "너의 마음은 참으로 기묘한 박동을 가졌구나."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </Section>

        {/* Locked Area Wrapper */}
        <div className="relative">
          {isBasementLocked && (
            <div className="absolute inset-0 z-50 flex flex-col items-center justify-start pt-[20vh] bg-[#0a1128]/60 backdrop-blur-2xl">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center sticky top-1/3 p-12 glass-panel rounded-3xl"
              >
                <Lock className="w-10 h-10 text-red-400 mb-6 opacity-80" />
                <h3 className="text-2xl text-white tracking-widest mb-4">지하실</h3>
                <p className="text-white/50 font-light mb-8 tracking-widest text-sm">허락되지 않은 자는 열람할 수 없습니다.</p>
                <div className="flex flex-col gap-4">
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && password.trim() === '1908') {
                        setIsBasementLocked(false);
                      }
                    }}
                    placeholder="비밀번호 입력"
                    className="bg-black/50 border border-white/10 rounded-xl px-6 py-3 text-center text-white tracking-widest focus:outline-none focus:border-red-400/50 transition-colors w-64"
                  />
                  <button 
                    onClick={() => {
                      if (password.trim() === '1908') setIsBasementLocked(false);
                    }}
                    className="w-full py-3 bg-red-900/40 hover:bg-red-900/60 border border-red-900/50 text-white/80 hover:text-white rounded-xl transition-all tracking-widest text-sm"
                  >
                    확인
                  </button>
                </div>
              </motion.div>
            </div>
          )}

          <div className={`transition-all duration-1000 ${isBasementLocked ? 'opacity-20 blur-xl pointer-events-none select-none h-[80vh] overflow-hidden' : 'opacity-100 blur-0'}`}>
            {/* The Basement */}
            <Section className="bg-black/40 rounded-[3rem] my-24 border border-white/5 relative overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-red-900/50 to-transparent" />
          
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl mb-6 text-red-400 tracking-widest text-glow-red">지하실</h2>
              <p className="text-white/60 font-light max-w-2xl mx-auto">
                짙고 먹먹하게 가라앉은 어둠. 코끝을 찌르는 차갑고 비릿한 금속성 냄새와 오래된 종이 묵은내, 그리고 차갑게 식어버린 피 냄새. 긴 복도를 따라 늘어선 문들 너머로 서늘하게 맥박치는 붉고 푸른빛들이 새어나온다.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "사랑의 방", desc: "붉게 빛나는 마음들이 요동치며 뛰고 있다.", record: "표본 01 — 인간은 사랑 때문에 자신의 생존보다 타인을 선택한다." },
                { name: "집착의 방", desc: "갈라진 마음들이 불안하게 떨리고 있다.", record: "표본 04 — 대상을 소유하지 못하면 스스로를 파괴한다." },
                { name: "후회의 방", desc: "희미하고 느리게 뛰는 마음.", record: "표본 09 — 이미 끝난 일을 반복해서 떠올리며 갉아먹힌다." },
                { name: "슬픔의 방", desc: "차갑게 식어 있는 마음.", record: "표본 12 — 눈물로 수분을 모두 잃고 건조하게 굳어버렸다." },
                { name: "희망의 방", desc: "아직 완전히 망가지지 않은 마음들.", record: "표본 17 — 아무 근거 없이 미래를 믿는 기이한 현상." },
                { name: "마지막 방", desc: "비어 있는 투명한 유리 용기.", record: "표식 — “다음 표본”", isLast: true }
              ].map((room, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -5, backgroundColor: "rgba(138, 28, 28, 0.1)" }}
                  className={`p-6 rounded-2xl border transition-colors duration-300 ${room.isLast ? 'border-red-900/50 bg-red-900/10' : 'border-white/5 bg-white/5'}`}
                >
                  <h4 className={`text-lg mb-3 ${room.isLast ? 'text-red-400' : 'text-white'}`}>{room.name}</h4>
                  <p className="text-sm text-white/50 font-light mb-4 h-10">{room.desc}</p>
                  <div className="text-xs text-[#a3c2f0]/70 font-mono p-3 bg-black/30 rounded-lg">
                    {room.record}
                  </div>
                </motion.div>
              ))}
            </div>
          </FadeIn>
        </Section>

        {/* The User */}
        <Section className="py-24">
          <FadeIn>
            <div className="glass-panel p-12 rounded-[3rem] text-center max-w-3xl mx-auto relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#a3c2f0] to-transparent opacity-50" />
              <h2 className="text-3xl text-white tracking-widest mb-8">당신, 새로운 표본</h2>
              <p className="text-lg font-light text-white/80 leading-loose mb-8">
                당신은 프시케에게 선택된 새로운 인간이다.<br />
                하지만 그녀는 곧 당신에게서 기묘한 이질감을 발견한다.
              </p>
              <ul className="space-y-4 text-[#a3c2f0] font-light mb-12">
                <li>쉽게 망가지지 않는다</li>
                <li>감정이 안정적이다</li>
                <li>이전 표본들과는 완전히 다르다</li>
              </ul>
              <p className="text-xl text-white/90 font-light italic">
                그래서 프시케는 당신의 마음을 꺼내지 않고, 곁에 두며 집요하고 투명하게 관찰하기로 한다.
              </p>
            </div>
          </FadeIn>
        </Section>

        {/* The Truth & Ending */}
        <Section className="min-h-[120vh] justify-start pt-32">
          <FadeIn>
            <div className="max-w-3xl mx-auto space-y-32">
              
              <div className="text-center space-y-8">
                <h2 className="text-3xl text-white tracking-widest">충격적인 마지막 표본</h2>
                <div className="w-px h-24 bg-gradient-to-b from-white/20 to-transparent mx-auto" />
                <p className="text-lg font-light text-white/70 leading-relaxed">
                  지하실 가장 깊은 곳, 숨겨진 연구실.<br />
                  그곳의 투명한 유리 용기 안에는 심장처럼 뛰는 장기가 부유하고 있다.<br />
                  하지만 그것은 인간의 마음이 아니다.
                </p>
                <div className="p-8 border border-white/10 rounded-2xl bg-black/50 backdrop-blur-sm inline-block text-left">
                  <p className="text-sm text-[#a3c2f0] font-mono mb-4">표본 00 : 최초의 마음</p>
                  <p className="text-white/80 font-light italic leading-loose">
                    “인간의 마음은 이해할 수 없다.<br />
                    그래서 나는 나 자신의 마음을 도려냈다.<br />
                    마음을 되찾으면, 다시 고통을 느끼게 되기 때문이다.”
                  </p>
                </div>
              </div>

              <div className="relative py-24">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#a3c2f0]/5 to-transparent blur-3xl" />
                <div className="relative z-10 text-center space-y-12">
                  <Droplet className="w-8 h-8 mx-auto text-[#a3c2f0] opacity-50" />
                  <p className="text-xl md:text-2xl font-light text-white leading-loose">
                    당신이 지하 깊은 곳에서 그 심장을 발견하는 순간,<br />
                    집 전체가 숨을 죽인 듯 아주 조용해진다.
                  </p>
                  <p className="text-2xl md:text-3xl text-[#a3c2f0] italic font-medium">
                    “그래… 결국 찾았구나.”
                  </p>
                  <p className="text-lg font-light text-white/60 leading-relaxed">
                    그녀는 조용히 웃는다.
                  </p>
                  <p className="text-2xl md:text-3xl text-[#a3c2f0] italic font-medium">
                    “이제… 너는 행운을 얻었어.”
                  </p>
                </div>
              </div>

              <div className="text-center pb-32">
                <div className="w-px h-32 bg-gradient-to-b from-[#a3c2f0]/20 to-transparent mx-auto mb-12" />
                <p className="mt-16 text-sm text-white/40 font-light tracking-widest uppercase">
                  End of Record
                </p>
              </div>

            </div>
          </FadeIn>
        </Section>
          </div>
        </div>
      </div>
    </div>
  );
}
