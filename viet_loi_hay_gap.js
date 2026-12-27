/* KHO LỖI NGƯỜI VIỆT HAY GẶP — chạy NGAY TRÊN MÁY (không gửi bài đi đâu), dùng chung với LanguageTool ở trang Luyện viết.
   Thêm 2026-12-20: học viên viết «He wants to go to swimming» mà LanguageTool không báo lỗi → trang tự bắt thêm các lỗi quen thuộc (go to + V-ing, want + V-ing, enjoy + to V, giới từ sai…).
   Mỗi luật: id · re (regex, cờ g i) · hint (gợi ý NGẮN, KHÔNG lộ đáp án) · msg (giải thích đầy đủ, hiện ở «Cách 2») · rep (hàm trả chuỗi sửa hoặc mảng; null = chỉ tô, không tự sửa)
   · bad [[câu sai, câu sửa đúng]] · good [câu đúng, không được báo]. code/test_viet_loi.js kiểm: mọi câu bad bị bắt và sửa ra đúng câu mong đợi, mọi câu good KHÔNG bị bắt, và KHÔNG luật nào báo lỗi trên các câu ví dụ của chính site (kho câu đã soát).
   Luật chỉ bắt mẫu RẤT chắc chắn (ít báo nhầm): thà bỏ sót còn hơn dạy sai. ✏️ do người soạn lập, chưa đối chiếu Cambridge — mỗi luật ghi đúng quy tắc phổ biến, chỗ nào còn ngoại lệ thì không đưa vào. */
(function(){
  var G2B = {going:'go',doing:'do',eating:'eat',drinking:'drink',playing:'play',watching:'watch',learning:'learn',studying:'study',working:'work',reading:'read',writing:'write',speaking:'speak',swimming:'swim',travelling:'travel',traveling:'travel',buying:'buy',having:'have',being:'be',making:'make',taking:'take',seeing:'see',living:'live',sleeping:'sleep',cooking:'cook',running:'run',walking:'walk',talking:'talk',helping:'help',visiting:'visit',trying:'try',getting:'get',coming:'come',staying:'stay',leaving:'leave',looking:'look',spending:'spend',using:'use'};
  var B2G = {}; Object.keys(G2B).forEach(function(k){ if(!B2G[G2B[k]]) B2G[G2B[k]] = k; });
  var ALT = Object.keys(G2B).join('|'), BASES = Object.keys(B2G).join('|');
  function keepCase(src, out){ return /^[A-Z]/.test(src) ? out.charAt(0).toUpperCase() + out.slice(1) : out; }
  var DO_OF = {make:'do',makes:'does',made:'did',making:'doing'}, MAKE_OF = {do:'make',does:'makes',did:'made',doing:'making'};
  var TURN = {open:'turn on',opens:'turns on',opened:'turned on',opening:'turning on',close:'turn off',closes:'turns off',closed:'turned off',closing:'turning off'};
  var TO_BE = {i:'am',he:'is',she:'is',it:'is',we:'are',they:'are',you:'are'};

  var RULES = [
    { id:'go-to-ving', re:/\b(go|goes|went|gone|going) to (swimming|shopping|fishing|camping|running|jogging|hiking|dancing|skiing|cycling|sailing|climbing|walking|surfing|skating|bowling|sightseeing)\b(?=[\s]*(?:[.,;!?]|$)|\s+(?:every|last|next|this|that|yesterday|today|tonight|tomorrow|now|again|after|before|and|but|since|during|early|late|together|to|at|in|on|with|for|the|an?|my|your|his|her|our|their)\b)/gi,
      hint:'Hoạt động đi với go: có cần «to» không?', msg:'go + V-ing (KHÔNG có to) khi nói về hoạt động: go swimming, go shopping. «go to» chỉ đi với nơi chốn (go to the pool).',
      rep:function(m){ return m[1] + ' ' + m[2]; },
      bad:[['He wants to go to swimming.','He wants to go swimming.'],['We went to shopping yesterday.','We went shopping yesterday.']],
      good:['He wants to go swimming.','I go to school every day.','We are going to the pool.','She is going to swimming class.','We went to shopping malls on Saturday.','They go to dancing school every week.','He went to skiing resorts.','He goes to climbing gyms.'] },
    { id:'want-ving', re:new RegExp('\\b(want|wants|wanted) (' + ALT + ')\\b(?=[\\s]*(?:[.,;!?]|$)|\\s+(?:to|at|in|on|with|for|the|an?|my|your|his|her|our|their|this|that|it|them|him|me|us|home|up|out|more|some|English|abroad|there|here|now|today|tomorrow|again|shopping|swimming|hiking|fishing|camping|jogging|running|playing|outside|inside|together|early|late)\\b)','gi'),
      hint:'Sau want là dạng nào của động từ?', msg:'want + to V (nguyên mẫu CÓ to), không dùng V-ing: want to go, không «want going».',
      rep:function(m){ return m[1] + ' to ' + G2B[m[2].toLowerCase()]; },
      bad:[['I want going home.','I want to go home.'],['She wants learning English.','She wants to learn English.']],
      good:['I want to go home.','I want a coffee.','She wants nothing.','I want running shoes.','She wants cooking lessons.','I want reading glasses.','They want walking sticks.','We want reading time.','I want playing cards.'] },
    { id:'enjoy-to-v', re:new RegExp('\\b(enjoy|enjoys|enjoyed|finish|finishes|finished|avoid|avoids|avoided|suggest|suggests|consider|considers|practise|practises|practised) to (' + BASES + ')\\b','gi'),
      hint:'Sau động từ này dùng to V hay V-ing?', msg:'enjoy / finish / avoid / suggest / consider / practise + V-ing (không dùng to V): enjoy swimming, finish working.',
      rep:function(m){ return m[1] + ' ' + B2G[m[2].toLowerCase()]; },
      bad:[['I enjoy to swim.','I enjoy swimming.'],['She finished to work at six.','She finished working at six.']],
      good:['I enjoy swimming.','I want to swim.','He avoided the traffic.','He is considered to be a genius.'] },
    { id:'modal-to', re:/(?<!\b(?:the|a|his|her|my|your|our|their|free|strong|iron|political|good) )\b(can|could|should|must|will|would|may|might|shall) to (be|go|do|have|see|make|take|get|come|help|use|know|find|give|say|tell|work|buy|eat)\b/gi,
      hint:'Sau động từ khuyết thiếu có dùng «to» không?', msg:'Sau can / could / should / must / will / would / may / might là động từ NGUYÊN MẪU không có to: can go, không «can to go».',
      rep:function(m){ return m[1] + ' ' + m[2]; },
      bad:[['You can to go now.','You can go now.']], good:['You can go now.','I want to go.','You have to go.','He lost the will to go on.'] },
    { id:'look-forward-to-v', re:new RegExp('\\blook(s|ed|ing)? forward to (' + BASES + ')\\b','gi'),
      hint:'«to» trong cụm này là giới từ hay là to V?', msg:'look forward to + V-ing (hoặc danh từ): to ở đây là GIỚI TỪ, nên sau nó dùng V-ing: I look forward to seeing you.',
      rep:function(m){ return 'look' + (m[1] || '') + ' forward to ' + B2G[m[2].toLowerCase()]; },
      bad:[['I look forward to see you.','I look forward to seeing you.']], good:['I look forward to seeing you.','I look forward to the trip.'] },
    { id:'depend-of', re:/\bdepend(s|ed|ing)? of\b/gi, hint:'Giới từ đi với depend?', msg:'depend ON (phụ thuộc vào): It depends on the weather.',
      rep:function(m){ return 'depend' + (m[1] || '') + ' on'; }, bad:[['It depends of the weather.','It depends on the weather.']], good:['It depends on the weather.'] },
    { id:'discuss-about', re:/\bdiscuss(es|ed|ing)? about\b/gi, hint:'Discuss có đi với giới từ không?', msg:'discuss + tân ngữ trực tiếp, KHÔNG có about: discuss the plan. (Danh từ thì được: have a discussion about the plan.)',
      rep:function(m){ return 'discuss' + (m[1] || ''); }, bad:[['We discussed about the plan.','We discussed the plan.']], good:['We discussed the plan.','We had a discussion about the plan.'] },
    { id:'interested-on', re:/\binterested (on|at|about)\b/gi, hint:'Giới từ đi với interested?', msg:'interested IN (quan tâm đến): I am interested in music.',
      rep:function(){ return 'interested in'; }, bad:[['I am interested on music.','I am interested in music.']], good:['I am interested in music.'] },
    { id:'good-in', re:/\b(good|bad|better|best|worse|worst) in (English|maths?|mathematics|cooking|singing|speaking|writing|drawing|swimming|sports|science|history|languages)\b/gi,
      hint:'Giới từ đi với «giỏi / kém về…»?', msg:'good / bad AT + môn hoặc kỹ năng: good at English, bad at maths.',
      rep:function(m){ return m[1] + ' at ' + m[2]; }, bad:[['She is good in English.','She is good at English.']], good:['She is good at English.','He is in the team.'] },
    { id:'married-with', re:/\bmarried with\b(?!\s+(?:children|kids|child|\d|two|three|four))/gi, hint:'Giới từ đi với married?', msg:'be married TO ai đó: She is married to a teacher.',
      rep:function(){ return 'married to'; }, bad:[['She is married with a teacher.','She is married to a teacher.']], good:['She is married to a teacher.','They are married with two children.'] },
    { id:'arrive-to', re:/\barrive(s|d|ing)? to\b(?!\s+(?:find|see|discover|learn|hear|be|meet))/gi, hint:'Giới từ đi với arrive?', msg:'arrive IN + thành phố / nước, arrive AT + nơi nhỏ (ga, sân bay, nhà): arrive in Hanoi, arrive at the station. Không dùng «arrive to».',
      rep:function(m){ return ['arrive' + (m[1] || '') + ' in', 'arrive' + (m[1] || '') + ' at']; }, bad:[['We arrived to Hanoi at noon.','We arrived in Hanoi at noon.']], good:['We arrived in Hanoi at noon.','He wants to arrive early.','We arrived to find the door locked.'] },
    { id:'afraid-from', re:/\bafraid (from|about)\b/gi, hint:'Giới từ đi với afraid?', msg:'afraid OF (sợ cái gì): I am afraid of dogs.',
      rep:function(){ return 'afraid of'; }, bad:[['I am afraid from dogs.','I am afraid of dogs.']], good:['I am afraid of dogs.'] },
    { id:'different-with', re:/\bdifferent with\b/gi, hint:'Giới từ đi với different?', msg:'different FROM (khác với): This is different from that.',
      rep:function(){ return 'different from'; }, bad:[['This is different with that.','This is different from that.']], good:['This is different from that.'] },
    { id:'similar-with', re:/\bsimilar with\b/gi, hint:'Giới từ đi với similar?', msg:'similar TO (giống với): This is similar to that.',
      rep:function(){ return 'similar to'; }, bad:[['This is similar with that.','This is similar to that.']], good:['This is similar to that.'] },
    { id:'listen-no-to', re:/\blisten(s|ed|ing)? (music|the music|radio|the radio|songs?|podcasts?|him|her|me|them|us|you)\b/gi, hint:'Listen có cần giới từ không?', msg:'listen TO + ai / cái gì: listen to music, listen to me. Không có to thì sai.',
      rep:function(m){ return 'listen' + (m[1] || '') + ' to ' + m[2]; }, bad:[['I listen music every night.','I listen to music every night.']], good:['I listen to music every night.','Listen to me.'] },
    { id:'wait-no-for', re:/\bwait(s|ed|ing)? (me|us)\b/gi, hint:'Wait + ai: có cần giới từ không?', msg:'wait FOR + ai / cái gì (đợi ai): wait for me.',
      rep:function(m){ return 'wait' + (m[1] || '') + ' for ' + m[2]; }, bad:[['Please wait me here.','Please wait for me here.']], good:['Please wait for me here.'] },
    { id:'say-me', re:/\bsay (me|us)\b/gi, hint:'Say hay tell khi có người nghe?', msg:'tell + người nghe (tell me), hoặc say TO + người (say to me). Không nói «say me».',
      rep:function(m){ return ['tell ' + m[1], 'say to ' + m[1]]; }, bad:[['Please say me the truth.','Please tell me the truth.']], good:['Please tell me the truth.','Please say it again.','Say her name.','She had to wait her turn.'] },
    { id:'borrow-me', re:/\bborrow (me|us)\b/gi, hint:'Borrow hay lend?', msg:'lend + người (cho ai mượn), borrow = đi mượn. Cho mượn: Can you lend me your pen?',
      rep:function(m){ return 'lend ' + m[1]; }, bad:[['Can you borrow me your pen?','Can you lend me your pen?']], good:['Can you lend me your pen?','Can I borrow your pen?','Can I borrow her pen?'] },
    { id:'explain-me', re:/\bexplain(s|ed|ing)? (me|us)\b/gi, hint:'Explain + người nghe: có đúng mẫu câu không?', msg:'explain + vật + TO + người: explain the problem to me. Không nói «explain me».',
      rep:null, bad:[['Can you explain me this word?','Can you explain me this word?']], good:['Can you explain this word to me?'] },
    { id:'years-old', re:/\b(I|he|she|it|we|they|you) (have|has) (\d{1,3}) years? old\b/gi, hint:'Nói tuổi: dùng have hay be?', msg:'Tuổi dùng BE: I am 25 years old (không dùng have).',
      rep:function(m){ return m[1] + ' ' + TO_BE[m[1].toLowerCase()] + ' ' + m[3] + ' years old'; }, bad:[['I have 25 years old.','I am 25 years old.']], good:['I am 25 years old.','I have 2 old books.'] },
    { id:'make-homework', re:/\b(make|makes|made|making) (the |my |his |her |your |our |their )?(homework|housework|the dishes)\b(?!\s+(?:more|less|easier|harder|simpler|fun|boring|engaging|interesting|easy|difficult|an?\s+(?!lot|bit|little)\w+|assignments?|packets?|sheets?|worksheets?|tasks?|policy|policies|schedules?|problems?|questions?|looks?|seems?|feels?|for\s+(?:my|his|her|their|the|our)\s+(?:students|pupils|class|kids|children)))/gi, hint:'Homework đi với make hay do?', msg:'do homework / do housework / do the dishes (không dùng make).',
      rep:function(m){ return DO_OF[m[1].toLowerCase()] + ' ' + (m[2] || '') + m[3]; }, bad:[['I make my homework every day.','I do my homework every day.'],['I make homework for two hours.','I do homework for two hours.']], good:['I do my homework every day.','Teachers can make homework more engaging.','I make homework for my students.','Do not make homework a punishment.','She makes housework look easy.'] },
    { id:'do-mistake', re:/\b(do|does|did|doing) (a |an |the |some )?(mistakes?|decisions?)\b/gi, hint:'Cụm này đi với do hay make?', msg:'make a mistake, make a decision, make friends, make money (không dùng do).',
      rep:function(m){ return MAKE_OF[m[1].toLowerCase()] + ' ' + (m[2] || '') + m[3]; }, bad:[['I did a mistake.','I made a mistake.']], good:['I made a mistake.','I do my best.','Does money matter?'] },
    { id:'open-the-light', re:/\b(open|opens|opened|opening|close|closes|closed|closing) (the |my |a )?(light|lights|tv|television|fan|air conditioner|radio)\b(?![\s-]+(?:box|cover|shop|station|show|program|programme|room|cabinet|studio|weight|bulb|switch|dealer|store|channel))/gi, hint:'Bật / tắt thiết bị: dùng động từ nào?', msg:'Bật thiết bị: turn on the light / the TV; tắt: turn off (không dùng open / close).',
      rep:function(m){ return TURN[m[1].toLowerCase()] + ' ' + (m[2] || '') + m[3]; }, bad:[['Please open the light.','Please turn on the light.']], good:['Please turn on the light.','Please open the door.','They opened a radio station.','He opened the TV show.'] },
    { id:'go-to-home', re:/\b(go|goes|went|going|come|comes|came|coming|get|gets|got|getting|back) to home\b(?!\s+(?:page|screen|plate|button|office|base|team))/gi, hint:'Home có đi với «to» không?', msg:'go home, come home, get home, back home (home là trạng từ nên KHÔNG thêm to).',
      rep:function(m){ return m[1] + ' home'; }, bad:[['I go to home at six.','I go home at six.']], good:['I go home at six.','I went to his home.','Please go to home page.'] },
    { id:'at-the-night', re:/\bat the night\b/gi, hint:'Cách nói «vào ban đêm»?', msg:'at night (không có the): I work at night.',
      rep:function(){ return 'at night'; }, bad:[['I work at the night.','I work at night.']], good:['I work at night.'] },
    { id:'i-very-like', re:/\bI very (like|love|enjoy|want|hate)\b/gi, hint:'Very có đứng trước động từ được không?', msg:'very đi với tính từ / trạng từ; với động từ dùng really hoặc «very much»: I really like it / I like it very much.',
      rep:function(m){ return 'I really ' + m[1]; }, bad:[['I very like this song.','I really like this song.']], good:['I really like this song.','I am very happy.'] },
    { id:'since-duration', re:/\bsince (\d{1,3}|a few|several|two|three|four|five|six|seven|eight|nine|ten) (years?|months?|weeks?|days?|hours?)\b(?! ago)/gi, hint:'Since hay for với khoảng thời gian?', msg:'for + KHOẢNG thời gian (for two years); since + MỐC thời gian (since 2020).',
      rep:function(m){ return 'for ' + m[1] + ' ' + m[2]; }, bad:[['I have lived here since 2 years.','I have lived here for 2 years.']], good:['I have lived here for 2 years.','I have lived here since 2020.'] },
    { id:'people-is', re:/\bpeople is\b/gi, hint:'People đi với is hay are?', msg:'people là danh từ số nhiều: people are, không «people is».',
      rep:function(){ return 'people are'; }, bad:[['Many people is waiting.','Many people are waiting.']], good:['Many people are waiting.'] },
    { id:'he-dont', re:/\b(he|she|it) (don['’]t|do not)\b/gi, hint:'Phủ định với he / she / it?', msg:'he / she / it dùng doesn\'t (does not), không dùng don\'t.',
      rep:function(m){ return m[1] + ' ' + (/^do not$/i.test(m[2]) ? 'does not' : "doesn't"); }, bad:[["She don't like coffee.","She doesn't like coffee."]], good:["She doesn't like coffee.","They don't like coffee."] },
    { id:'more-er', re:/\bmore (better|easier|bigger|cheaper|faster|taller|older|smaller|harder|larger|stronger|happier|worse)\b/gi, hint:'So sánh hơn: có dùng cả more lẫn -er không?', msg:'Tính từ đã có dạng so sánh (better, easier, bigger…) thì KHÔNG thêm more.',
      rep:function(m){ return m[1]; }, bad:[['This is more better.','This is better.']], good:['This is better.','This is more beautiful.'] },
    { id:'i-am-agree', re:/\bI(?: am|['’]m) agree\b/gi, hint:'Agree là động từ hay tính từ?', msg:'agree là ĐỘNG TỪ: I agree (không dùng am / is / are).',
      rep:function(){ return 'I agree'; }, bad:[['I am agree with you.','I agree with you.']], good:['I agree with you.'] },
    { id:'uncountable-s', re:/\b(informations|advices|furnitures|equipments|homeworks|luggages|baggages|knowledges)\b/gi, hint:'Danh từ này đếm được không?', msg:'Danh từ KHÔNG đếm được không thêm -s: information, advice, furniture, equipment, homework, luggage, knowledge.',
      rep:function(m){ return /(\d+|two|three|four|five|six|seven|eight|nine|ten|many|several) $/i.test(m.input.slice(0, m.index)) ? null : keepCase(m[1], m[1].slice(0, -1)); }, bad:[['I need some informations.','I need some information.']], good:['I need some information.'] },
    { id:'a-uncountable', re:/\b(a|an) (information|advice|furniture|equipment|homework|luggage|knowledge|traffic|progress)(?=\s*(?:[.,;!?]|$)|\s+(?:about|on|for|to|from|but|or|that|because)\b)/gi, hint:'A / an đi với danh từ đếm được. Danh từ này có đếm được không?', msg:'Danh từ không đếm được không dùng a / an: dùng some, a piece of…: a piece of advice, some information.',
      rep:null, bad:[['She gave me an advice.','She gave me an advice.']], good:['She gave me some advice.','She gave me a piece of advice.'] },
    { id:'much-many', re:/\bmuch (people|books|friends|students|cars|things|apples|days|children|questions|mistakes|problems)\b/gi, hint:'Much hay many?', msg:'many + danh từ đếm được số nhiều (many people); much + danh từ không đếm được (much water).',
      rep:function(m){ return 'many ' + m[1]; }, bad:[['There are much people here.','There are many people here.']], good:['There are many people here.','There is much water.'] },
    { id:'many-much', re:/\bmany (water|money|time|rice|food|advice|information|homework|traffic|milk|sugar)\b/gi, hint:'Many hay much?', msg:'much + danh từ không đếm được (much water, much time); many chỉ đi với danh từ đếm được.',
      rep:function(m){ return 'much ' + m[1]; }, bad:[['I do not have many time.','I do not have much time.']], good:['I do not have much time.','I have many friends.'] }
  ];

  function repsOf(rule, m){ var r = rule.rep ? rule.rep(m) : null; if(r == null) return []; return (Array.isArray(r) ? r : [r]).map(function(x){ return keepCase(m[0], x); }); }
  window.VIET_RULES = RULES;
  // trả về danh sách {o, l, cat:'LOCAL', it:'grammar', short, msg, reps, id} — cùng dạng với kết quả LanguageTool của trang Luyện viết
  window.vietLocalMatches = function(text){
    var out = [];
    RULES.forEach(function(rule){
      var re = new RegExp(rule.re.source, rule.re.flags.indexOf('g') >= 0 ? rule.re.flags : rule.re.flags + 'g'), m;
      while((m = re.exec(text)) !== null){
        if(m[0].length === 0){ re.lastIndex++; continue; }
        out.push({o:m.index, l:m[0].length, cat:'LOCAL', it:'grammar', short:rule.hint, msg:rule.msg, reps:repsOf(rule, m).slice(0, 3), id:rule.id});
      }
    });
    out.sort(function(a, b){ return a.o - b.o || b.l - a.l; });
    var res = [], last = 0;                                   // bỏ chỗ chồng lấn: giữ luật đứng trước
    out.forEach(function(x){ if(x.o >= last){ res.push(x); last = x.o + x.l; } });
    return res;
  };
})();
