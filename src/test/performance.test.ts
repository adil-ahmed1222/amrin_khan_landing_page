import { describe,expect,it } from 'vitest';
import { performanceMode } from '../lib/performance';
const desktop={reduced:false,fine:true,desktop:true,cores:8,memory:8};
describe('device-aware couture motion',()=>{
 it('keeps desktop smooth motion',()=>expect(performanceMode(desktop)).toEqual({lite:false,smooth:true,parallax:true,cursor:true}));
 it('uses native scrolling on touch',()=>expect(performanceMode({...desktop,fine:false}).smooth).toBe(false));
 it('disables parallax below desktop',()=>expect(performanceMode({...desktop,desktop:false}).parallax).toBe(false));
 it('uses lite mode on four cores',()=>expect(performanceMode({...desktop,cores:4}).lite).toBe(true));
 it('uses lite mode with four GB memory',()=>expect(performanceMode({...desktop,memory:4}).lite).toBe(true));
 it('respects Save-Data',()=>expect(performanceMode({...desktop,saveData:true}).smooth).toBe(false));
 it('respects reduced motion',()=>expect(performanceMode({...desktop,reduced:true}).cursor).toBe(false));
});
