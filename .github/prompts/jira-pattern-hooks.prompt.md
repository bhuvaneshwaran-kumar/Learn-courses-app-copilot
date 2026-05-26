Add a Git commit-message hook that enforces our Jira story naming pattern:

- Target: `.git/hooks/commit-msg` (plain Bash; no Husky or workflows).
- Behavior:
  - Read the commit message file passed as `$1`.
  - Validate that the first line matches `^EPAM-[0-9]+[[:space:]].+`.
  - If it fails, print a descriptive error (e.g., “Commit message must start with ‘EPAM-123 Your summary’”) and exit with status 1 to block the commit.
- Ensure the script is executable (`chmod +x .git/hooks/commit-msg`).
- Update `README.md` with instructions covering the regex, a valid example, and tips for fixing commits (`git commit --amend`, `git rebase -i`, etc.).