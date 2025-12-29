
import React from 'react';
import { Check, Shield, TrendingUp, Search } from 'lucide-react';

const Collecting: React.FC = () => {
  const steps = [
    { title: 'Curating', desc: '공간의 성격과 취향에 맞는 작품을 추천드립니다.' },
    { title: 'Simulation', desc: '실제 공간에 작품이 설치된 모습을 미리 시뮬레이션 합니다.' },
    { title: 'Certification', desc: '작가가 직접 서명한 정품 보증서를 함께 전달합니다.' },
    { title: 'Investment', desc: '작가의 향후 전시 및 커리어 성장을 통해 가치 상승을 기대할 수 있습니다.' },
  ];

  return (
    <div className="pt-40 pb-32 px-6 animate-fade-in bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto">
        <header className="mb-24 flex flex-col md:flex-row md:items-end justify-between">
          <div>
            <h1 className="text-5xl font-serif mb-6 text-secondary">Art-Tech & Collecting</h1>
            <p className="text-gray-500 max-w-xl leading-relaxed">
              작품을 소장하는 것은 단순한 구매를 넘어, 작가의 시간과 세계관에 동참하는 일입니다. 
              세련된 취향의 완성은 물론, 자산으로서의 가치까지 고려하는 당신을 위한 가이드입니다.
            </p>
          </div>
          <div className="mt-8 md:mt-0 flex items-center space-x-4 bg-white p-6 shadow-sm rounded-lg border border-gray-100">
            <div className="bg-accent/10 p-3 rounded-full text-accent">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest">Growth</p>
              <p className="text-lg font-bold text-secondary">연간 평균 가치 상승 +12%</p>
            </div>
          </div>
        </header>

        {/* Installation Example */}
        <div className="relative mb-32 h-[500px] overflow-hidden rounded-2xl group">
          <img 
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1600" 
            alt="Interior Setup" 
            className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-12">
            <h2 className="text-white text-3xl font-serif mb-4">생활 속의 갤러리</h2>
            <p className="text-white/70 max-w-lg mb-0">
              홍혜경 작가의 작품은 빛의 방향에 따라 시시각각 변화하며 공간에 활력을 불어넣습니다. 
              모던한 사무실이나 미니멀한 거실, 그 어디에서도 독보적인 존재감을 드러냅니다.
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {steps.map((step, i) => (
            <div key={i} className="bg-white p-10 shadow-sm hover:shadow-xl transition-all duration-500 border-b-4 border-transparent hover:border-accent group">
              <div className="text-accent mb-8 group-hover:scale-110 transition-transform">
                {i === 0 && <Search size={32} />}
                {i === 1 && <Shield size={32} />}
                {i === 2 && <Check size={32} />}
                {i === 3 && <TrendingUp size={32} />}
              </div>
              <h3 className="text-xl font-serif mb-4 text-secondary">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        {/* Price Ranges (Teaser) */}
        <section className="bg-secondary text-white p-12 md:p-20 rounded-2xl flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h3 className="text-3xl font-serif mb-6">Price Range Guide</h3>
            <p className="text-gray-400 mb-8 leading-relaxed">
              작품의 크기와 연작 시리즈에 따라 가격이 상이하게 책정됩니다. 
              구체적인 견적과 렌탈 서비스 문의는 컨설턴트와의 상담을 통해 안내해 드립니다.
            </p>
            <ul className="space-y-4 text-sm">
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-gray-500">Petit (under 30cm)</span>
                <span className="text-accent">Contact for Quote</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-gray-500">Moyen (50-100cm)</span>
                <span className="text-accent">Contact for Quote</span>
              </li>
              <li className="flex justify-between border-b border-white/10 pb-2">
                <span className="text-gray-500">Grand (over 100cm)</span>
                <span className="text-accent">Contact for Quote</span>
              </li>
            </ul>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="relative p-2 bg-white/5 border border-white/10 rounded-lg">
              <img 
                src="https://picsum.photos/400/500?random=10" 
                alt="Miniature" 
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute -top-4 -right-4 bg-accent text-white px-4 py-2 text-xs font-bold rounded-full">RECOMMENDED</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Collecting;
