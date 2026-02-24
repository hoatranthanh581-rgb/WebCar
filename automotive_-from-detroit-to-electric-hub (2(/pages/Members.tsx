
import React from 'react';
import { MEMBERS } from '../constants';

const Members: React.FC = () => {
  return (
    <div className="py-24 px-4 max-w-7xl mx-auto animate-fadeIn">
      <div className="text-center mb-24">
        <h1 className="text-5xl font-bold font-modern mb-6 tracking-tighter uppercase">Đội ngũ <span className="text-sky-500">Phát triển</span></h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg font-light leading-relaxed">
          Sự kết hợp giữa tư duy phân tích khoa học, thiết kế kỹ thuật và nghiên cứu chiều sâu về lịch sử công nghiệp ô tô.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        {MEMBERS.map((member, idx) => (
          <div key={idx} className="group relative">
            {/* Hover card effect */}
            <div className="absolute -inset-2 bg-gradient-to-r from-sky-600/0 to-indigo-600/0 group-hover:from-sky-600/10 group-hover:to-indigo-600/10 rounded-[2rem] transition-all duration-500 blur-xl"></div>
            
            <div className="relative p-2 bg-slate-900 border border-slate-800 rounded-[2rem] overflow-hidden shadow-2xl transform transition-transform duration-500 group-hover:-translate-y-4">
              <div className="relative mb-8 overflow-hidden rounded-[1.8rem] aspect-square bg-slate-950 flex items-center justify-center">
                <img 
                  src={member.image} 
                  alt={member.role} 
                  className="w-full h-full object-cover opacity-40 grayscale group-hover:opacity-60 transition-all duration-700"
                />
                
                {/* Overlay Icon based on index/role to make it more professional without human faces */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-24 h-24 bg-sky-500/20 rounded-full border border-sky-500/50 flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
                    {idx === 0 ? (
                      <svg className="w-12 h-12 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    ) : idx === 1 ? (
                      <svg className="w-12 h-12 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                      </svg>
                    ) : (
                      <svg className="w-12 h-12 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                  </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="text-sky-400 font-modern font-bold text-xs tracking-[0.3em] uppercase mb-2">{member.role}</div>
                </div>
              </div>
              
              <div className="px-6 pb-10">
                <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-sky-400 transition-colors leading-tight">{member.name}</h3>
                <p className="text-gray-400 text-sm leading-relaxed font-light italic opacity-80 group-hover:opacity-100 transition-opacity">
                  "{member.description}"
                </p>
                <div className="mt-8 pt-6 border-t border-slate-800/50 flex space-x-4">
                  <div className="px-3 py-1 bg-slate-800 rounded-lg text-xs font-bold text-gray-500 uppercase tracking-widest">Team Member</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Philosophy Section */}
      <div className="mt-40 relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-sky-500 to-indigo-500 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
        <div className="relative p-12 md:p-20 bg-slate-900 border border-slate-800 rounded-3xl text-center max-w-5xl mx-auto overflow-hidden shadow-2xl">
           <div className="absolute top-0 left-0 w-24 h-24 border-t-4 border-l-4 border-sky-500 opacity-20 rounded-tl-3xl"></div>
           <div className="absolute bottom-0 right-0 w-24 h-24 border-b-4 border-r-4 border-sky-500 opacity-20 rounded-br-3xl"></div>
           
           <h2 className="text-3xl font-bold mb-10 font-modern uppercase tracking-widest text-white">Triết lý dự án</h2>
           <p className="text-gray-400 text-xl leading-relaxed font-light italic max-w-3xl mx-auto">
             "Dự án này là kết quả của sự cộng tác khoa học nghiêm túc, tập trung vào việc hệ thống hóa tri thức về sự dịch chuyển vĩ đại của ngành công nghiệp nền tảng nhân loại."
           </p>
           <div className="mt-12 flex justify-center space-x-2">
             <div className="w-2 h-2 rounded-full bg-sky-500"></div>
             <div className="w-8 h-2 rounded-full bg-sky-500/20"></div>
             <div className="w-2 h-2 rounded-full bg-sky-500/20"></div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Members;
