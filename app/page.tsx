'use client'

import { useState } from 'react'
import {
  Activity,
  Bot,
  ChevronDown,
  ChevronRight,
  Code2,
  Command,
  FileCode2,
  Folder,
  FolderOpen,
  GitBranch,
  Menu,
  MoreHorizontal,
  Play,
  Search,
  Send,
  Settings2,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react'

const files = [
  { name: 'src', type: 'folder', open: true },
  { name: 'app.tsx', type: 'file', depth: 1, active: true },
  { name: 'components', type: 'folder', depth: 1, open: true },
  { name: 'AgentPanel.tsx', type: 'file', depth: 2 },
  { name: 'Editor.tsx', type: 'file', depth: 2 },
  { name: 'globals.css', type: 'file', depth: 1 },
  { name: 'package.json', type: 'file' },
  { name: 'README.md', type: 'file' },
]

const code = [
  ['1', 'import { useState } from "react"'],
  ['2', 'import { AgentPanel } from "./components/AgentPanel"'],
  ['3', ''],
  ['4', 'export default function App() {'],
  ['5', '  const [isReady, setIsReady] = useState(false)'],
  ['6', ''],
  ['7', '  return ('],
  ['8', '    <main className="app-shell">'],
  ['9', '      <header className="app-header">'],
  ['10', '        <div className="brand">'],
  ['11', '          <Sparkles size={16} />'],
  ['12', '          <span>Forge</span>'],
  ['13', '        </div>'],
  ['14', '        <AgentPanel ready={isReady} />'],
  ['15', '      </header>'],
  ['16', '    </main>'],
  ['17', '  )'],
  ['18', '}'],
]

function IconButton({ label, children, onClick }: { label: string; children: React.ReactNode; onClick?: () => void }) {
  return <button aria-label={label} className="icon-button" onClick={onClick}>{children}</button>
}

export default function Page() {
  const [sidebar, setSidebar] = useState(true)
  const [agentOpen, setAgentOpen] = useState(false)
  const [terminal, setTerminal] = useState(true)
  const [settings, setSettings] = useState(false)
  const [prompt, setPrompt] = useState('')
  const [sent, setSent] = useState(false)

  return (
    <main className="forge-app">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="glass-nav">
        <div className="nav-brand"><span className="brand-orb"><Sparkles /></span><span>forge</span><small>workspace</small></div>
        <div className="nav-project"><span className="live-dot" /> acme / storefront <ChevronDown /></div>
        <div className="nav-actions"><span className="branch-pill"><GitBranch /> main</span><button className="agent-mobile-button" onClick={() => setAgentOpen(true)}><Bot /> Agent</button><button className="run-button"><Play data-icon="inline-start" /> Run</button><IconButton label="Open settings" onClick={() => setSettings(true)}><Settings2 /></IconButton><div className="avatar">JD</div></div>
      </header>

      <div className="glass-layout">
        {sidebar && <aside className="glass-card explorer-card">
          <div className="card-kicker"><span>FILES</span><div><IconButton label="Search files"><Search /></IconButton><IconButton label="More file actions"><MoreHorizontal /></IconButton></div></div>
          <div className="tree-root"><ChevronDown /><FolderOpen /><span>STOREFRONT</span><span className="tree-count">8</span></div>
          <div className="file-list">{files.map((file) => <div key={`${file.depth}-${file.name}`} className={`file-row ${file.active ? 'active' : ''}`} style={{ paddingLeft: `${12 + (file.depth || 0) * 16}px` }}>{file.type === 'folder' ? (file.open ? <ChevronDown /> : <ChevronRight />) : <span className="file-dot" />}{file.type === 'folder' ? (file.open ? <FolderOpen /> : <Folder />) : <FileCode2 />}<span>{file.name}</span></div>)}</div>
          <div className="card-footer"><span className="live-dot" /> GitHub connected <span className="footer-time">2m ago</span></div>
        </aside>}

        <section className="glass-card editor-card">
          <div className="editor-toolbar"><div className="editor-tab"><FileCode2 /> app.tsx <X /></div><div className="editor-toolbar-actions"><span>Ln 14, Col 9</span><IconButton label="Toggle file explorer" onClick={() => setSidebar(!sidebar)}><Menu /></IconButton></div></div>
          <div className="breadcrumbs"><span>src</span><ChevronRight /><strong>app.tsx</strong><span className="unsaved">●</span></div>
          <div className="code-editor"><div className="code-lines">{code.map(([line, text]) => <div className={`code-line ${line === '14' ? 'highlight' : ''}`} key={line}><span className="line-number">{line}</span><span className="line-text">{text || ' '}</span></div>)}</div><div className="minimap" /></div>
          {terminal ? <div className="terminal-panel"><div className="terminal-header"><div className="terminal-tabs"><span className="selected"><Terminal /> Console</span><span>Problems <b>0</b></span><span>Output</span></div><IconButton label="Close terminal" onClick={() => setTerminal(false)}><X /></IconButton></div><div className="terminal-content"><div><span className="prompt-symbol">$</span> pnpm dev</div><div className="terminal-muted">Next.js 15.4.1 · Local: http://localhost:3000</div><div className="terminal-success">✓ Ready in 1.2s</div><div className="terminal-muted">Watching for file changes...</div></div></div> : <button className="terminal-reopen" onClick={() => setTerminal(true)}><Terminal /> Show console</button>}
        </section>

        {agentOpen && <button className="agent-backdrop" aria-label="Close agent" onClick={() => setAgentOpen(false)} />}
        <aside className={`glass-card agent-card ${agentOpen ? 'mobile-agent-open' : ''}`}>
          <div className="agent-header"><div className="agent-title"><span className="agent-icon"><Bot /></span><div><strong>Forge Agent</strong><span>Online · Groq / fallback</span></div></div><div className="agent-header-actions"><IconButton label="Close agent" onClick={() => setAgentOpen(false)}><X /></IconButton><IconButton label="Agent actions"><MoreHorizontal /></IconButton></div></div>
          <div className="conversation">{!sent ? <><div className="agent-message"><span className="mini-icon"><Sparkles /></span><div><strong>What are we making?</strong><p>I can inspect files, edit code, run commands, and prepare a commit for review.</p></div></div><div className="suggestions"><button onClick={() => setPrompt('Add dark mode to the settings page')}>Add dark mode to settings <span>↗</span></button><button onClick={() => setPrompt('Fix the failing checkout test')}>Fix the failing checkout test <span>↗</span></button></div></> : <><div className="user-message">{prompt || 'Inspect the project and suggest a next step'}</div><div className="agent-message"><span className="mini-icon"><Sparkles /></span><div><strong>On it.</strong><p>I&apos;ll inspect the current project structure and report back with a focused plan.</p><div className="tool-pill"><Activity /> Inspecting repository <span>Done</span></div></div></div></>}</div>
          <div className="composer"><textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing && e.keyCode !== 229) { e.preventDefault(); setSent(true) } }} placeholder="Ask Forge anything..." rows={2} /><div className="composer-footer"><span className="model-chip"><span className="model-dot" /> Groq <ChevronDown /></span><span className="composer-hint"><Command /> Enter</span><button className="send-button" aria-label="Send prompt" onClick={() => setSent(true)}><Send /></button></div></div>
        </aside>
      </div>

      <footer className="glass-status"><span><GitBranch /> main</span><span>0 errors</span><span className="status-ready">Ready</span><button onClick={() => setSettings(true)}><Settings2 /> Model settings</button></footer>

      {settings && <div className="settings-backdrop" onClick={() => setSettings(false)}><section className="settings-modal" onClick={(e) => e.stopPropagation()}><div className="modal-header"><div><span className="eyebrow">WORKSPACE SETTINGS</span><h2>Model providers</h2><p>Keys are encrypted and stored server-side.</p></div><IconButton label="Close settings" onClick={() => setSettings(false)}><X /></IconButton></div><div className="provider-list">{['Groq', 'Mistral', 'SambaNova', 'Cerebras', 'Cohere', 'Google Gemini'].map((name, index) => <div className="provider-row" key={name}><span className="provider-logo">{name[0]}</span><div className="provider-info"><strong>{name}</strong><span>{index === 0 ? 'llama-3.3-70b' : 'API key not configured'}</span></div><span className={index === 0 ? 'ready-badge' : 'fallback-badge'}>{index === 0 ? 'Ready' : 'Fallback'}</span><button className="key-button">{index === 0 ? '••••••••' : 'Add key'}</button></div>)}</div><div className="fallback-note"><span className="live-dot" /><div><strong>Automatic fallback is on</strong><span>If a provider reaches its limit, Forge silently tries the next available model.</span></div><span className="toggle on"><span /></span></div><button className="connect-github"><GitBranch /> Connect another GitHub account</button></section></div>}
    </main>
  )
}
