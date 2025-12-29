
import React from 'react';
import { ARTWORKS } from '../constants';

const Series: React.FC = () => {
  const seriesGroups = [
    {
      name: '빛의 파동 (The Wave of Light)',
      description: '빛이 비단을 만났을 때 생겨나는 비정형적인 일렁임을 포착한 연작입니다. 전통적 채색 기법과 현대적 공간미의 조화를 꾀했습니다.',
      items: ARTWORKS.filter(a => a.series === '빛의 파동')
    },
    {
      name: '비단의 결 (The Texture of Silk)',
      description: '비단 조직 자체의 미시적인 세계를 탐구합니다. 가느다란 실들이 겹치고 투과되며 만들어내는 기하학적 아름다움에 집중합니다.',
      items: ARTWORKS.filter(a => a.series === '비단의 결')
    }
  ];

  return (
    <div className="pt-40 pb-32 px-6 animate-fade-in">
      <div className="max-w-7xl mx-auto">
        <header className="mb-24 text-center">
          <h1 className="text-5xl md:text-6xl font-serif mb-6 text-secondary tracking-tight">Artwork Series</h1>
          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
            홍혜경 작가의 작품 세계는 비단이라는 고전적 매체와 빛이라는 현대적 소재의 충돌과 융합을 다룹니다.
            각 연작은 빛의 다른 성질을 탐구합니다.
          </p>
        </header>

        {seriesGroups.map((group, idx) => (
          <section key={idx} className="mb-32">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-16 items-start">
              <div className="lg:col-span-1 sticky top-32">
                <h2 className="text-2xl font-serif text-accent mb-4">{group.name}</h2>
                <div className="w-12 h-1 bg-accent mb-6" />
                <p className="text-sm text-gray-600 leading-relaxed italic">
                  "{group.description}"
                </p>
              </div>
              <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8">
                {group.items.map((art) => (
                  <div key={art.id} className="group cursor-pointer">
                    <div className="relative overflow-hidden aspect-[4/5] bg-gray-100 mb-6">
                      <img 
                        src={art.imageUrl} 
                        alt={art.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s]" 
                      />
                    </div>
                    <h3 className="text-xl font-serif text-secondary mb-2">{art.title}</h3>
                    <p className="text-xs text-gray-400 tracking-widest uppercase mb-4">{art.medium}, {art.dimensions}</p>
                    <p className="text-sm text-gray-600 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-2">
                      {art.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            {idx < seriesGroups.length - 1 && <hr className="border-gray-100 mt-20" />}
          </section>
        ))}
      </div>
    </div>
  );
};

export default Series;
