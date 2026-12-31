'use client';

import { useState } from 'react';
import { Braces } from 'lucide-react';

export function HeroCodeCard() {
  const [tab, setTab] = useState<'profile' | 'stack'>('profile');

  return (
    <div className="code-window">
      <div className="window-top">
        <div className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="window-tabs" role="tablist" aria-label="Developer preview tabs">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'profile'}
            className="window-tab"
            onClick={() => setTab('profile')}
          >
            developer.ts
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'stack'}
            className="window-tab"
            onClick={() => setTab('stack')}
          >
            stack.json
          </button>
        </div>
        <Braces size={14} aria-hidden="true" />
      </div>

      {tab === 'profile' ? (
        <div className="code-body" role="tabpanel">
          <div className="code-line">
            <span className="line-number">01</span>
            <code>
              <em>const</em> developer <span>=</span> {'{'}
            </code>
          </div>
          <div className="code-line">
            <span className="line-number">02</span>
            <code>
              &nbsp;&nbsp;<span className="code-key">name</span>: <b>&apos;Poe Poe&apos;</b>,
            </code>
          </div>
          <div className="code-line">
            <span className="line-number">03</span>
            <code>
              &nbsp;&nbsp;<span className="code-key">role</span>: <b>&apos;Full-Stack Developer&apos;</b>,
            </code>
          </div>
          <div className="code-line">
            <span className="line-number">04</span>
            <code>
              &nbsp;&nbsp;<span className="code-key">focus</span>: {'['}
            </code>
          </div>
          <div className="code-line">
            <span className="line-number">05</span>
            <code>
              &nbsp;&nbsp;&nbsp;&nbsp;<b>&apos;Thoughtful interfaces&apos;</b>,
            </code>
          </div>
          <div className="code-line">
            <span className="line-number">06</span>
            <code>
              &nbsp;&nbsp;&nbsp;&nbsp;<b>&apos;Reliable systems&apos;</b>,
            </code>
          </div>
          <div className="code-line">
            <span className="line-number">07</span>
            <code>
              &nbsp;&nbsp;&nbsp;&nbsp;<b>&apos;Real-world solutions&apos;</b>
            </code>
          </div>
          <div className="code-line">
            <span className="line-number">08</span>
            <code>&nbsp;&nbsp;{']'},</code>
          </div>
          <div className="code-line">
            <span className="line-number">09</span>
            <code>
              &nbsp;&nbsp;<span className="code-key">mindset</span>: <b>&apos;Always learning&apos;</b>
            </code>
          </div>
          <div className="code-line">
            <span className="line-number">10</span>
            <code>
              {'};'}
              <span className="code-cursor" aria-hidden="true" />
            </code>
          </div>
          <div className="code-comment">{'// Turning complex problems into simple experiences.'}</div>
        </div>
      ) : (
        <div className="code-body" role="tabpanel">
          <div className="code-line">
            <span className="line-number">01</span>
            <code>{'{'}</code>
          </div>
          <div className="code-line">
            <span className="line-number">02</span>
            <code>
              &nbsp;&nbsp;<span className="code-key">&quot;frontend&quot;</span>: [<b>&quot;React&quot;</b>, <b>&quot;Next.js&quot;</b>, <b>&quot;Tailwind&quot;</b>],
            </code>
          </div>
          <div className="code-line">
            <span className="line-number">03</span>
            <code>
              &nbsp;&nbsp;<span className="code-key">&quot;backend&quot;</span>: [<b>&quot;Laravel&quot;</b>, <b>&quot;Node.js&quot;</b>, <b>&quot;Express&quot;</b>],
            </code>
          </div>
          <div className="code-line">
            <span className="line-number">04</span>
            <code>
              &nbsp;&nbsp;<span className="code-key">&quot;databases&quot;</span>: [<b>&quot;PostgreSQL&quot;</b>, <b>&quot;MySQL&quot;</b>, <b>&quot;MongoDB&quot;</b>],
            </code>
          </div>
          <div className="code-line">
            <span className="line-number">05</span>
            <code>
              &nbsp;&nbsp;<span className="code-key">&quot;apis&quot;</span>: [<b>&quot;REST&quot;</b>, <b>&quot;GraphQL&quot;</b>],
            </code>
          </div>
          <div className="code-line">
            <span className="line-number">06</span>
            <code>
              &nbsp;&nbsp;<span className="code-key">&quot;devops&quot;</span>: [<b>&quot;Docker&quot;</b>, <b>&quot;Cloudflare&quot;</b>, <b>&quot;Git&quot;</b>]
            </code>
          </div>
          <div className="code-line">
            <span className="line-number">07</span>
            <code>
              {'}'}
              <span className="code-cursor" aria-hidden="true" />
            </code>
          </div>
          <div className="code-comment">{'// End-to-end delivery from UI to production.'}</div>
        </div>
      )}

      <div className="window-footer">
        <span>
          <i aria-hidden="true" /> Built with purpose
        </span>
        <span>
          {tab === 'profile' ? 'TypeScript' : 'JSON'} <Braces size={12} aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}
