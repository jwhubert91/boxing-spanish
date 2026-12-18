/* Curriculum: terms, pad moves, units and lessons.
   Usage follows Mexican / Latin American gym Spanish. */
(function () {
  const t = (u, es, en, pr, note) => ({ u, es, en, pr: pr || '', note: note || '' });

  const TERMS = {
    // 1 — stance
    guardia: t(1, 'la guardia', 'guard / stance', 'gwar-DEE-ah', 'One word for both your stance and your hand position. Same Germanic root as English “guard” and “ward.”'),
    pies: t(1, 'los pies', 'feet', 'pyess', 'Latin <i>pes, pedis</i> — the root of “pedal” and “pedestrian.”'),
    rodillas: t(1, 'las rodillas', 'knees', 'ro-DEE-yas', 'Literally “little wheels” (Latin <i>rotella</i>) — the joint that rolls.'),
    manos: t(1, 'las manos', 'hands', 'MAH-nos', 'Feminine despite the -o: <i>la mano</i>. Root of “manual.”'),
    punos: t(1, 'los puños', 'fists', 'POO-nyos', 'Latin <i>pugnus</i> — also the root of “pugilism” and “pugnacious.”'),
    barbilla: t(1, 'la barbilla', 'chin', 'bar-BEE-ya', 'Diminutive of <i>barba</i>, beard: the little-beard place. You will also hear <i>el mentón</i>.'),
    codos: t(1, 'los codos', 'elbows', 'KOH-dos', 'Latin <i>cubitus</i> — the word that gave us the “cubit.”'),
    manosarriba: t(1, '¡Manos arriba!', 'Hands up!', 'MAH-nos ah-RREE-bah', 'The most-shouted sentence in any boxing gym.'),
    dobla: t(1, '¡Dobla las rodillas!', 'Bend your knees!', 'DOH-blah', '<i>Doblar</i>: to fold. Same root as “double.”'),
    bajabarbilla: t(1, '¡Baja la barbilla!', 'Chin down!', 'BAH-hah', '<i>Bajar</i>: to lower.'),
    codospegados: t(1, 'codos pegados', 'elbows tucked in', 'peh-GAH-dos', 'Literally “elbows glued” — to your ribs.'),
    ortodoxa: t(1, 'guardia ortodoxa', 'orthodox stance', 'or-to-DOK-sah', 'Left side forward. Greek <i>orthos</i> + <i>doxa</i>, “correct opinion” — the right-handed majority named itself the correct one.'),
    zurda: t(1, 'guardia zurda', 'southpaw stance', 'SOOR-dah', 'Right side forward. <i>Zurdo</i> means left-handed.'),
    izquierda: t(1, 'izquierda', 'left', 'ees-KYER-dah', 'Borrowed from Basque <i>ezker</i>. Spanish dropped the Latin <i>siniestra</i> once it had come to mean “sinister.”'),
    derecha: t(1, 'derecha', 'right', 'deh-REH-chah', 'Latin <i>directus</i>, straight. <i>La derecha</i> is also shorthand for the right hand.'),
    arriba: t(1, 'arriba', 'up / high', 'ah-RREE-bah', 'For your guard: raise it. For a target: the head.'),
    abajo: t(1, 'abajo', 'down / low', 'ah-BAH-ho', 'For your guard: lower it. For a target: the body.'),
    hombros: t(1, 'los hombros', 'shoulders', 'OM-bros', 'Silent h. Latin <i>umerus</i>, as in “humerus.”'),
    cadera: t(1, 'la cadera', 'hips', 'kah-DEH-rah', 'Spanish boxing uses the singular. From Greek <i>kathedra</i>, “seat” — the same root as “cathedral.”'),
    sube: t(1, '¡Sube la guardia!', 'Raise your guard!', 'SOO-beh', 'From <i>subir</i>, to raise. Its opposite is <i>bajar</i>.'),

    // 2 — footwork
    juegodepies: t(2, 'el juego de pies', 'footwork', 'HWEH-go deh pyess', 'Literally “the play of feet.” <i>Juego</i> is both “game” and “play,” as in the play of a mechanism.'),
    paso: t(2, 'el paso', 'step', 'PAH-so', 'Latin <i>passus</i> — root of “pace.”'),
    adelante: t(2, 'adelante', 'forward', 'ah-deh-LAHN-teh'),
    atras: t(2, 'atrás', 'back / backward', 'ah-TRAHS'),
    nocruces: t(2, '¡No cruces los pies!', 'Don’t cross your feet!', 'no KROO-ses', '<i>Cruzar</i>: to cross.'),
    distancia: t(2, 'la distancia', 'distance / range', 'dees-TAHN-syah', '<i>Larga, media, corta</i>: long, mid, close range.'),
    entra: t(2, '¡Entra!', 'Step in!', 'EN-trah', 'From <i>entrar</i>, to enter.'),
    sal: t(2, '¡Sal!', 'Get out!', 'sahl', 'Irregular command of <i>salir</i>, to exit. Hit, then leave.'),
    peso: t(2, 'el peso', 'weight', 'PEH-so', 'Body weight and weight class. Same word as the currency, which began as a weight of silver.'),
    punta: t(2, 'la punta del pie', 'ball of the foot', 'POON-tah', 'Literally “the point of the foot.”'),
    talon: t(2, 'el talón', 'heel', 'tah-LOHN', 'Latin <i>talus</i>, ankle — same root as a bird’s “talon.”'),
    gira: t(2, '¡Gira!', 'Pivot! / Turn!', 'HEE-rah', 'From <i>girar</i>, cousin of “gyrate.” The noun is <i>el giro</i>.'),
    muevete: t(2, '¡Muévete!', 'Move!', 'MWEH-veh-teh', '<i>Mover</i> + <i>te</i>: “move yourself.” Spanish commands attach the pronoun to the end.'),

    // 3 — straight punches
    golpe: t(3, 'el golpe', 'punch / blow', 'GOL-peh', 'From Greek <i>kolaphos</i>, a cuff. A <i>golpe de estado</i> is a “blow of state” — a coup.'),
    jab: t(3, 'el jab', 'jab', 'yab', 'Borrowed from English but said the Spanish way: “yab.”'),
    nudillos: t(3, 'los nudillos', 'knuckles', 'noo-DEE-yos', 'Diminutive of <i>nudo</i>: “little knots.”'),
    uno: t(3, 'uno', 'one — the jab', 'OO-no'),
    tira: t(3, '¡Tira!', 'Throw! (Punch!)', 'TEE-rah', 'From <i>tirar</i>. Spanish “throws” punches too: <i>tirar golpes</i>.'),
    rapido: t(3, 'rápido', 'fast', 'RRAH-pee-do'),
    doble: t(3, 'doble jab', 'double jab', 'DOH-bleh'),
    alcuerpo: t(3, 'al cuerpo', 'to the body', 'al KWER-po', 'Latin <i>corpus</i>.'),
    recto: t(3, 'el recto', 'cross (straight rear hand)', 'REK-to', 'Latin <i>rectus</i>, straight — root of “correct” and “rectitude.” Also called <i>el directo</i>.'),
    dos: t(3, 'dos', 'two — the recto', 'dohs'),
    giracadera: t(3, '¡Gira la cadera!', 'Turn your hip!', 'HEE-rah la kah-DEH-rah'),
    fuerte: t(3, 'fuerte', 'hard / strong', 'FWER-teh', 'Latin <i>fortis</i> — as in “fort” and “fortitude.”'),
    unodos: t(3, 'el uno-dos', 'the one-two', 'OO-no dohs', 'Jab, then recto. The first combination everyone learns.'),

    // 4 — curved punches
    gancho: t(4, 'el gancho', 'hook', 'GAHN-cho', 'Literally a hook. Careful: in Spain a hook is <i>un crochet</i> and <i>gancho</i> means uppercut. This course follows Mexican and Latin American gyms.'),
    tres: t(4, 'tres', 'three — lead hook', 'tress'),
    cuatro: t(4, 'cuatro', 'four — rear hook', 'KWAH-tro'),
    higado: t(4, 'el gancho al hígado', 'liver hook', 'EE-gah-do', 'The signature punch of Mexican boxing: a lead hook under the ribs on the opponent’s right side.'),
    cabeza: t(4, 'a la cabeza', 'to the head', 'kah-BEH-sah'),
    upper: t(4, 'el upper', 'uppercut', 'OH-per', 'Short for uppercut. Often written the way it sounds: <i>óper</i>.'),
    cinco: t(4, 'cinco', 'five — lead uppercut', 'SEEN-ko'),
    seis: t(4, 'seis', 'six — rear uppercut', 'sayss'),
    volado: t(4, 'el volado', 'overhand', 'vo-LAH-do', 'Literally “flown”: a looping rear hand that flies over the guard. Mexican usage.'),

    // 5 — defense
    defensa: t(5, 'la defensa', 'defense', 'deh-FEN-sah'),
    bloqueo: t(5, 'el bloqueo', 'block', 'blo-KEH-o', 'Verb: <i>bloquear</i>. Command: <i>¡Bloquea!</i>'),
    cubrete: t(5, '¡Cúbrete!', 'Cover up!', 'KOO-breh-teh', '<i>Cubrir</i> + <i>te</i>: “cover yourself.”'),
    desviar: t(5, 'desviar', 'to parry', 'des-vee-AR', '<i>Des</i> + <i>vía</i>: to push something off its road. A parry redirects; it does not stop.'),
    contragolpe: t(5, 'el contragolpe', 'counterpunch', 'kon-tra-GOL-peh', '<i>Contra</i> + <i>golpe</i>. Verb: <i>contragolpear</i>.'),
    esquive: t(5, 'el esquive', 'slip', 'es-KEE-veh', 'Verb: <i>esquivar</i>. Germanic root shared with English “eschew” and “shy” — to avoid by a small margin.'),
    cintura: t(5, '¡Cintura!', 'Roll under! (bob and weave)', 'seen-TOO-rah', 'Literally “waist.” Head movement is named for the part that does the work.'),
    agachate: t(5, '¡Agáchate!', 'Duck!', 'ah-GAH-chah-teh'),
    finta: t(5, 'la finta', 'feint', 'FEEN-tah', 'Same root as “feint” and “feign”: a punch you only pretend to throw.'),

    // 6 — combinations
    combinacion: t(6, 'la combinación', 'combination', 'kom-bee-nah-SYOHN'),
    otravez: t(6, 'otra vez', 'again', 'OH-trah vess', 'Literally “another time.”'),
    masrapido: t(6, 'más rápido', 'faster', 'mahs RRAH-pee-do'),
    termina: t(6, 'termina con…', 'finish with…', 'ter-MEE-nah', 'As in <i>termina con el gancho</i>.'),
    suelto: t(6, '¡Suelto!', 'Stay loose!', 'SWEL-to', 'Tension is slow. Also <i>¡Relájate!</i>'),
    respira: t(6, '¡Respira!', 'Breathe!', 'res-PEE-rah', 'Exhale sharply on every punch.'),

    // 7 — the gym
    guantes: t(7, 'los guantes', 'gloves', 'GWAHN-tes', 'Germanic root — same as “gauntlet.”'),
    vendas: t(7, 'las vendas', 'hand wraps', 'BEN-das', 'Literally “bandages.” <i>Vendarse</i>: to wrap your hands.'),
    costal: t(7, 'el costal', 'heavy bag', 'kos-TAHL', 'Literally a sack. Mexican usage; elsewhere <i>el saco</i>.'),
    pera: t(7, 'la pera', 'speed bag', 'PEH-rah', 'Literally “the pear.”'),
    cuerda: t(7, 'la cuerda', 'jump rope', 'KWER-dah', '<i>Saltar la cuerda</i>: to skip rope. <i>Las cuerdas</i> are also the ring ropes.'),
    manoplas: t(7, 'las manoplas', 'focus mitts', 'mah-NO-plas', 'From <i>mano</i>. <i>Hacer manoplas</i>: to do mitt work.'),
    careta: t(7, 'la careta', 'headgear', 'kah-REH-tah', 'Diminutive of <i>cara</i>, face.'),
    bucal: t(7, 'el protector bucal', 'mouthguard', 'boo-KAHL'),
    entrenador: t(7, 'el entrenador', 'coach / trainer', 'en-treh-nah-DOR', '<i>Entrenar</i>: to train.'),
    round: t(7, 'el round', 'round', 'rrown', 'Also <i>el asalto</i> — literally “the assault.”'),
    campana: t(7, 'la campana', 'bell', 'kam-PAH-nah', 'Named for Campania, the Italian region known for its bronze bells.'),
    tiempo: t(7, '¡Tiempo!', 'Time!', 'TYEM-po', 'Called at the end of a round.'),
    descanso: t(7, 'el descanso', 'rest', 'des-KAHN-so', 'The minute between rounds.'),
    sombra: t(7, 'la sombra', 'shadowboxing', 'SOM-brah', 'Literally “shadow.” <i>Hacer sombra</i>: to shadowbox.'),
    guanteo: t(7, 'el guanteo', 'sparring', 'gwahn-TEH-o', 'From <i>guante</i>: “gloving.” Also just <i>el sparring</i>.'),
    esquina: t(7, 'la esquina', 'corner', 'es-KEE-nah'),

    // 8 — the corner
    cuando: t(8, 'cuando…', 'when…', 'KWAHN-do', 'Corner advice is conditional: <i>cuando él tire X, tú haces Y</i>.'),
    trabaja: t(8, '¡Trabaja el jab!', 'Work the jab!', 'trah-BAH-hah', '<i>Trabajar</i>: to work.'),
    pega: t(8, '¡Pega!', 'Hit!', 'PEH-gah', 'From <i>pegar</i>, to hit — and also to glue, as in <i>codos pegados</i>.')
  };

  const PAD = {
    jab: { n: 1, es: 'Jab', en: 'jab' },
    cross: { n: 2, es: 'Recto', en: 'cross' },
    lhook: { n: 3, es: 'Gancho izq.', en: 'lead hook' },
    rhook: { n: 4, es: 'Gancho der.', en: 'rear hook' },
    lupper: { n: 5, es: 'Upper izq.', en: 'lead uppercut' },
    rupper: { n: 6, es: 'Upper der.', en: 'rear uppercut' },
    bjab: { es: 'Jab al cuerpo', en: 'body jab' },
    bhook: { es: 'Al hígado', en: 'liver hook' },
    over: { es: 'Volado', en: 'overhand' },
    block: { es: 'Bloqueo', en: 'block' },
    parry: { es: 'Desvío', en: 'parry' },
    slip: { es: 'Esquive', en: 'slip' },
    roll: { es: 'Cintura', en: 'roll under' },
    fwd: { es: 'Adelante', en: 'step in' },
    back: { es: 'Atrás', en: 'step out' },
    pivot: { es: 'Giro', en: 'pivot' }
  };

  const T = (h, b, o) => Object.assign({ t: 'teach', h, b }, o);
  // first option is always the correct one; options are shuffled at runtime
  const M = (q, o, x, e) => Object.assign({ t: 'mcq', q, o, a: 0, x }, e);
  const Q = (id, dir) => ({ t: 'tq', id, dir: dir || 'es2en' });
  const MT = (...ids) => ({ t: 'match', ids });
  const C = (call, seq, x) => ({ t: 'combo', call, seq, x });

  const NUMS = `<table class="nums">
<tr><td>1</td><td>uno</td><td>jab</td></tr>
<tr><td>2</td><td>dos</td><td>recto</td></tr>
<tr><td>3</td><td>tres</td><td>gancho de izquierda</td></tr>
<tr><td>4</td><td>cuatro</td><td>gancho de derecha</td></tr>
<tr><td>5</td><td>cinco</td><td>upper de izquierda</td></tr>
<tr><td>6</td><td>seis</td><td>upper de derecha</td></tr></table>`;

  const UNITS = [
    {
      es: 'La guardia', en: 'Stance and guard',
      lessons: [
        {
          id: 'u1a', es: 'Párate bien', en: 'How to stand', steps: [
            T('Everything starts with the stance', 'Before a single punch, a boxer learns to stand. Spanish uses one word for the stance and the hand position, because they are one system: feet give you balance, hands give you cover.', { term: 'guardia', anim: 'idle' }),
            T('Feet first', 'Set <b>los pies</b> shoulder-width apart, one foot forward, toes angled about 45°. The rear heel stays slightly off the floor.', { term: 'pies' }),
            T('Soft knees', 'A locked knee cannot push, pivot, or absorb. Keep <b>las rodillas</b> (knees) slightly bent. When you straighten up, you will hear:', { term: ['rodillas', 'dobla'], anim: 'bend' }),
            Q('pies'),
            T('Hands home', '<b>Las manos</b> (hands) live at your cheekbones, closed into <b>puños</b> (fists). Every punch leaves from there and returns there.', { term: ['manos', 'punos', 'manosarriba'], anim: 'block' }),
            T('Hide the chin', 'The chin is the off switch. Tuck <b>la barbilla</b> down behind your lead shoulder.', { term: ['barbilla', 'bajabarbilla'] }),
            T('Elbows guard the body', 'Your forearms are body armor, but only while <b>los codos</b> (elbows) stay in.', { term: ['codos', 'codospegados'] }),
            M('Your coach shouts «¡Manos arriba!» What do you fix?', ['Raise your hands', 'Bend your knees', 'Tuck your chin', 'Move your feet'], '<i>Manos</i> = hands, <i>arriba</i> = up.'),
            MT('pies', 'rodillas', 'manos', 'barbilla', 'codos'),
            Q('barbilla', 'listen'),
            M('«¡Dobla las rodillas!»', ['Bend your knees', 'Raise your guard', 'Elbows in', 'Chin down'], '<i>Doblar</i> = to bend; <i>las rodillas</i> = the knees.'),
            Q('codos', 'en2es'),
            Q('punos'),
            Q('bajabarbilla', 'listen')
          ]
        },
        {
          id: 'u1b', es: 'Ortodoxo o zurdo', en: 'Orthodox or southpaw', steps: [
            T('Which side goes forward?', 'Right-handers stand with the left foot and left hand in front and the strong hand in the rear. The rear hand gets more runway to accelerate; the lead hand sits closer to the target, so it is faster.', { term: 'ortodoxa', anim: 'idle' }),
            T('The mirror image', 'Left-handers usually flip it. This course shows everything from the orthodox side — if you are a <i>zurdo</i>, swap left and right.', { term: 'zurda' }),
            T('Left and right', 'You will hear these constantly, as directions and as names for each hand.', { term: ['izquierda', 'derecha'] }),
            Q('izquierda'),
            T('Up and down', 'These two do double duty: “raise / lower” for your guard, and “head / body” for targets.', { term: ['arriba', 'abajo'] }),
            T('Shoulders and hips', 'Punches are thrown with the body, not the arm. Two words that appear in almost every correction:', { term: ['hombros', 'cadera'] }),
            T('Raise it', 'When your gloves drift down toward your chest:', { term: 'sube', anim: 'block' }),
            M('A right-handed boxer usually fights in…', ['guardia ortodoxa', 'guardia zurda', 'guardia arriba', 'guardia derecha'], 'Orthodox: left side forward, strong right hand in the rear.'),
            M('In guardia ortodoxa, which foot is in front?', ['El pie izquierdo', 'El pie derecho'], 'Left foot forward, so the right hand has room to travel.'),
            MT('izquierda', 'derecha', 'arriba', 'abajo', 'hombros', 'cadera'),
            Q('sube', 'listen'),
            Q('cadera', 'en2es'),
            Q('zurda'),
            M('Your gloves have dropped. «¡Sube la guardia!» The coach wants them…', ['arriba', 'abajo', 'a la izquierda', 'a la derecha'], '<i>Subir</i> → <i>arriba</i>. Raise the guard.'),
            Q('hombros', 'listen')
          ]
        }
      ]
    },
    {
      es: 'El juego de pies', en: 'Footwork',
      lessons: [
        {
          id: 'u2a', es: 'Pasos', en: 'Steps', pad: ['fwd', 'back'], steps: [
            T('The play of feet', 'Footwork decides whether you can hit and whether you get hit.', { term: 'juegodepies' }),
            T('One rule', 'The foot nearest your destination moves first; the other follows the same distance. Your stance never narrows, and your feet never cross.', { term: ['paso', 'nocruces'] }),
            T('Forward', 'Lead foot steps, rear foot catches up.', { term: 'adelante', anim: 'fwd' }),
            T('Back', 'Rear foot steps, lead foot follows.', { term: 'atras', anim: 'back' }),
            T('Your turn', 'Next the coach calls and you answer by tapping the move. There is no clock — read it, hear it, then go.', {}),
            C('Paso adelante', ['fwd']),
            C('Paso atrás', ['back']),
            M('Moving atrás, which foot moves first?', ['The rear foot', 'The lead foot', 'Both together'], 'Nearest foot to the destination goes first. Moving back, that is the rear foot.'),
            Q('adelante', 'listen'),
            C('Adelante, adelante, atrás', ['fwd', 'fwd', 'back']),
            Q('juegodepies'),
            Q('atras', 'en2es'),
            M('«¡No cruces los pies!» warns you not to…', ['cross your feet', 'drop your hands', 'stand still', 'lean back'], 'Crossed feet means no balance. <i>Cruzar</i>: to cross.'),
            C('Atrás, adelante, adelante, atrás', ['back', 'fwd', 'fwd', 'back'])
          ]
        },
        {
          id: 'u2b', es: 'Distancia y giro', en: 'Range and pivot', pad: ['fwd', 'back', 'pivot'], steps: [
            T('Range', 'Boxing is a negotiation over distance. Too far and you cannot land; too close and your long punches have no room.', { term: 'distancia' }),
            T('In and out', 'Two short orders run the whole exchange: step into range, then get back out.', { term: ['entra', 'sal'] }),
            T('Where the weight sits', 'Keep <b>el peso</b> centered and on the balls of your feet. The rear heel stays light, ready to push.', { term: ['peso', 'punta', 'talon'] }),
            T('The pivot', 'To change the angle, plant the ball of the lead foot and swing the rear foot around it.', { term: 'gira', anim: 'pivot' }),
            T('Never a statue', 'A still target is an easy one.', { term: 'muevete' }),
            M('«¡Sal!» What now?', ['Step out of range', 'Step in', 'Pivot', 'Bend your knees'], '<i>Salir</i> = to exit. Hit, then leave.'),
            MT('distancia', 'peso', 'talon', 'punta', 'paso'),
            Q('gira', 'listen'),
            C('Entra, sal', ['fwd', 'back'], '<i>Entra</i> = step in (adelante). <i>Sal</i> = step out (atrás).'),
            C('Adelante, gira, atrás', ['fwd', 'pivot', 'back']),
            Q('talon', 'en2es'),
            Q('muevete'),
            M('Your weight should rest mostly on…', ['la punta del pie', 'el talón', 'las rodillas'], 'Balls of the feet: heels light, ready to move.'),
            C('Entra, gira, sal', ['fwd', 'pivot', 'back'])
          ]
        }
      ]
    },
    {
      es: 'Golpes rectos', en: 'Straight punches',
      lessons: [
        {
          id: 'u3a', es: 'El jab', en: 'The jab', pad: ['jab', 'bjab', 'fwd', 'back'], steps: [
            T('Now we hit', 'Any strike at all is called:', { term: 'golpe' }),
            T('The most important punch', 'The lead hand, straight out and straight back. It measures distance, blocks the opponent’s view, interrupts their rhythm, and sets up everything else.', { term: 'jab', anim: 'jab' }),
            T('How it works', 'Extend on a straight line. Rotate the fist so the palm faces down at impact. Let the lead shoulder rise to cover your chin. Return on the same line. Land with the first two <b>nudillos</b>.', { term: 'nudillos', anim: 'jab' }),
            T('Number one', 'Coaches call punches by number. The jab is <b>uno</b>.', { term: ['uno', 'tira'] }),
            C('¡Jab!', ['jab']),
            T('Fast, not hard', 'The jab’s virtue is speed. Double it to keep the opponent busy.', { term: ['rapido', 'doble'], anim: ['jab', 'jab'] }),
            C('Doble jab', ['jab', 'jab']),
            T('Change levels', 'Bend the knees and send it low. Do not fold at the waist — lower the whole frame.', { term: 'alcuerpo', anim: 'bjab' }),
            C('Jab al cuerpo', ['bjab']),
            Q('golpe'),
            M('Watch. ¿Qué golpe es?', ['Jab al cuerpo', 'Jab', 'Doble jab'], 'The knees bend and the jab lands low: <i>al cuerpo</i>.', { anim: 'bjab' }),
            C('Jab, jab al cuerpo, jab', ['jab', 'bjab', 'jab']),
            Q('tira', 'listen'),
            Q('nudillos', 'en2es'),
            C('Paso adelante, doble jab', ['fwd', 'jab', 'jab'])
          ]
        },
        {
          id: 'u3b', es: 'El recto', en: 'The cross', pad: ['jab', 'cross', 'bjab', 'fwd', 'back'], steps: [
            T('The power hand', 'The rear hand, thrown straight. It is number <b>dos</b>.', { term: ['recto', 'dos'], anim: 'cross' }),
            T('Where power comes from', 'Not the arm. The rear foot pivots, the hip turns, the shoulder follows, and the fist is only the last link in the chain. Hence the constant correction:', { term: 'giracadera', anim: 'cross' }),
            T('Hard', 'The jab is <i>rápido</i>. The recto is:', { term: 'fuerte' }),
            T('The one-two', 'The jab finds the range and occupies the eyes; the recto goes through the gap.', { term: 'unodos', anim: ['jab', 'cross'] }),
            C('Uno-dos', ['jab', 'cross']),
            M('Watch. ¿Qué golpe es?', ['El recto', 'El jab', 'Jab al cuerpo'], 'Rear hand, straight, with the hip turning: <i>el recto</i>.', { anim: 'cross' }),
            Q('recto'),
            C('Jab, jab, recto', ['jab', 'jab', 'cross']),
            M('«¡Gira la cadera!» The coach wants more…', ['hip rotation', 'foot speed', 'head movement', 'breathing'], '<i>Girar</i> = to turn; <i>la cadera</i> = the hip.'),
            Q('fuerte', 'listen'),
            C('Uno, uno, dos', ['jab', 'jab', 'cross']),
            M('Why is the recto thrown with the rear hand?', ['It travels farther, driven by full hip rotation', 'It is closer to the target', 'It protects the chin better'], 'More distance to accelerate, and the whole body turns behind it.'),
            C('Paso adelante, uno-dos, paso atrás', ['fwd', 'jab', 'cross', 'back']),
            Q('giracadera'),
            Q('unodos', 'en2es')
          ]
        }
      ]
    },
    {
      es: 'Golpes curvos', en: 'Hooks and uppercuts',
      lessons: [
        {
          id: 'u4a', es: 'El gancho', en: 'The hook', pad: ['jab', 'cross', 'lhook', 'rhook'], steps: [
            T('Around the guard', 'Straight punches go through the middle. This one goes around.', { term: 'gancho', anim: 'lhook' }),
            T('How it works', 'The elbow lifts to shoulder height with the arm bent near 90°. Then the body turns as one piece: lead foot pivots, hip and shoulder whip around. The arm does not swing — it is carried.', { anim: 'lhook' }),
            T('Three and four', 'Lead hook is <b>tres</b>; rear hook is <b>cuatro</b>. By name, you say which hand: <i>gancho de izquierda</i>, <i>gancho de derecha</i>.', { term: ['tres', 'cuatro'], anim: ['lhook', 'rhook'] }),
            C('Gancho de izquierda', ['lhook']),
            C('Uno, dos, tres', ['jab', 'cross', 'lhook']),
            T('The liver shot', 'Hooks go to the body too. The most feared of them:', { term: 'higado', anim: 'bhook' }),
            T('Head or body', 'Targets are called <i>al cuerpo</i> or:', { term: 'cabeza' }),
            M('Watch. ¿Qué golpe es?', ['Gancho de izquierda', 'Recto', 'Jab'], 'Lead hand, elbow up, body turning: <i>gancho</i>.', { anim: 'lhook' }),
            M('In orthodox stance, «cuatro» is…', ['the rear (right) hook', 'the lead (left) hook', 'the cross', 'the jab'], '3 = lead hook, 4 = rear hook.'),
            Q('gancho', 'listen'),
            C('Jab, recto, gancho de izquierda', ['jab', 'cross', 'lhook']),
            C('Tres, dos', ['lhook', 'cross']),
            Q('higado'),
            C('Uno, dos, tres, cuatro', ['jab', 'cross', 'lhook', 'rhook']),
            Q('cabeza', 'en2es')
          ]
        },
        {
          id: 'u4b', es: 'Upper y volado', en: 'Uppercut and overhand', pad: ['jab', 'cross', 'lhook', 'rhook', 'lupper', 'rupper', 'over'], steps: [
            T('From underneath', 'It travels straight up the middle, under the guard. Dip slightly, then drive up with the legs.', { term: 'upper', anim: 'lupper' }),
            T('Five and six', 'Lead upper is <b>cinco</b>; rear upper is <b>seis</b>.', { term: ['cinco', 'seis'], anim: ['lupper', 'rupper'] }),
            C('Upper de izquierda', ['lupper']),
            C('Seis', ['rupper']),
            T('Over the top', 'A looping rear hand that arcs over the guard.', { term: 'volado', anim: 'over' }),
            M('Watch. ¿Qué golpe es?', ['El upper', 'El gancho', 'El volado'], 'It rises vertically through the middle: <i>el upper</i>.', { anim: 'rupper' }),
            M('Watch. ¿Qué golpe es?', ['El volado', 'El recto', 'El upper'], 'The rear hand loops up and over: <i>el volado</i>.', { anim: 'over' }),
            C('Uno, seis', ['jab', 'rupper']),
            C('Jab, volado', ['jab', 'over']),
            Q('volado'),
            Q('upper', 'listen'),
            C('Uno, dos, cinco', ['jab', 'cross', 'lupper']),
            M('A caution for travelers: in Spain, «gancho» usually means…', ['uppercut', 'hook', 'jab', 'cross'], 'Spain: <i>crochet</i> = hook, <i>gancho</i> = uppercut. Mexico and most of Latin America: <i>gancho</i> = hook, <i>upper</i> = uppercut.'),
            C('Cinco, seis, tres', ['lupper', 'rupper', 'lhook'])
          ]
        },
        {
          id: 'u4c', es: 'Los seis números', en: 'The six numbers', pad: ['jab', 'cross', 'lhook', 'rhook', 'lupper', 'rupper'], steps: [
            T('The whole system', 'Six numbers, six punches. Odd numbers are the lead hand; even numbers are the rear.' + NUMS, {}),
            MT('uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis'),
            C('Uno, dos, tres, dos', ['jab', 'cross', 'lhook', 'cross']),
            M('«Cinco» is…', ['the lead uppercut', 'the rear uppercut', 'the lead hook', 'the rear hook'], 'Odd = lead hand. 5 = lead upper.'),
            C('Dos, tres, dos', ['cross', 'lhook', 'cross']),
            Q('cuatro', 'listen'),
            C('Uno, seis, tres, dos', ['jab', 'rupper', 'lhook', 'cross']),
            M('Uno, tres and cinco are all thrown with…', ['la mano de adelante', 'la mano de atrás'], 'The lead hand — in orthodox stance, <i>la izquierda</i>.'),
            C('Uno, dos, cinco, dos', ['jab', 'cross', 'lupper', 'cross']),
            Q('seis', 'listen'),
            C('Tres, cuatro, tres', ['lhook', 'rhook', 'lhook']),
            C('Uno, uno, dos, tres, dos', ['jab', 'jab', 'cross', 'lhook', 'cross'])
          ]
        }
      ]
    },
    {
      es: 'La defensa', en: 'Defense',
      lessons: [
        {
          id: 'u5a', es: 'Bloquear y desviar', en: 'Block and parry', pad: ['jab', 'cross', 'lhook', 'rhook', 'block', 'parry'], steps: [
            T('The other half', 'Hitting without being hit.', { term: 'defensa' }),
            T('The block', 'The simplest answer: put a glove or forearm in the way.', { term: ['bloqueo', 'cubrete'], anim: 'block' }),
            T('The parry', 'Instead of absorbing, redirect. A small pat with the rear glove sends a jab off course. The noun is <i>el desvío</i>.', { term: 'desviar', anim: 'parry' }),
            T('Then hit back', 'Defense buys an opening; the counter spends it, in the instant the opponent is still recovering.', { term: 'contragolpe' }),
            C('Bloquea', ['block']),
            C('Desvía, jab', ['parry', 'jab']),
            M('Watch. ¿Qué defensa es?', ['El bloqueo', 'El desvío', 'El esquive'], 'Both gloves come up to absorb the punch: <i>el bloqueo</i>.', { anim: 'block' }),
            Q('cubrete', 'listen'),
            C('Bloquea, uno-dos', ['block', 'jab', 'cross']),
            M('Desviar differs from bloquear because it…', ['redirects the punch instead of absorbing it', 'uses the feet', 'only works against hooks'], '<i>Des</i> + <i>vía</i>: off its road.'),
            Q('contragolpe'),
            C('Desvía, recto, gancho de izquierda', ['parry', 'cross', 'lhook']),
            Q('defensa', 'en2es'),
            Q('desviar'),
            C('Uno-dos, bloquea, tres', ['jab', 'cross', 'block', 'lhook'])
          ]
        },
        {
          id: 'u5b', es: 'Esquivar y cintura', en: 'Slip and roll', pad: ['jab', 'cross', 'lhook', 'rhook', 'slip', 'roll', 'block'], steps: [
            T('Make them miss', 'The best defense is not being there. Move the head just off the line of a straight punch — a small movement, hands still up. Command: <i>¡Esquiva!</i>', { term: 'esquive', anim: 'slip' }),
            T('Under the hook', 'Against hooks you go under. Bend the knees, trace a U with your head, and come up on the other side.', { term: ['cintura', 'agachate'], anim: 'roll' }),
            T('The feint', 'Defense can be offense: show a punch you never throw, and watch what the opponent does.', { term: 'finta' }),
            C('Esquiva', ['slip']),
            C('Cintura', ['roll']),
            C('Esquiva, recto', ['slip', 'cross']),
            M('Watch. ¿Qué defensa es?', ['La cintura', 'El esquive', 'El bloqueo'], 'The knees bend and the head travels under: <i>cintura</i>.', { anim: 'roll' }),
            Q('esquive', 'listen'),
            C('Uno-dos, cintura, gancho de izquierda', ['jab', 'cross', 'roll', 'lhook']),
            M('The slip is mainly an answer to…', ['straight punches', 'hooks', 'uppercuts'], 'Slip straight punches; roll under hooks.'),
            Q('finta'),
            Q('cintura'),
            C('Jab, esquiva, dos, tres', ['jab', 'slip', 'cross', 'lhook']),
            Q('agachate', 'listen'),
            C('Uno, dos, tres, cintura, tres, dos', ['jab', 'cross', 'lhook', 'roll', 'lhook', 'cross'])
          ]
        }
      ]
    },
    {
      es: 'Combinaciones', en: 'Combinations',
      lessons: [
        {
          id: 'u6a', es: 'Las clásicas', en: 'The classics', pad: ['jab', 'cross', 'lhook', 'rhook', 'lupper', 'rupper', 'bhook'], steps: [
            T('Sentences made of punches', 'A combination is to punches what a sentence is to words: order carries meaning. Each punch moves the opponent’s guard and loads your own weight for the next.', { term: 'combinacion', anim: ['jab', 'cross', 'lhook'] }),
            T('Coach talk', 'Between combinations you will hear:', { term: ['otravez', 'masrapido', 'termina'] }),
            T('Loose and breathing', 'Two corrections that never stop:', { term: ['suelto', 'respira'] }),
            C('Uno, dos, tres', ['jab', 'cross', 'lhook']),
            C('Jab, recto, gancho, recto', ['jab', 'cross', 'lhook', 'cross'], 'An unspecified <i>gancho</i> after a recto is the lead hook — the body is already wound up for it.'),
            M('«Otra vez, más rápido.»', ['Again, faster', 'One more, harder', 'Stop and breathe', 'Other side, slower'], '<i>Otra vez</i> = again; <i>más rápido</i> = faster.'),
            C('Doble jab, recto, termina con el gancho', ['jab', 'jab', 'cross', 'lhook']),
            Q('suelto', 'listen'),
            C('Uno, dos, gancho al hígado', ['jab', 'cross', 'bhook']),
            M('Why does uno-dos-tres flow so naturally?', ['Each punch rotates the body and loads the next', 'All three use the same hand', 'It needs no footwork'], 'The recto turns you fully to one side, which winds up the lead hook.'),
            C('Gancho al hígado, gancho arriba', ['bhook', 'lhook'], 'Body, then head, with the same hand: <i>abajo, arriba</i>.'),
            Q('respira'),
            Q('otravez', 'en2es'),
            C('Jab, upper de derecha, gancho, recto', ['jab', 'rupper', 'lhook', 'cross'])
          ]
        },
        {
          id: 'u6b', es: 'Cadenas largas', en: 'Longer chains', pad: ['jab', 'cross', 'lhook', 'rhook', 'lupper', 'rupper', 'bhook', 'slip', 'roll', 'block', 'fwd', 'back'], steps: [
            T('Offense, defense, offense', 'Real exchanges mix punches with movement. Read the whole call, hold it, then throw. There is still no clock.', { anim: ['jab', 'cross', 'slip', 'cross'] }),
            C('Uno, dos, esquiva, dos', ['jab', 'cross', 'slip', 'cross']),
            C('Jab, jab, recto, cintura, recto', ['jab', 'jab', 'cross', 'roll', 'cross']),
            C('Uno, dos, tres, cintura, tres, dos', ['jab', 'cross', 'lhook', 'roll', 'lhook', 'cross']),
            M('«Termina con el upper.»', ['Finish with the uppercut', 'Start with the uppercut', 'Block the uppercut'], '<i>Terminar</i> = to finish.'),
            C('Bloquea, seis, tres, dos', ['block', 'rupper', 'lhook', 'cross']),
            C('Entra, uno, dos, gancho al hígado, sal', ['fwd', 'jab', 'cross', 'bhook', 'back']),
            Q('termina', 'listen'),
            Q('combinacion'),
            C('Doble jab, recto, esquiva, recto, gancho, recto', ['jab', 'jab', 'cross', 'slip', 'cross', 'lhook', 'cross']),
            C('Uno, seis, tres, dos, cintura, dos', ['jab', 'rupper', 'lhook', 'cross', 'roll', 'cross'])
          ]
        }
      ]
    },
    {
      es: 'En el gimnasio', en: 'In the gym',
      lessons: [
        {
          id: 'u7a', es: 'El equipo', en: 'Equipment', steps: [
            T('On your hands', 'Wraps first, to hold the small bones of the hand together. Then gloves.', { term: ['vendas', 'guantes'] }),
            T('Things you hit', 'The big one builds power; the small one builds rhythm.', { term: ['costal', 'pera'] }),
            T('With the coach', 'Mitt work is where combinations get called live.', { term: 'manoplas' }),
            T('Conditioning', 'Three rounds of this is the standard warm-up.', { term: 'cuerda' }),
            T('For sparring', 'Protection for the head and the teeth.', { term: ['careta', 'bucal'] }),
            MT('guantes', 'vendas', 'costal', 'pera', 'cuerda'),
            M('«Ponte las vendas.»', ['Put on your hand wraps', 'Put on your gloves', 'Take off your headgear', 'Grab the rope'], '<i>Ponerse</i> = to put on.'),
            Q('manoplas', 'listen'),
            M('«Hoy trabajamos el costal.»', ['Today we work the heavy bag', 'Today we skip rope', 'Today we spar', 'Today we rest'], '<i>Hoy</i> = today; <i>el costal</i> = the heavy bag.'),
            MT('manoplas', 'careta', 'bucal', 'pera'),
            Q('costal', 'en2es'),
            Q('cuerda', 'listen'),
            M('Before sparring, the coach asks «¿Y tu protector bucal?» He is asking about your…', ['mouthguard', 'headgear', 'hand wraps', 'gloves'], '<i>Bucal</i>: of the mouth (<i>boca</i>).'),
            Q('vendas')
          ]
        },
        {
          id: 'u7b', es: 'La sesión', en: 'A training session', steps: [
            T('Who and how long', 'Training is measured in rounds, usually three minutes each.', { term: ['entrenador', 'round'] }),
            T('Start and stop', 'A round begins and ends with the bell. Between rounds, one minute of rest.', { term: ['campana', 'tiempo', 'descanso'] }),
            T('Alone and together', 'First you fight the air. Later, a partner.', { term: ['sombra', 'guanteo'] }),
            T('Where you sit', 'Between rounds you return here, and the coach talks.', { term: 'esquina' }),
            M('«Tres rounds de sombra, luego costal.»', ['Three rounds of shadowboxing, then heavy bag', 'Three rounds on the bag, then sparring', 'Three minutes of rope, then rest'], '<i>Luego</i> = then.'),
            MT('campana', 'descanso', 'sombra', 'guanteo', 'esquina'),
            Q('tiempo', 'listen'),
            M('«Un minuto de descanso.»', ['One minute of rest', 'One more round', 'One minute left'], '<i>Descansar</i> = to rest.'),
            M('«Hoy hay guanteo.»', ['There is sparring today', 'There are gloves today', 'No training today'], '<i>Hay</i> = there is.'),
            Q('entrenador', 'en2es'),
            Q('sombra', 'listen'),
            M('«Suena la campana.» What just happened?', ['The bell rang', 'The coach arrived', 'The round was cancelled'], '<i>Sonar</i> = to sound, to ring.'),
            Q('esquina', 'en2es'),
            Q('round')
          ]
        }
      ]
    },
    {
      es: 'La pelea', en: 'Fight night',
      lessons: [
        {
          id: 'u8a', es: 'En la esquina', en: 'In the corner', pad: ['jab', 'cross', 'lhook', 'rhook', 'lupper', 'rupper', 'bhook', 'slip', 'roll', 'block', 'fwd', 'back'], steps: [
            T('Sixty seconds', 'Between rounds your entrenador talks fast, in commands and conditionals. This lesson is mostly Spanish. Take whatever time you need.', { term: ['cuando', 'trabaja', 'pega'] }),
            M('«Sube la guardia y trabaja el jab.»', ['Raise your guard and work the jab', 'Drop your guard and throw the cross', 'Move your feet and jab'], '<i>Sube la guardia</i> + <i>trabaja el jab</i>.'),
            M('«Cuando él tire el jab, esquiva y contragolpea con el recto.» ¿Qué haces cuando él tira el jab?', ['Esquivo y tiro el recto', 'Bloqueo y salgo', 'Tiro el gancho'], '“When he throws the jab, slip and counter with the cross.”'),
            C('Él tira el jab: esquiva, recto', ['slip', 'cross']),
            M('«Está bajando la mano derecha. Termina con el gancho arriba.» ¿Dónde está la apertura?', ['Arriba, por su derecha', 'Abajo, al cuerpo', 'Por el centro'], '“He is dropping his right hand. Finish with the hook upstairs.” <i>La apertura</i> = the opening.'),
            C('Uno, dos, gancho arriba', ['jab', 'cross', 'lhook']),
            M('«No te quedes parado. ¡Muévete! Entra, pega y sal.»', ['Don’t stand still: get in, hit, get out', 'Stay put and cover up', 'Go back to your corner'], '<i>Quedarse parado</i> = to stay standing still.'),
            C('Entra, uno-dos, sal', ['fwd', 'jab', 'cross', 'back']),
            M('«Respira. Vas ganando. Suelto, ¿eh?»', ['Breathe. You’re winning. Stay loose.', 'Hurry. You’re losing. Hit harder.', 'Rest. It’s over.'], '<i>Ir ganando</i> = to be winning.'),
            Q('trabaja', 'listen'),
            M('«Cuando él tire el gancho, cintura y gancho al hígado.» ¿Qué defensa usas?', ['La cintura', 'El esquive', 'El bloqueo'], '“When he throws the hook, roll under and hook to the liver.”'),
            C('Él tira el gancho: cintura, gancho al hígado', ['roll', 'bhook']),
            Q('pega'),
            C('Último round: uno, dos, tres, cintura, tres, dos, sal', ['jab', 'cross', 'lhook', 'roll', 'lhook', 'cross', 'back'], '<i>Último</i> = last.'),
            T('¡Campana!', 'You can now stand, move, punch, defend, and follow a coach — in Spanish. To keep it: <b>Repaso</b> brings words back just before you would forget them, and <b>Sombra</b> calls combinations for you to throw for real. The next step is a gym.', { anim: ['jab', 'cross', 'lhook', 'roll', 'lhook', 'cross'] })
          ]
        }
      ]
    }
  ];

  window.DATA = { TERMS, PAD, UNITS };
})();
