import React from 'react';

interface CardViewProps {
  onShowQR: () => void;
}

const CardView: React.FC<CardViewProps> = ({ onShowQR }) => {
  return (
    <div className="animate-[fadeIn_0.3s_ease-out]">
      <div className="flex justify-between items-center gap-3 mb-3">
        <div className="flex-1">
          <div className="text-muted text-[13px]">学号：2</div>
          <div className="flex items-baseline gap-3 mt-1">
            <div className="text-muted text-[13px]">校园卡余额</div>
            <div className="text-xl font-bold text-[#111]">￥28.65</div>
          </div>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={onShowQR}
            className="bg-accent text-white border-none px-3 py-2 rounded-lg font-semibold cursor-pointer text-sm active:opacity-90"
          >
            获取二维码
          </button>
          <button className="bg-transparent text-accent border border-[#dbe9ff] px-3 py-2 rounded-lg font-semibold cursor-pointer text-sm active:bg-blue-50">
            充值
          </button>
        </div>
      </div>

      <div className="bg-white p-3 rounded-xl shadow-card mb-3">
        <div className="flex justify-between items-center">
          <div>
            <strong className="text-sm block">付款码</strong>
            <p className="text-muted text-[13px] m-0 mt-0.5">扫码付款更方便</p>
          </div>
          <div className="text-muted text-[13px]">有效</div>
        </div>

        <div className="flex gap-2 mt-2.5">
          {['扫码支付', '消费明细', '挂失'].map((item, idx) => (
            <div 
              key={idx}
              className="bg-gradient-to-b from-white to-[#fbfdff] p-2.5 rounded-lg flex-1 text-center text-sm cursor-pointer shadow-sm border border-gray-50 active:bg-gray-50"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-3 rounded-xl shadow-card grid grid-cols-3 gap-2 text-center">
        {['电费', '水费', '话费'].map((item, idx) => (
          <div key={idx} className="py-2 text-sm text-[#111] cursor-pointer hover:bg-gray-50 rounded-lg">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CardView;