
import React, { useState } from 'react';
import { INDUSTRIAL_SITES } from '../constants';

const IndustrialMap: React.FC = () => {
  const [selectedSite, setSelectedSite] = useState(INDUSTRIAL_SITES[0]);

  return (
    <div className="py-20 px-4 max-w-7xl mx-auto animate-fadeIn">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold font-modern mb-6 tracking-tighter uppercase">Bản đồ <span className="text-sky-500">Chiến lược</span></h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light">
          Phân tích các tọa độ địa chính trị và công nghiệp trọng điểm trong hành trình dịch chuyển của ngành ô tô Hoa Kỳ.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-10">
        {/* Sidebar: Site List */}
        <div className="lg:col-span-4 space-y-6 order-2 lg:order-1">
          <div className="bg-slate-900/50 p-6 rounded-3xl border border-slate-800 shadow-xl">
            <h3 className="text-xs font-bold text-sky-500 uppercase tracking-widest mb-6">Danh mục địa điểm</h3>
            <div className="space-y-4">
              {INDUSTRIAL_SITES.map((site, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedSite(site)}
                  className={`w-full text-left p-5 rounded-2xl transition-all border ${
                    selectedSite.name === site.name 
                      ? 'bg-sky-600 border-sky-400 text-white shadow-lg shadow-sky-600/20' 
                      : 'bg-slate-800/50 border-slate-700 text-gray-400 hover:border-slate-600'
                  }`}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-lg">{site.name}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${site.type === 'Historic' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'}`}>
                      {site.type}
                    </span>
                  </div>
                  <p className="text-xs opacity-60 leading-relaxed">{site.description}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="p-8 bg-gradient-to-br from-indigo-950/40 to-slate-900 rounded-3xl border border-indigo-500/20">
            <h4 className="font-modern font-bold text-white mb-4">Ý nghĩa địa chính trị</h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              Sự dịch chuyển từ <b>"The D" (Detroit)</b> sang <b>"Silicon Hills" (Austin)</b> không chỉ là thay đổi vị trí, mà là sự thay đổi hoàn toàn về tư duy sản xuất: Từ cơ khí thuần túy sang tích hợp phần mềm và trí tuệ nhân tạo.
            </p>
          </div>
        </div>

        {/* Visual Map Display */}
        <div className="lg:col-span-8 order-1 lg:order-2">
          <div className="relative aspect-video rounded-3xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-950 industrial-gradient p-1">
            {/* Custom Map Visual: Instead of a generic API map, we use a styled industrial map backdrop */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=2000')] bg-cover opacity-20 grayscale"></div>
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-transparent to-slate-950/50"></div>
            
            {/* Grid overlay */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:32px_32px]"></div>

            {/* Hotspots Container */}
            <div className="relative w-full h-full flex items-center justify-center p-8">
                {/* Visualizing US Regions simplified */}
                <div className="relative w-full h-full border border-sky-500/10 rounded-2xl flex items-center justify-center bg-slate-900/30 backdrop-blur-sm">
                    {/* Placeholder for US Map illustration or simple dots */}
                    <div className="absolute top-[20%] left-[65%] animate-pulse">
                        <div className={`w-6 h-6 rounded-full border-4 ${selectedSite.name.includes('Detroit') ? 'bg-sky-500 border-white scale-150' : 'bg-amber-500 border-slate-900'} shadow-lg transition-all duration-500`}></div>
                        <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] font-bold text-white whitespace-nowrap bg-slate-900 px-2 py-1 rounded">RUST BELT</span>
                    </div>
                    <div className="absolute top-[60%] left-[50%] animate-pulse delay-150">
                        <div className={`w-6 h-6 rounded-full border-4 ${selectedSite.name.includes('Austin') ? 'bg-sky-500 border-white scale-150' : 'bg-emerald-500 border-slate-900'} shadow-lg transition-all duration-500`}></div>
                        <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-bold text-white whitespace-nowrap bg-slate-900 px-2 py-1 rounded">TEXAS HUB</span>
                    </div>
                    <div className="absolute top-[35%] left-[15%] animate-pulse delay-300">
                        <div className={`w-6 h-6 rounded-full border-4 ${selectedSite.name.includes('Reno') ? 'bg-sky-500 border-white scale-150' : 'bg-emerald-500 border-slate-900'} shadow-lg transition-all duration-500`}></div>
                        <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] font-bold text-white whitespace-nowrap bg-slate-900 px-2 py-1 rounded">NEVADA HUB</span>
                    </div>
                    <div className="absolute top-[70%] left-[75%] animate-pulse delay-500">
                        <div className={`w-6 h-6 rounded-full border-4 ${selectedSite.name.includes('Spartanburg') ? 'bg-sky-500 border-white scale-150' : 'bg-emerald-500 border-slate-900'} shadow-lg transition-all duration-500`}></div>
                        <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] font-bold text-white whitespace-nowrap bg-slate-900 px-2 py-1 rounded">SUN BELT</span>
                    </div>

                    {/* Site Info Card (Interactive Map Detail) */}
                    <div className="z-10 bg-slate-900/90 backdrop-blur-xl border border-sky-500/30 p-8 rounded-3xl max-w-sm shadow-2xl transform hover:scale-105 transition-transform">
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="p-3 bg-sky-500 rounded-2xl shadow-lg">
                                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <h4 className="text-2xl font-bold text-white font-modern">{selectedSite.name}</h4>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            {selectedSite.description} Tọa độ thực tế: <b>{selectedSite.lat}N, {selectedSite.lng}W</b>. Khu vực này đóng vai trò then chốt trong chuỗi cung ứng 2024.
                        </p>
                        <div className="flex gap-4">
                             <div className="text-center p-3 bg-slate-800 rounded-xl flex-1 border border-slate-700">
                                <div className="text-sky-400 font-bold text-lg">LAT</div>
                                <div className="text-[10px] text-gray-500">{selectedSite.lat.toFixed(2)}</div>
                             </div>
                             <div className="text-center p-3 bg-slate-800 rounded-xl flex-1 border border-slate-700">
                                <div className="text-sky-400 font-bold text-lg">LNG</div>
                                <div className="text-[10px] text-gray-500">{selectedSite.lng.toFixed(2)}</div>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
          </div>
          <div className="mt-8 flex justify-center space-x-12 text-sm">
             <div className="flex items-center space-x-3">
                <div className="w-4 h-4 rounded-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]"></div>
                <span className="text-gray-500 font-bold uppercase tracking-widest text-xs">Vùng truyền thống (Historic)</span>
             </div>
             <div className="flex items-center space-x-3">
                <div className="w-4 h-4 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                <span className="text-gray-500 font-bold uppercase tracking-widest text-xs">Trung tâm xe điện (EV Hub)</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndustrialMap;
