import test from 'node:test';
import assert from 'node:assert/strict';
import { getAnantaState, youtubeUrl } from '../src/data/ananta-state.ts';

const config={anantaLive:false,channelUrl:null,featuredYoutubeId:null,notificationsEnabled:false,playlistUrls:{},levelUrls:{}};
// Isolated test fixtures only; never imported by the production content model.
const episode={title:'Fixture',description:'Fixture',abstract:'Fixture',speaker:null,pillarTags:[3],level:1,playlist:3,date:'2026-01-01',youtubeId:'abcdefghijk',poster:{src:'/local.jpg',width:1280,height:720,format:'jpg'},status:'published'};
test('prelaunch exposes no videos even if episode data has been prepared',()=>{
 assert.deepEqual(getAnantaState(config,[episode]),{live:false,featured:null,published:[]});
});
test('a data-only launch exposes the selected episode and real published count',()=>{
 const state=getAnantaState({...config,anantaLive:true,channelUrl:'https://www.youtube.com/@example',featuredYoutubeId:episode.youtubeId,playlistUrls:{3:'https://www.youtube.com/playlist?list=example'}},[episode,{...episode,status:'planned'}]);
 assert.equal(state.live,true);assert.equal(state.featured,episode);assert.equal(state.published.length,1);
});
test('live cannot ship with missing channel, malformed video or missing local poster',()=>{
 assert.throws(()=>getAnantaState({...config,anantaLive:true},[]),/channel URL/);
 const live={...config,anantaLive:true,channelUrl:'https://www.youtube.com/@example',featuredYoutubeId:episode.youtubeId};
 assert.throws(()=>getAnantaState(live,[]),/published episode/);
 assert.throws(()=>getAnantaState(live,[{...episode,youtubeId:'invalid'}]),/valid video ID/);
 assert.throws(()=>getAnantaState(live,[{...episode,poster:null}]),/local poster/);
});
test('channel/playlist links reject unsafe or lookalike destinations',()=>{
 for(const value of ['javascript:alert(1)','https://youtube.com.evil.test/@channel','http://youtube.com/@channel','https://attacker@youtube.com/@channel','https://youtube.com/'])assert.throws(()=>youtubeUrl(value));
});
