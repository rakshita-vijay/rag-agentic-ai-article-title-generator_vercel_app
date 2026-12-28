# ✨ Article Topic Generator (Vercel + Supabase)

A web app that turns any theme into 5–10 researched, ready-to-use article topics. A five-stage Gemini pipeline does the work. It's deployed on Vercel, protected by Supabase login, and saves your history to a database.

🌐 **Live app:** [Click here](https://rag-agentic-ai-article-title-generator.vercel.app/)

🧪 **Original Streamlit version:** [Click here](https://github.com/rakshita-vijay/rag-agentic-ai-article-title-generator)

*** 

## 🎉 What Is This?

Type a theme such as "Space Technology", "Mental Health" or "AI in Education". Five specialized AI stages then work in sequence to:

- 🎯 Generate unique, creative topics for your theme
- 🔍 Research each topic and condense the findings into bite-sized prompts
- 📚 Gather supporting sources and references
- ✍️ Format everything into ready-to-use Markdown
- 📥 Let you download the result in one click
- 🕘 Save every brainstorm to a personal, persistent history

***

## 🌟 What's New in This Version

This is the improved version of the original Streamlit app. The pipeline is the same, but the platform around it is new.

- 🚀 **Next.js on Vercel.** The UI is a Next.js page instead of a Streamlit script.
- 🔐 **Supabase email/password login.** Each user has their own account.
- 🗄️ **Persistent history.** History lives in a Supabase Postgres table instead of `st.session_state`, so it survives refreshes and regenerations.
- 🛡️ **Row-level security.** Each user can only ever see their own history rows.
- ⚡ **Serverless generation.** Generation runs as a Vercel Python serverless function (`api/generate.py`).
- 🔑 **Optional API-key rotation.** Rotate across up to 4 Gemini keys.
- 🪶 **A lighter pipeline.** It now calls Gemini directly instead of using the CrewAI library (see [Why CrewAI was removed](#-why-crewai-was-removed)).

### What stayed the same

- The 5 pipeline stages and their exact role, goal, backstory and task text
- The Gemini 3.5 Flash model choice and temperature
- The 5–10 random topic count
- The purple/black visual theme
- Download-as-`.md` behavior
- The expand, collapse and delete history UI

***

## 🧠 How It Works

You type a theme and the app runs five stages in order. Each stage's output feeds the next one.

| Stage | Role |
|-------|------|
| 🎯 Topic Planner | Brainstorms creative topics for your theme |
| 🔍 Topic Researcher | Digs up facts, trends and news for each topic |
| ✨ Summary Generator | Summarizes the research into bite-sized prompts |
| 📚 Link Collector | Gathers the best sources and references |
| ✍️ Article Prompt Writer | Formats everything into Markdown |

### Why five stages instead of one?

- **Reliability.** Small, focused prompts are less likely to skip steps or mix up responsibilities.
- **Token efficiency.** Research is condensed before the final stage, so the last prompt stays short.
- **Debuggability.** A bad result can be traced to one stage.
- **Modularity.** Any stage can be retuned or replaced without touching the others.

### Why the stages run sequentially

Each stage depends on the previous stage's output, so there's no shared mutable state and no message bus. `api/generate.py` passes each result forward as context to the next call. This is the same handoff behavior as CrewAI's sequential process.

***

## 🔄 Visual Workflow

```mermaid
graph LR
    A[User Input Theme 🎤] --> B[Random Topic Count 🎲]
    B --> D

    subgraph Pipeline["Gemini Pipeline: Agent Assembly 🤖"]
        D[Planner: Generate Topics 🎯]
        D --> E[Researcher: Gather Info 🔍]
        E --> F[Condenser: Summarize ✨]
        F --> G[Collector: Compile Links 📚]
        G --> H[Writer: Format Markdown ✍️]
    end

    H --> I[Next.js UI 🎨]
    I --> J[Download Markdown 📥]
    I --> K[(Supabase History 📚)]
    L[Supabase Auth 🔐] --> I
```

***

## 🧩 Tech Stack

- **Next.js**: frontend UI
- **Vercel Python serverless function**: runs the pipeline (`api/generate.py`)
- **Gemini 3.5 Flash**: Google LLM, called directly for each of the 5 stages
- **Supabase Auth**: email/password login
- **Supabase Postgres**: history storage with row-level security

***

## 🛠️ Local Setup

### One-time setup

1. **Create a Supabase project** at [supabase.com](https://supabase.com). The free tier is fine.
2. **Create the history table.** In the SQL editor, run `supabase/schema.sql` once. It creates the `history` table and its row-level security policies.
3. **Check authentication.** In Supabase → Authentication → Providers, email/password is enabled by default. Optionally turn off "Confirm email" under Authentication → Settings to skip email verification at signup.
4. **Set environment variables.** Copy `.env.example` to `.env.local` and fill in:
   - `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (Supabase → Project Settings → API)
   - `GOOGLE_API_KEY` (your Gemini key)
   - Optionally `GOOGLE_API_KEY_2`, `GOOGLE_API_KEY_3` and `GOOGLE_API_KEY_4` to rotate across up to 4 keys. Free-tier quota is per Google Cloud **project**, so extra keys only help if each one comes from a separate project.

### Local development

```bash
npm install
npm run dev
```

### Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Add the same three environment variables in Vercel → Project → Settings → Environment Variables (Production, and Preview if you use it). Then redeploy.

> ⏱️ **Timeouts:** The pipeline makes 5 sequential Gemini calls, which can exceed Vercel's default serverless timeout. `vercel.json` sets `maxDuration: 60` for `api/generate.py`. That is the cap on Vercel's Hobby plan. If generation times out on a busier theme, a Pro plan lets you raise it.

***

## 🎮 How to Use

1. **Sign up or log in** with your email and password.
2. **Enter a theme**, for example "Space Technology".
3. **Click "🚀 Generate Topics"** and wait for the five stages to finish.
4. **Download** your topics as a Markdown file.
5. **Revisit your history.** Expand, download or delete any past brainstorm. It stays saved across refreshes.

***

## 🪶 Why CrewAI Was Removed

The original Streamlit app used CrewAI. Vercel's platform limits forced a change.

- CrewAI's dependency tree (chromadb, onnxruntime, langchain, a Kubernetes client and more) is about **800MB** on its own, whichever features you use.
- Vercel hard-caps serverless functions at **500MB** total.
- `api/generate.py` therefore calls Gemini directly for each of the 5 stages, with the same prompts and the same handoffs.
- This brought the function down to about **194MB** installed.

***

## 🆚 Original vs. Improved

| | Original (Streamlit) | This version (Vercel) |
|---|---|---|
| UI | Streamlit script | Next.js page |
| Hosting | Streamlit Community Cloud | Vercel |
| Orchestration | CrewAI | Direct sequential Gemini calls |
| Auth | None | Supabase email/password |
| History | `st.session_state` (lost on refresh) | Supabase Postgres (persistent, per user) |
| Pipeline prompts | 5 stages | Identical 5 stages |

***

## 📚 Related Resources

- [Gemini API Guide](https://ai.google.dev)
- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Vercel Python Functions](https://vercel.com/docs/functions/runtimes/python)
- [Original Streamlit version](https://github.com/rakshita-vijay/rag-agentic-ai-article-title-generator)

***

## 📝 Contributing

Found a bug or have a feature idea? Open an issue or PR.

***

## License

This project is licensed under the MIT License.

***

**Built with ❤️ by Rakshita and lots of ☕ + 🤖**

***

*This README was generated with more emojis and caffeine than should be legally allowed.*
