# Shell purpose plugin

Objective: make the agent connect each pending Bash operation to its intended outcome before
execution. The default adapter is a leading `# Purpose: ` command comment containing 20–240 Unicode
code points after trimming, followed by a nonempty command. Reviewed tracked policy may make one
versioned exact normalized command-body shape identifier or every executable in a command
purpose-optional; observations never change that policy. Exact shape identifiers retain bounded
family metadata plus a SHA-256 digest, never raw command text; legacy family-only entries fail
closed. Command substitution, backticks, process substitution, and general-purpose launcher or
wrapper forms are unclassified nested execution and cannot use purpose-optional policy until their
inner executables are classified. Do not invent an extra native tool field. Lifecycle voices restore
this rule at startup, resume, clear, compact, user turns and subagent start. The synchronous Bash
hook enforces shape, not truth, authorization or semantic adequacy. Valid calls abstain; they never
override owner authority. No command execution, persistent external calls. Every Bash validation
transaction appends bounded ignored state under `.origin/shell-purpose/data.json`: exact purpose
text, a command digest, exact shape identifier, decision and candidate counts. Never store the raw
command. `policy.json` is the only purpose-optional surface; observations may suggest executable or
shape candidates but may not change policy themselves. A purpose-optional match removes only this
plugin's comment friction; it never grants command authority or overrides another hook. Missing
state initializes version 1; corrupt, legacy or unwritable state fails closed without overwriting
the evidence. Keep policy, schema, voices, registration and tests aligned. Removing this plugin's
registrations and ignored state must leave other hooks unchanged. Live host trust and behavior
require separate acceptance evidence.
