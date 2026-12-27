/* ============================================================
   THE ONLINE POD: the calls, and the clock that runs them.

   One source for the printable run sheets (calls.html) and the
   live call runner (run.html). A classic script on purpose: it
   works from file:// as well as from a server.

   Segment kinds
     main    everyone together, fixed length            m
     round   everyone together, one turn per person     each, plus
     rooms   breakout rooms of two or three             size, each, big
     break   away from the screen                       m

   Rooms never grow past three. With an odd number in a pairs
   exercise one room is a three, and "big" is the shorter turn
   that lets it finish with the others.
   stop: this round can stir something, so the stop words and a
   ground person are shown with it.
   cut:  first to go when the evening runs late.
   ============================================================ */
(function () {
  'use strict';

  var COURSE = '../maps-and-processes-from-expand-the-box/';
  var ATLAS = COURSE + 'Map%20Atlas/';
  var TOOLS = COURSE + 'Interactive%20Tools/';

  /* ---------- pieces that repeat ---------- */

  var STOP = [
    '"Feet" means this room stops, and all of you ground together.',
    '"Main room" means the whole room goes back, now. Nobody is sent back alone.'
  ];
  var STOP_ROOMS = 'Before you start, say who keeps the ground in this room. In a pair, both of you do.';

  function arrive(simple) {
    return {
      k: 'main', t: 'Arrive', m: 3, who: 'Ground-keeper',
      say: simple
        ? ['Feet on the floor. Phone face down, other tabs closed, door shut.',
           'Look around the room you are really sitting in. Three breaths, and let the out-breath be the long one.',
           'Hello, everyone.']
        : ['Feet on the floor. Phone face down, other tabs closed, door shut.',
           'Attention in your belly, a hand\'s width below the navel. My center is here. Drop a line from there down through the chair and the floor into the ground. My cord is dropped. A sphere at arm\'s length, all the way round. My bubble is set.',
           'Three breaths, and let the out-breath be the long one. Hello, everyone.']
    };
  }

  function checkin() {
    return {
      k: 'round', t: 'Check in', each: 1, plus: 0, who: 'Host',
      say: ['Mad, sad, glad or scared. Pick one and give it a number out of a hundred. One breath, one line. Nobody explains, and nobody comments.'],
      note: 'Go first. If you say "sad, about thirty" and stop, the rest will do the same.'
    };
  }

  function reports(loop) {
    return {
      k: 'round', t: 'What happened', each: 1, plus: 0, who: 'Host',
      say: [loop
        ? 'Your experiment, in four lines. What I did. What happened. Go! or Beep! And the Shift!, if there is one.'
        : 'Your experiment, in two lines. What I did. What happened.',
        'If you didn\'t do it, say "I didn\'t do it" and leave it there. After each person the rest of us say thank you, and that is all we say.']
    };
  }

  function consent(lines) {
    return {
      k: 'round', t: 'Yes for tonight?', each: 0.75, plus: 3, who: 'Host',
      say: ['Tonight goes deeper than the easy calls, so we ask again. I\'ll read these slowly. Check each one for yourself, and don\'t tell us which.']
        .concat(lines.map(function (l) { return '"' + l + '"'; }))
        .concat(['If one of them isn\'t true tonight, tonight isn\'t your night, and that is a good thing to know. Now one at a time: yes, or yes but I\'m only watching, or not tonight. We don\'t ask why.']),
      note: 'When someone says not tonight, thank them. They leave the call, and their buddy rings them before the evening is over. A yes from last week doesn\'t count tonight.'
    };
  }

  /* after a heavy call everything on offer is quiet */
  function experiment(menu) {
    return {
      k: 'round', t: 'Choose one experiment', each: 0.5, plus: 3, who: 'Host',
      say: ['One experiment each before the next call. After an evening like this one we keep it quiet: something you do by yourself, that nobody else has to know about.',
            'Write three lines: what I will do, by when, what I will notice. Put it in the chat, then read it to us.'],
      steps: menu.map(function (x) { return [0, x[0] + '. ' + x[1]]; }),
      stepsTitle: 'If you want a suggestion'
    };
  }

  /* after the easier calls there are three sizes, and two of them need another person */
  function sizes(quiet, spoken, bolder) {
    return {
      k: 'round', t: 'Choose one experiment', each: 0.5, plus: 4, who: 'Host',
      say: ['One experiment each before the next call, in one of three sizes. Quiet is only you, noticing. Spoken is one sentence out loud to somebody. Bolder means you could hear a no, or feel foolish.',
            'Bolder never means dangerous. Not with anyone you are afraid of, or who could cost you your home, your children, your papers or your income. Nothing with money, drink, or stopping a medicine, and nobody gets left or cut off for an experiment.',
            'Write three lines: what I will do, by when, what I will notice. Put it in the chat, then read it to us.'],
      steps: [[0, 'Quiet. ' + quiet], [0, 'Spoken. ' + spoken], [0, 'Bolder. ' + bolder]],
      stepsTitle: 'If you want a suggestion',
      note: 'All three count the same, and nobody has to say why they picked theirs. If you have picked quiet every time so far, ask yourself in private: is that the right size for me, or am I hiding?'
    };
  }

  /* somebody whose job is to catch us, once each, in the main room */
  function mirror(first) {
    return {
      k: 'main', t: 'The Mirror', m: first ? 4 : 2, who: 'Mirror', link: ['hold.html#mirror', 'How the Mirror works'],
      say: (first ? ['There is a fifth job from tonight. We can go a whole evening sounding good and never be here. So one of us watches for that, and says it.'] : [])
        .concat(['I\'m the Mirror tonight. If you want to be caught, put a hand up. I\'ll stop you once at most, here in the main room, and tell you one thing I see or hear. No reasons and no advice. I may do that in the rounds where nobody else comments, too.',
          'You say thank you. Then go on, or say it again another way. If your hand stays down, I leave you alone, and that is fine.']),
      steps: first ? [[2, 'Try it. One volunteer says how their week was. The Mirror stops them once and says what they really saw. It can sound like this: "Can I stop you? You smiled when you said it was awful."'],
                      [1, 'The volunteer says thank you, and says the sentence again.'],
                      [1, 'Hands up, whoever wants it tonight.']] : undefined,
      note: 'Only what a camera would have caught: a smile, a held breath, a voice that went flat, "I" that turned into "you". The Host does the same for the Mirror. On Calls 5, 6, 7 and 9 there is no Mirror.'
    };
  }

  function close(more, mirror) {      /* mirror: the next call has one */
    return {
      k: 'round', t: 'Close', each: 0.5, plus: 3, who: 'Host',
      say: ['Last round. One thing you are taking with you, one sentence each.',
            'Then a Go! and a Beep! for me as host: one thing that worked, one thing to try differently.']
        .concat(more ? [].concat(more) : []),
      steps: [[0, 'Name who does what next time: Host, Timekeeper, Map reader, Ground-keeper.'],
              mirror ? [0, 'One more for next time: the Mirror, who stops people once if they ask for it. Whoever takes it reads "How to be the Mirror" on the Holding it page before the call.'] : null,
              [0, 'Say the date and time of the next call out loud.'],
              [0, 'End on time. Leave the room open ten minutes for whoever wants to talk.']].filter(Boolean)
    };
  }

  var BUDDY = 'Before you sleep, send your buddy one line about how you are. If you hear nothing from yours by noon tomorrow, ring them.';

  function back(q, each) {
    return { k: 'round', t: 'Back together', each: each || 0.5, plus: 1, who: 'Host', say: [q], cut: true };
  }

  function pause(m) {
    return { k: 'break', t: 'Break', m: m || 5, who: 'Timekeeper',
      say: ['Stand up, leave the screen, drink some water. Leave your messages alone, they will pull you out of the evening.'] };
  }

  function ground(m) {
    return {
      k: 'main', t: 'Ground', m: m || 4, who: 'Ground-keeper',
      say: ['Everybody stand up. Both feet flat, knees soft.',
            'Breathe out longer than you breathe in. Again. And again.',
            'Name three things you can see in your room, out loud. One thing you can hear.',
            'One hand on your chest, one on your belly. Your body is here, in this room, on this evening.',
            'Drink some water. Is everyone back? Say "here" when you are.'],
      note: 'Wait for every "here". If one doesn\'t come, stay on this step.'
    };
  }

  /* a map on screen, read aloud, then one question */
  function map(id, name, file, read, ask, m) {
    var len = m || 9;
    var steps = [[1, 'Put the map on screen. A minute of silence. Look at the shape first and the words second.'],
                 [ask ? 3 : len - 1, 'Read the card aloud, slowly.']];
    if (ask) steps.push([len - 4, 'Ask: ' + ask + ' A sentence or two each, whoever is ready.']);
    return {
      k: 'main', t: 'The map: ' + name, m: len, who: 'Map reader', map: id,
      mapUrl: ATLAS + file, steps: steps, read: read,
      note: ask ? 'You are reading a map, so you don\'t need to defend it. If a question comes that you can\'t answer, "I don\'t know, let\'s try it" is a good answer.' : ''
    };
  }

  /* ---------- the calls ---------- */

  var CALLS = [

  /* ================= TRIAL ================= */
  {
    n: 0, title: 'The trial call', level: 'Low', module: 0, book: 90,
    lead: 'Meet each other, taste one exercise, hear exactly what you would be agreeing to, and answer.',
    before: 'Nobody has to read anything. Everyone has had the invitation, the dates and the five private questions.',
    bring: 'A drink, headphones, and a door that closes.',
    late: 'Shorten "What this is", because people can read it in the invitation. Keep the question at the end.',
    segs: [
      { k: 'main', t: 'Welcome', m: 3, who: 'Host',
        say: ['Welcome. This is a trial call, so nobody has agreed to anything yet. Before we finish I\'ll ask each of you one question, and no is a good answer to it.',
              'Feet on the floor for a moment. One long breath out. Hello.'] },
      { k: 'round', t: 'Names', each: 1.5, plus: 0, who: 'Host',
        say: ['Your name, where you are sitting, and what made you say yes to tonight.'] },
      { k: 'main', t: 'What this is', m: 6, who: 'Host',
        say: ['We would meet ten times, two hours each, to practice with the maps and exercises used in Expand the Box, the foundation training of Possibility Management.',
              'None of us is the trainer. This isn\'t the Training, and nobody finishes these calls having "done an Expand the Box". It isn\'t therapy either. We practice, and we tell each other the truth about what we notice.',
              'Once a week it costs about four hours a week: the call, half an hour or more of reading, a few minutes a day, and one small experiment in your own life. Ninety days after the last call there is one more, for whoever wants it, to see what is left.',
              'What do you want to know?'] },
      { k: 'main', t: 'How to listen here', m: 6, who: 'Host',
        say: ['The skill underneath everything is called witnessing. You listen all the way to the end. Then you say three things and stop: what I heard, what moved in me, and one open question.',
              'No advice, no fixing, and no story of your own. It sounds easy. Watch us try.'],
        steps: [[2, 'One person talks for a minute about something ordinary that is on their mind.'],
                [1, 'You witness: what I heard, what moved in me, one open question.'],
                [3, 'Ask the group: what did I add that wasn\'t there? Do it once more if you like.']] },
      { k: 'rooms', t: 'What I want, and what I\'m wary of', size: 2, each: 8, big: 5.5,
        say: ['You are all learning to listen, so expect to be clumsy.'],
        steps: [[4, 'Say what you would want from ten evenings like this, and what makes you wary.'],
                [2, 'Your partner: what I heard, what moved in me, one open question.'],
                [1, 'Answer the question, or say "I\'ll take that with me".'],
                [1, 'A quiet moment, then swap.']],
        bigNote: 'Three minutes of speaking, a minute and a half for the witness, one for the answer. The third person keeps time.' },
      back('One sentence: what was it like to be listened to that way?'),
      { k: 'main', t: 'The agreement', m: 10, who: 'Host', link: ['hold.html#agreement', 'The agreement, to read aloud'],
        say: ['This is what we would be promising each other. We read it aloud, one line each, going round.',
              'Which line would be the hardest for you to keep?'] },
      { k: 'round', t: 'The question', each: 1, plus: 0, who: 'Host',
        say: ['Are you in for all ten? Answer yes, or no, or "I\'ll tell you by six tomorrow". Whatever the answer is, the rest of us say thank you.'],
        note: 'Don\'t fill the silence after a no, and don\'t ask for reasons. The people who say yes are watching how you treat the ones who don\'t.' },
      { k: 'main', t: 'Close', m: 3, who: 'Host',
        say: ['For those who are in: the first call is on the date in your invitation. Before it, read Module 1, about half an hour, and fill in the page called What changed, about ten minutes. It is for you alone, and in three months it will tell you whether any of this did anything. Who will host, who keeps time, who reads the map, who keeps the ground?',
              'If you said no, thank you for spending this evening with us. You owe us nothing.'] }
    ]
  },

  /* ================= 1 ================= */
  {
    n: 1, title: 'Who is choosing?', level: 'Low', module: 1,
    lead: 'Say one real sentence from four different places in yourself, and hear how much of your life is in the difference.',
    before: 'Read Module 1, about 30 minutes. Fill in your "before" page, about 10 minutes, and keep it where you will find it in three months.',
    page: ['change.html', 'The "before" page'],
    bring: 'Pen and paper, and one sentence you really said this week that had some heat in it. Write it down now, before you forget how you said it.',
    late: 'Drop the last step of each turn in "Walk it back". Keep "Red or blue".',
    alone: [TOOLS + 'Day%2001/the-chain.html', 'The chain, on screen'],
    segs: [
      arrive(true),
      checkin(),
      { k: 'main', t: 'The agreement, and buddies', m: 5, who: 'Host', link: ['hold.html#agreement', 'The agreement'],
        say: ['You have all read the agreement. Say "I\'m in" one at a time, or say what needs changing first.',
              'Now find a buddy: the person who checks on you after the heavier calls. Send each other three things in a private message: your phone number, the address you are sitting at tonight, and one person to ring if you are ever not OK on a call.'],
        note: 'With an odd number, make one three. Nobody else needs to see these details. After Call 10 everyone deletes the address and the contact person, and the number too, unless its owner wants the 90-day call. If you call from somewhere else one evening, tell your buddy.' },
      map('M24', 'levels of responsibility', 'M24%20-%20Levels%20of%20Responsibility.html',
        ['The word responsibility changes its meaning depending on where you say it from.',
         'From the child, it is a burden: somebody did this to me, and it isn\'t fair. From the adolescent, it is a rebellion: watch me do the opposite. That feels like freedom, and it is still organized around whoever I think is in charge.',
         'From the adult, it means I can make things happen. I do my part, and my part has an edge. From the radical place, I am the author of what this becomes next. That is different from "it\'s all my fault", which is blame, and blame lives back at the child level.',
         'These are places you speak from. You visit most of them on an ordinary Tuesday.',
         'Take "You never listen." The child says: you never listen, it\'s not fair. The adolescent says: fine, I\'ll stop talking, see how you like it. The adult says: I said something important and I don\'t think it landed, so I\'d like to try again. The author says: I keep telling you this while you\'re cooking. I\'ll make a time when we can both hear it.'],
        'where did you hear yourself speak from one of these this week?'),
      { k: 'rooms', t: 'One sentence, four places', size: 2, each: 10, big: 7,
        say: ['Take the sentence you brought. You are going to say it four times, once from each level. Stand up if you can, and let your body change each time.'],
        steps: [[1, 'Say your sentence and the situation it came from. Two lines, no more.'],
                [4, 'Say it from the child, the adolescent, the adult, the author. A minute each. Change the words as much as you need to. Your partner calls the next one.'],
                [2, 'Partner: what I saw and heard change. Only what a camera would have caught.'],
                [2, 'Speaker: where did it come from the first time? Which one was hardest to say?'],
                [1, 'A quiet moment, then swap.']],
        bigNote: 'One partner calls the levels, the other says what changed. Leave out the last two steps.' },
      back('One line each: which level does your sentence live on?', 0.75),
      pause(),
      { k: 'rooms', t: 'Walk it back', size: 3, each: 8, map: 'M01',
        mapUrl: ATLAS + 'M01%20-%20New%20Context%20(the%20chain).html',
        say: ['This map is a chain that runs one way: context, thoughtware, thoughtmaps, options, choices, behavior, results. We start at the wrong end and walk back.'],
        steps: [[1, 'Speaker: name one result that keeps happening to you. Pick something middling, and leave the worst thing in your life alone tonight.'],
                [5, 'Guide: ask "And what is behind that?" once for each link. The behavior behind the result, the choice behind the behavior, then the options, the map, the thoughtware, the context. Wait as long as it takes.'],
                [1, 'Third person: read back the links in the speaker\'s own words.'],
                [1, 'Swap roles.']],
        smallNote: 'The guide also writes the links down.',
        note: 'Most people stall somewhere around options and maps. Waiting there is the exercise, so nobody helps.' },
      back('What did you find at the far left end?'),
      { k: 'round', t: 'Red or blue', each: 1, plus: 1, who: 'Host',
        say: ['In a live training, the trainer asks at the start who wants to leave, and the door is open. So I\'m asking. Stand up if you can, camera on, and say the one that is true for you.',
              'Blue: "I\'m a tourist here." Red: "I\'m in, and I\'m the author of what these evenings become for me."',
              'If it is blue, we thank you. You can go now, or stay and watch tonight.'],
        note: 'This closes the group. After tonight nobody new joins.' },
      sizes(
        'Hold the word "author" silently through one conversation that usually goes a certain way. Notice when the old way grabs the wheel.',
        'Once, give your real answer to a small question. "I\'d rather not." "I don\'t know yet." "Yes, I want that."',
        'Say the author\'s version of tonight\'s sentence to the person it was about. If it isn\'t a good moment, ask them when would be.'),
      close(null, true)
    ]
  },

  /* ================= 2 ================= */
  {
    n: 2, title: 'I have a Box', level: 'Medium', module: 2,
    lead: 'Write down the habits, sentences and rules that run you, then practice standing next to them instead of inside them.',
    before: 'Read Module 2. About 30 minutes.',
    bring: 'Pen and paper. Nobody else will see your page.',
    late: 'Skip "From I am to I have" and offer it as the experiment.',
    alone: [TOOLS + 'Day%2002/box-inventory.html', 'The Box inventory, on screen'],
    segs: [
      arrive(true),
      checkin(),
      mirror(true),
      reports(false),
      map('M04', 'anatomy of the Box', 'M04%20-%20Anatomy%20of%20the%20Box.html',
        ['The Box is the survival kit you built as a small child to get through the family, the body and the times you were born into: what got rewarded, what got punished, what kept the adults from coming apart. It worked. Here you are.',
         'By now it fits so well that if I ask who you are, you describe your Box and call it yourself. I\'m shy. I\'m the responsible one. I\'m bad with money.',
         'You don\'t have to fight it or get rid of it. The move is smaller than that. Listen to the difference between "I am angry" and "I have anger". In the first one I\'m inside it. In the second I\'m standing next to it, and from there I can look at it.',
         'You have a Box. You are not your Box. That one change of grammar is most of tonight.'],
        'what is one thing your Box is really good at?'),
      { k: 'main', t: 'The inventory', m: 15, who: 'Host',
        say: ['Paper and pen. Cameras can go off. Five headings, two and a half minutes each. Write fast. Don\'t explain anything, and don\'t make it nicer. If you suddenly remember an urgent email, that is your Box noticing it is being looked at. Keep writing.'],
        steps: [[1, 'All together, out loud: "I have a Box. I am not my Box. I\'m going to look at the surface of my Box."'],
                [2.5, 'Things I always do.'],
                [2.5, 'Things I always say.'],
                [2.5, 'Things I cannot stand.'],
                [2.5, 'Rules I follow without remembering deciding to.'],
                [2.5, 'People I become around certain people.'],
                [1.5, 'Read your page in silence, as if it were somebody else\'s. Then together: "I have all of this. I am not all of this."']],
        note: 'The last heading is where it usually gets real. If someone goes foggy or it starts to feel like an attack, stop and ground.' },
      pause(),
      { k: 'rooms', t: 'One small pattern', size: 2, each: 8, big: 5.5,
        say: ['Pick one thing from your page. A small one.'],
        steps: [[2, 'Name it flat: "I laugh when I\'m uncomfortable." "I say I\'m fine when I\'m not." No story about where it came from.'],
                [2, 'What did it cost you to look at it tonight? Did you flinch, make it funnier, want to fix it on the spot?'],
                [1, 'Say it once, slowly: "I have a ___. I am not my ___."'],
                [2, 'Partner: what I heard, what moved in me, one open question.'],
                [1, 'A quiet moment, then swap.']],
        bigNote: 'One of you witnesses, the other keeps time. Leave out the second step and halve the quiet moment.' },
      back('Say your sentence to all of us. "I have a ___. I am not my ___."'),
      { k: 'main', t: 'Five "I am"s', m: 3, who: 'Host',
        say: ['Write five sentences about yourself that begin with "I am". Fast. The first five that come.'] },
      { k: 'rooms', t: 'From I am to I have', size: 3, each: 5,
        say: ['The same five sentences, two ways.'],
        steps: [[1, 'Read your five aloud the way you wrote them.'],
                [1.5, 'Change each one. "I am a perfectionist" becomes "I have a perfectionist pattern". Read those aloud, slower.'],
                [1.5, 'The others: what changed in the voice, the face, the breath? Only what a camera would have caught.'],
                [1, 'Did a new "I am" sneak in while you were talking? Say so. Swap.']] },
      back('Which sentence was hardest to change?'),
      sizes(
        'Once in the next two days, catch your Box in the act and say silently: this is my Box, I am not my Box. Change nothing.',
        'Tell somebody you trust one small thing from tonight, in the new grammar: "I have a habit of saying I\'m fine." Then stop talking.',
        'Tell somebody you see often one rule you run on: "I have a rule that I never ask for help." Ask whether they had noticed. Say thank you, and don\'t explain.'),
      close(null, true)
    ]
  },

  /* ================= 3 ================= */
  {
    n: 3, title: 'Center, cord, bubble', level: 'Low', module: 3,
    lead: 'Learn the equipment that keeps you present, then let a partner try to knock you off it.',
    before: 'Read Module 3. About 35 minutes.',
    bring: 'Enough floor to stand up and take a few steps.',
    late: 'Shorten the five bodies round to the numbers only.',
    alone: [TOOLS + 'Day%2003/centering-practice.html', 'The guided centering practice'],
    segs: [
      arrive(true),
      checkin(),
      mirror(),
      reports(false),
      map('M07', 'center, cord, bubble', 'M07%20-%20Center%2C%20Grounding%20Cord%2C%20Bubble%2C%20Golden%20Cube.html',
        ['This is equipment. Center is a place in your lower belly where your choices come from. When you lose it, your authority ends up in somebody else\'s face, or in your phone.',
         'The grounding cord is a line you declare from your center down into the earth. It steadies you, and what is too much can run down it.',
         'The bubble is a sphere at arm\'s length, all the way round. It tells you what is yours and what isn\'t. It doesn\'t keep anybody out.',
         'You don\'t have to see any of this, and you don\'t have to believe in it. You declare it, and then you check what changes. There is a fourth piece on the map, the golden cube. We leave that for another day.'],
        'where was your center at three o\'clock this afternoon?'),
      { k: 'main', t: 'Find it', m: 10, who: 'Ground-keeper',
        say: ['Sit upright or stand. Three breaths, long on the way out. I\'ll read, and you do it at your own pace.'],
        steps: [[2, 'Center. Attention in your lower belly, a hand\'s width below the navel, deep inside. Put a hand there if it helps. "My center is here." If yours turns out to live somewhere else in your torso, find where it really is.'],
                [2, 'Cord. As thick as a ship\'s rope, from your center down through the chair and the floor into the earth. "My grounding cord is dropped." Let whatever is extra run down it.'],
                [2, 'Bubble. At arm\'s length, under your feet and over your head too. "My bubble is set." If it is as big as the house, pull it in. If it is stuck to your skin, push it out.'],
                [2, 'All three at once. Walk around your room like this, and come back.'],
                [2, 'One word each in the chat: what did you find? "Nothing" is a finding.']],
        note: 'If somebody floats off or feels unreal, stop and use Ground. Next time they keep their eyes open.' },
      { k: 'rooms', t: 'Keep your center', size: 2, each: 8, big: 5.5,
        say: ['One of you sets up. The other throws three hooks. You don\'t answer them. You raise a hand the moment you leave your center, and then you come back.'],
        steps: [[1, 'Center, cord, bubble. Say "ready".'],
                [1.5, 'Partner: a compliment, as warm as you can make it.'],
                [1.5, 'Partner: a guilt line. "I thought I could count on you."'],
                [1.5, 'Partner: something urgent. "I need an answer right now."'],
                [1.5, 'Which one took you, and where did you go? Partner: what did you see?'],
                [1, 'A quiet moment, then swap.']],
        bigNote: 'Two hooks each, and leave out the last step. The third person watches for the moment the center goes.' },
      back('Which hook works on you?'),
      pause(),
      map('M06', 'five bodies', 'M06%20-%20Five%20Bodies.html',
        ['You didn\'t arrive as a brain with plumbing. You arrived with five bodies, and the brain was the loudest.',
         'The intellectual body thinks and has words. The emotional body feels anger, sadness, fear and joy, as sensations. The physical body has bones and breath and gets tired. The energetic body is how big you are in a room before you say anything. The archetypal body is where something larger than your own story moves through you.',
         'Each one has its own intelligence. Most of us send everything to the first and run the other four on emergency power. So when you feel numb, ask which body has gone quiet.'],
        '', 5),
      { k: 'rooms', t: 'Five numbers', size: 3, each: 6,
        say: ['First answers only.'],
        steps: [[1, 'Give each body a number from 0 to 10, in this order: intellectual, emotional, physical, energetic, archetypal.'],
                [2, 'Which number were you least sure of? Put your attention there for a minute, in silence. The others keep quiet with you.'],
                [1.5, 'If that body had one sentence tonight, what would it say?'],
                [1.5, 'The others: one thing you saw change. Swap.']] },
      back('Which body has been doing all the work this week?'),
      sizes(
        'Three times in two days, stop for thirty seconds and number the five bodies.',
        'Set center, cord and bubble before one ordinary conversation, and say one thing in it that you would normally swallow.',
        'Ask somebody for one small thing you really want and could be refused. Stay in your center until they have answered. If it is a no, say "thank you for telling me".'),
      close(null, true)
    ]
  },

  /* ================= 4 ================= */
  {
    n: 4, title: 'Go! Beep! Shift!', level: 'Low', module: 4,
    lead: 'Do a small failure over again out loud, tell each other what you have seen, and decide whether you are ready for the climb.',
    before: 'Read Module 4. About 30 minutes.',
    bring: 'One small thing you tried this week that didn\'t work.',
    late: 'Shorten "The do-over" to one round each. Keep "Before the climb" whole.',
    alone: [TOOLS + 'Day%2004/experiment-designer.html', 'The experiment designer'],
    segs: [
      arrive(),
      checkin(),
      mirror(),
      reports(false),
      map('M26', 'rapid learning', 'M26%20-%20Rapid%20Learning.html',
        ['Rapid learning is a wheel. Go! You try the thing. Beep! Something didn\'t work the way you planned. Shift! You change one thing and go again.',
         'A Beep! on this map is information for the next try, like the noise a machine makes when a part is loose. It says nothing about what you are worth.',
         'The wheel gets stuck in one place, and all of us have been there. Beep! turns into "I always do this", or "they\'re impossible", and then you are in the swamp. Nobody learns anything in the swamp. You get out by changing one specific thing and going again.'],
        'what do you usually tell yourself in the first second after something goes wrong?', 8),
      { k: 'rooms', t: 'The do-over', size: 2, each: 8, big: 5.5,
        say: ['Take the small thing that didn\'t work. You are going to do it again, tonight, with your partner playing the other person.'],
        steps: [[1, 'Go! What you tried. Two flat lines.'],
                [1, 'Beep! What didn\'t work, the way an engineer reads a gauge. If you hear "I always do this", start the line again.'],
                [0.5, 'Say "thank you for the feedback", out loud, to nobody in particular.'],
                [1, 'Shift! One thing you would change. Only one.'],
                [2.5, 'Do it over. Your partner plays the other person. Then once more.'],
                [1, 'Partner: what was different the second time?'],
                [1, 'A quiet moment, then swap.']],
        bigNote: 'One do-over each, about a minute, and leave out the last step. The third person says what was different.' },
      back('What did you change?'),
      pause(),
      map('M25', 'feedback and coaching', 'M25%20-%20Feedback%20and%20Coaching.html',
        ['Feedback is about the past: what happened, what worked, what didn\'t. Coaching is about the future: what you could try. People mix them up, and then a piece of feedback arrives with a should in it.',
         'Feedback can come from three places in me, and they use the same words. From the witness it is clean. From the gremlin it is criticism, and you get smaller. From the rescuer it is advice, and you disappear.',
         'So ask first. Stay in the past. Talk about one moment. And check whether you are saying it out of care or from above.'],
        '', 5),
      { k: 'rooms', t: 'What I have seen of you', size: 3, each: 6,
        say: ['We have had four evenings together, so there is something to report. This is the Mirror\'s job, and tonight everybody does it. No praise and no advice. Where was this person: in their body, in their head, present, hiding, performing?'],
        steps: [[0.5, 'Ask: "Are you open to feedback right now?" Not today is a complete answer.'],
                [1.5, 'First person: one moment that worked. "When you talked about the bus, I felt you in your body."'],
                [1.5, 'Second person: one moment that was off. "In the first call I heard the voice that sounds good, and I didn\'t feel you."'],
                [1, 'Receiver: "What I heard is ___." Then nothing else. You don\'t have to agree.'],
                [1.5, 'What will I try differently on the next call? Swap.']],
        smallNote: 'Your partner says both: one moment that worked, one that was off.' },
      back('What are you going to try?'),
      { k: 'main', t: 'Before the climb', m: 10, who: 'Host', link: ['hold.html#gate', 'Who shouldn\'t do this now'],
        say: ['The next three calls go deeper: feelings, old mixtures of feeling, drama. So we stop here and check the equipment.'],
        steps: [[3, 'Read the five private questions again, each for yourself. Nobody asks what you answered.'],
                [2, 'Practice stopping. One of us says "Feet", and we all stop and ground for a full minute, for real.'],
                [3, 'What does this group need to do better? If a line of the agreement needs changing, change it now.'],
                [2, 'Buddies: check that you still have each other\'s number, address and contact person.']] },
      { k: 'round', t: 'The second yes', each: 0.5, plus: 1, who: 'Host',
        say: ['"I\'m in for the next three", or "I need a week", or "this is where I stop". All three are good answers.'] },
      sizes(
        'For three days, write down every Beep! within ten minutes, with one Shift! under it. Don\'t act on any of them yet.',
        'Pick a conversation that usually goes a certain way. Plan one sentence that is short and true. Say it, and notice what happens in the room.',
        'Go back to somebody you trust about one small thing that went badly between you. "That didn\'t come out the way I wanted. Can I try it again?" Then do it over, with one change.'),
      close()
    ]
  },

  /* ================= 5 ================= */
  {
    n: 5, title: 'Four feelings', level: 'High', module: 5,
    lead: 'Find two percent of a feeling in your body and say it out loud. Then find the old rule that taught you not to.',
    before: 'Read Module 5. About 40 minutes. Tell your buddy the call is tonight.',
    bring: 'A small object from the room you are in: a mug, a book, a photo.',
    late: 'Skip the experiment reports. Never shorten the two Ground steps.',
    alone: [TOOLS + 'Day%2005/feeling-locator.html', 'The feeling locator'],
    segs: [
      arrive(),
      consent(['My buddy can be reached tonight and tomorrow.',
               'I have this whole call undisturbed, and half an hour after it.',
               'I\'m not in a crisis right now, and I haven\'t been drinking or using.',
               'I know how to ground, and I\'ll say "Feet" if I need to.',
               'Nothing has changed since I last read the five questions.']),
      checkin(),
      reports(true),
      map('M10', 'four feelings', 'M10%20-%20New%20Map%20of%20Feelings.html',
        ['Four feelings: anger, sadness, fear and joy. None of them is good and none is bad. Each has a place in the body and a job to do.',
         'Anger is in the bones and the jaw. It says stop, it says no, and it makes a boundary. Sadness is in the chest and the throat. It lets go of what is over. Fear is in the nerves, the skin and the belly. It makes you careful and exact. Joy is in the whole body. It connects.',
         'Stressed, overwhelmed, frustrated: those are mixtures, and we take them apart next time.',
         'A feeling lasts a few minutes. If it has been going on for years, this map calls it an emotion, a feeling that got stored. Tonight we stay with the small ones that are here now. Most of us live above a bar that says "I feel nothing". Under the bar there is always two percent of something.'],
        'which of the four do you almost never say out loud?'),
      { k: 'round', t: 'Two percent', each: 3, plus: 3, who: 'Ground-keeper', stop: true,
        say: ['We stay together for this one. One person at a time, and the rest of us watch without a word.',
              'Hold your object and look at it. Ask out loud: right now, with this, do I feel some anger, some sadness, some fear, some joy? Look for two percent. Name one, say where in your body it is, and put your hand there. Stay with it for a minute. Then put the object down.',
              'No reasons and no story. After each person we say thank you.'],
        note: 'The first answer is usually "nothing". Say "look smaller", wait thirty seconds, and leave it at that. If it turns into something old with a story attached, that is the moment to stop and ground.' },
      ground(3),
      pause(),
      { k: 'rooms', t: 'The rule I grew up with', size: 3, each: 7, stop: true,
        say: ['One speaks, one witnesses, one keeps the ground. Take one of the four feelings, and leave the one with the most in it for another time.'],
        steps: [[1, 'Say which feeling you picked.'],
                [2, 'Finish the sentence: "In my family, ___ meant ___, so I learned to ___." One rule. No scenes and no names.'],
                [1, 'What do you still do because of that rule?'],
                [2, 'Witness: what I heard, what moved in me, one open question about today.'],
                [1, 'All three: feet on the floor, one long breath out. Swap.']],
        smallNote: 'Take a longer breath between your turns.' },
      ground(4),
      back('One of the four, and where it is in your body right now.'),
      experiment([
        ['The five-minute clock', 'Next time you\'re in a state, start a stopwatch. Still going after five minutes? Then it is an emotion. Write down which one, and do nothing else.'],
        ['Roll call', 'Write the rule you grew up with for each of the four feelings, one sentence each. Which one did you almost leave out?'],
        ['Two percent, three times', 'Three times in two days, stop for thirty seconds and ask which two-percent feelings are here.']]),
      close(BUDDY)
    ]
  },

  /* ================= 6 ================= */
  {
    n: 6, title: 'Unmixing, and being a witness', level: 'High', module: 6,
    lead: 'Take one everyday word like "stressed" apart into the feelings inside it, and learn to stay with someone without helping.',
    before: 'Read Module 6. About 40 minutes. Read the part about the Emotional Healing Process, and don\'t run one. Tell your buddy the call is tonight.',
    bring: 'Water, and the word you use most when you mean "I\'m not fine".',
    late: 'Skip the experiment reports and "Back together". Never shorten Ground.',
    alone: null,
    aside: ['No Emotional Healing Process on this call',
      'Module 6 teaches a process for finishing a stored emotion. It needs somebody trained to hold it, so a peer pod leaves it out. This evening is complete without it.',
      'If you know a Possibility Management trainer or coach who holds that process, this is the evening to invite them. Then they lead that part, by their own rules, and everyone gives a separate yes to it.'],
    segs: [
      arrive(),
      consent(['My buddy can be reached tonight and tomorrow.',
               'I\'m not in a crisis, I haven\'t been drinking or using, and I haven\'t had a major loss in the last sixty days.',
               'I\'m not using this call in place of therapy.',
               'I know we don\'t do the Emotional Healing Process tonight, and I won\'t try to slide into one.',
               'I know how to ground, and I\'ll say "Feet" if I need to.']),
      checkin(),
      reports(true),
      map('M11', 'mixed emotions', 'M11%20-%20Mixed%20Emotions.html',
        ['A mixed emotion is what a feeling becomes when it wasn\'t allowed to move. Two or three of the four, tangled up with the old event that froze them. A feeling lasts a few minutes. A mixture can go round for years, and after a while we call it our personality.',
         'Resentment is anger and sadness. Nostalgia is joy and sadness. Anxiety is often fear with anger in it. What we call stress is usually three of them, all turned down until you can hardly hear them.',
         'You can\'t do much with a mixture. You can do something with one feeling at a time. So we name the parts, and let each one be itself for a moment.'],
        'which word do you use most: stressed, frustrated, overwhelmed, guilty, tired?'),
      { k: 'rooms', t: 'Take a word apart', size: 2, each: 6, big: 4, stop: true,
        say: ['Use a word from this week, about something ordinary.'],
        steps: [[1, 'Say it the usual way. "I\'m stressed about the move."'],
                [1, 'Now with the parts: "I have some ___ and some ___ mixed together." Only the four.'],
                [2, 'One part at a time: where is it in your body, and how many percent? Stay under forty.'],
                [1, 'Partner: say both sentences back, the usual one and the new one.'],
                [1, 'A quiet moment, then swap.']],
        bigNote: 'A minute for each step, and leave out the last one. One of you says the sentences back, the other keeps the ground.' },
      back('Your word, and what was in it.'),
      pause(),
      map('M38', 'the witness, what works and what doesn\'t', 'M38%20-%20EHP%20Spaceholding%20Twins.html',
        ['This map was drawn for people who hold much bigger things than we do tonight. The two columns work at our size too.',
         'What works: stay with the feeling, and don\'t chase the words. Speak up, so the other person knows you are there. Stay steady when something moves.',
         'What doesn\'t: mumbling "um, maybe you could". Jumping from one feeling to the next. And the rescuer\'s favorite, doing it for them.',
         'A witness has one job, which is to be there and not flinch.'],
        '', 5),
      { k: 'round', t: 'The witness seat', each: 3.5, plus: 3, who: 'Ground-keeper', stop: true,
        say: ['We stay together. One person speaks, one witnesses, everyone else is quiet. Go round so that each of you sits in both seats.',
              'Speaker, two minutes, about something that is here now: "Right now I feel some ___. It is in my ___. I think it is about ___." If something old turns up, say "something old is here" and leave it there.',
              'Witness, one minute: "I\'m with you. I heard ___. While you were speaking I felt some ___ in my ___." No question this time. Then we all breathe once, and move on.'],
        note: 'Two lines you hold for the group. Nobody asks a question that leads into the past: not "how old are you?", not "when did this start?". And at forty percent, or if someone stops knowing what day it is, we stop and ground. That is the point where the work needs a trained person.' },
      ground(4),
      experiment([
        ['Under the word', 'Once in two days, when you want to say "I\'m stressed", say it silently in parts. Tell nobody.'],
        ['The log', 'Three times a day for two days: the state, and the feelings in it. Two words each.'],
        ['Watching', 'Notice people around you who are throwing a mixture at somebody. Don\'t help, and don\'t witness. Just see it.']]),
      close(['At least three days before the next call. A week is better. No big processes on your own in between.', BUDDY])
    ]
  },

  /* ================= 7 ================= */
  {
    n: 7, title: 'Three costumes', level: 'High', module: 7,
    lead: 'Play the drama triangle until it is funny, then say what your own small drama has been feeding.',
    before: 'Read Module 7. It is the longest, about 50 minutes. Tell your buddy the call is tonight.',
    bring: 'One small drama from the last week: the dishes, an email, a sigh.',
    late: 'Play two scenes instead of three. Never shorten Ground.',
    alone: [TOOLS + 'Day%2007/drama-detector.html', 'The drama detector'],
    segs: [
      arrive(),
      consent(['My buddy can be reached tonight and tomorrow.',
               'I took a real pause after the last call.',
               'I\'m not in a crisis, and I haven\'t been drinking or using.',
               'The relationship I live in isn\'t in an acute crisis right now.',
               'I know how to ground, and I\'ll say "Feet" if I need to.']),
      checkin(),
      reports(true),
      map('M13', 'the low drama triangle', 'M13%20-%20Low%20Drama%20Triangle.html',
        ['Low drama is a game with three costumes. The Persecutor says: it\'s your fault. The Victim says: I have no choice. The Rescuer says: let me do that for you, and nobody asked.',
         'They look like three people. It is one machine, and one person can wear all three before breakfast. A Rescuer nobody thanks turns into a Persecutor. A Persecutor who gets challenged collapses into a Victim.',
         'The game has a purpose. It makes food for the part of us this map calls the gremlin: being right, being wronged, being needed, being special. That is why it is hard to stop. Something in me is eating.'],
        'which costume fits you best, and which one do you swear you never wear?'),
      { k: 'rooms', t: 'Ham it up', size: 3, each: 6, stop: true,
        say: ['One scene each. Invented scenes only, nothing from anybody\'s real life. Overact.'],
        steps: [[0.5, 'One of you names a harmless scene: the last biscuit, the wrong exit, who forgot to book the table.'],
                [2, 'Play it. One Persecutor, one Victim, one Rescuer. Go too far.'],
                [2.5, 'Same scene without costumes. What happened, what I want, what I\'ll do about it.'],
                [1, 'What did the costume get to eat? Change costumes, new scene.']],
        smallNote: 'Take two of the costumes, then swap.' },
      back('Which costume was the most fun? Be honest.'),
      pause(),
      map('M27', 'your gremlin', 'M27%20-%20Your%20Gremlin.html',
        ['Your gremlin and your Box want different things. The Box wants you safe. The gremlin wants to eat: being right, being the one who suffers most, being the only one who sees it, being above it all. It eats "I\'m the worst" with the same appetite as "I\'m the best".',
         'You can\'t get rid of it, and tonight we don\'t try. We say what it eats. That already starves it a little.'],
        '', 4),
      { k: 'round', t: 'What it eats', each: 3, plus: 3, who: 'Host', stop: true,
        say: ['We stay together. One small drama each, from the last week, in three sentences. "I was in the ___." "The food was ___." "What I could have said is ___."',
              'The next person in line is your witness. They repeat only the food, in your words, and say: "Thank you for telling us that." Nobody else says anything.'],
        note: 'If somebody starts on a big one, say "a smaller one, please". If somebody slides into "I\'m a terrible person", that is more food, and it is time to ground.' },
      ground(3),
      experiment([
        ['Catch one', 'In the next two days, catch yourself in one costume. Name it silently, with the food. Don\'t fix it.'],
        ['Under the costume', 'Catch one, and say silently which feelings were mixed together underneath.'],
        ['Only in your head', 'If where you live isn\'t safe for this, do it silently and write nothing down at home. It counts the same.']]),
      close(['Don\'t use these words on the people you live with this week. They haven\'t agreed to it, and it will land as an attack.', BUDDY], true)
    ]
  },

  /* ================= 8 ================= */
  {
    n: 8, title: 'Until it lands', level: 'Medium', module: 8,
    lead: 'Find out how you listen when you think you are listening, and rehearse finishing one conversation you left hanging.',
    before: 'Read Module 8. About 35 minutes.',
    bring: 'One small thing you said you\'d get back to somebody about, and didn\'t.',
    late: 'Drop the second try in "Close one loop". Keep "What I have seen of you, again".',
    alone: [TOOLS + 'Day%2008/completion-loop-builder.html', 'The completion-loop builder'],
    segs: [
      arrive(),
      checkin(),
      mirror(),
      reports(true),
      map('M14', 'four listenings', 'M14%20-%204%20Listenings.html',
        ['There are at least four ways to listen, and you are doing one of them now.',
         'Listening One: I listen for whether you agree with me. Listening Two: I listen for what you mean, and I put it in my own words. Listening Three: I listen to the words you are really using, in the order they come. Most people have almost never done this one. Listening Four: I\'m an open space. I don\'t need to understand you, and I have nothing to add.',
         'What I hear depends on where I listen from, much more than on you. And I can choose.'],
        'which one were you doing while I read that?'),
      { k: 'rooms', t: 'Four listenings', size: 2, each: 10, big: 7,
        say: ['The speaker talks for four minutes. The listener says nothing, and changes how they listen every minute: one, two, three, four.'],
        steps: [[4, 'Speaker: something that is alive for you tonight, middling size. Listener: a minute of each, in order.'],
                [2, 'Speaker: what was it like in each minute? Where did you lose the thread, and where did more come?'],
                [3, 'Listener: "What I heard you say was ___." "What I noticed in myself was ___." "The question I\'m leaving with you is ___."'],
                [1, 'The speaker doesn\'t answer the question tonight. A quiet moment, then swap.']],
        bigNote: 'Three minutes of speaking, forty-five seconds for each listening. Keep the other steps to four minutes together. The third person calls the changes and watches the listener\'s face.' },
      pause(),
      map('M16', 'the completion loop', 'M16%20-%20Map%20of%20Communication.html',
        ['A conversation is a circuit. I mean something, I say it, you hear it, you make something of it, you answer. It can break at every joint.',
         'A completion loop closes the circuit in five steps. I say it. You tell me what you heard. I say yes, or I correct it. I thank you. And then one of us asks, out loud: are we complete on this?',
         'Most arguments never end. They stop until next time, and what is left over piles up. The fifth step is the one almost nobody does.'],
        '', 5),
      { k: 'rooms', t: 'Close one loop', size: 3, each: 8,
        say: ['Take the small thing you left hanging. One of you plays the other person, one watches.'],
        steps: [[1, 'Name it in one sentence: what was left unsaid, and to whom.'],
                [1, 'Say your opener aloud: "Small thing from last week I want to come back to. Two minutes."'],
                [3, 'Rehearse it. Say the piece. Ask "what landed for you?" Correct it if you need to. Thank them. "Are we complete on this?"'],
                [2, 'Observer: where did it break, if it broke? What came in instead of listening: advice, a joke, a defense, "don\'t worry about it"?'],
                [1, 'Go again from the break. Swap.']],
        smallNote: 'Your partner plays the other person and also says where it broke.' },
      back('Who are you going to call, and when?'),
      { k: 'rooms', t: 'What I have seen of you, again', size: 2, each: 4, big: 2.5,
        say: ['We did this on Call 4. Since then you have seen each other on three heavy evenings. Stay with what a camera would have caught. Don\'t bring back anything somebody told us then.'],
        steps: [[0.5, 'Ask: "Are you open to feedback right now?" Not today is a complete answer.'],
                [2, 'Partner: one moment when I felt you were really here. One thing you still do when it gets close: a joke, a story, looking away.'],
                [0.5, 'Receiver: "What I heard is ___." You don\'t have to agree.'],
                [1, 'What will I try differently on the last two calls? Swap.']],
        bigNote: 'Half a minute to ask, one minute for feedback from one partner, one for the answer.' },
      sizes(
        'In one conversation, listen for two minutes to the words they really use, in the order they come. Tell nobody.',
        'Close one very small loop with a colleague, a neighbor or a shop, and ask "are we complete on this?"',
        'Close the loop you rehearsed tonight, with the person it belongs to. Keep it small. Write three sentences about it within ten minutes.'),
      close('Leave at least one full day before Call 9.')
    ]
  },

  /* ================= 9 ================= */
  {
    n: 9, title: 'Who\'s talking?', level: 'High', module: 9,
    lead: 'Make one small request in four different voices, and find out whose problem you have been carrying.',
    before: 'Read Module 9. About 40 minutes. Leave out the Demon visit in the practice. Tell your buddy the call is tonight.',
    bring: 'One small request you really have for somebody.',
    late: 'Skip the experiment reports. Never shorten Ground.',
    alone: null,
    aside: ['The Demon stays where it is',
      'The map for this call has five places on it, and the fifth is the Demon: the part of a person that can do real harm. A peer pod says that it exists and goes no further. No voices, no visits, no jokes in that voice. Working with it belongs in a room with a trainer.'],
    segs: [
      arrive(),
      consent(['My buddy can be reached tonight and tomorrow.',
               'I took at least one full day off after the last call.',
               'I\'m not in a crisis, and I haven\'t been drinking or using.',
               'I can find my way back to my adult self, and I\'ll say "Feet" if I need to.',
               'If the question about mania or psychosis is about me, my clinician has confirmed in writing that I can do this evening.']),
      checkin(),
      reports(true),
      map('M17', 'ego states', 'M17%20-%20Ego%20States.html',
        ['These are places you speak from. The Parent is the voice of authority you swallowed: you should, good people don\'t, let me take care of that. The Child wants things and plays, or it bends and says sorry. The Gremlin wants drama, and mutters. The Adult is here, now. It knows what it feels, it can choose, and it isn\'t very exciting.',
         'You move between them inside one sentence. None of them is who you are.',
         'The map has a fifth, the Demon, the part of a person that can do real harm. The map names it because one you know about is safer than one you don\'t. We say that it is there, and we leave it there.'],
        'which one spoke first when you woke up this morning?'),
      { k: 'main', t: 'Find your Adult', m: 4, who: 'Ground-keeper',
        say: ['Stand up. Both feet, knees soft, eyes level, hands easy. Say it with me: "I am here. I can think clearly about this. I\'ll take responsibility for my part, and I\'m asking you to take responsibility for yours."',
              'Walk around your room, come back to the spot and say it again. This is the place we return to between the others.'] },
      { k: 'rooms', t: 'One request, four voices', size: 3, each: 8, stop: true,
        say: ['Take your small request and ask for it four times, in four voices.'],
        steps: [[1, 'Say who it is for and what you want. The washing-up, an answer, some quiet.'],
                [5, 'Ask as the Parent, the Child, the Gremlin, and last as the Adult. Take the posture of each. In between, come back: feet, one breath, "I\'m here".'],
                [1, 'The others: which one did your body like? Which one would we have said yes to?'],
                [1, 'All three: feet. Swap.']],
        smallNote: 'Take your time in the way back between the voices.',
        note: 'If someone starts on the Demon, even as a joke, the ground person says "Feet".' },
      back('What does your Adult sound like?'),
      pause(),
      map('M18', 'whose problem is it?', 'M18%20-%20Problem%20Ownership.html',
        ['When something is wrong between two people, the usual question is who is right. This map asks a different one: whose problem is it? Whose need isn\'t being met?',
         'There are three honest answers. Mine. Yours. Or ours, because we both agreed out loud to share it. The third is rarer than people think.',
         'The grammar gives it away. "You never tidy up" hides a need. "I want to come home to a clean kitchen" owns it. Owning it doesn\'t mean fixing it alone. It means I know the need is mine, and I choose what I do about it.'],
        '', 5),
      { k: 'rooms', t: 'Mine, yours, ours', size: 2, each: 6, big: 4, stop: true,
        say: ['One current problem with another person in it. A middling one.'],
        steps: [[1, 'Name it in one sentence.'],
                [2, 'Sort it out loud: what is mine, what is theirs, what did we both agree to share?'],
                [2, 'Take one "you" sentence and find the "I" under it. "You\'re being unreasonable" becomes "I\'m frustrated, and I\'m asking for an answer by Friday."'],
                [1, 'Partner: what I heard. Swap.']],
        bigNote: 'A minute for each step. One partner says what they heard, the other keeps the ground.' },
      ground(3),
      experiment([
        ['Mid-sentence', 'Once in two days, in the middle of a sentence, ask silently: who is talking right now? Change nothing.'],
        ['Three columns', 'Take one problem and write it out: mine, theirs, agreed to share. Don\'t act on it yet.'],
        ['One "I"', 'Take one "you" sentence you said or thought this week, and write down the "I" sentence under it. Don\'t send it to anybody.']]),
      close(['Next time is the last call. Think about what you want to say to these people.', BUDDY])
    ]
  },

  /* ================= 10 ================= */
  {
    n: 10, title: 'Declare it', level: 'Low', module: 10,
    lead: 'Say one sentence about your life standing up, hear it said back to you, and decide together what happens now.',
    before: 'Read Module 10, about 40 minutes, and look through Module 11. Then fill in your page again, about 10 minutes. Write first, and only then look at what you wrote before Call 1.',
    page: ['change.html', 'Your page, the second time'],
    bring: 'Both of your pages, three things to mark the floor with, and something you haven\'t said to this group yet.',
    late: 'Shorten "Three marks on the floor" to the third mark. Give everyone a full turn in "Say it to us".',
    alone: [TOOLS + 'Day%2010/declaration-composer.html', 'The declaration composer'],
    segs: [
      arrive(),
      checkin(),
      reports(true),
      { k: 'rooms', t: 'Then and now', size: 2, each: 4, big: 2.5,
        say: ['You have two pages, one from before Call 1 and one from this week. You don\'t have to show them to anybody.'],
        steps: [[1.5, 'Say one thing that is different, small enough that somebody could have seen it. If nothing is, say "nothing I can point to". That is a result.'],
                [1, 'Say one thing that hasn\'t moved, or has got harder.'],
                [1.5, 'Partner: one thing I see you do now that you didn\'t do on Call 1. If you can\'t think of one, say so. Swap.']],
        bigNote: 'Fifty seconds for each step. One partner answers, the other keeps the time.' },
      map('M23', 'three powers', 'M23%20-%20Three%20Powers%20(Choose%2C%20Ask%20Dangerous%20Questions%2C%20Declare).html',
        ['Three powers, in this order. The first is choosing. I say that I chose, even when I was on autopilot. Without that one the other two don\'t work.',
         'The second is asking dangerous questions, the kind where you can\'t go back to not knowing the answer.',
         'The third is declaring. A declaration makes something so because you say it and then stand in it. "This meeting ends at five." "I\'m telling you the true version from now on."',
         'It matters what you are standing on. Out of love, or clarity, or integrity, it holds. Out of fear or spite it has fallen over by the weekend.'],
        'which of the three do you usually skip?'),
      { k: 'rooms', t: 'Three marks on the floor', size: 3, each: 9,
        say: ['Put your three things on the floor, a step apart. The other two only witness.'],
        steps: [[1, 'Name a situation where it feels like it was chosen for you: a repeated argument, a promise you keep half keeping.'],
                [2, 'First mark. Say your last move in one sentence, then "I am the one who chose this". Say it until it is a plain fact and has stopped being an apology.'],
                [2, 'Second mark. Ask one dangerous question out loud. "What am I pretending not to know?" will do. Then a minute of silence.'],
                [2, 'Third mark. What are you standing on: love, clarity, integrity? Then one sentence, the size of your real life. "From today I ___."'],
                [1, 'The others say your sentence back, word for word.'],
                [1, 'Write it down. Swap.']],
        smallNote: 'Stay longer in the silence on the second mark.' },
      pause(),
      { k: 'round', t: 'Say it to us', each: 2, plus: 2, who: 'Host',
        say: ['Stand up if you can. One at a time, say your sentence to all of us, and then where you will say it in your real life, and by when. We say the sentence back, word for word. One breath, and the next person.',
              'If a smaller sentence is truer tonight, say the smaller one.'] },
      { k: 'main', t: 'What now?', m: 12, who: 'Host', link: ['gather.html#after', 'Ways to go on'],
        say: ['These calls end tonight. If something goes on, we start it on purpose.'],
        steps: [[2, 'Hands up: who wants the 90-day call? One evening, to say what is left of all this. If your hand is up, the others may keep your number until then. Say the date out loud.'],
                [7, 'Go round. The choices: we say goodbye. We become a weekly Possibility Team. We split into threes that talk about experiments every week. Some of us go to a live Expand the Box together.'],
                [3, 'Decide one thing and a first date, or say plainly that this ends here.']] },
      { k: 'round', t: 'Complete', each: 1.5, plus: 1, who: 'Host',
        say: ['To one person or to all of us: a thank you, an apology, something you never said. When you are done, say "I\'m complete".'] },
      { k: 'main', t: 'The end', m: 4, who: 'Host',
        say: ['Ten calls. None of us has done an Expand the Box, and there is no certificate. We have practiced, and we know each other better than most people do.',
              'Tonight, delete the address and the contact person you kept for your buddy, the number of everybody who didn\'t raise a hand for the 90-day call, and anything you wrote down about somebody else. Keep your own two pages. What was said here stays here.',
              'Feet on the floor. One long breath out. Goodbye, everyone.'] }
    ]
  },

  /* ================= NINETY DAYS ================= */
  {
    n: 11, name: 'The 90-day call', title: 'What is left', level: 'Low', module: 0, book: 90,
    lead: 'Meet once more, thirteen weeks after Call 10, and say honestly what changed, what didn\'t, and what got harder.',
    before: 'Fill in your page a third time, about 10 minutes, before you look at the other two. Ask the person near you the second question, if you asked them the first.',
    page: ['change.html', 'Your page, the third time'],
    bring: 'All your pages, and the sentence you said on Call 10.',
    late: 'Skip the break and "One next thing". Keep "What changed" whole.',
    segs: [
      { k: 'main', t: 'Welcome back', m: 5, who: 'Host',
        say: ['Feet on the floor. One long breath out. Hello again.',
              'Everything in the agreement holds tonight. We don\'t record, and what is said here stays here.',
              'If you had a buddy, send them the address you are sitting at and one person to ring. If yours isn\'t here, find another one.',
              'We are here to find out whether those ten evenings did anything. "No" is as useful as "yes". Nobody has to be a success story.'],
        note: 'Did somebody leave the pod before the end? If they said you could ring them, ask them as well. A group that only hears from the people who stayed will think it did better than it did.' },
      checkin(),
      { k: 'round', t: 'What changed', each: 3, plus: 2, who: 'Host',
        say: ['We stay together, one person at a time. Three things. One thing I do now that somebody could see. One thing that hasn\'t moved. One thing that got harder, or cost me something.',
              'If you are not sure it was the pod, say that too. After each person we say thank you, and that is all we say.'],
        note: 'Go first, and start with the thing that hasn\'t moved. If somebody says they are worse off, or not all right, stop the round and stay with them. The button for that is on the clock.' },
      { k: 'round', t: 'Somebody near me', each: 1, plus: 1, who: 'Host',
        say: ['If you asked somebody close to you: what did they say, in their words? No names. If you didn\'t ask, or you don\'t want to say, "pass" is fine.'] },
      pause(),
      { k: 'rooms', t: 'The sentence I said', size: 2, each: 7, big: 4.5,
        say: ['On Call 10 you stood up and said a sentence. Say it again now, standing if you can.'],
        steps: [[1, 'Say your sentence. If you have forgotten it, say that.'],
                [3, 'What did you do with it? What happened? Where did you let it go?'],
                [2, 'Partner: what I heard, what moved in me, one open question.'],
                [1, 'Keep it, change it, or put it down, out loud. Swap.']],
        bigNote: 'Half a minute, two minutes, one and a half, and half. One partner witnesses, the other keeps the time.' },
      back('Your sentence, as it is tonight.'),
      { k: 'main', t: 'What the pod did, and didn\'t', m: 8, who: 'Host',
        steps: [[2, 'How many of us can name a change that somebody else could see? Raise a hand. How many can say that something got worse? Count, and write down only the two numbers, and how many started.'],
                [3, 'Which evening do you still think about, and which one could go?'],
                [3, 'If somebody asked you whether to do this, what would you tell them?']],
        say: ['Now the pod itself. We are not grading each other.'] },
      { k: 'round', t: 'One next thing', each: 0.5, plus: 1, who: 'Host', cut: true,
        say: ['One sentence: what I do next, if anything, and who will hear from me about it.'] },
      { k: 'main', t: 'The end', m: 3, who: 'Host',
        say: ['Now delete the numbers, unless somebody has asked you to keep theirs. Delete the address from tonight as well.',
              'Feet on the floor. One long breath out. Thank you for coming back. Goodbye, everyone.'] }
    ]
  }

  ];

  /* ---------- the clock ---------- */

  /* how n people split into rooms of 2 or 3, never more than 3 */
  function split(n, size) {
    if (n <= 3) return [n];
    var r = [];
    if (size === 2) {
      if (n % 2) { r.push(3); n -= 3; }
      while (n > 0) { r.push(2); n -= 2; }
    } else {
      while (n % 3) { r.push(2); n -= 2; }
      while (n > 0) { r.push(3); n -= 3; }
    }
    return r.sort(function (a, b) { return b - a; });
  }

  /* minutes of work in the rooms, set by the slowest room */
  function work(seg, n) {
    return Math.max.apply(null, split(n, seg.size).map(function (s) {
      return s * (s > seg.size ? seg.big : seg.each);
    }));
  }

  /* minutes each person gets in a room of s people tonight */
  function turn(seg, n, s) {
    if (s > seg.size) return seg.big;
    if (s === seg.size) return seg.each;
    return Math.floor(work(seg, n) / s);
  }

  function minutes(seg, n) {
    if (seg.k === 'round') return n * seg.each + (seg.plus || 0);
    if (seg.k === 'rooms') return work(seg, n) + (n > 3 ? 2 : 0);  /* a minute to get in, a minute to get back */
    return seg.m;
  }

  function total(call, n) {
    return call.segs.reduce(function (s, x) { return s + minutes(x, n); }, 0);
  }

  /* "two pairs and one three" */
  function words(rooms) {
    var num = ['no', 'one', 'two', 'three', 'four'];
    var two = rooms.filter(function (r) { return r === 2; }).length;
    var three = rooms.filter(function (r) { return r === 3; }).length;
    var out = [];
    if (two) out.push(num[two] + (two > 1 ? ' pairs' : ' pair'));
    if (three) out.push(num[three] + (three > 1 ? ' threes' : ' three'));
    return out.join(' and ');
  }

  function name(c) { return c.name || (c.n ? 'Call ' + c.n : 'Trial call'); }

  window.POD = {
    COURSE: COURSE, TEN: CALLS.slice(1, 11), name: name, STOP: STOP, STOP_ROOMS: STOP_ROOMS, CALLS: CALLS,
    split: split, work: work, turn: turn, minutes: minutes, total: total, words: words
  };
})();
