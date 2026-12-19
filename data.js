/* Quiz data. Shared by the page and the calibration test (node). */
var QUIZ = (function(){
  var TR = ["calm", "create", "grind", "bold", "spark", "vocal", "flex", "last", "duel", "tempo", "lowkey", "loyal", "prove", "finisher", "charm", "young"];
  var TL = {"calm": "Calm", "create": "Creative", "grind": "Relentless", "bold": "Fearless", "spark": "Spontaneous", "vocal": "Vocal", "flex": "Versatile", "last": "Last line", "duel": "Duel lover", "tempo": "Tempo setter", "lowkey": "Low-key", "loyal": "Loyal & patient", "prove": "Proves doubters wrong", "finisher": "Finisher", "charm": "Charismatic", "young": "Young & unfazed"};
  /* t = weights 1..3 per trait. Interpretation of playing style and public image, not official data. */
  var P = [
 {
  "n": "David Raya",
  "no": 1,
  "ph": "Raya",
  "g": "es",
  "ar": "The Last Line of Calm",
  "pos": "Goalkeeper",
  "t": {
   "calm": 3,
   "last": 3,
   "create": 1
  },
  "line": "Calm on the ball, dependable under pressure, and the last line of defence.",
  "stat": "Premier League Golden Glove winner, 2025-26.",
  "fun": "Stays calm so the rest of the team doesn't have to."
 },
 {
  "n": "Kepa Arrizabalaga",
  "no": 13,
  "ph": "Kepa",
  "g": "es",
  "ar": "The Loyal Understudy",
  "pos": "Goalkeeper",
  "t": {
   "loyal": 3,
   "last": 2,
   "lowkey": 2,
   "calm": 1
  },
  "line": "A true pro: Arteta called his behaviour the number one example of dressing-room culture.",
  "stat": "Joined in summer 2025 and is the squad's second-choice keeper.",
  "fun": "Professional at being ready on three seconds' notice."
 },
 {
  "n": "Illan Meslier",
  "no": 30,
  "ph": "Meslier",
  "g": "eu",
  "ar": "The Second-Chance Seeker",
  "pos": "Goalkeeper",
  "t": {
   "prove": 3,
   "last": 2,
   "bold": 1
  },
  "line": "Here for a second chance, and he wants to show why Arsenal signed him.",
  "stat": "Signed on a free from Leeds in July 2026, after not playing for Leeds' first team last season.",
  "fun": "Comeback arc: loading."
 },
 {
  "n": "William Saliba",
  "no": 2,
  "ph": "Saliba",
  "g": "eu",
  "ar": "The Silent Wall",
  "pos": "Centre-back",
  "t": {
   "calm": 3,
   "lowkey": 3,
   "duel": 2,
   "grind": 1,
   "charm": 1
  },
  "line": "Quiet and rarely rattled, but funny behind the scenes, says Arteta.",
  "stat": "Sports Illustrated's Arsenal Player of the Season, with 92.9% pass accuracy.",
  "fun": "Speaks rarely. Intercepts everything."
 },
 {
  "n": "Cristhian Mosquera",
  "no": 3,
  "ph": "Mosquera",
  "g": "es",
  "ar": "The Young Challenger",
  "pos": "Versatile defender",
  "t": {
   "flex": 3,
   "duel": 3,
   "young": 2,
   "prove": 2,
   "bold": 1
  },
  "line": "Not afraid to challenge two of the league's best centre-backs for a place, and he grew up an Arsenal fan.",
  "stat": "SI's 2025-26 Signing of the Season: bought for £13m from Valencia, 35 appearances in his first season.",
  "fun": "Looked at two elite centre-backs and thought: room for one more."
 },
 {
  "n": "Ben White",
  "no": 4,
  "ph": "White",
  "g": "en",
  "ar": "The Quiet Warrior",
  "pos": "Right-back",
  "t": {
   "flex": 3,
   "lowkey": 3,
   "grind": 3,
   "loyal": 2,
   "duel": 2
  },
  "line": "A fighter who doesn't chase the spotlight. Teammates keep calling him a warrior, and he trains like it's a final.",
  "stat": "Played less in the first half of 2025-26 because of Timber's form, but was a regular in other competitions.",
  "fun": "Doesn't need the spotlight. Needs a tackle."
 },
 {
  "n": "Piero Hincapié",
  "no": 5,
  "ph": "Hincapie",
  "g": "sa",
  "ar": "The Charismatic Fighter",
  "pos": "Left-back / centre-back",
  "t": {
   "duel": 3,
   "bold": 3,
   "flex": 2,
   "charm": 2,
   "grind": 2
  },
  "line": "Called a warrior by his former coach, with real aura and charisma, and happy to throw himself into duels.",
  "stat": "Made permanent from Bayer Leverkusen in summer 2026.",
  "fun": "Warning: may tackle you with a smile."
 },
 {
  "n": "Gabriel Magalhães",
  "no": 6,
  "ph": "Gabriel",
  "g": "sa",
  "ar": "The Lovable Menace",
  "pos": "Centre-back",
  "t": {
   "duel": 3,
   "vocal": 3,
   "bold": 2,
   "grind": 2,
   "charm": 1,
   "spark": 1
  },
  "line": "Louder and livelier on the pitch, but off it Saliba says he's like a kid.",
  "stat": "Member of the dressing-room leadership group, stand-in captain when Ødegaard and Saka didn't play, and 4 goals in 2025-26.",
  "fun": "Will argue with you on the pitch, then check you're okay."
 },
 {
  "n": "Jurriën Timber",
  "no": 12,
  "ph": "Timber",
  "g": "eu",
  "ar": "The Do-It-All Helper",
  "pos": "Versatile defender",
  "t": {
   "flex": 3,
   "grind": 3,
   "duel": 2,
   "calm": 2,
   "loyal": 1
  },
  "line": "Arteta calls him a leader who is always thinking about how to help others.",
  "stat": "3 goals and 5 assists in the 2025-26 Premier League; The Guardian rated him the most consistent outfield player before his injury.",
  "fun": "Plays wherever you point, then asks how else he can help."
 },
 {
  "n": "Ezri Konsa",
  "no": 15,
  "ph": "Konsa",
  "g": "en",
  "ar": "The Tidy Defender",
  "pos": "Centre-back / right-back",
  "t": {
   "calm": 3,
   "flex": 3,
   "lowkey": 2,
   "duel": 1
  },
  "line": "Calm on the ball, tidy in defence, and can play centre-back or right-back.",
  "stat": "Signed from Aston Villa in August 2026 for around £51m.",
  "fun": "Calm, tidy, and somehow always in the right place."
 },
 {
  "n": "Riccardo Calafiori",
  "no": 33,
  "ph": "Calafiori",
  "g": "eu",
  "ar": "The Defender Who Won't Stay Home",
  "pos": "Left-back",
  "t": {
   "bold": 2,
   "create": 2,
   "spark": 1,
   "duel": 1,
   "tempo": 1
  },
  "line": "Arrived with a big smile and aura, says Arteta, and happily bombs forward from left-back.",
  "stat": "Said to have developed rapidly at left-back in the 2025-26 title-winning season.",
  "fun": "Defender by job title. Attacker by vibe."
 },
 {
  "n": "Myles Lewis-Skelly",
  "no": 49,
  "ph": "LewisSkelly",
  "g": "en",
  "ar": "The Academy Daredevil",
  "pos": "Left-back / midfielder",
  "t": {
   "young": 3,
   "bold": 3,
   "charm": 3,
   "calm": 1,
   "grind": 1
  },
  "line": "Stood up to Haaland at 17, yet also calm and self-assured.",
  "stat": "Arteta calls him a special character, and people at the club describe him as lively but calm.",
  "fun": "Zero fear, full confidence, big celebrations."
 },
 {
  "n": "Martin Ødegaard",
  "no": 8,
  "ph": "Odegaard",
  "g": "eu",
  "ar": "The Puppet Master",
  "pos": "Attacking midfielder, captain",
  "t": {
   "create": 3,
   "tempo": 2,
   "vocal": 2,
   "calm": 1,
   "lowkey": 1
  },
  "line": "A captain who sets the tempo and holds the dressing room together.",
  "stat": "Re-elected captain by a landslide player vote, with 39 chances created in 2025-26.",
  "fun": "Sees the pass before you've decided to run."
 },
 {
  "n": "Declan Rice",
  "no": 41,
  "ph": "Rice",
  "g": "en",
  "ar": "The Engine Who Leads",
  "pos": "Midfielder",
  "t": {
   "grind": 3,
   "vocal": 3,
   "charm": 2,
   "tempo": 2,
   "duel": 1,
   "create": 1
  },
  "line": "The team's engine who, according to Zubimendi, wants to be the protagonist in the dressing room.",
  "stat": "6 goals, 8 assists and 180 possessions won. Most chances created in the team: 63.",
  "fun": "Wins the ball, then tells everyone to go again."
 },
 {
  "n": "Mikel Merino",
  "no": 23,
  "ph": "Merino",
  "g": "es",
  "ar": "The Swiss Army Knife",
  "pos": "Midfielder",
  "t": {
   "flex": 3,
   "loyal": 2,
   "grind": 2,
   "duel": 1,
   "tempo": 1,
   "lowkey": 1,
   "finisher": 1
  },
  "line": "Arteta calls him one of the smartest players he has worked with, someone who thinks about everyone.",
  "stat": "Part of the leadership group, emergency striker when Gyökeres and Havertz struggled, and wore the armband at Ipswich in September 2026.",
  "fun": "Midfielder, striker, captain for a day. Fills any gap you leave."
 },
 {
  "n": "Martín Zubimendi",
  "no": 36,
  "ph": "Zubimendi",
  "g": "es",
  "ar": "The Quiet Conductor",
  "pos": "Defensive midfielder",
  "t": {
   "tempo": 3,
   "lowkey": 3,
   "calm": 2,
   "grind": 1,
   "loyal": 1
  },
  "line": "Naturally quiet, warm when you talk to him, and thinks more about teammates than himself.",
  "stat": "33 Premier League starts in 2025-26, 116 possessions won, and an 18.52% shot conversion.",
  "fun": "Speaks softly, intercepts loudly."
 },
 {
  "n": "Bruno Guimarães",
  "no": 39,
  "ph": "Guimaraes",
  "g": "sa",
  "ar": "The Charismatic General",
  "pos": "Midfielder",
  "t": {
   "charm": 3,
   "vocal": 3,
   "duel": 2,
   "bold": 2,
   "tempo": 1
  },
  "line": "A fighter who leads with charisma and demands more from teammates.",
  "stat": "Signed from Newcastle for £75m. Arteta calls him a warrior.",
  "fun": "Bring a speech. He'll bring the energy."
 },
 {
  "n": "Eberechi Eze",
  "no": 10,
  "ph": "Eze",
  "g": "en",
  "ar": "The Plot Twist",
  "pos": "Attacking midfielder",
  "t": {
   "spark": 3,
   "create": 3,
   "charm": 1
  },
  "line": "Slippery, unpredictable, and prone to creating moments that weren't in the plan.",
  "stat": "10 goals in all competitions in 2025-26, nicknamed \"Snake Hips\" by a former teammate.",
  "fun": "Plans are for other people."
 },
 {
  "n": "Max Dowman",
  "no": 56,
  "ph": "Dowman",
  "g": "en",
  "ar": "The Fearless Kid",
  "pos": "Wonderkid",
  "t": {
   "young": 3,
   "spark": 3,
   "bold": 2
  },
  "line": "Still a teenager and not yet familiar with fear. Steps up in big moments.",
  "stat": "The youngest Premier League champion ever. His goal against Everton was named SI's goal of the season.",
  "fun": "Too young to know it's supposed to be scary."
 },
 {
  "n": "Bukayo Saka",
  "no": 7,
  "ph": "Saka",
  "g": "en",
  "ar": "The Hard-Working Star",
  "pos": "Right winger",
  "t": {
   "grind": 3,
   "create": 2,
   "loyal": 2,
   "vocal": 1,
   "spark": 1
  },
  "line": "An attacking pillar whose hard work looks like talent, and who is getting more vocal.",
  "stat": "11 goals and 61 chances created. Second-youngest to reach 50 goals and 50 assists in the Premier League, after Wayne Rooney.",
  "fun": "Makes hard work look like talent."
 },
 {
  "n": "Christos Tzolis",
  "no": 17,
  "ph": "Tzolis",
  "g": "eu",
  "ar": "The 1v1 Menace",
  "pos": "Left winger",
  "t": {
   "bold": 3,
   "spark": 2,
   "prove": 2,
   "grind": 1,
   "duel": 1
  },
  "line": "Direct, quick, and loves taking on defenders one-on-one.",
  "stat": "40 goal contributions in the Belgian league last season with Club Brugge.",
  "fun": "See a defender. Want a one-on-one."
 },
 {
  "n": "Noni Madueke",
  "no": 20,
  "ph": "Madueke",
  "g": "en",
  "ar": "The Prove-It Spark",
  "pos": "Winger",
  "t": {
   "prove": 3,
   "charm": 3,
   "bold": 2,
   "spark": 1
  },
  "line": "Enthusiastic and direct: couldn't wait to join once the move to Arsenal came up.",
  "stat": "Signed for £48.5m from Chelsea; 8 goals in all competitions in 2025-26.",
  "fun": "Arrived with something to prove and a big smile."
 },
 {
  "n": "Viktor Gyökeres",
  "no": 14,
  "ph": "Gyokeres",
  "g": "eu",
  "ar": "The Penalty-Box Predator",
  "pos": "Striker",
  "t": {
   "finisher": 3,
   "bold": 3,
   "prove": 2,
   "grind": 2,
   "charm": 1
  },
  "line": "Not much small talk. If there's a ball in the box, he goes for it.",
  "stat": "21 goals and 24 goal involvements, 25.45% shot conversion. Slow start (5 goals in 15 league games), then came alive.",
  "fun": "Doesn't do small talk. Does penalty boxes."
 },
 {
  "n": "Kai Havertz",
  "no": 29,
  "ph": "Havertz",
  "g": "eu",
  "ar": "The Quiet Shadow",
  "pos": "Forward / midfielder",
  "t": {
   "lowkey": 3,
   "calm": 3,
   "finisher": 2,
   "flex": 2,
   "loyal": 1,
   "create": 1
  },
  "line": "Humble and calm, far from celebrity culture, and willing to work for his teammates.",
  "stat": "Scored the only goal against Burnley from a Saka corner, and 7 goals in 2025-26.",
  "fun": "Quiet, humble, then appears and scores."
 }
];
  var Q = [{"q": "Group project, deadline tomorrow. You're usually the one who…", "o": [["Calms everyone down", {"calm": 3, "lowkey": 1}], ["Pitches the wild idea that actually works", {"create": 3, "spark": 1}], ["Takes the hardest part", {"grind": 3, "loyal": 1}], ["Steps up, talks, and runs the show", {"vocal": 3, "charm": 1}]]}, {"q": "Your team is short in a role that isn't yours. You…", "o": [["Fill in wherever you're needed", {"flex": 3, "loyal": 1}], ["Stay put and hold it down as well as you can", {"last": 2, "calm": 1, "lowkey": 1}], ["Take a new role that lets you shine", {"bold": 2, "spark": 1, "young": 1}], ["Reshuffle the team so everyone fits", {"tempo": 2, "create": 1, "vocal": 1}]]}, {"q": "You just failed in front of a crowd. Your reaction:", "o": [["Go quiet and review it slowly", {"calm": 2, "lowkey": 2}], ["Bounce back and prove them wrong", {"prove": 3, "grind": 1}], ["Train harder tomorrow", {"grind": 3}], ["Laugh and carry on like it never happened", {"spark": 2, "charm": 2}]]}, {"q": "Your friends say you're most…", "o": [["Dependable, always there", {"loyal": 2, "calm": 1, "lowkey": 1}], ["Fun, the life of the group", {"charm": 3, "vocal": 1}], ["Brave, scared of nothing", {"bold": 3, "young": 1}], ["Smart, with a vision", {"create": 2, "tempo": 2}]]}, {"q": "Five-a-side with friends. You play…", "o": [["Goalkeeper: last line, no mistakes allowed", {"last": 3, "calm": 1}], ["At the back, winning duels", {"duel": 3, "grind": 1}], ["In midfield, setting the tempo", {"tempo": 3, "calm": 1}], ["On the wing, dribbling and making moments", {"spark": 3, "create": 1}], ["Up front, waiting for your chance to score", {"finisher": 3, "bold": 1}]]}, {"q": "You're proudest of…", "o": [["Being consistent, never letting people down", {"loyal": 2, "calm": 1, "lowkey": 1}], ["One brilliant moment people still remember", {"spark": 3, "bold": 1}], ["Lifting the mood of everyone around you", {"charm": 2, "vocal": 2}], ["Making something truly original", {"create": 3}], ["Coming back after everyone doubted you", {"prove": 3, "grind": 1}]]}, {"q": "The other team gets rough and starts the trash talk. You…", "o": [["Stay ice cold and answer with results", {"calm": 3, "lowkey": 1}], ["Talk back and turn up the heat", {"vocal": 2, "charm": 1, "bold": 1}], ["Get more aggressive and keep winning duels", {"duel": 3, "bold": 1}], ["Tease them back with a smile", {"charm": 2, "spark": 2}]]}, {"q": "In a team, you're usually…", "o": [["The leader who speaks up loudly", {"vocal": 3, "bold": 1}], ["The leader by example, rarely talking", {"lowkey": 2, "grind": 2}], ["The supporter who can be moved anywhere", {"flex": 3, "loyal": 1}], ["The youngest one who isn't intimidated", {"young": 3, "bold": 1}], ["The talent who gives the team something different", {"spark": 2, "create": 2}]]}, {"q": "Final, 0-0, 85th minute. You…", "o": [["Breathe and stick to the plan", {"calm": 3, "tempo": 1}], ["Look for the gap the opponent can't see", {"create": 3}], ["Push harder, keep pressing", {"grind": 3, "duel": 1}], ["Ask for the ball and decide it yourself", {"finisher": 3, "bold": 1}], ["Hold the line, let nothing through", {"last": 2, "duel": 1, "calm": 1}]]}, {"q": "Everyone's looking at you. You…", "o": [["Stay chill and let your work talk", {"lowkey": 3, "calm": 1}], ["Enjoy it, this is your stage", {"charm": 2, "bold": 2}], ["Focus on helping others first", {"loyal": 2, "flex": 2}], ["Organise everything so it keeps running", {"tempo": 2, "vocal": 2}]]}, {"q": "You're not in the starting lineup this week. You…", "o": [["Stay patient and professional until called", {"loyal": 3, "lowkey": 1}], ["Train extra to win the spot", {"grind": 3, "prove": 1}], ["Cheer loudly from the sidelines", {"vocal": 2, "charm": 2}], ["Show you can play somewhere else", {"flex": 3, "prove": 1}], ["Stay calm, ready whenever you're needed", {"calm": 2, "last": 2}]]}, {"q": "You're the new person in a room full of stars. You…", "o": [["Prove it through work, not words", {"prove": 2, "lowkey": 1, "grind": 1}], ["Blend in and befriend everyone right away", {"charm": 2, "flex": 2}], ["Take whatever role the team needs", {"flex": 3, "young": 1}], ["Show up confident from day one", {"bold": 2, "young": 2}], ["Focus on learning from the veterans", {"loyal": 2, "calm": 1, "lowkey": 1}], ["Own your responsibilities, don't bother anyone", {"last": 2, "calm": 1}]]}];
  /* Question 13 is about football culture and only adds a small bonus (see rank). Not a personality trait. */
  var NATQ = {"q": "Which corner of the football world are you most into?", "o": [["Spanish football", {}, "es"], ["English football", {}, "en"], ["South America (Brazil, Ecuador and around)", {}, "sa"], ["Elsewhere in Europe (France, Nordics, Germany, Italy, Netherlands, Greece)", {}, "eu"], ["No strong pull", {}, ""]]};
  var NAT_BONUS = 0.04;
  /* Q5 ("Five-a-side, you play...") is the one question about a position. A player whose real position fits the answer gets a small bonus. */
  var POS_KEYS = ['GK','DEF','MID','WING','ST'];
  var POS_BONUS = {GK:0.12,DEF:0.05,MID:0.05,WING:0.05,ST:0.05};
  var PSET = {"David Raya":["GK"],"Kepa Arrizabalaga":["GK"],"Illan Meslier":["GK"],"William Saliba":["DEF"],"Cristhian Mosquera":["DEF"],"Ben White":["DEF"],"Piero Hincapié":["DEF"],"Gabriel Magalhães":["DEF"],"Jurriën Timber":["DEF"],"Ezri Konsa":["DEF"],"Riccardo Calafiori":["DEF"],"Myles Lewis-Skelly":["DEF","MID"],"Martin Ødegaard":["MID"],"Declan Rice":["MID"],"Mikel Merino":["MID","ST"],"Martín Zubimendi":["MID"],"Bruno Guimarães":["MID"],"Eberechi Eze":["WING","MID"],"Max Dowman":["MID","WING"],"Bukayo Saka":["WING"],"Christos Tzolis":["WING"],"Noni Madueke":["WING"],"Viktor Gyökeres":["ST"],"Kai Havertz":["ST","MID"]};

  function userVector(ans){
    var u = TR.map(function(){return 0});
    ans.forEach(function(a,i){
      var w = Q[i].o[a][1];
      TR.forEach(function(k,j){ if(w[k]) u[j]+=w[k]; });
    });
    return u;
  }
  function playerVector(p){ return TR.map(function(k){return p.t[k]||0}); }
  function cosine(a,b){
    var dot=0,na=0,nb=0;
    for(var i=0;i<a.length;i++){dot+=a[i]*b[i];na+=a[i]*a[i];nb+=b[i]*b[i];}
    if(!na||!nb) return 0;
    return dot/Math.sqrt(na*nb);
  }
  /* Fairness offsets. Broad, middle-of-the-road profiles match almost any set of answers, so with random
     answers a few players (Rice, Havertz) would win far too often. These small per-player nudges were fitted
     once on 20,000 random answer sets so every player gets roughly an even share, so every player comes up about equally often. */
  var OFF = {"David Raya": -0.062, "Kepa Arrizabalaga": -0.034, "Illan Meslier": 0.132, "William Saliba": -0.059, "Cristhian Mosquera": 0.126, "Ben White": 0.011, "Piero Hincapié": 0.033, "Gabriel Magalhães": -0.013, "Jurriën Timber": -0.001, "Ezri Konsa": -0.021, "Riccardo Calafiori": 0.028, "Myles Lewis-Skelly": 0.008, "Martin Ødegaard": -0.063, "Declan Rice": -0.077, "Mikel Merino": -0.038, "Martín Zubimendi": -0.061, "Bruno Guimarães": -0.04, "Eberechi Eze": -0.012, "Max Dowman": 0.112, "Bukayo Saka": -0.032, "Christos Tzolis": 0.069, "Noni Madueke": 0.072, "Viktor Gyökeres": 0.022, "Kai Havertz": -0.1};
  var OFF_SCALE = 1;
  function rank(ans, g){
    var u = userVector(ans);
    var res = P.map(function(p){
      var r=cosine(u,playerVector(p));                       // what the player sees as the match %
      var s=r+OFF_SCALE*(OFF[p.n]||0);                       // what decides the order
      if(g && p.g===g){ r=Math.min(1,r+NAT_BONUS); s+=NAT_BONUS; }
      var pk=POS_KEYS[ans[4]];
      if(pk && (PSET[p.n]||[]).indexOf(pk)>=0){ r=Math.min(1,r+POS_BONUS[pk]); s+=POS_BONUS[pk]; }
      return {p:p, r:r, s:s};
    });
    res.sort(function(a,b){return b.s-a.s;});
    return {res:res, u:u};
  }

  /* ---- Variety: several one-liners per player and answer-dependent "why you click" text ---- */
  var FUNS = {"David Raya": ["Stays calm so the rest of the team doesn't have to.", "Catches crosses like they were addressed to him.", "Heartbeat: resting. Gloves: not.", "The last line of defence, and the first line of calm.", "Makes saves look like a stroll.", "Pressure is just a weather report to him."], "Kepa Arrizabalaga": ["Professional at being ready on three seconds' notice.", "Always ready. Rarely thanked. Never bitter.", "Understudy of the year, every year.", "Treats the bench like a front-row seat to a masterclass.", "Warm-up pro. Match-day hero whenever called.", "The most dependable plan B in football."], "Illan Meslier": ["Comeback arc: loading.", "Season two of the redemption story starts now.", "Has something to prove, and plenty of time to prove it.", "Every second chance is a good plot twist.", "The underdog the story needed.", "Ready to turn a doubt into a highlight reel."], "William Saliba": ["Speaks rarely. Intercepts everything.", "Rarely rattled. Occasionally hilarious.", "A wall with excellent timing.", "Quiet voice, loud tackles.", "Strikers hate this one trick: he's already there.", "Walks like nothing's wrong. Because nothing is."], "Cristhian Mosquera": ["Looked at two elite centre-backs and thought: room for one more.", "Young, hungry, and not impressed by the queue.", "Fights for his place with a fan's heart.", "Rookie energy, veteran nerve.", "Not here to wait his turn politely.", "Plays like the shirt was always his size."], "Ben White": ["Doesn't need the spotlight. Needs a tackle.", "Quiet on the mic, loud on the training pitch.", "Treats every session like a cup final.", "Does the dirty work with a clean conscience.", "Warrior mode: always on.", "Right-back, centre-back, whatever. Just point."], "Piero Hincapié": ["Warning: may tackle you with a smile.", "Aura: maxed. Tackle: committed.", "Fights hard, smiles harder.", "Brings warrior energy to every duel.", "Left foot, big heart, bigger aura.", "Friendly face. Unfriendly tackle."], "Gabriel Magalhães": ["Will argue with you on the pitch, then check you're okay.", "Loud on the pitch, a big kid off it.", "The lovable menace of the back line.", "Wins the duel, then wins the room.", "Defender by trade, entertainer by nature.", "Clears the danger, then the mood."], "Jurriën Timber": ["Plays wherever you point, then asks how else he can help.", "Do-it-all defender, no complaints attached.", "Leader energy, helper attitude.", "Covers for you, then covers for the next guy.", "Calm, flexible, and always one step ahead.", "Position? Wherever's free."], "Ezri Konsa": ["Calm, tidy, and somehow always in the right place.", "Neat on the ball, tidier off it.", "Switches positions without a speech.", "Reliable defending, zero fuss.", "Quietly solves problems before they start.", "The cleanest tackle in the building."], "Riccardo Calafiori": ["Defender by job title. Attacker by vibe.", "Left-back on paper. Left wing in spirit.", "Arrived with a big smile and a ticket forward.", "Ask him to defend. He'll nod and run the other way.", "Back line? He prefers the front line.", "Positions are mostly suggestions."], "Myles Lewis-Skelly": ["Zero fear, full confidence, big celebrations.", "Teenager on paper, veteran in attitude.", "Calm in the chaos, loud at the celebration.", "Met the big names already. Wasn't scared.", "Academy graduate with first-team swagger.", "Confidence: pre-installed."], "Martin Ødegaard": ["Sees the pass before you've decided to run.", "Pulls the strings from the middle.", "Captain, conductor, tidy passer.", "Never in a rush, always in control.", "The brain of the midfield, wearing the armband.", "Passes first. Questions later."], "Declan Rice": ["Wins the ball, then tells everyone to go again.", "Covers more grass than the groundskeeper.", "Won't ask for the ball. Will take it.", "Engine, leader, and loudest voice on the pitch.", "If there's a second ball, he's already there.", "Energy drink? He is the energy drink."], "Mikel Merino": ["Midfielder, striker, captain for a day. Fills any gap you leave.", "Need a midfielder? A striker? Pick one.", "Smartest person in the room. Doesn't mention it.", "The reliable fix for any problem.", "Thinks about everyone, then solves it.", "Plays every position like it's his favourite."], "Martín Zubimendi": ["Speaks softly, intercepts loudly.", "Quiet voice, loud passing.", "Calm brain, quick feet.", "Sees danger early and ends it politely.", "The tempo is whatever he decides.", "Reads the game like a book he wrote."], "Bruno Guimarães": ["Bring a speech. He'll bring the energy.", "Charisma on legs.", "Captain energy even when he isn't.", "Fire in the heart, pass in the boot.", "Demands more from you and gives more himself.", "Plays like every game is a final."], "Eberechi Eze": ["Plans are for other people.", "Beats the defender, then surprises himself.", "Style over script.", "If it looks impossible, he'll try it twice.", "The plot twist the game didn't ask for.", "Makes the unexpected look easy."], "Max Dowman": ["Too young to know it's supposed to be scary.", "Big stage? He just got here.", "Plays like nobody told him it's hard.", "Fresh face, full confidence.", "Steps up in the big moments without a second thought.", "Fear hasn't loaded yet."], "Bukayo Saka": ["Makes hard work look like talent.", "Runs hard, plays smart, smiles later.", "Hard work with a side of flair.", "Always asks for the ball, always runs for it.", "Reliable star. Never takes a day off.", "Gets a little more vocal every year."], "Christos Tzolis": ["See a defender. Want a one-on-one.", "Runs at defenders like it's his job.", "Direct, quick, and a little bit cheeky.", "The one-on-one specialist.", "Gets the ball, then gets the defender.", "Has something to prove and a lot of pace to do it."], "Noni Madueke": ["Arrived with something to prove and a big smile.", "Smiles first, dribbles second.", "Always up for a one-on-one.", "Brings pace, tricks, and charm.", "Proving doubters wrong, one dribble at a time.", "The grin says it all."], "Viktor Gyökeres": ["Doesn't do small talk. Does penalty boxes.", "The box is his office.", "Powerful, direct, and allergic to the halfway line.", "Goals first. Conversation later.", "Holds off defenders and doubters alike.", "Lives in the six-yard box."], "Kai Havertz": ["Quiet, humble, then appears and scores.", "Appears from nowhere, scores, goes back to being quiet.", "Humble to the end.", "Plays the role the team needs.", "Low-key, high-impact.", "The shadow that suddenly has a shot."]};
  var MORE = {"David Raya": ["Plays out from the back without flinching.", "Happy to end the attack before it starts."], "Kepa Arrizabalaga": ["Ready to step in at a moment's notice, with zero drama.", "Proof that the backup goalkeeper holds a team together too."], "Illan Meslier": ["Treats every training session like an audition.", "Arrived with a point to prove and plenty of time to prove it."], "William Saliba": ["Reads the game a step ahead, so there's rarely much to do.", "Stays out of the headlines and in front of the striker."], "Cristhian Mosquera": ["Young, hungry, and not intimidated by the names ahead of him.", "Treats every minute like an audition for a bigger role."], "Ben White": ["Does the dirty work so the stars don't have to.", "Defends wide or inside and doesn't complain about either."], "Piero Hincapié": ["Takes duels personally, but with a smile.", "Happy anywhere that needs a fighter."], "Gabriel Magalhães": ["Wins his duels loudly and enjoys it.", "Big presence, bigger personality."], "Jurriën Timber": ["Slots in across the back line and makes it look easy.", "Always thinking about how to make the player next to him better."], "Ezri Konsa": ["Reliable, neat, and rarely out of position.", "Switches between positions without making a fuss."], "Riccardo Calafiori": ["Brave on the ball, and brave off it.", "Doesn't just defend the left side, he takes it over."], "Myles Lewis-Skelly": ["Plays like a veteran with a teenager's confidence.", "Never short of nerve, never short of a celebration."], "Martin Ødegaard": ["Sees the game two passes ahead.", "Keeps the dressing room and the passing lanes in order."], "Declan Rice": ["Covers every blade of grass and tells you about it.", "Wants the ball in the biggest moments."], "Mikel Merino": ["Steps into almost any role and looks like he was born for it.", "Reads the game and fills the gaps before anyone notices."], "Martín Zubimendi": ["Takes the ball, calms the game down, then does it again.", "Reads the danger early and quietly shuts it down."], "Bruno Guimarães": ["Brings the fire and the speeches in the same breath.", "Plays with his heart on his sleeve and expects the same from others."], "Eberechi Eze": ["Will try the trick when the safe pass was right there.", "Turns ordinary moments into highlights."], "Max Dowman": ["Plays like no one told him it was supposed to be hard.", "Not scared of the big moment, and it shows."], "Bukayo Saka": ["Keeps running at defenders until they give up.", "Wants the ball in the big moments and works for it when he doesn't have it."], "Christos Tzolis": ["Runs at defenders like they owe him money.", "Direct, quick, and happiest with space to run into."], "Noni Madueke": ["Brings pace, tricks, and a big grin.", "Always up for the one-on-one."], "Viktor Gyökeres": ["Lives in the box and rarely leaves it.", "Powerful, direct, and only interested in goals."], "Kai Havertz": ["Drifts through games quietly, then pops up at the right moment.", "Humble, versatile, and always on the move for his teammates."]};
  var SH = {"calm": ["You keep your head while everyone else loses theirs, and so does {n}.", "Pressure bounces off you, same as {n}.", "Your heart rate stays boring in big moments. {n} would approve.", "You and {n} share the same calm face when things get loud."], "create": ["You see ideas other people miss, like {n}.", "Your brain keeps inventing things, and {n}'s does too.", "You'd rather make something happen than follow the script, just like {n}.", "Creative streak detected, and {n} has one too."], "grind": ["You keep running when everyone else is done, and so does {n}.", "Effort is your talent, and it's {n}'s too.", "You and {n} both treat \"one more sprint\" as a normal request.", "Work rate: relentless, for both of you."], "bold": ["You don't flinch, and neither does {n}.", "Big moment? You lean in, just like {n}.", "Fear isn't really on your menu, or {n}'s.", "You and {n} both take the brave option and ask questions later."], "spark": ["You improvise when the plan falls apart, like {n}.", "Nobody can predict what you'll do next, and that's {n}'s whole thing too.", "You go with your gut, and {n} does too.", "Your best moments weren't planned, same as {n}'s."], "vocal": ["You say what needs saying out loud, like {n}.", "People hear you coming, and they'd hear {n} too.", "You organise people with your voice, just like {n}.", "Quiet isn't your setting, and it isn't {n}'s either."], "flex": ["You can fill whatever gap the team has, like {n}.", "Put you anywhere and you'll make it work. {n} does the same.", "You're a one-person job swap, just like {n}.", "Versatility is your default, and {n}'s."], "last": ["You're the one everyone counts on at the back, like {n}.", "When it all goes wrong, you're the last line. So is {n}.", "You'd rather save the day than score it, just like {n}.", "Safe hands, steady nerves: you and {n}."], "duel": ["You love a proper contest, like {n}.", "A one-on-one fight sounds fun to you and to {n}.", "You go into duels like they owe you something, same as {n}.", "Winning the battle matters to you both."], "tempo": ["You set the pace for everyone around you, like {n}.", "You know when to slow it down and when to speed it up, and so does {n}.", "You're the metronome of your group. {n} is too.", "Rhythm is your thing, and {n}'s."], "lowkey": ["You do the job without asking for credit, like {n}.", "No spotlight needed. That's you and {n}.", "You'd rather be useful than loud, same as {n}.", "Quietly excellent: you and {n}."], "loyal": ["You stick around and wait for your moment, like {n}.", "Loyalty is your whole personality, and {n} gets it.", "You stay patient when others move on, same as {n}.", "You'd put the team first any day, and so would {n}."], "prove": ["Doubters fuel you, and they fuel {n} too.", "Tell you that you can't, and you'll prove it. {n} runs on the same fuel.", "You've got something to prove and a long memory for who doubted you, like {n}.", "Your comeback arc is always loading, just like {n}'s."], "finisher": ["When the chance finally comes, you take it, like {n}.", "You wait, wait, then strike. {n} does the same.", "Cold in front of goal, just like {n}.", "You turn one chance into the moment, and so does {n}."], "charm": ["People like you instantly, and the same goes for {n}.", "You light up a room, like {n}.", "Charisma comes standard for both of you.", "You make friends in a minute, and {n} would too."], "young": ["You act like you've belonged here forever, like {n}.", "Pressure? You're too fresh to be scared, same as {n}.", "Youthful nerve: you and {n} have loads.", "Age is just a number, and neither of you cares."]};
  var GAP = {"calm": "calm", "create": "creative", "grind": "relentless", "bold": "fearless", "spark": "spontaneous", "vocal": "vocal", "flex": "versatile", "last": "reliable as a last line", "duel": "into duels", "tempo": "in charge of the tempo", "lowkey": "low-key", "loyal": "patient", "prove": "driven to prove people wrong", "finisher": "clinical in front of goal", "charm": "charismatic", "young": "fearless for their age"};
  var GAPF = ["One gap: {n} is much more {x} than you.", "Where you differ: {n} is a lot more {x}.", "You could stand to be a bit more {x}, like {n}."];
  P.forEach(function(p){ p.funs = FUNS[p.n] || [p.fun]; p.lines = [p.line].concat(MORE[p.n] || []); });
  function hashAns(ans){ var h=0; for(var i=0;i<ans.length;i++) h = (h*31 + (ans[i]+1)*(i+7)) % 100003; return h; }
  function fill(s,n){ return s.split('{n}').join(n); }
  /* Returns {full, short}. "short" fits on the share card, "full" is for the result page. */
  function explain(p, u, mx, ans){
    var h = hashAns(ans), n = p.n.split(' ')[0];
    var shared = TR.map(function(k,j){ return [k, Math.min(u[j]/mx, (p.t[k]||0)/3)]; })
      .filter(function(x){ return x[1] > 0.3; })
      .sort(function(a,b){ return b[1]-a[1]; }).slice(0,2);
    var parts = [];
    if(shared[0]) parts.push(fill(SH[shared[0][0]][h % 4], n));
    if(shared[1]) parts.push(fill(SH[shared[1][0]][(h+2) % 4], n));
    var line = p.lines[(h>>2) % p.lines.length];
    var gapTrait = TR.filter(function(k,j){ return (p.t[k]||0) >= 2 && u[j]/mx < 0.25; })
      .sort(function(a,b){ return p.t[b]-p.t[a]; })[0];
    var gap = gapTrait ? fill(GAPF[(h>>3) % 3], n).split('{x}').join(GAP[gapTrait]) : '';
    var first = parts.length ? parts[0] : '';
    var shortTxt = (first + ' ' + line).trim();
    if(shortTxt.length > 235) shortTxt = first || line;
    var full = parts.concat([line]).concat(gap ? [gap] : []).join(' ');
    return {full: full, short: shortTxt};
  }


  /* ---- Extra result sections: superpower, kryptonite, group role, perfect partner ---- */
  var INS = {"David Raya": ["You stay calm while everything around you is on fire.", "You get restless when nothing is happening.", "In any group, you're the one who knows where everyone should stand."], "Kepa Arrizabalaga": ["You're always ready, and you never complain.", "You'd rather help than ever be the centre of attention.", "You're the glue who keeps the group's morale up."], "Illan Meslier": ["You turn every doubt into fuel.", "You replay one mistake for far too long.", "You're the one with a comeback story brewing."], "William Saliba": ["You're already there before the problem arrives.", "You'll never tell anyone how good you are.", "You're the quiet one who's secretly the funniest."], "Cristhian Mosquera": ["You're not scared of the queue ahead of you.", "You want it so much that you can rush it.", "You're the hungry newcomer who wants a bigger role."], "Ben White": ["You do the unglamorous work perfectly.", "You never ask for credit, so you rarely get it.", "You're the one everyone quietly relies on."], "Piero Hincapié": ["You win the fight and the friendship.", "You tackle first and smile after.", "You're the warrior with good vibes."], "Gabriel Magalhães": ["You win your battles, loudly.", "You can't lose an argument, even a friendly one.", "You're the big kid everyone loves."], "Jurriën Timber": ["You fit in anywhere and make others better.", "You say yes to everything.", "You're the helper who ends up leading."], "Ezri Konsa": ["You stay calm, tidy, and in the right place.", "You're too modest to brag when you should.", "You fix problems before anyone notices them."], "Riccardo Calafiori": ["You bring nerve to places others avoid.", "You forget the boring part of the job.", "You're the one shouting \"let's go forward\"."], "Myles Lewis-Skelly": ["You're confident enough to say yes to anything.", "You can't hide how you're feeling.", "You're the confident one everyone notices."], "Martin Ødegaard": ["You see the next move before anyone else.", "You try to carry everything yourself.", "You hold the group together without raising your voice."], "Declan Rice": ["You never stop running or talking.", "You can't switch off, even on a day off.", "You're the loudest voice and the biggest engine."], "Mikel Merino": ["You can fill any gap and make it look planned.", "You do everyone's job and forget your own.", "You're the smart one who thinks about everybody."], "Martín Zubimendi": ["You slow the chaos down.", "You wait too long to speak up.", "You're the quiet one everyone trusts."], "Bruno Guimarães": ["You turn any moment into a speech and a spark.", "You expect everyone to match your energy.", "You're the general of the group chat."], "Eberechi Eze": ["You turn a boring moment into a highlight.", "You skip the safe option every time.", "You're the one who ruins the plan in a fun way."], "Max Dowman": ["You have zero fear in the biggest moments.", "You haven't learned to be scared yet.", "You're the wildcard nobody can predict."], "Bukayo Saka": ["You work hard until it looks like talent.", "You take on too much for the team.", "You're the friend who always shows up."], "Christos Tzolis": ["You run straight at the problem.", "You forget there's a pass available.", "You're the cheeky one who's always first to start."], "Noni Madueke": ["You smile first, then win.", "You take doubt personally.", "You're the one with a point to prove and a big grin."], "Viktor Gyökeres": ["You finish what everyone else started.", "You really don't enjoy small talk.", "You're the one who waits for exactly the right moment."], "Kai Havertz": ["You show up exactly when it counts.", "You vanish when nobody asks for you.", "You're the quiet one who suddenly delivers."]};
  var INS2 = {"David Raya": [["You catch trouble before it lands.", "You make panic look unnecessary.", "You're the calm voice in every group chat crisis."], ["You can't watch a plan go wrong without stepping in.", "You get itchy when nothing needs saving.", "You'd organise a picnic like it's a set piece."], ["You're the one who tells everyone where to stand.", "You're the quiet organiser holding it all together.", "You're the one who already read the instructions."]], "Kepa Arrizabalaga": [["You're ready the second you're needed.", "You bring the same energy with or without the spotlight.", "You make being dependable look easy."], ["You say 'no worries' more often than you mean it.", "You'd give your seat to anyone, even the best player.", "You rarely ask for what you deserve."], ["You're the one who remembers everyone's birthday.", "You're the teammate everyone wants on their side.", "You're the morale department of the group."]], "Illan Meslier": [["You get better exactly when people doubt you.", "You bounce back faster than the group chat moves on.", "You treat every setback as plot development."], ["You remember every mistake in HD.", "You take one bad moment to bed with you.", "You're harder on yourself than any critic."], ["You're the one everybody secretly roots for.", "You're the underdog the group wants to win.", "You're the one with a redemption arc in progress."]], "William Saliba": [["You make hard things look boring, which is the point.", "You read trouble like yesterday's news.", "You never look rushed, even when you are."], ["You'd rather say nothing than say how good you are.", "You keep your best jokes for later.", "You underplay everything, including your wins."], ["You're the quiet one with the deadliest one-liners.", "You're the calm one who is secretly competitive.", "You're the friend who ends a debate in three words."]], "Cristhian Mosquera": [["You treat a long queue as a challenge, not a warning.", "You fight for your spot without making it weird.", "You're hungry in the best way."], ["You'd skip the warm-up to prove a point.", "You get impatient waiting for your turn.", "You try to win every minute you're given."], ["You're the newcomer who wants the big job.", "You're the one who asks for more responsibility.", "You're the keen one who arrives first."]], "Ben White": [["You do the thankless job like it's the main event.", "You're reliable in every spot you're put.", "You make the boring bits actually work."], ["You rarely say 'I did that' when you did.", "You take the dirty work and forget to mention it.", "You're too busy working to collect the praise."], ["You're the one the plan quietly depends on.", "You're the friend who fixes things without telling anyone.", "You're the one doing the dishes at the party."]], "Piero Hincapié": [["You win the duel and make a friend.", "You bring big aura to a small argument.", "You turn rivals into fans."], ["You apologise with a grin and do it again.", "You're a bit too friendly with the person you just beat.", "You pick fights you'd happily end with a hug."], ["You're the one who's friendly and terrifying at once.", "You're the fun one who also wins every wrestling match.", "You're the warm-hearted competitor."]], "Gabriel Magalhães": [["You win the argument and the room.", "You bring noise exactly where it's needed.", "You're the team's loudest bodyguard."], ["You'd argue with a traffic light.", "You can't let the last word go.", "You treat friendly games like cup finals."], ["You're the group's loud protector.", "You're the one who starts the chant.", "You're the lovable troublemaker."]], "Jurriën Timber": [["You can be useful in any role, any day.", "You make the people around you better.", "You swap roles without a complaint."], ["You've never said 'not my job'. Ever.", "You help so much you forget your own plans.", "You can't turn down a favour."], ["You're the one who does everything and calls it nothing.", "You're the quiet leader disguised as a helper.", "You're the friend who always has a spare charger."]], "Ezri Konsa": [["You're quietly in the right place again.", "You tidy up trouble before anyone notices.", "You make good decisions look obvious."], ["You'd never talk yourself up in an interview.", "You're so tidy you forget to be bold.", "You let others take the bow."], ["You're the one who keeps things neat.", "You're the one who's already fixed it.", "You're the dependable one nobody has to check on."]], "Riccardo Calafiori": [["You bring courage to places others avoid.", "You turn a defensive job into an attack.", "You spot the forward run nobody else dares."], ["You forget there's something behind you.", "You treat 'defend' as a suggestion.", "You say yes to the exciting plan before reading it."], ["You're the one yelling 'go for it'.", "You're the friend who says yes before the question ends.", "You're the one already running forward."]], "Myles Lewis-Skelly": [["You're not intimidated by anyone.", "You walk into big rooms like you were invited twice.", "You celebrate before others think it's allowed."], ["Your face tells the whole room what you think.", "You're too confident to read the instructions.", "You can't hide a good mood or a bad one."], ["You're the confident one with the loudest laugh.", "You're the one who goes first.", "You're the one who makes it fun and slightly dangerous."]], "Martin Ødegaard": [["You see the next three moves.", "You make the whole group tick.", "You lead without needing to shout."], ["You carry the group's problems on your back.", "You want to organise everything yourself.", "You overthink what the room needs."], ["You're the one who quietly runs the show.", "You're the captain who never raises his voice.", "You're the planner everyone follows."]], "Declan Rice": [["You are the energy in the room.", "You're everywhere, and still talking.", "You cover more ground than anyone asked."], ["You physically can't do nothing.", "Your rest day is a light jog.", "You treat holidays like training camps."], ["You're the loudest voice and the hardest worker.", "You're the one who says 'one more go'.", "You're the engine and the motivational speaker."]], "Mikel Merino": [["You can fill any gap and call it planned.", "You're the answer to 'does anyone know how to…?'", "You think three steps ahead of the plan."], ["You can't say no to a 'just this once'.", "You fix other people's problems for fun.", "You'd cover three shifts and still offer a fourth."], ["You're the smartest one in the room, quietly.", "You're the one who knows how everything works.", "You're the problem-solver who never mentions it."]], "Martín Zubimendi": [["You calm the room without speaking.", "You make slow feel like a superpower.", "You read the room before it reads you."], ["You think about it ten seconds too long.", "You let others speak first, then regret it.", "You keep your best ideas to yourself."], ["You're the one everyone quietly trusts.", "You're the calm one who steers the chat.", "You're the one whose one sentence settles it."]], "Bruno Guimarães": [["You turn any moment into a pep talk.", "You bring fire to a dull Tuesday.", "You lift everyone else's game."], ["You expect everyone to be at 100%.", "You get grumpy when others coast.", "You can't do a quiet entrance."], ["You're the group's captain, official or not.", "You're the one who runs the voice note.", "You're the hype person with a plan."]], "Eberechi Eze": [["You make boring moments into highlights.", "You do the thing nobody planned.", "You see space where others see a wall."], ["You skip the sensible option every time.", "You try the flick when a simple pass was open.", "You can't resist a risky idea."], ["You're the one who ruins the plan beautifully.", "You're the entertainer of the group.", "You're the one who says 'watch this'."]], "Max Dowman": [["You don't know the stakes are high.", "You make big moments look small.", "Pressure hasn't caught up with you yet."], ["You haven't learned to be nervous yet.", "You forget that everyone is watching.", "You think 'too young' is a compliment."], ["You're the wildcard of the group.", "You're the one nobody can predict.", "You're the kid who outplays the grown-ups."]], "Bukayo Saka": [["You turn hard work into flair.", "You show up and show out.", "You make consistency look cool."], ["You say yes to every extra job.", "You smile through being tired.", "You don't know how to take a break."], ["You're the friend who always turns up.", "You're the star who still does the washing up.", "You're the dependable favourite."]], "Christos Tzolis": [["You run straight at the problem.", "You make a one-on-one feel like a gift.", "You turn the ball into a dare."], ["You forget the pass exists.", "You never say no to a duel.", "You'd dribble past your own plan."], ["You're the cheeky one who starts things.", "You're the first to say 'go on then'.", "You're the cheeky challenger."]], "Noni Madueke": [["You smile, then you win.", "You turn doubt into dribbles.", "You make showing off look like good manners."], ["You take every doubt personally.", "You can't leave a bad comment alone.", "You'll try a trick just to prove a point."], ["You're the one with something to prove and a big grin.", "You're the happy troublemaker.", "You're the one who turns teasing into fuel."]], "Viktor Gyökeres": [["You finish what everyone else starts.", "You hold off doubters like defenders.", "You make the penalty box feel small."], ["You can't do small talk. At all.", "You'd rather score than chat.", "You disappear until the one moment that matters."], ["You're the one who strikes at the right time.", "You're the quiet one who ends the argument with a goal.", "You're the one who waits, then wins."]], "Kai Havertz": [["You appear when it matters.", "You do quiet and decisive at once.", "You make the key moment look casual."], ["You vanish when nobody's looking for you.", "You're so quiet you get forgotten at the table.", "You make people wonder where you went."], ["You're the quiet one who delivers.", "You're the surprise at the end of the group project.", "You're suddenly everywhere at the right time."]]};
  P.forEach(function(p){ var a=INS[p.n]||['','',''], b=INS2[p.n]||[[],[],[]]; p.sp=a[0]; p.kr=a[1]; p.rl=a[2]; p.sps=[a[0]].concat(b[0]); p.krs=[a[1]].concat(b[1]); p.rls=[a[2]].concat(b[2]); });
  /* The teammate who is strong exactly where you are weak. */
  var BRING = {calm:'calm',create:'creativity',grind:'work rate',bold:'nerve',spark:'spontaneity',vocal:'a loud voice',flex:'versatility',last:'safe hands',duel:'fighting spirit',tempo:'tempo control',lowkey:'a low profile',loyal:'patience',prove:'a chip on the shoulder',finisher:'a killer finish',charm:'charisma',young:'fearless youth'};
  var POFF = {"David Raya": 0.125, "Kepa Arrizabalaga": 0.037, "Illan Meslier": 0.101, "William Saliba": 0.014, "Cristhian Mosquera": -0.063, "Ben White": -0.044, "Piero Hincapié": -0.037, "Gabriel Magalhães": -0.062, "Jurriën Timber": -0.009, "Ezri Konsa": 0.06, "Riccardo Calafiori": -0.032, "Myles Lewis-Skelly": 0.008, "Martin Ødegaard": -0.013, "Declan Rice": -0.067, "Mikel Merino": -0.117, "Martín Zubimendi": 0.003, "Bruno Guimarães": -0.029, "Eberechi Eze": 0.11, "Max Dowman": 0.075, "Bukayo Saka": 0.001, "Christos Tzolis": -0.008, "Noni Madueke": 0.047, "Viktor Gyökeres": -0.036, "Kai Havertz": -0.064};
  function partner(p, u, mx){
    var comp=u.map(function(x){ return Math.max(0, 1-x/mx); });
    var best=null, bs=-1, bt=null;
    P.forEach(function(q){
      if(q===p) return;
      if((PSET[p.n]||[])[0]==='GK' && (PSET[q.n]||[])[0]==='GK') return;   // two keepers fight for one spot, not a duo
      var qv=playerVector(q);
      var s=cosine(comp,qv) + 0.35*cosine(u,qv) + (POFF[q.n]||0);
      if(s>bs){bs=s;best=q;
        var ts=-1; TR.forEach(function(k,j){ var v=(qv[j]/3)*comp[j]; if(v>ts){ts=v;bt=k} });
      }
    });
    var topj=0; u.forEach(function(x,j){ if(x>u[topj]) topj=j; });
    return {p:best, bring:TR[topj], brings:bt};
  }
  var pub = {NATQ:NATQ,NAT_BONUS:NAT_BONUS,TR:TR,TL:TL,P:P,Q:Q,userVector:userVector,playerVector:playerVector,cosine:cosine,rank:rank,explain:explain,partner:partner,BRING:BRING};
  if(typeof module!=='undefined') module.exports = pub;
  return pub;
})();
