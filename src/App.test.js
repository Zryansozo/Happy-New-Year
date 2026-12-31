import {chapters,midnight,poems} from './content';
test('the chronology uses the writing date, then the filename for undated pages',()=>{
 expect(chapters).toHaveLength(18);
 expect(chapters[5][0]).toContain('March 25');
 expect(chapters[12][0]).toContain('December 11');
 expect(poems[1][0]).toBe('Feb 17');
 expect(poems[6][0]).toBe('Apr 27');
 expect(poems[8][0]).toBe('Jul 1');
 expect(poems[12][0]).toBe('Dec 19');
 expect(poems[13][1]).toEqual(chapters[14][1]);
 expect(new Date(midnight).toISOString()).toBe('2026-12-31T18:30:00.000Z');
});
test('all source pages and complete letters are present',()=>{
 expect(poems.flatMap(p=>p[3])).toEqual(Array.from({length:19},(_,i)=>i));
 expect(poems[4][2]).toEqual(poems[10][2]);
 expect(poems[10][2]).toContain('With love,\nAryan');
 expect(poems[13][2].split('\n\n')).toHaveLength(16);
 expect(poems[9][2]).toContain('SORRY FOR RANTING');
});