# AgentOS — Complete Frontend Scaffold Prompt
# Paste this entire file into Claude Code (Antigravity)

You are building the complete frontend for AgentOS — an AI agent creation and orchestration platform.
The backend is already running on http://localhost:3001.

Use the following as design inspiration (not exact copy):
- Clean SaaS dashboard with left sidebar navigation
- Agent builder with tabbed left panel (Prompt, Tools, Knowledge, Triggers, Memory)
- Right panel for settings/config
- Landing page with bold hero, feature sections, and CTA
- Pixel/space art aesthetic for hero banners (use CSS art, not images)

---

## Stack

- Framework:    Next.js 14 (App Router)
- Styling:      Tailwind CSS + shadcn/ui
- Auth:         Supabase Auth (email/password + Google OAuth)
- State:        Zustand
- Data fetch:   TanStack Query (react-query)
- Forms:        React Hook Form + Zod
- Icons:        Lucide React
- Animations:   Framer Motion
- Canvas:       React Flow (agent builder canvas)
- Code editor:  @monaco-editor/react (sandbox tool editor)
- HTTP client:  axios
- Package mgr:  npm

---

## Project structure

agentOS-frontend/
├── app/
│   ├── (landing)/
│   │   └── page.tsx                  ← landing page
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── signup/page.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx                ← dashboard shell with sidebar
│   │   ├── home/page.tsx             ← home/overview
│   │   ├── agents/
│   │   │   ├── page.tsx              ← agents list
│   │   │   └── [id]/
│   │   │       ├── page.tsx          ← agent builder
│   │   │       └── logs/page.tsx     ← run logs / monitoring
│   │   ├── tools/page.tsx            ← tools library
│   │   └── settings/page.tsx
│   ├── layout.tsx                    ← root layout
│   └── globals.css
├── components/
│   ├── landing/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── Features.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Pricing.tsx
│   │   └── Footer.tsx
│   ├── auth/
│   │   ├── LoginForm.tsx
│   │   └── SignupForm.tsx
│   ├── dashboard/
│   │   ├── Sidebar.tsx
│   │   ├── TopBar.tsx
│   │   └── AgentCard.tsx
│   ├── agent-builder/
│   │   ├── BuilderLayout.tsx
│   │   ├── PromptPanel.tsx
│   │   ├── ToolsPanel.tsx
│   │   ├── KnowledgePanel.tsx
│   │   ├── TriggersPanel.tsx
│   │   ├── MemoryPanel.tsx
│   │   ├── RunPanel.tsx
│   │   └── MonitorPanel.tsx
│   └── ui/                           ← shadcn components (auto-generated)
├── lib/
│   ├── api.ts                        ← axios client pointing to localhost:3001
│   ├── supabase.ts                   ← supabase client
│   ├── store.ts                      ← zustand store
│   └── utils.ts
├── hooks/
│   ├── useAgents.ts
│   ├── useTools.ts
│   └── useRunLogs.ts
├── types/
│   └── index.ts
├── .env.local.example
├── next.config.js
├── tailwind.config.ts
└── package.json

---

## package.json

dependencies:
{
  "next": "14",
  "@supabase/supabase-js": "latest",
  "@supabase/ssr": "latest",
  "@tanstack/react-query": "latest",
  "@monaco-editor/react": "latest",
  "axios": "latest",
  "framer-motion": "latest",
  "lucide-react": "latest",
  "react-flow-renderer": "latest",
  "react-hook-form": "latest",
  "zustand": "latest",
  "zod": "latest",
  "@hookform/resolvers": "latest",
  "class-variance-authority": "latest",
  "clsx": "latest",
  "tailwind-merge": "latest",
  "tailwindcss-animate": "latest",
  "sonner": "latest",
  "date-fns": "latest"
}

devDependencies:
{
  "typescript": "latest",
  "@types/node": "latest",
  "@types/react": "latest",
  "@types/react-dom": "latest",
  "tailwindcss": "latest",
  "autoprefixer": "latest",
  "postcss": "latest"
}

After creating package.json run:
  npm install
  npx shadcn@latest init (accept all defaults, use "slate" as base color)
  npx shadcn@latest add button input label card badge dialog sheet tabs
    select textarea toast separator avatar dropdown-menu progress
    skeleton table tooltip popover switch

---

## Design system

Colors (add to tailwind.config.ts):
  primary:   #6366f1  (indigo)
  secondary: #8b5cf6  (violet)
  accent:    #06b6d4  (cyan)
  dark:      #0f0f1a  (near black)
  surface:   #1a1a2e  (dark surface)
  border:    #2a2a4a  (dark border)

Font: Inter (Google Fonts)

The overall theme is DARK — dark backgrounds, light text, indigo/violet accents.
Landing page hero has a deep space/dark gradient background.
Dashboard is dark sidebar + slightly lighter main content area.

---

## .env.local.example

NEXT_PUBLIC_SUPABASE_URL="https://[ref].supabase.co"
NEXT_PUBLIC_SUPABASE_ANON_KEY="eyJ..."
NEXT_PUBLIC_API_URL="http://localhost:3001"

---

## lib/supabase.ts

Create Supabase browser client using @supabase/ssr.

```typescript
import { createBrowserClient } from '@supabase/ssr'

export const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)
```

---

## lib/api.ts

Axios client. Automatically sends the Supabase user ID as X-User-Id header.

```typescript
import axios from 'axios'
import { supabase } from './supabase'

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL + '/api',
})

api.interceptors.request.use(async (config) => {
  const { data: { user } } = await supabase.auth.getUser()
  if (user) config.headers['X-User-Id'] = user.id
  return config
})
```

---

## lib/store.ts

Zustand store for global state.

```typescript
import { create } from 'zustand'

interface Agent {
  id: string
  name: string
  status: string
  type: string
  model: string
  systemPrompt: string
  toolIds: string[]
  memory: { windowSize: number; persistPerUser: boolean }
  interval?: string
  requiredCredentials: any[]
  createdAt: string
}

interface AppStore {
  agents: Agent[]
  setAgents: (agents: Agent[]) => void
  selectedAgentId: string | null
  setSelectedAgentId: (id: string | null) => void
  sidebarOpen: boolean
  toggleSidebar: () => void
}

export const useAppStore = create<AppStore>((set) => ({
  agents: [],
  setAgents: (agents) => set({ agents }),
  selectedAgentId: null,
  setSelectedAgentId: (id) => set({ selectedAgentId: id }),
  sidebarOpen: true,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
}))
```

---

## types/index.ts

```typescript
export type AgentStatus   = 'draft' | 'published' | 'paused'
export type AgentType     = 'chat' | 'scheduled'
export type ToolType      = 'platform' | 'http' | 'sandbox'
export type RunStatus     = 'running' | 'success' | 'failed' | 'timeout'

export interface Agent {
  id: string
  name: string
  description?: string
  status: AgentStatus
  type: AgentType
  model: string
  systemPrompt: string
  toolIds: string[]
  memory: { windowSize: number; persistPerUser: boolean }
  interval?: string
  requiredCredentials: CredentialRef[]
  createdAt: string
  updatedAt: string
}

export interface Tool {
  id: string
  type: ToolType
  name: string
  description: string
  inputSchema: Record<string, any>
  isPublic: boolean
  url?: string
  method?: string
  code?: string
  userId?: string
}

export interface RunLog {
  id: string
  agentId: string
  status: RunStatus
  trigger: string
  inputTokens: number
  outputTokens: number
  durationMs: number
  error?: string
  trace: TraceStep[]
  createdAt: string
}

export interface TraceStep {
  step: string
  tool?: string
  input: any
  output: any
  ms: number
  timestamp: string
}

export interface CredentialRef {
  key: string
  label: string
  url?: string
}
```

---

## hooks/useAgents.ts

```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'
import type { Agent } from '@/types'

export function useAgents() {
  return useQuery<Agent[]>({
    queryKey: ['agents'],
    queryFn: async () => (await api.get('/agents')).data,
  })
}

export function useAgent(id: string) {
  return useQuery<Agent>({
    queryKey: ['agents', id],
    queryFn: async () => (await api.get(`/agents/${id}`)).data,
    enabled: !!id,
  })
}

export function useCreateAgent() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (prompt: string) =>
      (await api.post('/agents', { prompt })).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['agents'] }),
  })
}

export function useUpdateAgent(id: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (data: Partial<Agent>) =>
      (await api.patch(`/agents/${id}`, data)).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['agents', id] }),
  })
}

export function usePublishAgent(id: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async () => (await api.post(`/agents/${id}/publish`)).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['agents', id] }),
  })
}

export function usePauseAgent(id: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async () => (await api.post(`/agents/${id}/pause`)).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['agents', id] }),
  })
}

export function useRunAgent(id: string) {
  return useMutation({
    mutationFn: async (message: string) =>
      (await api.post(`/run/${id}`, { message })).data,
  })
}
```

---

## hooks/useTools.ts

```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'
import type { Tool } from '@/types'

export function useTools() {
  return useQuery<Tool[]>({
    queryKey: ['tools'],
    queryFn: async () => (await api.get('/tools')).data,
  })
}

export function useCreateHttpTool() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (data: Partial<Tool>) =>
      (await api.post('/tools/http', data)).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tools'] }),
  })
}

export function useCreateSandboxTool() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (data: Partial<Tool>) =>
      (await api.post('/tools/sandbox', data)).data,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tools'] }),
  })
}
```

---

## hooks/useRunLogs.ts

```typescript
import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'
import type { RunLog } from '@/types'

export function useRunLogs(agentId: string) {
  return useQuery<RunLog[]>({
    queryKey: ['runlogs', agentId],
    queryFn: async () => (await api.get(`/run/${agentId}/logs`)).data,
    enabled: !!agentId,
    refetchInterval: 5000, // poll every 5s for live monitoring
  })
}
```

---

## app/layout.tsx

Root layout. Dark background, Inter font, QueryClientProvider, Toaster.

```typescript
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Toaster } from 'sonner'
import { Providers } from './providers'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'AgentOS — Build AI Agents in Minutes',
  description: 'Create, connect, and orchestrate AI agents without writing infrastructure code.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#0f0f1a] text-white antialiased`}>
        <Providers>
          {children}
          <Toaster theme="dark" position="bottom-right" />
        </Providers>
      </body>
    </html>
  )
}
```

Create app/providers.tsx:
- QueryClientProvider wrapping children
- Stale time: 60 seconds

---

## app/(landing)/page.tsx

Full landing page. Import and compose all landing components.
Dark space theme. No white backgrounds anywhere on this page.

---

## components/landing/Navbar.tsx

Fixed top navbar. Dark background with blur backdrop.

Layout: Logo left | Nav links center | "Sign in" ghost + "Get started" primary button right

Logo: "Agent" in white + "OS" in indigo-400, bold, 20px

Nav links: Features, How it works, Pricing, Docs
On mobile: hamburger menu

Sign in → /login
Get started → /signup

Style: bg-[#0f0f1a]/80 backdrop-blur border-b border-[#2a2a4a]

---

## components/landing/Hero.tsx

Full-screen hero section. Dark space gradient background.

Layout:
- Left side (60%): text content
- Right side (40%): animated CSS illustration of agent nodes connecting

Text content:
  Eyebrow tag: "AI Agent Platform" (indigo pill badge)

  H1 (large, bold):
    "Build AI Agents
     that actually work"

  Subheading (gray-400, 18px):
    "Create, connect, and orchestrate intelligent agents in minutes.
     No infrastructure. No complexity. Just results."

  CTA buttons:
    Primary: "Start building free" → /signup (indigo, large)
    Ghost: "See how it works" → scrolls to #how-it-works

  Social proof below CTAs:
    "Trusted by 500+ teams" + 5 avatar circles + star rating

Right side — CSS animated illustration:
  Draw 4-5 rounded rectangles (agent nodes) connected by animated dashed lines
  Each node has a small colored dot (status indicator) and label
  Use @keyframes to animate the connection lines drawing in
  Colors: indigo, violet, cyan nodes
  Background: subtle grid pattern using CSS

Background:
  bg-gradient-to-br from-[#0f0f1a] via-[#1a1a2e] to-[#0f0f1a]
  Subtle radial gradient glow in indigo behind the illustration

---

## components/landing/Features.tsx

3-column feature grid. Section title centered above.

Section title: "Everything you need to build powerful agents"
Section subtitle: gray text

6 feature cards in 2 rows of 3:

1. Prompt to Agent
   Icon: Wand2 (lucide)
   "Describe your agent in plain English. AI generates the full configuration instantly."

2. Visual Builder
   Icon: Layout (lucide)
   "Drag and drop tools, set triggers, and configure memory — all in a visual canvas."

3. Multi-Model Support
   Icon: Cpu (lucide)
   "Use Claude, Llama via Groq, or Mixtral. Switch models per agent with one click."

4. Agent Orchestration
   Icon: GitBranch (lucide)
   "Chain agents together. Supervisor assigns tasks to workers. Pipelines run automatically."

5. Real-time Monitoring
   Icon: Activity (lucide)
   "Step-by-step trace of every agent run. See exactly what happened and why."

6. Secure Tool Execution
   Icon: Shield (lucide)
   "HTTP tools, sandboxed code, and encrypted credential vault. Safe by default."

Card style:
  bg-[#1a1a2e] border border-[#2a2a4a] rounded-xl p-6
  Icon in indigo-500/20 circle, indigo-400 color
  Hover: border-indigo-500/50, subtle scale up

---

## components/landing/HowItWorks.tsx

3-step horizontal flow with connecting arrows between steps.

Section title: "From idea to running agent in 3 steps"

Step 1 — Describe
  Number: "01" (large, indigo, faint)
  Title: "Describe your agent"
  Body: "Tell AgentOS what you want your agent to do. Our AI generates the full config — system prompt, tools, memory settings — automatically."
  Visual: code/prompt input mockup (dark card with typed text animation)

Step 2 — Configure
  Number: "02"
  Title: "Add tools and triggers"
  Body: "Connect to any API with an HTTP tool. Add web search, email, Telegram. Schedule it to run automatically or trigger on events."
  Visual: tools grid mockup

Step 3 — Deploy
  Number: "03"
  Title: "Publish and monitor"
  Body: "Hit publish. Your agent gets a live API endpoint instantly. Watch every run in real time with step-by-step traces."
  Visual: monitoring timeline mockup

All visuals are CSS/HTML mockups — not images.

---

## components/landing/Pricing.tsx

3 pricing tiers side by side. Middle tier (Pro) highlighted.

Free tier:
  "$0 / month"
  - 3 agents
  - 200 runs/month
  - Platform tools only
  - Community support
  CTA: "Start free"

Pro tier (HIGHLIGHTED — indigo border, indigo badge "Most popular"):
  "$29 / month"
  - Unlimited agents
  - 10,000 runs/month
  - HTTP + sandbox tools
  - Scheduled agents
  - Priority support
  CTA: "Get started" (indigo button)

Enterprise:
  "Custom"
  - Everything in Pro
  - Multi-agent pipelines
  - SSO + audit logs
  - Dedicated infra
  - SLA guarantee
  CTA: "Contact us"

---

## components/landing/Footer.tsx

Dark footer. 4 columns + copyright row.

Columns: Product (Features, Pricing, Docs, Changelog) |
         Developers (API Docs, GitHub, Status) |
         Company (About, Blog, Careers) |
         Legal (Privacy, Terms)

Logo + tagline on the left of copyright row.
Social icons: GitHub, Twitter/X (Lucide icons)

---

## app/(auth)/login/page.tsx + components/auth/LoginForm.tsx

Full page centered card. Dark background.

Layout:
  - Logo top center
  - "Welcome back" title
  - "Sign in to AgentOS" subtitle

Form fields:
  - Email (react-hook-form + zod validation)
  - Password (with show/hide toggle)
  - "Forgot password?" link right-aligned

Buttons:
  - "Sign in" primary (full width, indigo)
  - "Continue with Google" outline (full width, Google icon)

Divider: "or" between form submit and Google

Link below: "Don't have an account? Sign up"

On submit:
  supabase.auth.signInWithPassword({ email, password })
  On success → redirect to /agents
  On error → show toast error

On Google:
  supabase.auth.signInWithOAuth({ provider: 'google', redirectTo: '/agents' })

Validation (zod):
  email: z.string().email()
  password: z.string().min(8)

---

## app/(auth)/signup/page.tsx + components/auth/SignupForm.tsx

Same style as login. 

Title: "Create your account"
Subtitle: "Start building AI agents for free"

Form fields:
  - Full name
  - Email
  - Password
  - Confirm password

Validation (zod):
  name: z.string().min(2)
  email: z.string().email()
  password: z.string().min(8, "Password must be at least 8 characters")
  confirmPassword: must match password

On submit:
  1. supabase.auth.signUp({ email, password, options: { data: { name } } })
  2. After signup — call POST /api/users to create user in AgentOS DB
     Body: { id: user.id, email, name }
     Note: add this route to the backend (or handle in Supabase webhook)
  3. Redirect to /agents

Also show Google signup button same as login.

Below form: "Already have an account? Sign in"

---

## app/(dashboard)/layout.tsx

Dashboard shell. Requires auth — redirect to /login if no session.

Check auth:
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

Layout: flex row
  - Left: <Sidebar /> (fixed, collapsible)
  - Right: flex-1 with <TopBar /> + {children}

---

## components/dashboard/Sidebar.tsx

Left sidebar. Width: 240px expanded, 64px collapsed.
Toggle button at bottom.

Dark background: bg-[#0f0f1a] border-r border-[#2a2a4a]

Top section:
  Logo: "AgentOS" with small robot/sparkle icon
  Workspace name (from user data)

Navigation sections:

  Main:
    Home        (House icon)        → /home
    Agents      (Bot icon)          → /agents     ← HIGHLIGHTED when active
    Tools       (Wrench icon)       → /tools

  (no Marketplace or Workforce in v1 — keep it clean)

  Bottom section:
    Settings    (Settings icon)     → /settings
    User avatar + name + email
    Sign out button (LogOut icon)

Active state: bg-indigo-500/20 text-indigo-300 border-l-2 border-indigo-500
Inactive: text-gray-400 hover:text-white hover:bg-white/5

When collapsed: show icons only, tooltip on hover

---

## components/dashboard/TopBar.tsx

Top bar for dashboard pages.

Left: Page title (dynamic, passed as prop)
Right:
  - Notification bell (Badge with count)
  - "New Agent" button → opens create agent dialog (indigo, Bot icon)
  - User avatar dropdown (Profile, Settings, Sign out)

---

## app/(dashboard)/agents/page.tsx — Agents List

Page title: "Agents"

Top bar actions:
  - Search input (filter agents by name)
  - "New Agent" button (primary, indigo)

Hero banner (similar to Relevance AI screenshot):
  Dark gradient banner with subtle CSS space/stars pattern
  Text: "Let's automate with Agents"
  3 quick-start card buttons below: "Chat Agent", "Scheduled Agent", "Research Pipeline"
  (clicking any → opens create agent dialog with pre-filled prompt)

Agent list table/grid:
  Toggle between list view and grid view (icons top right)

  List view columns: Agent name | Status badge | Type | Model | Tools count | Last modified | Actions
  Grid view: cards with same info

  Status badges:
    published: green dot + "Published"
    draft:     gray dot + "Draft"
    paused:    yellow dot + "Paused"

  Actions per row: Run (play icon) | Edit (pencil) | Pause/Publish toggle | Delete

Empty state:
  Robot illustration (CSS) + "No agents yet" + "Create your first agent" button

Create Agent Dialog:
  Title: "Create new agent"
  Large textarea: "Describe what your agent should do..."
  Placeholder: "e.g. Search the web for AI news every morning and send me a Telegram summary"
  Character counter
  "Generate with AI" button (indigo, sparkle icon)
  Loading state: "Claude is generating your agent..." with spinner
  On success: redirect to /agents/[id] (the agent builder)

---

## app/(dashboard)/agents/[id]/page.tsx — Agent Builder

This is the most important page. Inspired by Relevance AI's builder layout.

Layout: 3 columns
  Left panel (240px):  Tab navigation
  Middle (flex-1):     Main content area (changes based on active tab)
  Right panel (300px): Settings / triggers / run output (collapsible)

Left panel tabs (vertical, same style as Relevance AI):
  Prompt      (FileText icon)   — default active
  Tools       (Wrench icon)
  Knowledge   (BookOpen icon)
  Triggers    (Zap icon)
  Memory      (Brain icon)
  Advanced    (Settings2 icon)

Top bar:
  Left: Agent name (editable inline, click to rename)
  Center: "Build" | "Run" toggle tabs
  Right: "Share" button | Status badge | "Save" + "Publish" buttons | "..." menu

Status badge colors: same as list page

---

## components/agent-builder/PromptPanel.tsx

Active when "Prompt" tab selected in Build mode.

Top section:
  Agent avatar (pixel art robot, CSS generated based on agent id)
  Agent name (editable)
  Agent description (editable, placeholder: "Give this agent a short description...")

  Model selector dropdown:
    Options grouped by provider:
      Anthropic: claude-opus-4-6, claude-sonnet-4-6, claude-haiku-4-5
      Groq:      llama-3.3-70b-versatile, llama-3.1-8b-instant, mixtral-8x7b-32768, gemma2-9b-it
    Each option shows provider logo (colored dot) + model name + speed/quality indicator
    Currently selected shown in dropdown trigger

  "Create with AI" button — opens prompt modal to regenerate config
  "+ Prompt template" button — dropdown of common templates

Main area:
  Large textarea for system prompt
  Placeholder: "Write instructions or '/' for tools and more..."
  Minimum height: 300px, auto-expand
  Character/token counter bottom right
  Keyboard shortcut hint: "Ctrl+Enter to save"

On change: auto-save with 1s debounce (PATCH /agents/:id)
Show "Saving..." → "Saved" indicator top right

---

## components/agent-builder/ToolsPanel.tsx

When Tools tab active in Build mode.

Shows tool execution trace (past runs) at the top:
  Each tool call shown as a pill: logo + tool name + "Used" status
  Subtle animation, grayed out if in progress
  (Same visual as Relevance AI screenshot 3)

Below trace: two action buttons
  "Add tool" (primary, indigo) → opens tool selector dialog
  "Add MCP" (secondary) → placeholder, shows "Coming soon" toast

Popular tools quick-add chips below buttons:
  "Analyze CSV Data", "Web Search", "Send Email",
  "Extract Webpage Content", "Send Telegram", "Generate Image"

Tool selector dialog:
  Search input: "Search tools..."
  Tabs: "Platform tools" | "My tools" | "Create new"

  Platform tools grid:
    3 columns, each card: icon + name + description + "Add" button
    Cards for: Web Search, Telegram Notify, Send Email

  My tools tab:
    List of user's HTTP and sandbox tools
    "+" Create HTTP tool button → opens HTTP tool form
    "+" Create sandbox tool button → opens sandbox editor

  HTTP tool form (inside dialog):
    Name, Description
    URL input
    Method select (GET/POST/PUT/DELETE)
    Headers (key-value pairs, add/remove rows)
    Input schema builder (add fields with name + type + description)
    Save button

  Sandbox tool form (inside dialog):
    Name, Description
    Monaco editor (JavaScript, dark theme, 250px height)
    Default code:
      ```
      // input = whatever the agent passes to this tool
      // return an object with your result
      function run(input) {
        return { result: input.value }
      }
      ```
    Input schema builder
    "Test" button → runs the code with sample input, shows output
    Save button

Attached tools list (below dialog trigger):
  Shows tools currently attached to this agent
  Each row: tool name + type badge + "Remove" X button
  Drag to reorder

---

## components/agent-builder/KnowledgePanel.tsx

When Knowledge tab active.

Title: "Knowledge"
Subtitle: "Import data to teach your agent about specific topics."

Upload section:
  Drag and drop zone:
    Upload icon (dashed border, rounded)
    "Drag & drop or choose files to upload"
    "Supported formats: .csv, .json, .pdf, .xlsx, .txt, .md, .docx"
    "Max 5 files per upload"

  Or section with source buttons (2 rows):
    Row 1: "Add Google Drive" | "Add Notion" | "Import website"
    Row 2: "Blank table" | "Markdown/Text"

  All source buttons except "Blank table" and "Markdown/Text":
    Show "Coming soon" toast on click

  Blank table → opens simple table editor dialog
  Markdown/Text → opens text input dialog

Uploaded files list:
  File name + size + upload date + delete button
  Processing spinner while embedding

(For now — file uploads store filename in agent memory table.
 Full RAG pipeline is Phase 2. Show UI, stub the backend call.)

---

## components/agent-builder/TriggersPanel.tsx

When Triggers tab active.

Title: "Triggers"
Subtitle: "Run tasks on auto-pilot"

Trigger type cards (3 cards in a row):
  1. Schedule
     Clock icon, indigo
     "Run at specific times or intervals"
     Click → opens schedule config:
       Select interval: Every 15 min / 30 min / 1 hour / 6 hours / Daily / Weekly
       Or custom: "every X [minutes/hours/days]"
       "Enable trigger" toggle

  2. Webhook
     Globe icon, violet
     "Trigger via HTTP POST to a URL"
     Click → shows generated webhook URL (read-only input + copy button)
     Coming soon badge

  3. Event
     Zap icon, cyan
     "Trigger on emails, calendar events, messages"
     Coming soon badge

Active triggers list:
  Shows enabled triggers with status + "Remove" button

If agent type is "scheduled" (from config):
  Pre-fill the schedule trigger with agent.interval value

On schedule save:
  PATCH /agents/:id with { type: 'scheduled', interval: selectedInterval }
  Then POST /agents/:id/publish if agent is draft

---

## components/agent-builder/MemoryPanel.tsx

When Memory tab active.

Title: "Memory"
Subtitle: "Control how your agent remembers conversations"

Two settings sections:

1. Conversation window
   Slider: 5 to 100 turns
   Label: "Remember last N messages"
   Current value shown as number input
   Helper text: "Longer memory = more context but higher cost"

2. Persistent memory
   Toggle switch: "Remember users across sessions"
   Helper text: "Agent recalls previous conversations with the same user"
   When on: show green badge "Persistent memory enabled"

Save button: "Update memory settings"
On save: PATCH /agents/:id with { memory: { windowSize, persistPerUser } }

---

## components/agent-builder/RunPanel.tsx

Shown when "Run" mode toggled in top bar.

Full chat interface:

Top: Agent name + status badge

Messages area (flex-1, scrollable):
  User messages: right-aligned, indigo background, rounded
  Agent messages: left-aligned, dark surface, rounded
  Tool call events: center-aligned pill showing tool name + "Used [tool]"
  Loading: animated typing indicator (3 dots)
  Each message: timestamp, copy button on hover

Input area (bottom):
  Textarea (auto-resize, max 4 rows)
  Send button (right, indigo, arrow icon)
  "Press Enter to send, Shift+Enter for new line" hint

On send:
  POST /run/:agentId with { message }
  Show loading state
  Append response to messages
  If error: show error message in chat

If agent is draft (not published):
  Show yellow banner: "This agent is not published. Publish it to enable running."
  "Publish agent" button in banner

---

## components/agent-builder/MonitorPanel.tsx (app/(dashboard)/agents/[id]/logs/page.tsx)

Run logs and monitoring page. Access via "Logs" link in agent top bar or sidebar.

Page title: "[Agent Name] — Run Logs"

Stats row (4 metric cards):
  Total runs | Success rate | Avg duration | Total tokens used
  Pull from run logs data

Filters row:
  Status filter (All/Success/Failed/Running) | Date range | Trigger type

Logs table:
  Columns: Run ID | Status | Trigger | Duration | Tokens | Started | Actions

  Status: colored badge (green=success, red=failed, blue=running, yellow=timeout)

  Actions: "View trace" button → expands inline OR opens drawer

Trace drawer/expanded view:
  Timeline of steps, each step is a card:
    Step number | Type icon (agent/tool/guard) | Name
    Duration pill (e.g. "230ms")
    Status dot (green/red)
    Collapsible: Input JSON + Output JSON side by side
    Error message if failed (red text)

  Example steps shown:
    [agent]  Supervisor → decided to call web_search
    [tool]   web_search → { query: "AI news" } → { results: [...] }
    [agent]  Writer → generated summary
    [end]    Pipeline complete

Auto-refresh: refetch every 5s (useRunLogs hook)
Show "Live" badge with pulsing green dot when a run is active

---

## app/(dashboard)/tools/page.tsx — Tools Library

Title: "Tools"

Tabs: "Platform tools" | "My tools" | "Create new"

Platform tools tab:
  Grid of tool cards (3 columns)
  Each card:
    Icon (color-coded by type)
    Name + description
    "Platform" badge
    "Add to agent" button → opens agent selector

My tools tab:
  Same grid but for user's tools
  Each card has: Edit + Delete actions
  Empty state: "No custom tools yet" + create buttons

Create new tab:
  Two big option cards:
    HTTP Tool: "Connect any API with a URL and auth"
    Sandbox Tool: "Write custom JavaScript logic"
  Click → opens respective form (same forms as in ToolsPanel)

---

## app/(dashboard)/home/page.tsx — Home/Overview

Title: "Home"

Greeting: "Good morning, [name]" (time-aware)

Quick stats (4 cards):
  Active agents | Runs today | Success rate | Tools connected
  Numbers from API data (calculate from run logs)

Recent agents (last 3):
  AgentCard components in a row
  "View all" link

Recent runs (last 5):
  Small table: agent name | status | time ago | duration
  "View all" link → /agents

Quick actions:
  "New agent" | "Browse tools" | "View docs"

---

## components/dashboard/AgentCard.tsx

Reusable agent card for grid views.

Dark card: bg-[#1a1a2e] border border-[#2a2a4a] rounded-xl p-5

Top row:
  Left: Agent avatar (2-letter monogram in colored circle, color derived from agent id)
  Right: Status badge

Body:
  Agent name (bold, white)
  Description (gray-400, 2 lines max, text-ellipsis)
  Model chip (small badge showing model name)

Footer:
  Tools count (wrench icon + "3 tools")
  Last run (clock icon + "2 hours ago")
  Run button (indigo, small, play icon)

Hover: slight border color change + scale(1.01)
Click: navigate to /agents/[id]

---

## app/(dashboard)/settings/page.tsx

Title: "Settings"

Sections:

1. Profile
   Name input (editable)
   Email (read-only)
   Avatar upload (placeholder)
   Save button

2. API Keys
   Table of credential keys stored in vault
   Columns: Key name | Label | Added on | Actions (delete)
   "Add credential" button → dialog with:
     Key name (e.g. TELEGRAM_TOKEN)
     Value (password input, masked)
     Label (friendly name)
     Save → POST to backend vault endpoint

3. Model preferences
   Default model selector (same dropdown as agent builder)
   Save button

4. Danger zone
   "Delete account" button (red, confirmation dialog)

---

## Missing backend route needed — POST /api/users

Add this note for the developer:
The frontend signup calls POST /api/users to create the user in AgentOS DB after Supabase auth.
Add this route to the Fastify backend:

```
fastify.post('/users', async (req, reply) => {
  const { id, email, name } = req.body
  const [user] = await db.insert(users)
    .values({ id, email, name })
    .onConflictDoUpdate({ target: users.id, set: { email, name } })
    .returning()
  return reply.send(user)
})
```

---

## Animations

Use Framer Motion for:
- Page transitions: fade in + slide up (0.3s) on all dashboard pages
- Agent cards: staggered fade in on list load
- Sidebar: smooth width transition when collapsing
- Hero illustration: nodes drawing in on mount
- Create agent dialog: slide up from bottom
- Trace steps: staggered reveal when trace drawer opens

Keep animations subtle — 200-400ms, ease-out. Nothing distracting.

---

## Responsive behavior

- Desktop (≥1280px): full 3-column builder layout
- Tablet (768-1279px): sidebar collapses to icons, 2-column builder
- Mobile (<768px): sidebar becomes bottom sheet, builder becomes single column with tabs

---

## Error handling

- All API calls wrapped in try/catch
- Errors shown via sonner toast: toast.error("Failed to create agent")
- Loading states: skeleton components while fetching
- Empty states: custom illustrated empty state for agents list, tools list
- 401 errors: redirect to /login
- Network errors: "Could not connect to server" toast with retry button

---

## Auth flow

1. User visits / (landing)
2. Clicks "Get started" → /signup
3. Fills signup form → Supabase creates auth user
4. Frontend calls POST /api/users to sync user to AgentOS DB
5. Redirect to /agents
6. All API calls include X-User-Id: supabase_user_id in header (from api.ts interceptor)
7. Session persisted via Supabase localStorage
8. On page refresh: check Supabase session, if expired → /login

Protected routes: /home, /agents/*, /tools, /settings
Public routes: /, /login, /signup

---

## After all files are created run:

```bash
npm install
npx shadcn@latest init
npx shadcn@latest add button input label card badge dialog sheet tabs select textarea separator avatar dropdown-menu progress skeleton table tooltip popover switch
npm run dev
```

Server runs on http://localhost:3000
Backend must be running on http://localhost:3001

---

## Implementation rules

1. Every page in (dashboard) checks Supabase auth — redirect to /login if no session
2. X-User-Id header sent automatically via axios interceptor — never hardcode it
3. All forms use react-hook-form + zod — no uncontrolled inputs
4. Drizzle returns arrays — backend responses are arrays, handle accordingly
5. Auto-save in agent builder: debounce 1000ms, show "Saving..." indicator
6. All modals/dialogs use shadcn Dialog — no custom modal implementations
7. Dark theme throughout — no white backgrounds in dashboard
8. Use sonner for all toasts — not shadcn toast
9. Agent avatar colors: derive hue from agent.id using simple hash function
10. The Run panel chat must scroll to bottom on new messages automatically
11. Monaco editor in sandbox tool form: theme "vs-dark", fontSize 13, minimap disabled
12. Framer Motion page transitions: wrap each page content in motion.div with standard variants
13. Use next/link for all internal navigation — no window.location
14. TanStack Query cache time: 60s stale, 5min garbage collect
15. On mobile: bottom navigation bar replacing sidebar (Home, Agents, Tools, Settings)