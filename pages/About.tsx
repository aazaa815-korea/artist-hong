
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pt-40 pb-32 px-6 animate-fade-in">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <div className="relative group">
            <div className="absolute -inset-4 bg-accent/10 rounded-2xl -z-10 group-hover:-inset-6 transition-all" />
            <img 
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800" 
              alt="Artist Portrait" 
              className="w-full h-auto rounded-xl shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-1000"
            />
          </div>
          <div>
            <h2 className="text-accent text-sm tracking-[0.4em] uppercase mb-6">Artist Profile</h2>
            <h1 className="text-5xl font-serif mb-8 text-secondary">홍혜경 <span className="text-gray-400 font-light">Hong Hye Kyung</span></h1>
            <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
              <p>
                전통적인 비단 위에 맑은 색채로 현대적 감각의 ‘빛’을 그리는 홍혜경은 
                물질과 비물질의 경계에서 발생하는 오묘한 현상들을 시각화하는 작가입니다.
              </p>
              <p>
                그녀의 작업실은 늘 햇살이 풍부하게 들어오는 곳에 위치합니다. 
                시간에 따라 변하는 빛의 각도와 세기가 비단 위에서 어떻게 산란되는지 관찰하는 것이 
                작업의 가장 중요한 시작점이기 때문입니다.
              </p>
              <p>
                "비단은 과거의 기억을, 빛은 현재의 순간을 의미합니다. 
                이 둘이 만났을 때 생겨나는 에너지가 감상자에게 따뜻한 위로가 되길 바랍니다."
              </p>
            </div>
          </div>
        </div>

        <section className="mb-32">
          <h3 className="text-2xl font-serif mb-16 text-center">Exhibitions & Career</h3>
          <div className="max-w-4xl mx-auto space-y-12">
            {[
              { year: '2024', event: 'SOLO EXHIBITION: <빛의 기록>, 갤러리 현대 리에', loc: '서울' },
              { year: '2023', event: 'ART BUSAN, Special Selection', loc: '부산' },
              { year: '2023', event: 'GROUP EXHIBITION: <실의 재해석>, K-Art Center', loc: '뉴욕' },
              { year: '2022', event: 'K-Artist Awards: Rising Star of the Year', loc: '서울' },
              { year: '2021', event: 'SOLO EXHIBITION: <비단의 결>, 화랑화랑', loc: '서울' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col md:flex-row gap-4 md:gap-20 items-baseline border-b border-gray-100 pb-8">
                <span className="text-accent font-bold tracking-widest">{item.year}</span>
                <div className="flex-grow">
                  <h4 className="text-lg text-secondary font-medium">{item.event}</h4>
                  <p className="text-sm text-gray-400">{item.loc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#F5F5F0] p-12 md:p-24 rounded-3xl text-center">
          <h3 className="text-3xl font-serif mb-8 italic">"Painting is a meditation on light."</h3>
          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
            매일 새벽, 비단 위에 첫 붓질을 올릴 때 작가는 어제의 고뇌를 잊고 오늘의 빛을 맞이합니다. 
            그녀의 모든 작품에는 이러한 명상적 과정과 긍정의 에너지가 녹아들어 있습니다.
          </p>
        </section>
      </div>
    </div>
  );
};

export default About;
