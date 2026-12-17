export function puzzleSubmission(firstMove: string, line: readonly string[], firstAttempt: boolean, solved: boolean | null) {
 if(!line.length || line[0] !== firstMove) throw new Error('Puzzle solution history is incomplete. Reset and retry.');
 return {submittedMoveUci:firstMove,submittedLine:[...line],firstAttempt,...(solved===null?{}:{solved})};
}
