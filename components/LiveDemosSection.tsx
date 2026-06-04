"use client";

import React, { useState } from 'react';
import { FadeIn } from './FadeIn';
import { ExternalLink, ChevronRight, ChevronDown, Folder, FolderOpen, FileText, File } from 'lucide-react';

type TreeNode = {
  name: string;
  type: 'folder' | 'file';
  annotation?: string;
  children?: TreeNode[];
};

const tree: TreeNode[] = [
  {
    name: 'company-brain/',
    type: 'folder',
    children: [
      {
        name: '.claude/',
        type: 'folder',
        annotation: 'Claude config & automation',
        children: [
          { name: 'CLAUDE.md', type: 'file', annotation: 'bootstrap: sync KB, load context, identify user' },
          {
            name: 'skills/',
            type: 'folder',
            annotation: 'slash commands per workflow',
            children: [
              { name: 'deal-analysis/', type: 'folder', annotation: 'full CRM deal breakdown' },
              { name: 'enrich-leads/', type: 'folder', annotation: 'auto-enrich leads from web' },
              { name: 'pipeline-hygiene/', type: 'folder', annotation: 'flag stale / missing data' },
              { name: 'sprint-setup/', type: 'folder', annotation: 'create sprint from roadmap' },
              { name: 'dev-sync/', type: 'folder', annotation: 'daily standup briefing' },
              { name: 'client-dashboard/', type: 'folder', annotation: 'live client health snapshot' },
              { name: 'trial-health-check/', type: 'folder', annotation: 'trial risk & next action' },
              { name: 'billing/', type: 'folder', annotation: 'subscription & invoice ops' },
              { name: 'session-review/', type: 'folder', annotation: 'end-of-session KB update' },
            ],
          },
          {
            name: 'commands/',
            type: 'folder',
            annotation: 'quick one-shot scripts',
            children: [
              { name: 'app-login.md', type: 'file' },
              { name: 'companies.md', type: 'file' },
              { name: 'users.md', type: 'file' },
              { name: 'test-connectors.md', type: 'file' },
            ],
          },
        ],
      },
      {
        name: 'KB/',
        type: 'folder',
        annotation: 'shared company knowledge base',
        children: [
          { name: 'company/', type: 'folder', annotation: 'overview, team, tools, terminology' },
          { name: 'commercial/', type: 'folder', annotation: 'sales playbook, pricing, outreach, partners' },
          { name: 'finance/', type: 'folder', annotation: 'MRR, burn, billing, fundraising' },
          { name: 'operations/', type: 'folder', annotation: 'processes, sprints, roadmap' },
          { name: 'product/', type: 'folder', annotation: 'features, personas, design principles' },
          { name: 'tech/', type: 'folder', annotation: 'architecture, API reference, conventions' },
          { name: 'marketing/', type: 'folder', annotation: 'brand voice, positioning, channels' },
          { name: 'strategy/', type: 'folder', annotation: 'competitive moat, go-to-market' },
          { name: 'claude/', type: 'folder', annotation: 'operating guide, contributing rules' },
        ],
      },
      {
        name: 'PERSONAL/',
        type: 'folder',
        annotation: 'per-user — gitignored',
        children: [
          { name: 'about_me.md', type: 'file', annotation: 'name, role, preferences — local only' },
        ],
      },
      { name: '.gitignore', type: 'file', annotation: 'excludes PERSONAL/ from version control' },
      { name: 'README.md', type: 'file', annotation: 'single source of truth for the whole team' },
      { name: 'SETUP.md', type: 'file', annotation: 'onboarding guide per role' },
    ],
  },
];

function TreeRow({
  node,
  depth = 0,
  defaultOpen = false,
}: {
  node: TreeNode;
  depth?: number;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const isFolder = node.type === 'folder';
  const indent = depth * 20;

  return (
    <div>
      <div
        className={`flex items-center gap-2 py-1.5 rounded transition-colors duration-150 ${isFolder ? 'cursor-pointer hover:bg-[#f5f5f5]' : 'cursor-default'}`}
        style={{ paddingLeft: `${12 + indent}px` }}
        onClick={() => isFolder && setOpen(!open)}
      >
        <span className="w-4 shrink-0 text-[#bbb]">
          {isFolder ? (
            open ? <ChevronDown size={13} /> : <ChevronRight size={13} />
          ) : null}
        </span>

        <span className="shrink-0 text-[#aaa]">
          {isFolder
            ? open
              ? <FolderOpen size={14} />
              : <Folder size={14} />
            : node.name.endsWith('.md') || node.name.endsWith('.ts') || node.name.endsWith('.tsx')
            ? <FileText size={13} />
            : <File size={13} />}
        </span>

        <span className={`font-mono text-sm ${isFolder ? 'text-[#333]' : 'text-[#555]'}`}>
          {node.name}
        </span>

        {node.annotation && (
          <span className="ml-3 text-xs font-mono text-[#bbb] tracking-wide truncate">
            {`// ${node.annotation}`}
          </span>
        )}
      </div>

      {isFolder && open && node.children?.map((child, i) => (
        <TreeRow key={i} node={child} depth={depth + 1} defaultOpen={false} />
      ))}
    </div>
  );
}

const externalDemos = [
  {
    number: '01',
    title: 'Grill with Docs',
    description: 'Ask any question about a library or framework — AI agents search and reason over live documentation to give precise, cited answers.',
    url: 'https://www.aihero.dev/grill-with-docs',
    tag: 'aihero.dev',
  },
  {
    number: '02',
    title: 'BMad Method',
    description: 'A multi-agent workflow framework for building complex software products end-to-end — from spec to code — using orchestrated AI agents.',
    url: 'https://github.com/bmad-code-org/bmad-method',
    tag: 'github.com',
  },
];

export const LiveDemosSection = () => {
  return (
    <section className="py-32 bg-canvas">
      <div className="w-full max-w-7xl mx-auto px-8 lg:px-16">
        <FadeIn>
          <p className="text-sm font-mono tracking-[0.2em] uppercase text-[#888] mb-8">
            [ Live ] Demos
          </p>
          <h2 className="text-[3.5rem] lg:text-[5.5rem] leading-none tracking-[-0.03em] font-serif mb-20 text-[#111]">
            See It<br />
            <span className="italic text-[#666]">In Action</span>
          </h2>
        </FadeIn>

        {/* Top two external demos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-[#e5e5e5] border border-[#e5e5e5] mb-px">
          {externalDemos.map((demo, i) => (
            <FadeIn key={demo.number} delay={i * 0.1}>
              <div className="bg-white p-10 lg:p-12 flex flex-col gap-8 h-full hover:bg-[#fafafa] transition-colors">
                <div className="flex items-start justify-between">
                  <span className="text-sm font-mono tracking-[0.2em] text-[#bbb]">{demo.number}</span>
                  <span className="text-xs font-mono tracking-widest uppercase text-[#aaa] border border-[#e5e5e5] px-3 py-1">
                    {demo.tag}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl lg:text-3xl font-serif leading-tight mb-6 text-[#111]">
                    {demo.title}
                  </h3>
                  <p className="text-[#666] text-lg leading-relaxed font-sans">
                    {demo.description}
                  </p>
                </div>
                <a
                  href={demo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-sm font-mono tracking-widest uppercase text-[#888] hover:text-[#111] transition-colors duration-200 group/link"
                >
                  <span>Open Demo</span>
                  <ExternalLink size={14} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200" />
                </a>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* AI Brain full-width card */}
        <FadeIn delay={0.2}>
          <div className="border border-[#e5e5e5] bg-white">
            <div className="grid grid-cols-1 lg:grid-cols-12">

              {/* Left — label + description */}
              <div className="lg:col-span-4 p-10 lg:p-14 flex flex-col justify-between gap-10 border-b lg:border-b-0 lg:border-r border-[#e5e5e5]">
                <div>
                  <div className="flex items-center justify-between mb-10">
                    <span className="text-sm font-mono tracking-[0.2em] text-[#bbb]">03</span>
                    <span className="text-xs font-mono tracking-widest uppercase text-[#aaa] border border-[#e5e5e5] px-3 py-1">
                      live walkthrough
                    </span>
                  </div>
                  <h3 className="text-3xl lg:text-4xl font-serif leading-tight mb-6 text-[#111]">
                    AI Brain for<br />
                    <span className="italic text-[#666]">the Company</span>
                  </h3>
                  <p className="text-[#666] text-lg leading-relaxed font-sans">
                    A git repo that <em>is</em> the company&apos;s brain. Every session, Claude syncs the KB, identifies the user, and knows exactly what tools and knowledge to load — no setup, no prompt engineering.
                  </p>
                </div>

                <ul className="flex flex-col gap-3">
                  {[
                    'KB organised by domain: sales, finance, ops, tech…',
                    'Skills = slash commands per workflow',
                    'MCP tools: CRM, billing, project mgmt, Gmail, Drive',
                    'PERSONAL/ is gitignored — per-user, never shared',
                    'Team updates KB by just telling Claude what changed',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm font-mono text-[#888]">
                      <span className="w-1 h-1 rounded-full bg-[#ccc] shrink-0 mt-2" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right — interactive file tree */}
              <div className="lg:col-span-8 p-8 lg:p-10 bg-[#fafafa]">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#e5e5e5]">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                    <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                    <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                  </div>
                  <span className="text-xs font-mono text-[#bbb] ml-2">project structure</span>
                </div>

                <div className="select-none">
                  {tree.map((node, i) => (
                    <TreeRow key={i} node={node} depth={0} defaultOpen={true} />
                  ))}
                </div>
              </div>

            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
