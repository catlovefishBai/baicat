import React from 'react';

const HomeView: React.FC = () => {
  return (
    <div className="animate-[fadeIn_0.3s_ease-out]">
      <div className="mb-3">
        <h2 className="text-xl font-bold m-0 mb-1.5 text-[#111827]">欢迎使用农宝小助手</h2>
        <p className="m-0 text-muted text-[13px]">校园服务 · 学习 · 消费</p>
      </div>

      <div className="bg-white p-3 rounded-xl shadow-card mb-3">
        <div className="flex justify-between items-center">
          <div>
            <strong className="text-sm">公告</strong>
            <p className="m-0 mt-1.5 text-muted text-[13px]">
              2025-11-17 重要：第二课堂功能暂不可用
            </p>
          </div>
          <button className="bg-accent text-white border-none py-[6px] px-[10px] rounded-lg font-semibold text-[13px] cursor-pointer active:opacity-90">
            更多
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2.5 mb-3">
        {[
          { icon: '📚', title: '第二课堂' },
          { icon: '🧾', title: '成绩查询' },
          { icon: '📝', title: '考试安排' },
          { icon: '🏫', title: '校务' },
        ].map((feature, idx) => (
          <div 
            key={idx}
            className="bg-gradient-to-b from-white to-[#fbfdff] rounded-[10px] p-3 text-center shadow-[0_4px_10px_rgba(20,30,50,0.08)]"
          >
            <div className="text-xl">{feature.icon}</div>
            <div className="mt-2 text-[13px] text-muted">{feature.title}</div>
          </div>
        ))}
      </div>

      <div className="bg-white p-3 rounded-xl shadow-card mb-3">
        <div className="font-bold text-sm mb-3">常用服务</div>
        <div className="flex gap-2">
          {['校园卡', '图书馆', '教务', '宿舍'].map((link, idx) => (
            <div 
              key={idx}
              className="bg-gradient-to-b from-white to-[#fcfcff] p-2.5 rounded-[10px] flex-1 text-center text-sm shadow-card cursor-pointer active:scale-95 transition-transform"
            >
              {link}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeView;