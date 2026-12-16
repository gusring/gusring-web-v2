import { BarChart3, Clock, FileText, KeyRound, LogOut, MessageSquare, Users } from 'lucide-react';
import type { ReactNode } from 'react';
import { Me } from './api';

// ─────────────────────────────────────────────────────────────
// 왼쪽 메뉴 — 통계 화면(/admin/, gusring-server public/admin)의 메뉴와 모양·순서를 맞춘다.
// 서식 관리만 이 앱 안이고 나머지는 /admin/의 각 화면(#/stats 등)으로 간다.
// compact: 편집기처럼 넓은 화면이 필요할 때 아이콘만 보인다.
// ─────────────────────────────────────────────────────────────

type Item = { href: string; label: string; icon: ReactNode; current?: boolean };

export default function AdminSidebar({ me, compact, onLogout }: { me: Me; compact: boolean; onLogout: () => void }) {
  const items: Item[] = [
    { href: '/admin/#/stats', label: '통계', icon: <BarChart3 size={18} /> },
    { href: '/admin/#/feedback', label: '의견', icon: <MessageSquare size={18} /> },
    { href: '#/', label: '서식 관리', icon: <FileText size={18} />, current: true },
    ...(me.role === 'manager' ? [{ href: '/admin/#/users', label: '계정 관리', icon: <Users size={18} /> }] : []),
    { href: '/admin/#/audit', label: '관리 기록', icon: <Clock size={18} /> },
  ];
  const row = `flex items-center gap-2.5 rounded-lg text-[14px] ${compact ? 'justify-center h-10 w-10' : 'px-2.5 py-2'}`;
  const idle = 'text-sub hover:bg-gray-50 hover:text-gray-900';

  return (
    <nav aria-label="관리 메뉴" className={`shrink-0 h-full bg-white border-r border-gray-200 flex flex-col gap-4 py-4 ${compact ? 'w-16 items-center px-3' : 'w-[220px] px-3'}`}>
      <a href="/admin/#/stats" className={`font-extrabold text-[16px] ${compact ? '' : 'px-2.5 py-1'}`} title="구스링 관리자">
        {compact ? '구' : '구스링 관리자'}
      </a>
      <ul className="flex flex-col gap-0.5">
        {items.map((it) => (
          <li key={it.label}>
            <a
              href={it.href}
              title={compact ? it.label : undefined}
              aria-current={it.current ? 'page' : undefined}
              className={`${row} ${it.current ? 'bg-[#fff4cc] text-gray-900 font-bold' : `${idle} font-medium`}`}
            >
              {it.icon}
              {!compact && it.label}
            </a>
          </li>
        ))}
      </ul>
      <div className={`mt-auto pt-3 border-t border-gray-200 flex flex-col gap-0.5 ${compact ? 'items-center' : ''}`}>
        {!compact && (
          <p className="px-2.5 mb-1.5 text-[12px] text-sub break-all">
            {me.username} · {me.role === 'manager' ? '계정 관리자' : '일반 관리자'}
          </p>
        )}
        <a href="/admin/#/password" title={compact ? '비밀번호 바꾸기' : undefined} className={`${row} ${idle}`}>
          {compact ? <KeyRound size={18} /> : '비밀번호 바꾸기'}
        </a>
        <button onClick={onLogout} title={compact ? '로그아웃' : undefined} className={`${row} ${idle} text-left`}>
          {compact ? <LogOut size={18} /> : '로그아웃'}
        </button>
      </div>
    </nav>
  );
}
