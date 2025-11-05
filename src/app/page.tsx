import styles from "./page.module.css";

const suggestions = [
  "Summarize research notes",
  "Generate monochrome palette",
  "Draft project outline"
];

const toolset = [
  {
    name: "Context Memory",
    description: "Capture session cues and resurface signal-rich snippets.",
    tags: ["passive", "embedding"]
  },
  {
    name: "Sandbox Actions",
    description: "Queue deterministic actions for review before execution.",
    tags: ["beta", "workflow"]
  }
];

type Message = {
  role: "assistant" | "user";
  avatar: string;
  content: string;
  timestamp: string;
};

const messages: Message[] = [
  {
    role: "assistant",
    avatar: "AI",
    content:
      "Good afternoon. Let me know your intent and I will generate a tailored workflow to get us started.",
    timestamp: "14:21"
  },
  {
    role: "user",
    avatar: "ME",
    content:
      "Need a monochrome wireframe for an AI chat assistant. Aim for high contrast, serious tone, smooth transitions.",
    timestamp: "14:22"
  },
  {
    role: "assistant",
    avatar: "AI",
    content:
      "Noted. I will propose a grayscale UI with a dual-column layout: conversation stream and a reserved tool stack.",
    timestamp: "14:23"
  }
];

export default function Home() {
  return (
    <main className={styles.page}>
      <section className={styles.surface}>
        <div className={styles.content}>
          <header className={styles.header}>
            <div className={styles.identity}>
              <div className={styles.avatar}>AI</div>
              <div>
                <div>Atlas Interface</div>
                <div className={styles.status}>
                  <span className={styles.light} />
                  Live • Listening
                </div>
              </div>
            </div>
            <div className={styles.pillGroup}>
              <span className={styles.pill}>Monochrome</span>
              <span className={styles.pill}>v0.4</span>
            </div>
          </header>

          <div className={styles.chat}>
            {messages.map((message) => (
              <article
                key={`${message.role}-${message.timestamp}`}
                className={`${styles.messageRow} ${
                  message.role === "user" ? styles.messageRowUser : ""
                }`}
              >
                <div className={styles.msgAvatar}>{message.avatar}</div>
                <div>
                  <div
                    className={`${styles.bubble} ${
                      message.role === "user" ? styles.bubbleUser : ""
                    }`}
                  >
                    {message.content}
                  </div>
                  <div className={styles.timestamp}>{message.timestamp}</div>
                </div>
              </article>
            ))}
          </div>

          <div className={styles.inputPanel}>
            <div className={styles.inputRow}>
              <input
                className={styles.input}
                placeholder="Compose your next instruction…"
                aria-label="Chat prompt"
              />
              <button className={styles.sendButton} type="button">
                Send
              </button>
            </div>
            <div className={styles.suggestions}>
              {suggestions.map((item) => (
                <span key={item} className={styles.suggestion}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <aside className={styles.tools} aria-label="tools placeholder">
          <div className={styles.toolsHeader}>
            <span className={styles.toolsTitle}>Tools</span>
            <span className={styles.toolsBadge}>Placeholder</span>
          </div>
          {toolset.map((tool) => (
            <div key={tool.name} className={styles.toolCard}>
              <div className={styles.toolName}>{tool.name}</div>
              <div className={styles.toolText}>{tool.description}</div>
              <div className={styles.toolTagRow}>
                {tool.tags.map((tag) => (
                  <span key={tag} className={styles.toolTag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </aside>
      </section>
    </main>
  );
}
