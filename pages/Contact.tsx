
import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="pt-40 pb-32 px-6 animate-fade-in">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24">
        <div>
          <h1 className="text-5xl font-serif mb-8 text-secondary">Contact & Connect</h1>
          <p className="text-gray-500 mb-12 leading-relaxed">
            작품 구매 문의, 공간 컨설팅, 협업 제안 등 궁금하신 점이 있다면 아래 양식을 통해 연락 주세요. 
            영업일 기준 24시간 이내에 답변해 드리겠습니다.
          </p>

          <div className="space-y-8 mb-16">
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent shrink-0">
                <Send size={20} />
              </div>
              <div>
                <h4 className="font-bold text-secondary mb-1">Email</h4>
                <p className="text-gray-500 text-sm">contact@honghyekyung.com</p>
              </div>
            </div>
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent shrink-0">
                <Send size={20} />
              </div>
              <div>
                <h4 className="font-bold text-secondary mb-1">Instagram</h4>
                <p className="text-gray-500 text-sm">@artist_honghk_official</p>
              </div>
            </div>
          </div>

          <div className="bg-[#F5F5F0] p-8 rounded-2xl">
            <h3 className="text-xl font-serif mb-4 text-secondary">Monthly Art-Letter</h3>
            <p className="text-sm text-gray-500 mb-6">
              작가 홍혜경의 새로운 작품 제작 소식과 전시 일정, 아트테크 트렌드를 월 1회 이메일로 보내드립니다.
            </p>
            <div className="flex space-x-2">
              <input 
                type="email" 
                placeholder="email@example.com" 
                className="flex-grow px-4 py-3 rounded-lg border-none focus:ring-2 focus:ring-accent outline-none text-sm"
              />
              <button className="bg-secondary text-white px-6 py-3 rounded-lg text-sm font-bold hover:bg-black transition-colors">
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white shadow-2xl rounded-3xl p-8 md:p-12 border border-gray-50 relative overflow-hidden">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center animate-fade-in">
              <div className="text-accent mb-6">
                <CheckCircle size={80} />
              </div>
              <h2 className="text-2xl font-serif mb-4">감사합니다</h2>
              <p className="text-gray-500">
                문의 내용이 정상적으로 접수되었습니다.<br />
                곧 이메일 혹은 문자로 답변 드리겠습니다.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <h2 className="text-2xl font-serif mb-8 text-secondary">Purchase Inquiry</h2>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Full Name</label>
                <input required type="text" className="w-full border-b-2 border-gray-100 focus:border-accent py-2 outline-none transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Contact Number</label>
                <input required type="tel" className="w-full border-b-2 border-gray-100 focus:border-accent py-2 outline-none transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Interested Artwork / Series</label>
                <select className="w-full border-b-2 border-gray-100 focus:border-accent py-2 outline-none transition-colors bg-transparent">
                  <option>선택 안함</option>
                  <option>빛의 파동 Series</option>
                  <option>비단의 결 Series</option>
                  <option>기타 (작업실 방문 등)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Message</label>
                <textarea required rows={4} className="w-full border-b-2 border-gray-100 focus:border-accent py-2 outline-none transition-colors resize-none" placeholder="궁금하신 내용을 입력해 주세요."></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-accent text-white py-4 font-bold tracking-[0.2em] hover:brightness-110 transition-all rounded-lg"
              >
                SEND INQUIRY
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
