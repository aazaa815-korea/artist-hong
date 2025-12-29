
import React from 'react';
import { ARTWORKS, COLORS } from '../constants';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s] scale-110 hover:scale-100"
          style={{ backgroundImage: `url('https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=1600')` }}
        >
          <div className="absolute inset-0 bg-black/30" />
        </div>
        
        <div className="relative z-10 text-center px-6">
          <h2 className="text-white text-xs tracking-[0.4em] uppercase mb-6 animate-fade-in-up">The Convergence of Silk and Light</h2>
          <h1 className="text-white text-5xl md:text-8xl font-serif mb-8 leading-tight animate-fade-in-up delay-100">
            비단, <span className="italic">빛을 머금다.</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl font-light mb-12 animate-fade-in-up delay-200">
            당신의 일상에 스며드는 현대적 미학의 투영
          </p>
          <Link 
            to="/series" 
            className="inline-flex items-center space-x-3 px-8 py-4 border border-white text-white hover:bg-white hover:text-secondary transition-all duration-300 tracking-widest text-sm"
          >
            <span>VIEW EXHIBITION</span>
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 opacity-50">
          <span className="text-white text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-[1px] h-12 bg-white/50 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-white animate-scroll-line" />
          </div>
        </div>
      </section>

      {/* Intro Message */}
      <section className="py-32 px-6 bg-white flex flex-col items-center">
        <div className="max-w-3xl text-center">
          <h3 className="text-accent text-sm tracking-[0.3em] uppercase mb-8">Philosophy</h3>
          <p className="text-2xl md:text-3xl font-serif leading-relaxed text-secondary mb-12">
            "비단은 그 자체로 시간을 품고 있습니다.<br />
            그 섬세한 결 위에 빛을 얹는 것은, <br />
            보이지 않는 위로를 시각화하는 과정입니다."
          </p>
          <div className="w-16 h-px bg-accent mx-auto" />
        </div>
      </section>

      {/* Masonry Gallery Grid */}
      <section className="px-6 pb-32">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-3xl font-serif mb-2">Representative Works</h2>
              <p className="text-gray-500 text-sm tracking-wide">홍혜경 작가의 대표 연작들</p>
            </div>
            <Link to="/series" className="text-accent text-sm font-bold flex items-center space-x-2 border-b border-accent pb-1 hover:opacity-70 transition-opacity">
              <span>EXPLORE ALL</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="masonry">
            {ARTWORKS.map((art, idx) => (
              <div 
                key={art.id} 
                className="masonry-item group relative overflow-hidden bg-gray-50"
              >
                <img 
                  src={art.imageUrl} 
                  alt={art.title} 
                  className="w-full h-auto grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 text-white">
                  <p className="text-[10px] tracking-[0.3em] uppercase mb-2">{art.series}</p>
                  <h4 className="text-xl font-serif mb-4">{art.title}</h4>
                  <div className="w-0 group-hover:w-12 h-px bg-white transition-all duration-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Art-Tech CTA */}
      <section className="bg-secondary py-32 px-6 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
            공간의 품격, <br className="md:hidden" />
            성장하는 가치.
          </h2>
          <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
            전문 컬렉터들이 주목하는 신진 작가의 작품 세계를 직접 경험하세요.<br />
            당신의 공간을 완성하는 마지막 조각이 될 것입니다.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link to="/collecting" className="px-10 py-4 bg-accent text-white text-sm tracking-widest font-bold hover:brightness-110 transition-all w-full sm:w-auto">
              소장 가이드 받기
            </Link>
            <Link to="/contact" className="px-10 py-4 border border-white/30 text-white text-sm tracking-widest hover:bg-white hover:text-secondary transition-all w-full sm:w-auto">
              구매 문의하기
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
