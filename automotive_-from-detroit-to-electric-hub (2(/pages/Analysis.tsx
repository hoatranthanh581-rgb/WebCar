
import React, { useState, useEffect } from 'react';
import { getAutomotiveInsights, InsightResult } from '../services/geminiService';

const Analysis: React.FC = () => {
  const [result, setResult] = useState<InsightResult | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [topic, setTopic] = useState<string>("Sự suy tàn của Detroit và khái niệm Rust Belt");

  useEffect(() => {
    const fetchInsight = async () => {
      setLoading(true);
      const data = await getAutomotiveInsights(topic);
      setResult(data);
      setLoading(false);
    };
    fetchInsight();
  }, [topic]);

  const topics = [
    { title: "Sự suy tàn của Detroit", prompt: "Sự suy tàn của Detroit và khái niệm Rust Belt (Vành đai Rỉ sét)" },
    { title: "Kinh tế quy mô Fordism", prompt: "Tác động của dây chuyền lắp ráp Ford đến kinh tế thế giới và tầng lớp trung lưu" },
    { title: "Sự trỗi dậy của Tesla", prompt: "Cách Tesla thay đổi cuộc chơi và sự dịch chuyển nhà máy xuống miền Nam Hoa Kỳ" },
    { title: "Tương lai Pin & EV", prompt: "Phân tích địa chính trị về chuỗi cung ứng Pin xe điện và sự cạnh tranh Mỹ-Trung" }
  ];

  return (
    <div className="py-20 px-4 max-w-7xl mx-auto animate-fadeIn">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar */}
        <aside className="lg:w-1/3">
          <div className="sticky top-24 space-y-8">
            <div>
              <h2 className="text-xs font-bold text-sky-500 uppercase tracking-widest mb-6">Chủ đề nghiên cứu</h2>
              <div className="space-y-3">
                {topics.map((item, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setTopic(item.prompt)}
                    className={`w-full text-left p-5 rounded-2xl transition-all border ${
                      topic === item.prompt 
                      ? 'bg-sky-600 border-sky-400 text-white shadow-lg' 
                      : 'bg-slate-900 border-slate-800 text-gray-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="font-bold">{item.title}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 bg-slate-900/50 rounded-2xl border border-slate-800">
               <h4 className="font-bold text-white mb-4 flex items-center">
                 <svg className="w-5 h-5 mr-2 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                 </svg>
                 Ghi chú Khoa học
               </h4>
               <p className="text-sm text-gray-500 leading-relaxed">
                 Phân tích được tạo ra dựa trên dữ liệu thực tế kết hợp với mô hình ngôn ngữ lớn Gemini, hỗ trợ tra cứu nguồn tin cậy trực tiếp từ Google Search.
               </p>
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <div className="lg:w-2/3">
          <div className="bg-slate-900/40 rounded-3xl p-8 md:p-12 border border-slate-800 shadow-2xl">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-32 space-y-4">
                <div className="w-12 h-12 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-gray-500 font-modern">ĐANG PHÂN TÍCH DỮ LIỆU...</p>
              </div>
            ) : (
              <>
                <div className="mb-10 pb-8 border-b border-slate-800">
                  <h1 className="text-3xl font-bold text-white mb-4 leading-tight">{topic}</h1>
                  <div className="flex items-center text-xs text-gray-500 uppercase tracking-widest">
                    <span className="bg-sky-500/10 text-sky-400 px-2 py-1 rounded mr-3 border border-sky-500/20">BÁO CÁO AI</span>
                    <span>Cập nhật: {new Date().toLocaleDateString('vi-VN')}</span>
                  </div>
                </div>

                <div className="prose prose-invert max-w-none">
                  <div className="text-gray-300 leading-relaxed text-lg space-y-6 font-light whitespace-pre-line">
                    {result?.text}
                  </div>
                </div>

                {result?.sources && result.sources.length > 0 && (
                  <div className="mt-16 pt-8 border-t border-slate-800">
                    <h4 className="text-sky-400 font-bold mb-4 uppercase text-xs tracking-[0.2em]">Nguồn dữ liệu tham khảo:</h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {result.sources.map((source, i) => (
                        <a 
                          key={i} 
                          href={source.uri} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center p-3 bg-slate-950 rounded-lg border border-slate-800 hover:border-sky-500 transition-colors group"
                        >
                          <svg className="w-4 h-4 mr-3 text-gray-500 group-hover:text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                          <span className="text-xs text-gray-400 group-hover:text-white truncate">{source.title}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analysis;
