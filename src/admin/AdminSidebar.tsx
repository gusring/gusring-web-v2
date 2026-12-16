import { BarChart3, Clock, FileText, KeyRound, LogOut, MessageSquare, Users } from 'lucide-react';
import type { ReactNode } from 'react';
import { Me } from './api';

// ─────────────────────────────────────────────────────────────
// 왼쪽 메뉴 — 통계 화면(/admin/, gusring-server public/admin)의 메뉴와 모양·순서를 맞춘다.
// 서식 관리만 이 앱 안이고 나머지는 /admin/의 각 화면(#/stats 등)으로 간다.
// compact: 편집기처럼 넓은 화면이 필요할 때 아이콘만 보인다.
// 좁은 화면(768px 미만)에서는 통계 화면처럼 위쪽 가로줄 메뉴가 된다.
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
  // 좁은 화면에서는 늘 글자로, 넓은 화면에서만 compact(아이콘만)를 따른다
  const row = `flex items-center gap-2.5 rounded-lg text-[14px] whitespace-nowrap px-2.5 py-1.5 ${compact ? 'md:justify-center md:h-10 md:w-10 md:p-0' : 'md:py-2'}`;
  const label = (text: string) => <span className={compact ? 'md:hidden' : ''}>{text}</span>;
  const icon = (node: ReactNode) => <span className="hidden md:inline-flex">{node}</span>;
  const idle = 'text-sub hover:bg-gray-50 hover:text-gray-900';

  return (
    <nav
      aria-label="관리 메뉴"
      className={`shrink-0 bg-white border-gray-200 flex flex-wrap items-center gap-2 px-3 py-2.5 border-b
        md:flex-col md:flex-nowrap md:items-stretch md:gap-4 md:py-4 md:h-full md:border-b-0 md:border-r
        ${compact ? 'md:w-16 md:items-center' : 'md:w-[220px]'}`}
    >
      <a href="/admin/#/stats" className={`font-extrabold text-[16px] px-1 py-1 ${compact ? '' : 'md:px-2.5'}`} title="구스링 관리자">
        {compact ? <><span className="md:hidden">구스링 관리자</span><span className="hidden md:inline">구</span></> : '구스링 관리자'}
      </a>
      <ul className="order-3 w-full flex gap-0.5 overflow-x-auto md:order-none md:w-auto md:flex-col md:overflow-visible">
        {items.map((it) => (
          <li key={it.label}>
            <a
              href={it.href}
              title={compact ? it.label : undefined}
              aria-current={it.current ? 'page' : undefined}
              className={`${row} ${it.current ? 'bg-[#fff4cc] text-gray-900 font-bold' : `${idle} font-medium`}`}
            >
              {icon(it.icon)}
              {label(it.label)}
            </a>
          </li>
        ))}
      </ul>
      <div className={`ml-auto flex items-center gap-0.5 md:ml-0 md:mt-auto md:pt-3 md:border-t md:border-gray-200 md:flex-col md:items-stretch ${compact ? 'md:items-center' : ''}`}>
        {!compact && (
          <p className="hidden md:block px-2.5 mb-1.5 text-[12px] text-sub break-all">
            {me.username} · {me.role === 'manager' ? '계정 관리자' : '일반 관리자'}
          </p>
        )}
        <a href="/admin/#/password" title={compact ? '비밀번호 바꾸기' : undefined} className={`${row} ${idle}`}>
          {compact ? <><span className="md:hidden">비밀번호 바꾸기</span><span className="hidden md:inline-flex"><KeyRound size={18} /></span></> : '비밀번호 바꾸기'}
        </a>
        <button onClick={onLogout} title={compact ? '로그아웃' : undefined} className={`${row} ${idle} text-left`}>
          {compact ? <><span className="md:hidden">로그아웃</span><span className="hidden md:inline-flex"><LogOut size={18} /></span></> : '로그아웃'}
        </button>
      </div>
    </nav>
  );
}
