import React from 'react';

const SettingsView: React.FC = () => {
  const settings = [
    { label: '外观设置', value: '默认' },
    { label: '课表设置', value: '已同步' },
    { label: '账号设置', value: '学号：2' },
    { label: '公告', value: '查看' },
    { label: '管理员面板', value: '仅管理员可见' },
  ];

  return (
    <div className="flex flex-col gap-2 animate-[fadeIn_0.3s_ease-out]">
      {settings.map((item, idx) => (
        <div 
          key={idx}
          className="bg-white p-3 rounded-[10px] flex justify-between items-center shadow-card cursor-pointer active:bg-gray-50"
        >
          <div className="text-sm font-medium text-[#111]">{item.label}</div>
          <div className="text-muted text-[13px]">{item.value}</div>
        </div>
      ))}
    </div>
  );
};

export default SettingsView;