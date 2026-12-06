import React, { useState, useEffect } from 'react';
import { Play, Terminal as TerminalIcon, Copy, Check, RotateCcw } from 'lucide-react';
import { CLogo } from './BrandLogos';

interface CodeSnippet {
  filename: string;
  label: string;
  code: string[];
  output: string[];
}

const SNIPPETS: CodeSnippet[] = [
  {
    filename: 'om_profile.c',
    label: 'Profile.c',
    code: [
      '#include <stdio.h>',
      '',
      'typedef struct {',
      '    char name[32];',
      '    char branch[32];',
      '    char campus[32];',
      '    int praveshika_exams;',
      '} Engineer;',
      '',
      'int main(void) {',
      '    Engineer om = {"Om Nitin Ghorapade", "B.Tech CSBS", "TKIET Warananagar", 3};',
      '    printf("Builder: %s | %s\\n", om.name, om.branch);',
      '    printf("Classical Discipline: %d Praveshika Exams\\n", om.praveshika_exams);',
      '    return 0;',
      '}',
    ],
    output: [
      '$ gcc om_profile.c -o om_profile && ./om_profile',
      'Builder: Om Nitin Ghorapade | B.Tech CSBS',
      'Classical Discipline: 3 Praveshika Exams',
      '[Process exited with status 0 in 0.012s]',
    ],
  },
  {
    filename: 'codebyte_club.c',
    label: 'CodeByte.c',
    code: [
      '#include <stdio.h>',
      '',
      'void init_member(const char *role, const char *stack) {',
      '    printf("[CodeByte TKIET] Role  : %s\\n", role);',
      '    printf("[CodeByte TKIET] Tools : %s\\n", stack);',
      '}',
      '',
      'int main(void) {',
      '    init_member("Technical Member", "C, VS Code, Code::Blocks, GitHub");',
      '    printf("[AI Workflow] Gemini + Claude + Antigravity + AI Studio\\n");',
      '    return 0;',
      '}',
    ],
    output: [
      '$ gcc codebyte_club.c -o codebyte && ./codebyte',
      '[CodeByte TKIET] Role  : Technical Member',
      '[CodeByte TKIET] Tools : C, VS Code, Code::Blocks, GitHub',
      '[AI Workflow] Gemini + Claude + Antigravity + AI Studio',
      '[Process exited with status 0 in 0.009s]',
    ],
  },
  {
    filename: 'iedc_milestones.c',
    label: 'IEDC.c',
    code: [
      '#include <stdio.h>',
      '',
      'int main(void) {',
      '    const char *events[] = {',
      '        "Illuminate by IIT Bombay (IEDC TKIET)",',
      '        "Diwali Challenge 2026 (IEDC TKIET)"',
      '    };',
      '    for (int i = 0; i < 2; i++) {',
      '        printf("Verified Certificate #%d: %s\\n", i + 1, events[i]);',
      '    }',
      '    return 0;',
      '}',
    ],
    output: [
      '$ gcc iedc_milestones.c -o iedc && ./iedc',
      'Verified Certificate #1: Illuminate by IIT Bombay (IEDC TKIET)',
      'Verified Certificate #2: Diwali Challenge 2026 (IEDC TKIET)',
      '[Process exited with status 0 in 0.008s]',
    ],
  },
];

export const InteractiveCodeTerminal: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [visibleLines, setVisibleLines] = useState<number>(SNIPPETS[0].output.length);
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);

  const snippet = SNIPPETS[activeIdx];

  const runCode = (targetIdx = activeIdx) => {
    setIsRunning(true);
    setVisibleLines(0);
    const total = SNIPPETS[targetIdx].output.length;
    let step = 0;
    const timer = window.setInterval(() => {
      step += 1;
      setVisibleLines(step);
      if (step >= total) {
        window.clearInterval(timer);
        setIsRunning(false);
      }
    }, 180);
  };

  useEffect(() => {
    setVisibleLines(snippet.output.length);
    setIsRunning(false);
  }, [activeIdx, snippet.output.length]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet.code.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#1F2737] bg-[#0D1119] shadow-2xl">
      {/* Window Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1F2737] bg-[#111622] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/80" />
          <div className="ml-2 flex items-center gap-1.5 font-mono text-[11px] text-[#94A3B8]">
            <CLogo className="h-3.5 w-3.5" />
            <span>{snippet.filename}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-md border border-[#1F2737] bg-[#090B10] px-2.5 py-1 font-mono text-[11px] text-[#94A3B8] transition-colors hover:border-[#334155] hover:text-white"
            aria-label="Copy C code"
          >
            {copied ? <Check className="h-3 w-3 text-[#10B981]" /> : <Copy className="h-3 w-3" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            type="button"
            onClick={() => runCode(activeIdx)}
            disabled={isRunning}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#10B981] px-3 py-1 font-mono text-[11px] font-semibold text-[#04140E] transition-all hover:bg-[#34D399] disabled:opacity-60"
          >
            {isRunning ? (
              <RotateCcw className="h-3 w-3 animate-spin" />
            ) : (
              <Play className="h-3 w-3 fill-current" />
            )}
            <span>{isRunning ? 'Running...' : 'Run gcc'}</span>
          </button>
        </div>
      </div>

      {/* File Tabs */}
      <div className="flex border-b border-[#1F2737] bg-[#0B0E15] px-2 pt-1.5">
        {SNIPPETS.map((item, idx) => (
          <button
            key={item.filename}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className={`rounded-t-lg px-3.5 py-1.5 font-mono text-xs transition-colors ${
              idx === activeIdx
                ? 'border-t-2 border-[#10B981] bg-[#0D1119] font-semibold text-[#F3F4F6]'
                : 'text-[#64748B] hover:text-[#CBD5E1]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Code Editor View */}
      <div className="max-h-[255px] overflow-x-auto p-4 font-mono text-xs leading-relaxed">
        {snippet.code.map((line, idx) => (
          <div key={idx} className="flex gap-4">
            <span className="w-5 shrink-0 select-none text-right text-[#475569]">
              {idx + 1}
            </span>
            <pre className="whitespace-pre text-[#E2E8F0]">
              {line.startsWith('#include') ? (
                <span className="text-[#F59E0B]">{line}</span>
              ) : line.includes('printf') ? (
                <span className="text-[#38BDF8]">{line}</span>
              ) : line.includes('return 0') ? (
                <span className="text-[#10B981]">{line}</span>
              ) : (
                line
              )}
            </pre>
          </div>
        ))}
      </div>

      {/* Terminal Output */}
      <div className="border-t border-[#1F2737] bg-[#07090D] px-4 py-3 font-mono text-[11px] leading-relaxed">
        <div className="mb-1.5 flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#64748B]">
          <TerminalIcon className="h-3 w-3 text-[#10B981]" />
          <span>stdout &mdash; MinGW / GCC</span>
        </div>
        <div className="min-h-[72px] space-y-1">
          {snippet.output.slice(0, visibleLines).map((outLine, i) => (
            <p
              key={i}
              className={
                outLine.startsWith('$')
                  ? 'text-[#94A3B8]'
                  : outLine.startsWith('[Process')
                  ? 'text-[#64748B]'
                  : 'text-[#10B981]'
              }
            >
              {outLine}
            </p>
          ))}
          {isRunning && (
            <span className="inline-block h-3.5 w-1.5 animate-pulse bg-[#10B981]" />
          )}
        </div>
      </div>
    </div>
  );
};
