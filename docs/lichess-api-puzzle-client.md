# Lichess puzzle protocol compatibility

Prepared source fix; no Android binary or store update has been published by this change.

New clients request `/api/v1/puzzles/next?clientProtocol=2` and send `submittedLine` containing every played move and forced reply. Negative provider references remain safe numeric identifiers. Progressive is the initial mode. API puzzles use their legal solution tree rather than an unrelated engine suggestion. The existing Puzzle Settings picker now offers queen, rook, bishop and knight promotions.

ChessPerfect server 3.5.0 returns HTTP426 with an explicit message and `https://chessperfect.com/puzzles` alternative to older clients before serving an unsupported puzzle. Missing full-line submissions for multi-move provider puzzles are rejected before any result or rating write. Correct first moves are never silently recorded as failures. Installed old native applications must use the web alternative until a compatible Android update is distributed. A source commit alone does not update installed applications.

Validation: exact Expo57 versioned documentation read; TypeScript check; changed-file ESLint; seven submission-history/promotion tests. Run `node --experimental-strip-types --test src/lib/puzzle-submission.test.mjs`. Native emulator/device UI and signed Android release checks remain required before publishing the app update. This worktree excludes the original checkout’s active classroom edits.
