window.VOCAB_GROUPS = window.VOCAB_GROUPS || {};
(function(){
  const BODY_SUBS = [
    {id:'head', label:'🙂 Đầu & mặt', note:'Bảng từ về bộ phận cơ thể: đầu và mặt → thân và tay chân → bên trong. Bấm một hàng để xem thẻ từ + cụm. ✏️ Chưa đối chiếu Cambridge toàn bộ.', words:['head','hair','forehead','eyebrow','eyelid','eyelash','eye','ear','nose','mouth','lip','tongue','tooth','chin','neck','throat','skin']},
    {id:'limbs', label:'🧍 Thân, tay & chân', words:['shoulder','arm','elbow','wrist','hand','finger','thumb','chest','back','waist','hip','thigh','leg','knee','ankle','foot','heel','toe']},
    {id:'inside', label:'🫀 Bên trong cơ thể', words:['bone','joint','muscle','spine','heart','lung','stomach','liver','kidney','brain','blood']}];
  window.VOCAB_GROUPS.body = {subs:BODY_SUBS.concat([{id:'look', label:'✨ Ngoại hình', words:['handsome','baldness']}])};
  window.VOCAB_GROUPS.health = {subs:[
    {id:'pain', label:'🩹 Cơn đau — cấp độ & kiểu đau',
      note:'Thang 7 bậc tham khảo từ NHẸ đến DỮ DỘI (xanh → đỏ), xếp chủ yếu theo mức độ; thứ tự chỉ là gợi ý của người soạn vì từ loại khác nhau (danh từ / động từ) và mức thật tùy ngữ cảnh. Bên dưới là bảng KIỂU đau (nhói, âm ỉ, giật, rát…) và đau theo bộ phận — kiểu đau không phải mức độ. Hỏi mức đau: «How bad is the pain?» · «On a scale of one to ten, how bad is it?» · nói mức: mild (nhẹ) · moderate (vừa) · severe (nặng) · unbearable (không chịu nổi) — các từ này đều có trong bảng bên dưới. Cách xếp bậc do người soạn lập theo mức hay gặp, KHÔNG phải thang chính thức; chưa đối chiếu Cambridge.',
      scale:[
        {w:'discomfort', ex:'I feel a little discomfort in my back.', exVN:'Tôi thấy hơi khó chịu ở lưng.'},
        {w:'sore', ex:'My muscles are sore after the gym.', exVN:'Cơ tôi ê ẩm sau khi tập gym.'},
        {w:'hurt', vn:'đau, bị đau (động từ dùng chung: It hurts)', ex:'My leg hurts when I walk.', exVN:'Chân tôi đau khi tôi đi bộ.'},
        {w:'ache', ex:'My back aches when I sit too long.', exVN:'Lưng tôi nhức khi ngồi lâu.'},
        {w:'pain', vn:'cơn đau (cách nói chung nhất)', ex:'I am in pain. I need a doctor.', exVN:'Tôi đang đau. Tôi cần gặp bác sĩ.'},
        {w:'severe pain', ex:'I have severe pain in my lower back.', exVN:'Tôi bị đau dữ dội ở lưng dưới.'},
        {w:'agony', ex:'He was in agony after the fall.', exVN:'Anh ấy đau đớn tột cùng sau cú ngã.'}],
      words:['pain','ache','sore','hurt','dull pain','throbbing','burning','cramp','stiff','headache','toothache','stomach ache','backache','earache','sore throat','chest pain','discomfort','sharp pain','severe pain','agony','painful','tender','numb','sting','unbearable','mild','moderate','severe']},
    {id:'illness', label:'🦠 Bệnh thường gặp', words:['a cold','the flu','asthma','allergy','diabetes','infection','food poisoning','high blood pressure','migraine','pneumonia']},
    {id:'symptom', label:'🌡 Triệu chứng', words:['symptom','fever','temperature','cough','sneeze','runny nose','blocked nose','nausea','vomit','diarrhoea','rash','itchy','swollen','shiver','dizzy','ill','sick']},
    {id:'injury', label:'🤕 Chấn thương', words:['injury','sprain','strain','bruise','cut','fracture','bandage']},
    {id:'care', label:'💊 Thuốc & khám chữa bệnh', words:['pill','medicine','prescription','painkiller','antibiotic','injection','take a pill','vitamin','pharmacy','treat','treatment','medical attention','recover','check-up','surgery','appointment','doctor','nurse','dentist','hospital','ambulance']},
    {id:'body', label:'🧍 Cơ thể người (xem bảng đầy đủ ở chủ đề «Cơ thể & ngoại hình»)', words:['lung','heart','liver','kidney','brain','joint','spine','throat','blood']},
    {id:'fit', label:'🏋️ Tập luyện & thể lực', words:['exercise','workout','warm up','cool down','stretch','muscle','lift weights','cardio','strength training','push-up','sit-up','squat','plank','personal trainer','burn calories','six-pack','biceps','abs','stamina','treadmill','dumbbell','protein','rep']},
    {id:'vital', label:'🫁 Hơi thở & nhịp cơ thể', words:['breath','breathe','inhale','exhale','sigh','yawn','snore','sweat','pulse','hiccup','sleepy','asleep']},
    {id:'life', label:'🥗 Lối sống lành mạnh', words:['healthy','put on weight','take a rest / get some rest']}]};
})();

(function(){
  const G = window.VOCAB_GROUPS, REST = function(label){ return {id:'khac', label:label || '📦 Khác', words:'*'}; };   // hàm: mỗi chủ đề một đối tượng riêng (không dùng chung)
  G.pets = {subs:[
    {id:'care', label:'🏠 Nuôi & chăm thú cưng', words:['pet','adopt','shelter','cage','feed','own','toy','walk my dog / take my dog for a walk','vet','leash','collar','breed','stray','tame','domestic','allergy','allergic']},
    {id:'common', label:'🐶 Thú cưng thường gặp', words:['dog','cat','puppy','kitten','bird','parrot','rabbit','hamster','goldfish','fish / fishes']},
    {id:'behave', label:'🐾 Hành vi & tính cách', words:['obey','bark','wag','tease','greet','smart','cute']},
    {id:'parts', label:'🦴 Bộ phận & đặc điểm cơ thể', words:['paw','tail','fur','feather','bone','chicken bone','spot','male']},
    {id:'farm', label:'🐄 Gia súc, gia cầm & thịt', words:['chicken','cow','ox','beef','pig','pork','lamb','sheep','goat','duck','rooster','hen','buffalo','horse']},
    {id:'wild', label:'🦁 Thú hoang dã & sở thú', words:['elephant','tiger','lion','monkey','bear','snake','frog','crocodile','deer','fox','wolf','giraffe','panda','owl','eagle','squirrel','bat','mouse','rat','zoo','wild']},
    {id:'sea', label:'🌊 Sinh vật dưới nước', words:['dolphin','whale','shark','octopus','crab','shrimp','turtle']},
    {id:'bug', label:'🐛 Côn trùng & sinh vật nhỏ', words:['gecko','cricket','worm','butterfly','bee','ant','mosquito','fly','spider','cockroach','insect','lizard','snail']},
    {id:'class', label:'🔬 Phân loại động vật', words:['animal','predator','prey','nocturnal','herbivore','carnivore','mammal','endangered']}, REST()]};
  G.home = {subs:[
    {id:'rooms', label:'🚪 Phòng & khu vực', words:['bathroom','restroom','dining room','kitchen','bedroom','garage','basement','ground floor','loft','mezzanine','living room','guest room','balcony','yard']},
    {id:'struct', label:'🧱 Cấu trúc nhà', words:['ceiling','fence','window','door','stairs','roof','wall','floor']},
    {id:'place', label:'🏢 Nhà ở & thuê nhà', words:['apartment','building','landlord','tenant','move in','neighbourhood','empty']},
    {id:'furn', label:'🛋 Nội thất', words:['furniture','armchair','couch','sofa','shelf','bookshelf','drawer','chest of drawers','cupboard','cabinet','desk','stool','bench','bed','bunk bed','mattress','pillow','rug','carpet','coffee table','bedside table','dressing table','dining table','shoe rack','table']},
    {id:'use', label:'🔧 Đồ dùng & sinh hoạt', words:['curtain','lamp','fridge','take a bath / have a bath / have a shower']}, REST()]};
  G.work = {subs:[
    {id:'jobs', label:'👔 Vai trò & chức danh', words:['officer','COO','front office','back office','boss','manager','colleague','employee','customer']},
    {id:'time', label:'⏰ Giờ giấc & lịch làm việc', words:['shift','day off','off day','holiday','on time','take a break','deadline','schedule','routine','daily routine','get off work']},
    {id:'event', label:'📅 Họp & sự kiện', words:['attend','join','hold','organize','host','meeting','conference','workshop','roadshow','interview']},
    {id:'check', label:'🔍 Kiểm tra & mẫu', words:['random check','random sampling','sample','experiment']},
    {id:'task', label:'📝 Công việc & nhiệm vụ', words:['work','task','assign','take effort','job','project','report','office','prepare']},
    {id:'homew', label:'🏠 Việc nhà, bài tập & vận động', words:['housework','homework','do exercise']},
    {id:'career', label:'📈 Lương & thăng tiến', words:['salary','promotion','resign']},
    {id:'tech', label:'💻 Công cụ làm việc', words:['email','website','projector','password']},
    {id:'effect', label:'🎯 Ảnh hưởng & trì hoãn', words:['influence','affect','effect','impact','postpone','procrastinate']}, REST()]};
  G.food = {subs:[
    {id:'meals', label:'🍽 Bữa ăn & ăn uống', words:['meal','breakfast','lunch','dinner','snack','eat','drink','have (a meal / a drink)','take a bite','bite','chew','swallow','food','dish']},
    {id:'ing', label:'🥬 Nguyên liệu & thực phẩm', words:['ingredient','bread','loaf','meat','dairy','seafood','rice','salt','wheat','flour','vegetable','fruit','sugar','egg','noodle','cheese','tomato','chocolate','sauce','fish sauce']},
    {id:'dishes', label:'🍲 Món ăn & đồ uống', words:['soup','sandwich','cake','steak','stew','fries','combo','appetizer','main course','dessert','juice','coffee','still water','liquid','speciality','cuisine','banquet','fried rice','spring roll','noodle soup','hot pot','porridge','omelette','salad','curry','pasta','dumpling','pancake','sushi','pizza','hamburger','sausage']},
    {id:'cook', label:'🍳 Nấu nướng (động từ)', words:['chop','boil','fry','bake','roast','grill','stir','slice','peel','pour','heat up','steamed','simmer','steam','stir-fry','deep-fry','marinate','season','mix','whisk','knead','grate','mince','dice','drain','mash','melt','preheat','blend','sprinkle','spread','crack','serve','toss','combine (ingredients)']},
    {id:'recipe', label:'📏 Công thức & định lượng', words:['recipe','tablespoon','teaspoon','pinch','serving','portion','cooking time']},
    {id:'taste', label:'👅 Hương vị & mức chín', words:['spicy','delicious','rare','well done','mild','sticky']},
    {id:'diet', label:'🥗 Ăn kiêng & dị ứng', words:['vegan','gluten','on a diet','peanut-free','peanuts','shellfish','leave out']},
    {id:'resto', label:'🍴 Nhà hàng & gọi món', words:['restaurant','order','menu','leftovers','refill','takeaway','take your time','à la carte','on the side','stuck in traffic']},
    {id:'seat', label:'🪑 Chỗ ngồi & tiện nghi', words:['booth','terrace','bar counter','railing','air-conditioned','private room','high chair','wheelchair','accessible','ramp','take a seat','hold the table','follow me']},
    {id:'bill', label:'💵 Giá & ưu đãi tại nhà hàng', words:['minimum spend','on us','card machine','family menu','happy hour','half price','set dinner']}, REST()]};
  G.things = {subs:[
    {id:'kitchen', label:'🔪 Dụng cụ & thiết bị nhà bếp', words:['oven','pan','pot','lid','knife','chopping board','saucepan','frying pan','wok','spatula','ladle','colander','rolling pin','blender']},
    {id:'table', label:'🍴 Đồ dùng trên bàn ăn', words:['cutlery','napkin','jug']},
    {id:'wear', label:'👕 Quần áo', words:['T-shirt','polo shirt','shirt']}, REST()]};
  G.talk = {subs:[
    {id:'say', label:'💬 Nói & kể', words:['say','tell','talk','speak','speaker','say hello / say goodbye','whisper','shout','mention','announce','explain','describe','repeat','spell','pronounce']},
    {id:'ask', label:'❓ Hỏi – đáp – bàn bạc', words:['ask','answer','question','reply','discuss','opinion','suggest','agree','argue','complain','apologize / apology','specific']},
    {id:'senses', label:'👀 Nghe – nhìn', words:['see','look','hear','listen','listen up','look right','sound','look different']},
    {id:'compare', label:'⚖ So sánh, khác biệt & chia tách', words:['different','typical','unusual','same','similar','relate to','split into','divide into']}, REST()]};
  G.feel = {subs:[
    {id:'emo', label:'😊 Cảm xúc', words:['happy','sad','upset','bored','excited','proud','grateful','embarrassed','disappointed','jealous','surprised','angry','emotion','adore','lonely','alone']},
    {id:'fun', label:'🎉 Vui & thú vị', words:['fun','funny','interesting','celebrate']},
    {id:'fear', label:'😨 Sợ hãi & lo lắng', words:['afraid','scared','frightened','terrified','fear','panic','nervous','worry','anxious']},
    {id:'trait', label:'🧠 Tính cách', words:['patient','patience','shy','calm','confident','lazy','kind','ambition']},
    {id:'state', label:'🔋 Động lực & thể lực', words:['motivate','motivation','tired','exhausted']},
    {id:'pref', label:'📌 Chú ý, sở thích & mức phổ biến', words:['attention','prefer','popular','common','lack']}, REST()]};
  G.money = {subs:[
    {id:'spend', label:'💸 Tiêu tiền & tiết kiệm', words:['spend','save','waste','afford','budget','debt','make money','earn money','be broke','flat broke','go broke','go for broke','stone broke','well off','lose / loss']},
    {id:'price', label:'🏷 Giá & giảm giá', words:['price','cost','discount','bargain','refund','rate','fee','charge','surcharge','service charge','tax','tax ID','extras','minimum charge','percent','deduct','prepaid rate','postage','cheap','inexpensive','less expensive','voucher','coupon']},
    {id:'pay', label:'💳 Thanh toán', words:['pay','in cash','cash','bank','bank transfer','wallet','coin','card details','PIN','tap your card','mobile payment','QR code','payment link','pay in full','pay at the hotel','pay on arrival','prepayment','proof of payment','secure the booking','instalment','transaction','balance','statement','credit note','invoice','itemised bill','bill','cashier','tip','split']},
    {id:'trade', label:'🛒 Mua – bán – thuê & tài sản', words:['buy','sell','borrow','lend','rent','deliver','belongings']},
    {id:'time', label:'⏱ Thời gian', words:['time','hour','24-hour city','weekday','weekend','it takes time']}, REST()]};
  G.nature = {subs:[
    {id:'season', label:'🌦 Mùa & thời tiết', words:['spring','summer','fall / autumn','winter','rain','snow','wind','storm','thunder','cloud','breeze','flood','sunrise']},
    {id:'land', label:'🏞 Địa hình & cây cối', words:['desert','ocean','forest','jungle','stream','mountain','valley','river','lake','island','beach','sea','tree']},
    {id:'env', label:'🌱 Môi trường', words:['environment','environmental','eco-friendly','surroundings','setting']},
    {id:'era', label:'📆 Thời đại & khám phá', words:['decade','century','adventure','explore']}, REST()]};
  G.media = {subs:[
    {id:'screen', label:'🎬 Phim & truyền hình', words:['movie','film','TV series','TV show','episode','subtitle','plot','director','comedy','cartoon','documentary','theatre','audience']},
    {id:'music', label:'🎵 Âm nhạc', words:['song','singer','music','concert','instrument']},
    {id:'news', label:'📰 Tin tức & hình ảnh', words:['news','newspaper','magazine','photo','take a photo of']},
    REST()]};
  G.people = {subs:[
    {id:'jobs', label:'💼 Nghề nghiệp', words:['actor','actress','headmaster','mayor','nurse','engineer','teacher','driver','farmer','chef','lawyer','waiter','doctor']},
    {id:'rel', label:'👥 Con người & quan hệ', words:['person / persons','people','peoples','relative','stranger','tourist','student','friend','neighbour']}, REST()]};
  G.world = {subs:[
    {id:'sea', label:'🌏 Đông Nam Á', words:['Vietnam','Thailand','Singapore','Malaysia','Indonesia','the Philippines','Cambodia','Laos']},
    {id:'asia', label:'🏯 Đông Á & Nam Á', words:['China','Japan','South Korea','India','Taiwan']},
    {id:'eu', label:'🏰 Châu Âu', words:['England','the United Kingdom','France','Germany','Italy','Spain','Portugal','Russia','Poland','Switzerland','the Netherlands','Sweden','Ireland','Greece']},
    {id:'am', label:'🗽 Châu Mỹ', words:['the United States','Canada','Mexico','Brazil','Argentina']},
    {id:'other', label:'🌍 Châu Úc, Phi & Trung Đông', words:['Australia','New Zealand','Egypt','South Africa','Turkey','Morocco']}, REST()]};
  G.link = {subs:[
    {id:'conj', label:'🔗 Từ nối ý & cụm «case»', words:['besides','however','although','though','meanwhile','therefore','instead','finally','on top of','in case','in that case','in any case','as long as','because (of)','so','since','whenever','while','case','the case','rest','as you know']},
    {id:'degree', label:'📊 Tần suất & mức độ', words:['usually','sometimes','always','ever / never','very','pretty','too','especially','certainly','exactly','completely','actually','a bit']},
    {id:'quant', label:'🔢 Từ chỉ lượng', words:['several','a little / little · a few / few','much / many / a lot of','enough','almost']},
    {id:'any', label:'🔎 Any- / some- & chỉ định', words:['anybody / anyone','anytime','anywhere / anyplace','anything','any minute','something','each other / one another','another / other']},
    {id:'where', label:'📍 Vị trí', words:['outside','opposite','everywhere']},
    {id:'when', label:'⏳ Thời điểm', words:['a while','after a while','at first','at the moment','be about to','have no time left','in advance','for']},
    {id:'misc', label:'📎 Từ lẻ khác', words:['private','online','valid','flexible','update','arrangement','equally','separately']}, REST()]};
  G.phrasal = {subs:[
    {id:'move', label:'🚶 Đi – đến – mang', words:['pick up','take sb to + nơi','bring','get (a coffee)','grab','on the way home / to work','go back','move back','return','come back','come over','arrive','get to / get home / get here / get there','head for / head to','climb','go down / go up','get out of','leave','leave something at a place','bring out','take around','take back','take someone home']},
    {id:'clean', label:'🧹 Dọn dẹp & hết đồ', words:['clean','clean up','clean off','tidy up','spill','spill over','spill out','out of + N','run out of + N','run low on','run short of']},
    {id:'take', label:'✋ Cụm động từ thường gặp', words:['take an exam','take a look','take over','take charge of','make sure','take place','take a book','turn on','turn off','give up','find out','put off','set up','carry on','hold on']},
    {id:'daily', label:'👕 Hành động hằng ngày', words:['wake up','get up','sit down','stand up','put on','take off','fill in','try on','hang up','throw away','work out (tập luyện)']},
    {id:'face', label:'💪 Đối mặt & giải quyết', words:['face','confront','deal with','cope with','handle','tackle','overcome','avoid','solve','fix','work out (giải pháp)']},
    {id:'win', label:'🏆 Thành công & thất bại', words:['achieve','succeed','fail','manage','attempt']},
    {id:'start', label:'▶ Bắt đầu – tiếp tục – dừng', words:['begin','start','finish','continue','stop','quit']},
    {id:'chg', label:'🔄 Thay đổi & cải thiện', words:['change','improve','develop','brush up']},
    {id:'mind', label:'🧠 Nhận biết, ghi nhớ & quyết định', words:['believe','recognize','realize','remember','forget','miss','seem','get it','look up','decide','choose','select','pick','go over']},
    {id:'rel', label:'🤝 Quan hệ, hỗ trợ & thái độ', words:['get along with','stay away from','belong to','belong','depend','contain','help','support','encourage','look after','look forward to','prevent','refuse','accept','admit','deny']}, REST()]};
  G.travel = {subs:[
    {id:'trip', label:'✈ Chuyến đi & đặt chỗ', words:['destination','book','accommodation','pack','reservation','ticket','single ticket','return ticket','trip','journey','tour','guide','visa','passport','boarding pass','map','airport transfer','business trip','lost and found','have a safe journey','valuables']},
    {id:'sight', label:'🏛 Cảnh quan & văn hóa', words:['scenery','culture','locals','old town','brochure','souvenir','sightseeing']},
    {id:'air', label:'🛫 Sân bay & máy bay', words:['airport','flight','gate','terminal','passenger','pilot','cabin','land','turbulence','layover','customs','security','baggage','carry-on','luggage','suitcase','backpack','luggage tag','window seat','legroom','delay','departure','arrival','queue']},
    {id:'station', label:'🚉 Ga, bến & taxi', words:['train station','bus station','platform','taxi']},
    {id:'gear', label:'👕 Quần áo & đồ mang theo', words:['swimsuit','umbrella','trousers','jacket','socks','shorts','hat','shoes']},
    {id:'way', label:'🧭 Hỏi đường', words:['lost','traffic lights','supermarket','museum','turn around','go straight','direction','walking distance']},
    {id:'hotel', label:'🏨 Khách sạn & dịch vụ', words:['hotel','hostel','guest house','check in','checkout','check-out','receptionist','reception','lobby','corridor','concierge','housekeeping','elevator','lift','bellman','key card','registration form','check-in time','late check-out','wake-up call','towel','laundry service','room service','Do Not Disturb','maintenance','noisy','apologise','amenities','complimentary','upgrade','vacancy','availability','luggage room']},
    {id:'room', label:'🛏 Loại phòng & tiện nghi trong phòng', words:['suite','double room','twin room','single room','family room','standard room','deluxe room','connecting rooms','extra bed','baby cot','non-smoking room','sea view','garden view','high floor','corner room','king-size bed','queen-size bed','bathtub','kettle','blackout curtains','light sleeper','double-glazed','minibar','air conditioning','hot water','wardrobe','ironing board','extra pillow','meeting room']},
    {id:'policy', label:'📋 Đặt phòng & chính sách', words:['deposit','cancellation','request','compensation','available','confirmation','booking reference','change the date','extend','long-stay','policy','full refund','working days','non-refundable','corporate rate','group booking','special offer','early-bird','promo code','combine','conditions','show up','flexible rate','no-show','peak season','arrange','sort out','receipt']},
    {id:'breakfast', label:'🍳 Bữa sáng khách sạn', words:['buffet breakfast','egg-free','room-service breakfast','continental breakfast','fruit basket']}, REST()]};
  G.daily = {subs:[
    {id:'sleep', label:'😴 Ngủ & thức', words:['alarm clock','oversleep','snooze','nap','bedtime','fall asleep','sleep','sleep in','stay up late','dream','awake','wide awake','insomnia','sleep like a log','toss and turn','stay in bed','get out of bed','go to sleep','early bird','night owl','morning person','early riser','wake up to','early','late','stretch']},
    {id:'time', label:'🕐 Thời gian trong ngày', words:['clock','watch','morning','evening','midnight','noon','afternoon','night','daytime','dawn','dusk','sunset','day','everyday','every day','everyday life']},
    {id:'care', label:'🪥 Vệ sinh & ăn mặc', words:['brush','toothbrush','toothpaste','soap','shampoo','comb','wash','hairdryer','get dressed','get undressed','pajamas','rinse']},
    {id:'chore', label:'🧽 Việc nhà', words:['chore','sweep','mop','dishes','trash','iron','cook','vacuum','tidy','set the table','clear the table','wash up','wash off','scrub','soak','wipe','washing machine','dish soap','groceries','dishwasher','make the bed']},
    {id:'kitchen', label:'🍵 Bếp & bữa ăn', words:['tea','noodles','bowl','chopsticks','spoon','cup','stove','microwave','order takeaway']},
    {id:'free', label:'🎮 Giải trí & thời gian rảnh', words:['hobby','game','relax','chat','scroll','podcast','headphones','remote control','hang out','series','playlist','stay in','go out','indoor','outdoor','charger']},
    {id:'rhythm', label:'🚌 Ra vào, đi làm & nhịp sống', words:['commute','rush hour','lunch break','lock the door','unlock the door']},
    {id:'state', label:'🙂 Trạng thái', words:['messy','dirty','hungry','full','thirsty','quiet','energetic','refreshed','busy','free']}, REST()]};
  // nhóm «Khác» (words:'*') = từ của chủ đề chưa vào nhóm nào; bỏ nhóm nếu rỗng
  Object.keys(G).forEach(function(theme){
    const cfg = G[theme], used = new Set();
    cfg.subs.forEach(function(s){ if(Array.isArray(s.words)) s.words.forEach(function(w){ used.add(w); }); });
    cfg.subs.forEach(function(s){ if(s.words === '*') s.words = (window.VOCAB || []).filter(function(v){ return (v.t || v.theme) === theme && !used.has(v.w); }).map(function(v){ return v.w; }); });
    cfg.subs = cfg.subs.filter(function(s){ return s.words.length; });
  });
})();
