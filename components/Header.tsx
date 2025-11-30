import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="h-14 bg-gradient-to-r from-white to-[#fbfdff] flex items-center justify-between px-4 border-b border-[#eef2f6] sticky top-0 z-10">
      <div className="font-bold text-[#111827]">农宝小助手</div>
      <div className="text-muted text-[13px]">v2.1.2+212</div>
    </header>
  );
};

export default Header;