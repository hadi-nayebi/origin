export const voiceIds = ["orientation", "blocked", "state-failure"];

export function renderVoice(id, event) {
  if (!voiceIds.includes(id)) throw new Error("Unknown shell-purpose voice");
  const known = new Set([
    "startup",
    "resume",
    "clear",
    "compact",
    "UserPromptSubmit",
    "SubagentStart",
    "PreToolUse",
  ]);
  const label = known.has(event) ? event : "session boundary";
  const action =
    id === "blocked"
      ? "This call was blocked before execution; correct the missing or malformed header and resubmit, unless reviewed policy already makes this exact shape purpose-optional."
      : id === "state-failure"
        ? "This call was blocked because the local transaction record could not be safely read or written; inspect .origin/shell-purpose before retrying."
        : "Apply this requirement unless reviewed policy explicitly makes the exact shape or every executable purpose-optional.";
  return `[shell-purpose:${id}] Objective: connect each Bash call to its intended outcome. Event: ${label}. Authority: .codex/plugins/shell-purpose/AGENTS.md, policy.json and hook.mjs. Before calling Bash, state the concrete purpose in the first command line: # Purpose: <20–240 Unicode characters after trimming>. Follow it with the command on subsequent lines. A reviewed policy.json entry may make an exact shape or every classified executable in the command purpose-optional; observations never do this automatically. Commands with unclassified inner execution, including launcher and wrapper forms, still need a purpose. Example: # Purpose: Inspect the repository status before selecting files to edit. Then: git status --short. ${action} A filled field and prior observation are not proof of sound judgment or permission. Other authority hooks still apply; do not work around this check through another tool. Exit: submit a shaped purpose plus a command, or a reviewed purpose-optional command, within the existing authorized scope.`;
}
