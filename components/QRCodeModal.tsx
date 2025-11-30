import React from 'react';

interface QRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const QRCodeModal: React.FC<QRCodeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  // Simple dot pattern to mimic the CSS grid in the original file
  const dots = [
    'black', 'white', 'black', 'white', 'black', 'white', 'black', 'white', 'black', // 1
    'white', 'black', 'white', 'black', 'white', 'black', 'white', 'black', 'white', // 2
    'black', 'white', 'black', 'white', 'black', 'white', 'black', 'white', 'black', // 3
    'white', 'black', 'white', 'black', 'white', 'black', 'white', 'black', 'white', // 4
    'black', 'white', 'black', 'white', 'black', 'white', 'black', 'white', 'black', // 5
    'white', 'black', 'white', 'black', 'white', 'black', 'white', 'black', 'white', // 6
    'black', 'white', 'black', 'white', 'black', 'white', 'black', 'white', 'black', // 7
    'white', 'black', 'white', 'black', 'white', 'black', 'white', 'black', 'white', // 8
    'black', 'white', 'black', 'white', 'black', 'white', 'black', 'white', 'black', // 9
  ];

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/35 backdrop-blur-[1px]" 
        onClick={onClose}
      />
      
      {/* Content */}
      <div className="relative bg-white rounded-xl p-[18px] w-[320px] max-w-[90%] shadow-modal text-center animate-[fadeIn_0.2s_ease-out]">
        <button 
          onClick={onClose}
          className="absolute right-2.5 top-1.5 border-none bg-transparent text-xl cursor-pointer text-gray-400 hover:text-gray-600"
        >
          &times;
        </button>
        
        <div className="font-bold text-base mb-3 text-[#111]">支付二维码（示例）</div>
        
        <div className="my-3 flex justify-center">
          <div className="grid grid-cols-[repeat(9,18px)] gap-1">
            {dots.map((color, index) => (
              <div 
                key={index} 
                className={`w-[18px] h-[18px] rounded-[3px] ${
                  color === 'black' ? 'bg-[#111]' : 'bg-white border border-[#eee]'
                }`} 
              />
            ))}
          </div>
        </div>
        
        <div className="text-xs text-muted mt-2">
          提示：这是示例二维码，真实环境需调用后端生成。
        </div>
      </div>
    </div>
  );
};

export default QRCodeModal;