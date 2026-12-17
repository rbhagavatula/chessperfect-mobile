import {test} from 'node:test';
import assert from 'node:assert/strict';
import {puzzleSubmission} from './puzzle-submission.ts';
test('submits every player move and forced reply without truncating the solution',()=>{
 const line=['g8g7','d5e5','f6e5'];const payload=puzzleSubmission(line[0],line,true,true);assert.deepEqual(payload,{submittedMoveUci:'g8g7',submittedLine:line,firstAttempt:true,solved:true});line.push('a1a2');assert.equal(payload.submittedLine.length,3);
});
for(const piece of ['q','r','b','n'])test('retains '+piece+' promotion in the submitted line',()=>{const move='a7a8'+piece;assert.equal(puzzleSubmission(move,[move],true,true).submittedLine[0],move);});
test('retains repeated-attempt and failure metadata without claiming success',()=>{const payload=puzzleSubmission('e2e4',['e2e4'],false,false);assert.equal(payload.firstAttempt,false);assert.equal(payload.solved,false);assert.equal('solved' in puzzleSubmission('e2e4',['e2e4'],true,null),false);});
test('refuses missing or mismatched history before sending a misleading first-move-only result',()=>{assert.throws(()=>puzzleSubmission('e2e4',[],true,true));assert.throws(()=>puzzleSubmission('e2e4',['d2d4'],true,true));});
