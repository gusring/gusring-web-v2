import { useEffect, useRef, useState } from 'react';
import { Download, FileCheck2, Menu, PenLine, Pointer, Printer, X } from 'lucide-react';
import { Lang } from '../forms/types';
import { tr, UI } from '../i18n';

// ─────────────────────────────────────────────────────────────
// 사용 방법 — 작성 화면 위쪽 ? 버튼으로만 연다 (자동으로 띄우지 않음)
// 카드 3장: ① 번호 누르기 ② 적고 다음으로 ③ 완성하고 저장·인쇄
// 그림은 스크린샷이 아니라 실제 버튼 모양을 작게 그린 것이라 글자만 번역하면 된다.
// ─────────────────────────────────────────────────────────────

interface Props {
  lang: Lang;
  onClose: () => void;
}

/** 서식 위 노란 번호와 같은 모양 */
function Badge({ n, active }: { n: number; active?: boolean }) {
  return (
    <span
      className={`w-7 h-7 rounded-full bg-brand text-brand-950 text-[12px] font-black flex items-center justify-center border border-brand-700 ${
        active ? 'ring-4 ring-brand/40 scale-110' : ''
      }`}
    >
      {n}
    </span>
  );
}

/** 서식 종이처럼 보이는 줄 */
const Line = ({ w }: { w: string }) => <span className="block h-2 rounded-full bg-gray-200" style={{ width: w }} />;

function PictureNumbers() {
  return (
    <div className="relative w-[220px] rounded-xl bg-white border border-line shadow-sm p-4 space-y-3">
      {[1, 2, 3].map((n) => (
        <div key={n} className="flex items-center gap-2.5">
          <Badge n={n} active={n === 2} />
          <span className="flex-1 h-7 rounded-md border border-dashed border-gray-300" />
        </div>
      ))}
      <Pointer size={28} className="absolute left-9 top-[62px] text-gray-800 fill-white drop-shadow animate-bounce-soft" />
    </div>
  );
}

function PictureSheet({ lang }: { lang: Lang }) {
  return (
    <div className="w-[240px] space-y-2">
      <div className="flex items-center gap-1.5 text-[12px] font-bold text-gusring-text">
        <span className="w-8 h-8 rounded-lg bg-white border border-line flex items-center justify-center">
          <Menu size={16} />
        </span>
        {tr(UI.allFields, lang)}
      </div>
      <div className="rounded-2xl bg-white border border-line shadow-sm p-3 space-y-2.5">
        <div className="flex items-center gap-2">
          <Badge n={2} />
          <Line w="55%" />
        </div>
        <span className="block h-9 rounded-xl border-2 border-brand bg-brand-soft" />
        <span className="h-9 rounded-xl bg-brand text-brand-950 text-[13px] font-black flex items-center justify-center">
          {tr(UI.saveNext, lang)}
        </span>
      </div>
    </div>
  );
}

function PictureFinish({ lang }: { lang: Lang }) {
  const chip = 'flex-1 h-9 rounded-xl bg-white border border-line text-[12px] font-bold flex items-center justify-center gap-1';
  return (
    <div className="w-[240px] space-y-2.5">
      <span className="h-11 rounded-2xl bg-brand text-brand-950 font-black text-[13px] flex items-center justify-center gap-1.5 shadow-[0_3px_12px_rgba(254,219,2,0.45)]">
        <FileCheck2 size={16} /> {tr(UI.finish, lang)}
      </span>
      <div className="flex gap-2">
        <span className={chip}><Download size={14} /> {tr(UI.saveImage, lang)}</span>
        <span className={chip}><Printer size={14} /> {tr(UI.print, lang)}</span>
      </div>
      <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-dashed border-gray-300 text-sub">
        <PenLine size={16} className="shrink-0" />
        <Line w="60%" />
      </div>
    </div>
  );
}

export default function HelpSheet({ lang, onClose }: Props) {
  const [step, setStep] = useState(0);
  const mainButton = useRef<HTMLButtonElement>(null);

  // 열리면 「다음」 버튼으로 초점을 옮기고, Esc로 닫는다. 닫히면 초점을 ? 버튼으로 돌려준다.
  // onClose는 부모가 매번 새로 만들 수 있어 ref로 둔다 (열릴 때 한 번만 초점을 옮기도록)
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    mainButton.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close.current(); };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      opener?.focus?.({ preventScroll: true });
    };
  }, []);
  const steps = [
    { title: UI.help1Title, body: tr(UI.intro, lang), picture: <PictureNumbers /> },
    {
      title: UI.help2Title,
      body: tr(UI.help2, lang, { saveNext: tr(UI.saveNext, lang), allFields: tr(UI.allFields, lang) }),
      picture: <PictureSheet lang={lang} />,
    },
    { title: UI.help3Title, body: tr(UI.help3, lang, { finish: tr(UI.finish, lang) }), picture: <PictureFinish lang={lang} /> },
  ];
  const last = step === steps.length - 1;
  const s = steps[step];

  return (
    <div className="fixed inset-0 z-50 flex flex-col justify-end sm:items-center" role="dialog" aria-modal="true" aria-labelledby="help-title">
      <div className="absolute inset-0 bg-black/40 animate-fade-in" onClick={onClose} />
      <section className="relative w-full sm:max-w-md max-h-[100dvh] overflow-y-auto bg-white rounded-t-[28px] shadow-sheet animate-sheet-up flex flex-col">
        <header className="flex items-center justify-between px-5 pt-4">
          <span className="text-[13px] font-bold text-sub">{tr(UI.help, lang)}</span>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-line flex items-center justify-center text-sub" aria-label={tr(UI.close, lang)}>
            <X size={16} />
          </button>
        </header>

        {/* 그림 + 설명 (장마다 key를 바꿔 넘길 때 살짝 움직이게) */}
        <div key={step} className="px-6 pt-3 animate-slide-right">
          {/* 가로 화면처럼 낮은 화면에서는 그림을 줄인다 */}
          <div className="h-[min(200px,32dvh)] overflow-hidden rounded-3xl bg-gray-100 flex items-center justify-center">{s.picture}</div>
          <h2 id="help-title" className="mt-5 font-black text-[19px] text-gusring-text">
            <span className="text-brand-700 mr-1.5">{step + 1}.</span>
            {tr(s.title, lang)}
          </h2>
          {/* 4줄 높이를 늘 잡아 두어 장을 넘길 때 창 높이가 바뀌지 않게 한다 */}
          <p className="mt-2 text-[14px] leading-relaxed text-gray-700 min-h-[6.5em]">{s.body}</p>
        </div>

        {/* 몇 번째 장인지 */}
        <div className="flex justify-center gap-1.5 pt-4" aria-hidden="true">
          {steps.map((_, i) => (
            <button
              key={i}
              tabIndex={-1}
              onClick={() => setStep(i)}
              className={`h-2 rounded-full transition-all ${i === step ? 'w-5 bg-brand' : 'w-2 bg-gray-300'}`}
            />
          ))}
        </div>

        <div className="flex gap-2 px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          {!last && (
            <button onClick={onClose} className="h-12 px-4 rounded-2xl text-sub font-bold text-[14px] active:bg-line transition">
              {tr(UI.helpSkip, lang)}
            </button>
          )}
          <button
            ref={mainButton}
            onClick={() => (last ? onClose() : setStep(step + 1))}
            className="flex-1 h-12 rounded-2xl bg-brand text-brand-950 font-black text-[15px] active:scale-[0.97] transition"
          >
            {tr(last ? UI.helpStart : UI.helpNext, lang)}
          </button>
        </div>
      </section>
    </div>
  );
}
