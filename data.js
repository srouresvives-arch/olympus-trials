const DAYS = [
  {
    "id": "day1",
    "num": "01",
    "title": "FORCE / MAN MAKER",
    "tone": "blue",
    "exercises": [
      {
        "name": "CMJ → Stick",
        "sets": 3,
        "reps": "5",
        "block": "GENOLL + CAMA",
        "group": "Plyo quality",
        "rest": 60,
        "format": "plyometric quality",
        "cue": "Flexiona malucs/genolls → salta vertical explosiu → aterra i aguanta 2 s.",
        "equipment": "Terra lliure",
        "setup": "Prepara Terra lliure i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Flexiona malucs/genolls",
          "salta vertical explosiu",
          "aterra i aguanta 2 s."
        ],
        "tempo": "Explosiu; reset curt i aterratge controlat. Qualitat abans de fatiga.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Contacte reactiu i recepció estable.",
        "progression": "Augmenta distància/alçada només mantenint la mateixa qualitat.",
        "track": [
          [
            "heightCm",
            "Jump height",
            "cm"
          ]
        ],
        "code": "D1.1",
        "roundRest": 60
      },
      {
        "name": "Broad Jump → Stick",
        "sets": 3,
        "reps": "5",
        "block": "GENOLL + CAMA",
        "group": "Plyo quality",
        "rest": 60,
        "format": "plyometric quality",
        "cue": "Carrega malucs → salta endavant → aterra amb dos peus i aguanta 2 s.",
        "equipment": "Terra i cinta mètrica",
        "setup": "Prepara Terra i cinta mètrica i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Carrega malucs",
          "salta endavant",
          "aterra amb dos peus i aguanta 2 s."
        ],
        "tempo": "Explosiu; reset curt i aterratge controlat. Qualitat abans de fatiga.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Contacte reactiu i recepció estable.",
        "progression": "Augmenta distància/alçada només mantenint la mateixa qualitat.",
        "track": [
          [
            "distanceCm",
            "Jump distance",
            "cm"
          ]
        ],
        "code": "D1.2",
        "roundRest": 60
      },
      {
        "name": "Bulgarian Split Squat",
        "sets": 4,
        "reps": "8 / cama",
        "block": "GENOLL + CAMA",
        "group": "Leg circuit",
        "rest": 0,
        "format": "circuit",
        "cue": "Peu posterior al banc → baixa amb el peu davanter estable → puja sense impulsar-te amb la cama del darrere.",
        "equipment": "Banc + DB",
        "setup": "Prepara Banc + DB i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Peu posterior al banc",
          "baixa amb el peu davanter estable",
          "puja sense impulsar-te amb la cama del darrere."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D1.3",
        "roundRest": 60
      },
      {
        "name": "Leg Extension Unilateral",
        "sets": 3,
        "reps": "10 / cama",
        "block": "GENOLL + CAMA",
        "group": "Leg circuit",
        "rest": 0,
        "format": "circuit",
        "cue": "Alinea eix de màquina amb genoll → estén una cama → baixa en 3 s.",
        "equipment": "Màquina leg extension",
        "setup": "Prepara Màquina leg extension i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Alinea eix de màquina amb genoll",
          "estén una cama",
          "baixa en 3 s."
        ],
        "tempo": "3 s excèntrica; pujada potent.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D1.4",
        "roundRest": 60
      },
      {
        "name": "Seated Soleus Calf Raise",
        "sets": 3,
        "reps": "10",
        "block": "GENOLL + CAMA",
        "group": "Leg circuit",
        "rest": 60,
        "format": "circuit",
        "cue": "Genolls flexionats → puja talons amb càrrega → pausa a dalt → baixa controlat.",
        "equipment": "Màquina soleus",
        "setup": "Prepara Màquina soleus i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Genolls flexionats",
          "puja talons amb càrrega",
          "pausa a dalt",
          "baixa controlat."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D1.5",
        "roundRest": 60
      },
      {
        "name": "Bike V6 Intervals · 1 min fort / 1 min controlat · final moderat",
        "sets": 22,
        "reps": "30 min",
        "block": "MOTOR",
        "group": "Cardio",
        "rest": 0,
        "format": "straight",
        "cue": "Ajusta seient/resistència abans → entrada progressiva → alterna intensitats sense baixar de la màquina → final prescrit.",
        "equipment": "Bike",
        "setup": "Prepara Bike i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Ajusta seient/resistència abans",
          "entrada progressiva",
          "alterna intensitats sense baixar de la màquina",
          "final prescrit."
        ],
        "tempo": "Hard potent però repetible; chill/controlat continua actiu.",
        "errors": "No introdueixis descans extra ni comptis la distància acumulada com si fos de cada interval.",
        "feel": "Hard exigent; chill sostenible. Registra la diferència de distància del marcador entre inici i final de cada interval.",
        "progression": "Compara intervals de la mateixa durada i màquina. Augmenta rendiment mantenint regularitat.",
        "machine": "Bike",
        "intervals": [
          {
            "intervalType": "Warm-up",
            "durationSec": 300
          },
          {
            "intervalType": "Hard",
            "durationSec": 60,
            "round": 1
          },
          {
            "intervalType": "Chill",
            "durationSec": 60,
            "round": 1
          },
          {
            "intervalType": "Hard",
            "durationSec": 60,
            "round": 2
          },
          {
            "intervalType": "Chill",
            "durationSec": 60,
            "round": 2
          },
          {
            "intervalType": "Hard",
            "durationSec": 60,
            "round": 3
          },
          {
            "intervalType": "Chill",
            "durationSec": 60,
            "round": 3
          },
          {
            "intervalType": "Hard",
            "durationSec": 60,
            "round": 4
          },
          {
            "intervalType": "Chill",
            "durationSec": 60,
            "round": 4
          },
          {
            "intervalType": "Hard",
            "durationSec": 60,
            "round": 5
          },
          {
            "intervalType": "Chill",
            "durationSec": 60,
            "round": 5
          },
          {
            "intervalType": "Hard",
            "durationSec": 60,
            "round": 6
          },
          {
            "intervalType": "Chill",
            "durationSec": 60,
            "round": 6
          },
          {
            "intervalType": "Hard",
            "durationSec": 60,
            "round": 7
          },
          {
            "intervalType": "Chill",
            "durationSec": 60,
            "round": 7
          },
          {
            "intervalType": "Hard",
            "durationSec": 60,
            "round": 8
          },
          {
            "intervalType": "Chill",
            "durationSec": 60,
            "round": 8
          },
          {
            "intervalType": "Hard",
            "durationSec": 60,
            "round": 9
          },
          {
            "intervalType": "Chill",
            "durationSec": 60,
            "round": 9
          },
          {
            "intervalType": "Hard",
            "durationSec": 60,
            "round": 10
          },
          {
            "intervalType": "Chill",
            "durationSec": 60,
            "round": 10
          },
          {
            "intervalType": "Final",
            "durationSec": 300
          }
        ],
        "code": "D1.6",
        "roundRest": 60
      },
      {
        "name": "Man Maker",
        "sets": 3,
        "reps": "8",
        "block": "COS SENCER",
        "group": "Full body · 3 rounds",
        "rest": 0,
        "format": "circuit",
        "cue": "Push-up → renegade row esquerra/dreta → DB clean → squat → press; tot això és 1 rep.",
        "equipment": "2 DB hexagonals",
        "setup": "Prepara 2 DB hexagonals i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Push-up",
          "renegade row esquerra/dreta",
          "DB clean",
          "squat",
          "press; tot això és 1 rep."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D1.7",
        "roundRest": 60
      },
      {
        "name": "Landmine Squat → Rotational Press",
        "sets": 3,
        "reps": "10 / costat",
        "block": "COS SENCER",
        "group": "Full body · 3 rounds",
        "rest": 0,
        "format": "circuit",
        "cue": "Barra al pit → squat → puja rotant peus/maluc → press diagonal.",
        "equipment": "Landmine",
        "setup": "Prepara Landmine i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Barra al pit",
          "squat",
          "puja rotant peus/maluc",
          "press diagonal."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D1.8",
        "roundRest": 60
      },
      {
        "name": "DB Hammer Curl → Arnold Press",
        "sets": 3,
        "reps": "10",
        "block": "COS SENCER",
        "group": "Full body · 3 rounds",
        "rest": 0,
        "format": "circuit",
        "cue": "Curl amb presa neutra → gira a rack → Arnold press → baixa controlat.",
        "equipment": "2 DB",
        "setup": "Prepara 2 DB i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Curl amb presa neutra",
          "gira a rack",
          "Arnold press",
          "baixa controlat."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D1.9",
        "roundRest": 60
      },
      {
        "name": "Heavy Farmer Carry",
        "sets": 3,
        "reps": "40–50 m",
        "block": "COS SENCER",
        "group": "Full body · 3 rounds",
        "rest": 60,
        "format": "circuit",
        "cue": "Aixeca dos pesos → camina alt amb passos curts → deixa’ls controladament.",
        "equipment": "2 DB / kettlebells",
        "setup": "Prepara 2 DB / kettlebells i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Aixeca dos pesos",
          "camina alt amb passos curts",
          "deixa’ls controladament."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D1.10",
        "roundRest": 60
      },
      {
        "name": "Single-arm DB Snatch → Overhead Reverse Lunge",
        "sets": 3,
        "reps": "10 / costat",
        "block": "COS SENCER",
        "group": "Variant opcional · substitueix Landmine Squat → Rotational Press",
        "rest": 0,
        "format": "circuit",
        "cue": "Variant en lloc del Landmine Squat → Rotational Press; no afegir tots dos al mateix circuit.",
        "equipment": "1 DB",
        "setup": "Prepara 1 DB i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "DB des de terra amb impuls de maluc",
          "fixa overhead",
          "pas enrere en lunge",
          "torna dret amb braç estable."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "optional": true,
        "code": "D1.11",
        "roundRest": 60
      }
    ],
    "version": 6,
    "subtitle": "V6 · 30 min cames/plyo · 30 min cardio · 30 min full body"
  },
  {
    "id": "day2",
    "num": "02",
    "title": "THE COMPLEX",
    "tone": "coral",
    "exercises": [
      {
        "name": "Skater Hop → Vertical Jump → Stick",
        "sets": 3,
        "reps": "6 / costat",
        "block": "GENOLL + CAMA",
        "group": "Plyo quality",
        "rest": 60,
        "format": "plyometric quality",
        "cue": "Salta lateral a l’altra cama → immediatament salta vertical sobre aquella cama → aterra i aguanta → alterna costat.",
        "equipment": "Terra lliure",
        "setup": "Prepara Terra lliure i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Salta lateral a l’altra cama",
          "immediatament salta vertical sobre aquella cama",
          "aterra i aguanta",
          "alterna costat."
        ],
        "tempo": "Explosiu; reset curt i aterratge controlat. Qualitat abans de fatiga.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Contacte reactiu i recepció estable.",
        "progression": "Augmenta distància/alçada només mantenint la mateixa qualitat.",
        "code": "D2.1",
        "roundRest": 60
      },
      {
        "name": "Single-Leg RDL → Reverse Lunge → Knee Drive",
        "sets": 3,
        "reps": "10 / cama",
        "block": "GENOLL + CAMA",
        "group": "Leg circuit",
        "rest": 0,
        "format": "circuit",
        "cue": "Peu estable i maluc enrere en RDL → torna dret → mateixa cama mòbil fa pas enrere → impulsa genoll amunt.",
        "equipment": "DB",
        "setup": "Prepara DB i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Peu estable i maluc enrere en RDL",
          "torna dret",
          "mateixa cama mòbil fa pas enrere",
          "impulsa genoll amunt."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D2.2",
        "roundRest": 60
      },
      {
        "name": "Lateral Lunge carregat",
        "sets": 3,
        "reps": "10 / costat",
        "block": "GENOLL + CAMA",
        "group": "Leg circuit",
        "rest": 0,
        "format": "circuit",
        "cue": "Pas lateral → maluc enrere sobre cama flexionada → empeny terra i torna al centre.",
        "equipment": "DB",
        "setup": "Prepara DB i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Pas lateral",
          "maluc enrere sobre cama flexionada",
          "empeny terra i torna al centre."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D2.3",
        "roundRest": 60
      },
      {
        "name": "Nordic Hamstring",
        "sets": 3,
        "reps": "6–8",
        "block": "GENOLL + CAMA",
        "group": "Leg circuit",
        "rest": 60,
        "format": "circuit",
        "cue": "Fixació segura de turmells → cos recte des dels genolls → frena baixada → ajuda amb mans o banda per tornar.",
        "equipment": "Suport fix de turmells + coixí",
        "setup": "Prepara Suport fix de turmells + coixí i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Fixació segura de turmells",
          "cos recte des dels genolls",
          "frena baixada",
          "ajuda amb mans o banda per tornar."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D2.4",
        "roundRest": 60
      },
      {
        "name": "Rower V6 Intervals",
        "sets": 18,
        "reps": "30 min",
        "block": "MOTOR",
        "group": "Cardio",
        "rest": 0,
        "format": "straight",
        "cue": "Ajusta seient/resistència abans → entrada progressiva → alterna intensitats sense baixar de la màquina → final prescrit.",
        "equipment": "Rower",
        "setup": "Prepara Rower i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Ajusta seient/resistència abans",
          "entrada progressiva",
          "alterna intensitats sense baixar de la màquina",
          "final prescrit."
        ],
        "tempo": "Hard potent però repetible; chill/controlat continua actiu.",
        "errors": "No introdueixis descans extra ni comptis la distància acumulada com si fos de cada interval.",
        "feel": "Hard exigent; chill sostenible. Registra la diferència de distància del marcador entre inici i final de cada interval.",
        "progression": "Compara intervals de la mateixa durada i màquina. Augmenta rendiment mantenint regularitat.",
        "machine": "Rower",
        "intervals": [
          {
            "intervalType": "Warm-up",
            "durationSec": 300
          },
          {
            "intervalType": "Chill",
            "durationSec": 120,
            "round": 1
          },
          {
            "intervalType": "Hard",
            "durationSec": 60,
            "round": 1
          },
          {
            "intervalType": "Chill",
            "durationSec": 120,
            "round": 2
          },
          {
            "intervalType": "Hard",
            "durationSec": 60,
            "round": 2
          },
          {
            "intervalType": "Chill",
            "durationSec": 120,
            "round": 3
          },
          {
            "intervalType": "Hard",
            "durationSec": 60,
            "round": 3
          },
          {
            "intervalType": "Chill",
            "durationSec": 120,
            "round": 4
          },
          {
            "intervalType": "Hard",
            "durationSec": 60,
            "round": 4
          },
          {
            "intervalType": "Chill",
            "durationSec": 120,
            "round": 5
          },
          {
            "intervalType": "Hard",
            "durationSec": 60,
            "round": 5
          },
          {
            "intervalType": "Chill",
            "durationSec": 120,
            "round": 6
          },
          {
            "intervalType": "Hard",
            "durationSec": 60,
            "round": 6
          },
          {
            "intervalType": "Chill",
            "durationSec": 120,
            "round": 7
          },
          {
            "intervalType": "Hard",
            "durationSec": 60,
            "round": 7
          },
          {
            "intervalType": "Chill",
            "durationSec": 120,
            "round": 8
          },
          {
            "intervalType": "Hard",
            "durationSec": 60,
            "round": 8
          },
          {
            "intervalType": "Final",
            "durationSec": 60
          }
        ],
        "code": "D2.5",
        "roundRest": 60
      },
      {
        "name": "Deadlift → Hang Clean → Front Squat → Push Press",
        "sets": 3,
        "reps": "8",
        "block": "COS SENCER",
        "group": "Full body · 3 rounds",
        "rest": 0,
        "format": "circuit",
        "cue": "Deadlift → hang clean a rack → front squat → push press; seqüència completa = 1 rep.",
        "equipment": "Barra o 2 DB",
        "setup": "Prepara Barra o 2 DB i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Deadlift",
          "hang clean a rack",
          "front squat",
          "push press; seqüència completa = 1 rep."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Comença 3×8; càrrega limitada pel clean/press, no pel deadlift.",
        "code": "D2.6",
        "roundRest": 90
      },
      {
        "name": "Heavy Cable/Sled Rope Pull",
        "sets": 3,
        "reps": "10–15 tirades",
        "block": "COS SENCER",
        "group": "Full body · 3 rounds",
        "rest": 0,
        "format": "circuit",
        "cue": "Tronc estable → estira corda mà sobre mà → retorna controlant tensió.",
        "equipment": "Cable amb corda o sled + corda",
        "setup": "Prepara Cable amb corda o sled + corda i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Tronc estable",
          "estira corda mà sobre mà",
          "retorna controlant tensió."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D2.7",
        "roundRest": 90
      },
      {
        "name": "Weighted Dips",
        "sets": 3,
        "reps": "10",
        "block": "COS SENCER",
        "group": "Full body · 3 rounds",
        "rest": 0,
        "format": "circuit",
        "cue": "Suport en paral·leles → baixa dins rang controlat → estén braços sense balanceig.",
        "equipment": "Paral·leles + llast",
        "setup": "Prepara Paral·leles + llast i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Suport en paral·leles",
          "baixa dins rang controlat",
          "estén braços sense balanceig."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D2.8",
        "roundRest": 90
      },
      {
        "name": "Heavy Front-Rack Carry",
        "sets": 3,
        "reps": "30–40 m",
        "block": "COS SENCER",
        "group": "Full body · 3 rounds",
        "rest": 90,
        "format": "circuit",
        "cue": "Clean a rack → colzes alts i abdomen actiu → camina amb passos curts.",
        "equipment": "2 DB / kettlebells",
        "setup": "Prepara 2 DB / kettlebells i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Clean a rack",
          "colzes alts i abdomen actiu",
          "camina amb passos curts."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D2.9",
        "roundRest": 90
      }
    ],
    "version": 6,
    "subtitle": "V6 · 30 min cames/plyo · 30 min cardio · 30 min full body"
  },
  {
    "id": "day3",
    "num": "03",
    "title": "SPRING / REACTION",
    "tone": "yellow",
    "exercises": [
      {
        "name": "Pogos reactius",
        "sets": 3,
        "reps": "20",
        "block": "GENOLL + CAMA",
        "group": "Plyo quality",
        "rest": 60,
        "format": "plyometric quality",
        "cue": "Turmells actius → petits salts seguits → contacte curt, genolls suaus.",
        "equipment": "Terra",
        "setup": "Prepara Terra i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Turmells actius",
          "petits salts seguits",
          "contacte curt, genolls suaus."
        ],
        "tempo": "Explosiu; reset curt i aterratge controlat. Qualitat abans de fatiga.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Contacte reactiu i recepció estable.",
        "progression": "Augmenta distància/alçada només mantenint la mateixa qualitat.",
        "code": "D3.1",
        "roundRest": 60
      },
      {
        "name": "Depth Drop → Vertical Jump",
        "sets": 3,
        "reps": "5",
        "block": "GENOLL + CAMA",
        "group": "Plyo quality",
        "rest": 60,
        "format": "plyometric quality",
        "cue": "Deixa’t caure sense saltar del suport → contacte curt amb dos peus → salt vertical immediat → recepció estable.",
        "equipment": "Caixa estable",
        "setup": "Prepara Caixa estable i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Deixa’t caure sense saltar del suport",
          "contacte curt amb dos peus",
          "salt vertical immediat",
          "recepció estable."
        ],
        "tempo": "Explosiu; reset curt i aterratge controlat. Qualitat abans de fatiga.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Contacte reactiu i recepció estable.",
        "progression": "Augmenta distància/alçada només mantenint la mateixa qualitat.",
        "track": [
          [
            "dropHeightCm",
            "Drop height (cm)",
            "cm"
          ],
          [
            "heightCm",
            "Jump height optional",
            "cm"
          ]
        ],
        "code": "D3.2",
        "roundRest": 60
      },
      {
        "name": "Broad Jump → immediate second Broad Jump",
        "sets": 3,
        "reps": "4+4",
        "block": "GENOLL + CAMA",
        "group": "Plyo quality",
        "rest": 60,
        "format": "plyometric quality",
        "cue": "Primer salt endavant → aterra i impulsa immediatament segon salt → stick final; 4 parelles.",
        "equipment": "Terra + cinta mètrica",
        "setup": "Prepara Terra + cinta mètrica i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Primer salt endavant",
          "aterra i impulsa immediatament segon salt",
          "stick final; 4 parelles."
        ],
        "tempo": "Explosiu; reset curt i aterratge controlat. Qualitat abans de fatiga.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Contacte reactiu i recepció estable.",
        "progression": "Augmenta distància/alçada només mantenint la mateixa qualitat.",
        "track": [
          [
            "jump1Cm",
            "Jump 1 distance",
            "cm"
          ],
          [
            "jump2Cm",
            "Jump 2 distance",
            "cm"
          ]
        ],
        "code": "D3.3",
        "roundRest": 60
      },
      {
        "name": "Lateral Bound → rebound opposite side",
        "sets": 3,
        "reps": "5 / costat",
        "block": "GENOLL + CAMA",
        "group": "Plyo quality",
        "rest": 60,
        "format": "plyometric quality",
        "cue": "Salta lateral a una cama → rebota immediatament al costat contrari → mantén pelvis alineada.",
        "equipment": "Terra",
        "setup": "Prepara Terra i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Salta lateral a una cama",
          "rebota immediatament al costat contrari",
          "mantén pelvis alineada."
        ],
        "tempo": "Explosiu; reset curt i aterratge controlat. Qualitat abans de fatiga.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Contacte reactiu i recepció estable.",
        "progression": "Augmenta distància/alçada només mantenint la mateixa qualitat.",
        "code": "D3.4",
        "roundRest": 60
      },
      {
        "name": "Single-Leg Hop → Stick",
        "sets": 3,
        "reps": "5 / cama",
        "block": "GENOLL + CAMA",
        "group": "Plyo quality",
        "rest": 60,
        "format": "plyometric quality",
        "cue": "Salta endavant amb una cama → aterra sobre la mateixa → aguanta 2 s abans de repetir.",
        "equipment": "Terra",
        "setup": "Prepara Terra i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Salta endavant amb una cama",
          "aterra sobre la mateixa",
          "aguanta 2 s abans de repetir."
        ],
        "tempo": "Explosiu; reset curt i aterratge controlat. Qualitat abans de fatiga.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Contacte reactiu i recepció estable.",
        "progression": "Augmenta distància/alçada només mantenint la mateixa qualitat.",
        "code": "D3.5",
        "roundRest": 60
      },
      {
        "name": "Olympus Reaction Grid",
        "sets": 3,
        "reps": "10 cues",
        "block": "GENOLL + CAMA",
        "group": "Reaction quality",
        "rest": 60,
        "format": "plyometric quality",
        "cue": "1.0 s per arribar + fins a 2.0 s per tornar. Registre manual: cap sensor mesura l’arribada. On time compta només arribada a la direcció correcta.",
        "equipment": "Mòbil + 4 marques",
        "setup": "Prepara Mòbil + 4 marques i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Centre marcat",
          "respon Left/Right/Front/Back",
          "arriba al target",
          "torna al centre abans del següent cue."
        ],
        "tempo": "Explosiu; reset curt i aterratge controlat. Qualitat abans de fatiga.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Contacte reactiu i recepció estable.",
        "progression": "Augmenta distància/alçada només mantenint la mateixa qualitat.",
        "reaction": true,
        "code": "D3.6",
        "roundRest": 60
      },
      {
        "name": "Treadmill V6 Intervals",
        "sets": 11,
        "reps": "30 min",
        "block": "MOTOR",
        "group": "Cardio",
        "rest": 0,
        "format": "straight",
        "cue": "5 min build → alterna hard / float jog sense parar la cinta; inclou el canvi de velocitat dins de l’interval.",
        "equipment": "Treadmill",
        "setup": "Prepara Treadmill i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "5 min build",
          "alterna hard / float jog sense parar la cinta; inclou el canvi de velocitat dins de l’interval."
        ],
        "tempo": "Hard potent però repetible; chill/controlat continua actiu.",
        "errors": "No introdueixis descans extra ni comptis la distància acumulada com si fos de cada interval.",
        "feel": "Hard exigent; chill sostenible. Registra la diferència de distància del marcador entre inici i final de cada interval.",
        "progression": "Compara intervals de la mateixa durada i màquina. Augmenta rendiment mantenint regularitat.",
        "machine": "Treadmill",
        "intervals": [
          {
            "intervalType": "Warm-up",
            "durationSec": 300
          },
          {
            "intervalType": "Hard",
            "durationSec": 180,
            "round": 1
          },
          {
            "intervalType": "Chill",
            "durationSec": 120,
            "round": 1
          },
          {
            "intervalType": "Hard",
            "durationSec": 180,
            "round": 2
          },
          {
            "intervalType": "Chill",
            "durationSec": 120,
            "round": 2
          },
          {
            "intervalType": "Hard",
            "durationSec": 180,
            "round": 3
          },
          {
            "intervalType": "Chill",
            "durationSec": 120,
            "round": 3
          },
          {
            "intervalType": "Hard",
            "durationSec": 180,
            "round": 4
          },
          {
            "intervalType": "Chill",
            "durationSec": 120,
            "round": 4
          },
          {
            "intervalType": "Hard",
            "durationSec": 180,
            "round": 5
          },
          {
            "intervalType": "Chill",
            "durationSec": 120,
            "round": 5
          }
        ],
        "code": "D3.7",
        "roundRest": 60
      },
      {
        "name": "Landmine Clean → Rotational Press",
        "sets": 3,
        "reps": "10 / costat",
        "block": "COS SENCER",
        "group": "Full body · 3 rounds",
        "rest": 0,
        "format": "circuit",
        "cue": "Clean de landmine a espatlla → impulsa amb peus/maluc → press diagonal amb rotació controlada.",
        "equipment": "Landmine",
        "setup": "Prepara Landmine i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Clean de landmine a espatlla",
          "impulsa amb peus/maluc",
          "press diagonal amb rotació controlada."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D3.8",
        "roundRest": 60
      },
      {
        "name": "DB Renegade Row → Push-Up",
        "sets": 3,
        "reps": "10 complexes",
        "block": "COS SENCER",
        "group": "Full body · 3 rounds",
        "rest": 0,
        "format": "circuit",
        "cue": "Planxa sobre DB estables → rem esquerra i dreta → push-up; tot = 1 complex.",
        "equipment": "2 DB hexagonals",
        "setup": "Prepara 2 DB hexagonals i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Planxa sobre DB estables",
          "rem esquerra i dreta",
          "push-up; tot = 1 complex."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D3.9",
        "roundRest": 60
      },
      {
        "name": "DB Hammer Curl → Push Press",
        "sets": 3,
        "reps": "10",
        "block": "COS SENCER",
        "group": "Full body · 3 rounds",
        "rest": 0,
        "format": "circuit",
        "cue": "Hammer curl a rack → dip curt → impulsa DB overhead → baixa a rack i reinicia.",
        "equipment": "2 DB",
        "setup": "Prepara 2 DB i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Hammer curl a rack",
          "dip curt",
          "impulsa DB overhead",
          "baixa a rack i reinicia."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D3.10",
        "roundRest": 60
      },
      {
        "name": "Plate Ground-to-Overhead → Overhead Hold",
        "sets": 3,
        "reps": "10; última hold 20–30 s",
        "block": "COS SENCER",
        "group": "Full body · 3 rounds",
        "rest": 0,
        "format": "circuit",
        "cue": "Disc des de terra → extensió de maluc → porta overhead → a la última rep mantén 20–30 s.",
        "equipment": "Disc",
        "setup": "Prepara Disc i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Disc des de terra",
          "extensió de maluc",
          "porta overhead",
          "a la última rep mantén 20–30 s."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "track": [
          [
            "weight",
            "Load",
            "kg"
          ],
          [
            "seconds",
            "Final hold",
            "s"
          ]
        ],
        "code": "D3.11",
        "roundRest": 60
      },
      {
        "name": "Suitcase Carry pesat",
        "sets": 3,
        "reps": "30–40 m / costat",
        "block": "COS SENCER",
        "group": "Full body · 3 rounds",
        "rest": 60,
        "format": "circuit",
        "cue": "Pes a una mà → camina sense inclinar tronc → canvia de mà i repeteix.",
        "equipment": "1 DB / kettlebell",
        "setup": "Prepara 1 DB / kettlebell i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Pes a una mà",
          "camina sense inclinar tronc",
          "canvia de mà i repeteix."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D3.12",
        "roundRest": 60
      }
    ],
    "version": 6,
    "subtitle": "V6 · 30 min cames/plyo · 30 min cardio · 30 min full body"
  },
  {
    "id": "day4",
    "num": "04",
    "title": "BRAKE + ATHLETE",
    "tone": "pink",
    "exercises": [
      {
        "name": "Drop Landing → Lateral Bound",
        "sets": 3,
        "reps": "5 / costat",
        "block": "GENOLL + CAMA",
        "group": "Brake quality",
        "rest": 60,
        "format": "plyometric quality",
        "cue": "Deixa’t caure d’un suport baix → absorbeix recepció → impulsa salt lateral → clava recepció.",
        "equipment": "Caixa + espai lateral",
        "setup": "Prepara Caixa + espai lateral i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Deixa’t caure d’un suport baix",
          "absorbeix recepció",
          "impulsa salt lateral",
          "clava recepció."
        ],
        "tempo": "Explosiu; reset curt i aterratge controlat. Qualitat abans de fatiga.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Contacte reactiu i recepció estable.",
        "progression": "Augmenta distància/alçada només mantenint la mateixa qualitat.",
        "code": "D4.1",
        "roundRest": 60
      },
      {
        "name": "Acceleration → Hard Brake",
        "sets": 4,
        "reps": "3",
        "block": "GENOLL + CAMA",
        "group": "Brake quality",
        "rest": 60,
        "format": "plyometric quality",
        "cue": "Accelera 5–7 m → baixa centre de gravetat → frena en 2–3 passos → reset.",
        "equipment": "Passadís lliure 5–7 m",
        "setup": "Prepara Passadís lliure 5–7 m i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Accelera 5–7 m",
          "baixa centre de gravetat",
          "frena en 2–3 passos",
          "reset."
        ],
        "tempo": "Explosiu; reset curt i aterratge controlat. Qualitat abans de fatiga.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Contacte reactiu i recepció estable.",
        "progression": "Augmenta distància/alçada només mantenint la mateixa qualitat.",
        "code": "D4.2",
        "roundRest": 60
      },
      {
        "name": "Lateral Shuffle → Brake → Re-acceleration",
        "sets": 3,
        "reps": "3 / costat",
        "block": "GENOLL + CAMA",
        "group": "Brake quality",
        "rest": 60,
        "format": "plyometric quality",
        "cue": "Shuffle lateral → frena amb peu exterior → reaccelera al sentit contrari → reset.",
        "equipment": "Espai lateral lliure",
        "setup": "Prepara Espai lateral lliure i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Shuffle lateral",
          "frena amb peu exterior",
          "reaccelera al sentit contrari",
          "reset."
        ],
        "tempo": "Explosiu; reset curt i aterratge controlat. Qualitat abans de fatiga.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Contacte reactiu i recepció estable.",
        "progression": "Augmenta distància/alçada només mantenint la mateixa qualitat.",
        "code": "D4.3",
        "roundRest": 60
      },
      {
        "name": "Heavy Step-Up → Knee Drive",
        "sets": 3,
        "reps": "10 / cama",
        "block": "GENOLL + CAMA",
        "group": "Leg circuit",
        "rest": 0,
        "format": "circuit",
        "cue": "Peu complet sobre caixa → puja amb cama de suport → genoll contrari amunt → baixa controlat.",
        "equipment": "Caixa + DB",
        "setup": "Prepara Caixa + DB i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Peu complet sobre caixa",
          "puja amb cama de suport",
          "genoll contrari amunt",
          "baixa controlat."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D4.4",
        "roundRest": 60
      },
      {
        "name": "Reverse Sled Drag",
        "sets": 3,
        "reps": "30 m",
        "block": "GENOLL + CAMA",
        "group": "Leg circuit",
        "rest": 0,
        "format": "circuit",
        "cue": "Agafa corretges → camina enrere amb tronc alt → mantén tensió contínua.",
        "equipment": "Sled + corretges",
        "setup": "Prepara Sled + corretges i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Agafa corretges",
          "camina enrere amb tronc alt",
          "mantén tensió contínua."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D4.5",
        "roundRest": 60
      },
      {
        "name": "Heavy Sled Push",
        "sets": 3,
        "reps": "30 m",
        "block": "GENOLL + CAMA",
        "group": "Leg circuit",
        "rest": 60,
        "format": "circuit",
        "cue": "Mans al sled → angle estable de tronc → passos curts i potents.",
        "equipment": "Sled",
        "setup": "Prepara Sled i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Mans al sled",
          "angle estable de tronc",
          "passos curts i potents."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D4.6",
        "roundRest": 60
      },
      {
        "name": "AirBike V6 Intervals · 2 min molt fort / 2 min moderat · final 5 min progressiu fort",
        "sets": 12,
        "reps": "30 min",
        "block": "MOTOR",
        "group": "Cardio",
        "rest": 0,
        "format": "straight",
        "cue": "Ajusta seient/resistència abans → entrada progressiva → alterna intensitats sense baixar de la màquina → final prescrit.",
        "equipment": "AirBike",
        "setup": "Prepara AirBike i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Ajusta seient/resistència abans",
          "entrada progressiva",
          "alterna intensitats sense baixar de la màquina",
          "final prescrit."
        ],
        "tempo": "Hard potent però repetible; chill/controlat continua actiu.",
        "errors": "No introdueixis descans extra ni comptis la distància acumulada com si fos de cada interval.",
        "feel": "Hard exigent; chill sostenible. Registra la diferència de distància del marcador entre inici i final de cada interval.",
        "progression": "Compara intervals de la mateixa durada i màquina. Augmenta rendiment mantenint regularitat.",
        "machine": "AirBike",
        "intervals": [
          {
            "intervalType": "Warm-up",
            "durationSec": 300
          },
          {
            "intervalType": "Hard",
            "durationSec": 120,
            "round": 1
          },
          {
            "intervalType": "Chill",
            "durationSec": 120,
            "round": 1
          },
          {
            "intervalType": "Hard",
            "durationSec": 120,
            "round": 2
          },
          {
            "intervalType": "Chill",
            "durationSec": 120,
            "round": 2
          },
          {
            "intervalType": "Hard",
            "durationSec": 120,
            "round": 3
          },
          {
            "intervalType": "Chill",
            "durationSec": 120,
            "round": 3
          },
          {
            "intervalType": "Hard",
            "durationSec": 120,
            "round": 4
          },
          {
            "intervalType": "Chill",
            "durationSec": 120,
            "round": 4
          },
          {
            "intervalType": "Hard",
            "durationSec": 120,
            "round": 5
          },
          {
            "intervalType": "Chill",
            "durationSec": 120,
            "round": 5
          },
          {
            "intervalType": "Final",
            "durationSec": 300
          }
        ],
        "code": "D4.7",
        "roundRest": 60
      },
      {
        "name": "Trap Bar Deadlift → Farmer Carry",
        "sets": 3,
        "reps": "8 deadlifts + 30–40 m",
        "block": "COS SENCER",
        "group": "Full body · 3 rounds",
        "rest": 0,
        "format": "circuit",
        "cue": "8 deadlifts controlats → mantén trap bar agafada → carry 30–40 m.",
        "equipment": "Trap bar + espai lliure",
        "setup": "Prepara Trap bar + espai lliure i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "8 deadlifts controlats",
          "mantén trap bar agafada",
          "carry 30–40 m."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "track": [
          [
            "weight",
            "Load",
            "kg"
          ],
          [
            "distanceM",
            "Carry",
            "m"
          ]
        ],
        "code": "D4.8",
        "roundRest": 60
      },
      {
        "name": "Single DB Clean → Reverse Lunge → Push Press",
        "sets": 3,
        "reps": "10 / costat",
        "block": "COS SENCER",
        "group": "Full body · 3 rounds",
        "rest": 0,
        "format": "circuit",
        "cue": "Clean a rack → reverse lunge amb DB estable → torna dret → push press; tot = 1 rep.",
        "equipment": "1 DB",
        "setup": "Prepara 1 DB i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Clean a rack",
          "reverse lunge amb DB estable",
          "torna dret",
          "push press; tot = 1 rep."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D4.9",
        "roundRest": 60
      },
      {
        "name": "Landmine Thruster → Rotation",
        "sets": 3,
        "reps": "10 / costat",
        "block": "COS SENCER",
        "group": "Full body · 3 rounds",
        "rest": 0,
        "format": "circuit",
        "cue": "Squat amb barra al pit → thruster → rotació controlada amb peus/maluc → retorna a rack.",
        "equipment": "Landmine",
        "setup": "Prepara Landmine i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Squat amb barra al pit",
          "thruster",
          "rotació controlada amb peus/maluc",
          "retorna a rack."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D4.10",
        "roundRest": 60
      },
      {
        "name": "Cable Row → Face Pull",
        "sets": 3,
        "reps": "10+10",
        "block": "COS SENCER",
        "group": "Full body · 3 rounds",
        "rest": 0,
        "format": "circuit",
        "cue": "10 rems al tronc → 10 face pulls cap al front amb colzes oberts.",
        "equipment": "Cable + corda",
        "setup": "Prepara cable i corda. Canvia altura només entre les 10 reps de row i les 10 de face pull.",
        "steps": [
          "10 rems al tronc",
          "10 face pulls cap al front amb colzes oberts."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D4.11",
        "roundRest": 60
      },
      {
        "name": "EZ-Bar Curl → Overhead Press",
        "sets": 3,
        "reps": "10",
        "block": "COS SENCER",
        "group": "Full body · 3 rounds",
        "rest": 60,
        "format": "circuit",
        "cue": "Curl fins a rack → press overhead amb abdomen actiu → baixa a rack → estén braços.",
        "equipment": "Barra EZ",
        "setup": "Prepara Barra EZ i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Curl fins a rack",
          "press overhead amb abdomen actiu",
          "baixa a rack",
          "estén braços."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "code": "D4.12",
        "roundRest": 60
      },
      {
        "name": "Heavy Sled Push/Drag continuous",
        "sets": 3,
        "reps": "temps restant fins 30 min",
        "block": "COS SENCER",
        "group": "Finisher opcional · només si sobra temps",
        "rest": 0,
        "format": "circuit",
        "cue": "Push 30 m → canvia a drag → continua amb tensió i ritme repetible.",
        "equipment": "Sled",
        "setup": "Prepara Sled i deixa lliure el recorregut abans de començar la ronda.",
        "steps": [
          "Push 30 m",
          "canvia a drag",
          "continua amb tensió i ritme repetible."
        ],
        "tempo": "Baixada controlada; pujada potent. Transició directa al següent exercici.",
        "errors": "Evita perdre alineació de genoll/peu, arquejar la lumbar o accelerar amb una càrrega que no controles.",
        "feel": "Tensió muscular, tronc estable i respiració contínua.",
        "progression": "Completa totes les rondes amb tècnica estable abans de pujar la càrrega mínima disponible.",
        "optional": true,
        "code": "D4.13",
        "roundRest": 60
      }
    ],
    "version": 6,
    "subtitle": "V6 · 30 min cames/plyo · 30 min cardio · 30 min full body"
  }
];

/* Proposta de mesocicle: es valida segons evolució i indicacions clíniques. */
const MESO_DEC = (() => {
  const ex=(name,sets,reps,block,cue,group,rest=60)=>({name,sets,reps,block,cue,group,format:group==='Potència'?'plyometric quality':'circuit',roundRest:rest,rest:0,code:'',equipment:'Veure indicacions',setup:'Prepara el material i deixa espai.',steps:[cue],tempo:'Controlat; moviment ràpid només quan estigui indicat.',errors:'Evita perdre el control o forçar un rang incòmode.',feel:'Moviment controlat i càrrega tolerable.',progression:'Ajusta segons la tècnica, la confiança i la resposta del genoll.'});
  const prep=[ex('Crocodile breathing',1,'5 respiracions','PREPARACIÓ','Respira lent i amplia el tronc en totes direccions.','Respiració'),ex('90/90 hip mobility',1,'6 / costat','PREPARACIÓ','Canvia de costat de forma controlada, sense forçar.','Mobilitat'),ex('Ankle mobility knee to wall',1,'8 / costat','PREPARACIÓ','Porta el genoll endavant mantenint el taló a terra.','Mobilitat')];
  const foot=[ex('Foot tripod and toe control',2,'8 / peu','PEU I CONTROL','Recolza taló, base del dit gros i dit petit; mou els dits sense crispació.','Peu'),ex('Single-leg calf raise',3,'8–12 / cama','PEU I CONTROL','Puja controlat i baixa lent, amb suport per equilibrar-te.','Peu'),ex('Single-leg balance reach',2,'5 / direcció / cama','PEU I CONTROL','Aguanta el peu estable i arriba suaument endavant i als costats.','Peu')];
  const cardio=ex('Bike steady',1,'8–12 min suau–moderat','CARDIO','Ritme còmode que permeti parlar; registra temps i distància.','Cardio');
  const body=(name,reps,cue,group='Força',sets=3)=>ex(name,sets,reps,'FORÇA I COS SENCER',cue,group,60);
  const days=[
    {id:'day1',num:'DL',title:'CAMA + FORÇA + SALTS',subtitle:'65–80 min · respiració, força, recepcions i tren superior',exercises:[...prep,ex('Box jump → stick',3,'3','POTÈNCIA','Salta a una caixa baixa i aterra estable; reinicia cada repetició.','Potència',90),body('Goblet squat', '8–10','Baixa controlat i puja amb bona tècnica.','Circuit A'),body('Cable row','10','Rem estable, controla la tornada.','Circuit A'),body('Bulgarian split squat','8 / cama','Baixa controlat, tria càrrega que mantingui el control.','Circuit B'),body('Hamstring curl fitball','10','Eleva els malucs i flexiona els genolls sense perdre posició.','Circuit B'),body('Dead bug','8 / costat','Mou braç i cama oposats, respirant amb control.','Circuit B'),body('DB bench press','10','Press amb control i rang còmode.','Circuit C'),body('Single-leg calf raise','10 / cama','Recorregut complet i baixada controlada.','Circuit C'),cardio]},
    {id:'day2',num:'DT',title:'PEU + TREN SUPERIOR + MOTOR',subtitle:'40–55 min · peu, tracció i cardio',exercises:[...foot,body('Lat pulldown','10','Porta els colzes cap avall sense balanceig.','Circuit A'),body('Half-kneeling DB shoulder press','8 / costat','Press unilateral amb tronc estable.','Circuit A'),body('Pallof press','10 / costat','Empeny la polea endavant sense girar el tronc.','Circuit B'),body('DB hammer curl','10','Colzes a prop del cos i moviment controlat.','Circuit B'),{...cardio,reps:'12–18 min suau–moderat'}]},
    {id:'day3',num:'DC',title:'MALUC + UNILATERAL + CONTROL',subtitle:'65–80 min · frontissa, cama i tren superior',exercises:[...prep,ex('Lateral step and stick',3,'4 / costat','POTÈNCIA','Fes un pas lateral ampli i estabilitza la recepció; velocitat controlada.','Potència',90),body('Single-leg RDL supported','8 / cama','Amb un suport, porta el maluc enrere i mantén l’esquena neutra.','Circuit A'),body('DB shoulder press','10','Press sense compensar amb l’esquena.','Circuit A'),body('Step-up → knee drive','8 / cama','Puja amb control i aguanta breument a dalt.','Circuit B'),body('Side plank + row','8 / costat','Mantén la pelvis estable mentre remes amb banda.','Circuit B'),body('Leg extension unilateral','10 / cama','Rang còmode, baixada de 2 segons.','Circuit C'),body('Seated cable row','10','Tira cap al tronc i torna controlat.','Circuit C'),body('Seated soleus raise','10–12','Puja amb genoll flexionat i baixa lent.','Circuit C'),cardio]},
    {id:'day4',num:'DJ',title:'PEU + EMPENTA + MOTOR',subtitle:'40–55 min · peu, empenta i cardio',exercises:[...foot,body('Incline push-up','10','Cos alineat; controla la baixada.','Circuit A'),body('Cable face pull','10–12','Rem cap a la cara sense elevar espatlles.','Circuit A'),body('Farmer carry','30 m','Camina alt, amb passos controlats.','Circuit B'),body('Side plank','20 s / costat','Mantén la pelvis alineada i respira.','Circuit B'),{...cardio,reps:'10–15 min suau–moderat'}]},
    {id:'day1',num:'DV',title:'BÀSQUET + PREPARACIÓ',subtitle:'Preparació breu · partit ~90 min; sense sessió llarga extra',exercises:[...prep,ex('Single-leg calf raise',2,'8 / cama','PREPARACIÓ','Pu ja i baixa de forma controlada, amb suport si cal.','Activació'),ex('Lateral step and stick',2,'3 / costat','PREPARACIÓ','Pas lateral i recepció estable sense buscar màxima velocitat.','Activació'),ex('Bàsquet',1,'partit / 90 min aprox.','ESPORT','Registra el temps i l’esforç global; ajusta segons com et trobis.','Esport')]}
  ];
  return {name:'BASE ATLÈTICA · DESEMBRE',days};
})();

/* Mes 3: exercicis i rondes transcrits de les tres captures de sessions (7, 9 i 11 de desembre).
   Repeticions, temps, descansos i guies són orientatius, no dades de les captures. */
const MONTH3 = (() => {
  const rows = [
  [
    "day1",
    "DL",
    "MES 3 · FORÇA VERTICAL",
    [
      [
        "A",
        "MOBILITY",
        2,
        [
          [
            "Banded Ankle Mobility",
            "8 / costat",
            "Banda",
            "Genoll endavant amb taló recolzat.",
            "mob"
          ],
          [
            "Hip internal rotation top 3",
            "6 / costat",
            "Terra",
            "Rotació interna del maluc controlada; no forcis el rang.",
            "mob"
          ],
          [
            "shoulder mobility wall",
            "8",
            "Paret",
            "Mou les espatlles sense arquejar la lumbar.",
            "mob"
          ]
        ]
      ],
      [
        "B",
        "ACTIVATION",
        2,
        [
          [
            "Squat Iso push",
            "15–20 s",
            "Segons variant",
            "Mantén una posició de squat còmoda amb tensió isomètrica; confirma la variant exacta.",
            "iso"
          ],
          [
            "Ab Wheel",
            "5–8",
            "Roda abdominal",
            "Roda endavant només fins on puguis mantenir el tronc estable.",
            "core"
          ]
        ]
      ],
      [
        "C",
        "STRENGTH 1",
        3,
        [
          [
            "Back Squat",
            "4–6",
            "Barra + rack",
            "Baixa amb control i puja amb intenció ràpida, sense arribar a la fallada.",
            "leg"
          ],
          [
            "Approach jump",
            "2–3",
            "Espai lliure",
            "Aproximació controlada, salt vertical i recepció estable; reset entre salts.",
            "jump"
          ],
          [
            "Pogo Jumps",
            "8–12 contactes",
            "Terra",
            "Salts baixos i reactius amb contactes curts; atura si perds qualitat.",
            "pogo"
          ],
          [
            "Deadbug con peso isométrico",
            "6 / costat",
            "Pes lleuger",
            "Mantén el pes estable mentre mous les cames; lumbar controlada.",
            "core"
          ]
        ]
      ],
      [
        "D",
        "STRENGTH 2",
        3,
        [
          [
            "DB drop split squat",
            "4–6 / cama",
            "DB",
            "Prioritza recepció i control en el split squat; confirma la variant amb el tècnic.",
            "leg"
          ],
          [
            "Hamstring Slide",
            "6–8",
            "Discs lliscants",
            "Mantén malucs elevats i llisca els talons lentament.",
            "leg"
          ]
        ]
      ],
      [
        "E",
        "UPPERBODY",
        3,
        [
          [
            "Close Grip Pull Up",
            "4–6",
            "Barra de dominades",
            "Tracciona amb presa estreta sense balanceig; assistència si cal.",
            "pull"
          ],
          [
            "Medicine Ball Rainbow Slam split stance",
            "4–6 / costat",
            "Pilota medicinal",
            "Trajectòria en arc amb posició dividida estable i espai segur.",
            "power"
          ],
          [
            "DB Pull Over",
            "8–10",
            "DB + banc",
            "Baixa amb control dins un rang còmode d'espatlla.",
            "pull"
          ]
        ]
      ]
    ]
  ],
  [
    "day3",
    "DC",
    "MES 3 · UNILATERAL I ESTABILITAT",
    [
      [
        "A",
        "MOBILITY",
        2,
        [
          [
            "Hamstring leg lowering stretch",
            "6 / costat",
            "Terra",
            "Baixa una cama lentament sense compensar amb la pelvis.",
            "mob"
          ],
          [
            "Single Leg Hinge with T Spine Rotation against Wall",
            "6 / costat",
            "Paret",
            "Frontissa a una cama amb suport i rotació toràcica controlada.",
            "mob"
          ],
          [
            "Glute Bridge with feet on the wall",
            "8",
            "Paret",
            "Eleva malucs amb peus a la paret i tronc estable.",
            "mob"
          ]
        ]
      ],
      [
        "B",
        "ACTIVATION",
        3,
        [
          [
            "Staggered RDL 1DB contralateral",
            "6–8 / cama",
            "DB",
            "Posició esglaonada, pesa a la mà contrària i maluc enrere.",
            "leg"
          ],
          [
            "Band Face Pull",
            "10–12",
            "Banda",
            "Porta la banda cap a la cara amb espatlles controlades.",
            "pull"
          ]
        ]
      ],
      [
        "C",
        "STRENGTH 1",
        3,
        [
          [
            "Barbell Step Ups",
            "5–6 / cama",
            "Barra + caixa estable",
            "Puja amb la cama de suport, controla la baixada; càrrega moderada.",
            "leg"
          ],
          [
            "Step Up Jump",
            "2–3 / cama",
            "Caixa baixa estable",
            "Impuls controlat i recepció estable; torna a preparar cada salt.",
            "jump"
          ],
          [
            "Iso Single Leg Calf raise Hold",
            "15–20 s / cama",
            "Suport estable",
            "Mantén el taló elevat amb control i suport si cal.",
            "iso"
          ]
        ]
      ],
      [
        "D",
        "STRENGTH 2",
        3,
        [
          [
            "KB Curtsy Lunge",
            "6 / cama",
            "KB",
            "Pas creuat curt, pelvis estable i rang còmode.",
            "leg"
          ],
          [
            "Side Plank Hip Abduction (on knee)",
            "6–8 / costat",
            "Terra",
            "Planxa lateral sobre genoll i eleva la cama superior sense girar la pelvis.",
            "core"
          ],
          [
            "Single Leg Plate Jump",
            "2–3 / cama",
            "Disc estable",
            "Practica el salt i la recepció a una cama amb control; confirma la variant exacta.",
            "jump"
          ]
        ]
      ],
      [
        "E",
        "UPPER BODY",
        3,
        [
          [
            "Single Arm DB Bench Press",
            "8 / costat",
            "DB + banc",
            "Press unilateral sense rotar el tronc.",
            "push"
          ],
          [
            "High Plank Shoulder Tap",
            "6–8 / costat",
            "Terra",
            "Toca l'espatlla contrària mantenint la pelvis estable.",
            "core"
          ],
          [
            "Single arm bench row",
            "8 / costat",
            "DB + banc",
            "Rem unilateral amb suport i retorn controlat.",
            "pull"
          ]
        ]
      ]
    ]
  ],
  [
    "day4",
    "DV",
    "MES 3 · POTÈNCIA LATERAL",
    [
      [
        "A",
        "MOBILITY",
        2,
        [
          [
            "Box Pigeon Stretch",
            "15–20 s / costat",
            "Caixa",
            "Estira el maluc en un rang còmode, sense pressionar el genoll.",
            "mobtime"
          ],
          [
            "Cossack Squat",
            "5–6 / costat",
            "Terra",
            "Desplaça el pes lateralment amb control i rang tolerable.",
            "mob"
          ],
          [
            "Cat Cow",
            "6–8",
            "Terra",
            "Mobilitza la columna lentament i respira.",
            "mob"
          ]
        ]
      ],
      [
        "B",
        "ACTIVATION",
        2,
        [
          [
            "Jump Rope",
            "20–30 s",
            "Corda",
            "Salts baixos i ritme fàcil, sense buscar fatiga.",
            "pogoTime"
          ],
          [
            "Press Pallof con desplazamiento lateral",
            "5–6 / costat",
            "Banda o politja",
            "Desplaça't lateralment mantenint el tronc sense rotació.",
            "core"
          ]
        ]
      ],
      [
        "C",
        "STRENGTH 1",
        3,
        [
          [
            "Explosive Lateral Lunge",
            "4–6 / costat",
            "Segons variant",
            "Carrega lateralment amb control i torna amb intenció ràpida.",
            "leg"
          ],
          [
            "Lateral jump with rotation to 2 legs landing.",
            "2–3 / costat",
            "Espai lliure",
            "Salta lateralment amb gir controlat i rep amb dos peus estables.",
            "jump"
          ],
          [
            "Medicine Ball Russian Twist",
            "6–8 / costat",
            "Pilota medicinal",
            "Gira el tronc amb control i sense forçar la lumbar.",
            "core"
          ]
        ]
      ],
      [
        "D",
        "STRENGTH 2",
        3,
        [
          [
            "Barbell Hip Thrust",
            "6–8",
            "Barra + banc",
            "Estén els malucs sense hiperextensió lumbar.",
            "leg"
          ],
          [
            "Weighted Sissy Squat",
            "5–6",
            "Pes + suport",
            "Només si està autoritzat i tolerat; rang curt, suport i càrrega lleugera.",
            "leg"
          ]
        ]
      ],
      [
        "E",
        "UPPER BODY",
        3,
        [
          [
            "DB Push Press",
            "5–6",
            "DB",
            "Impuls curt de cames i press controlat per sobre del cap.",
            "push"
          ],
          [
            "Alternating DB Hammer Curl",
            "8 / costat",
            "DB",
            "Alterna braços sense balanceig, presa neutra.",
            "pull"
          ],
          [
            "Clapping Push Up",
            "3–5",
            "Terra",
            "Flexió explosiva amb recepció controlada; variant inclinada si cal.",
            "power"
          ]
        ]
      ]
    ]
  ]
];
  // Stable weekday offsets keep existing Month 3 calendar records valid.
  const weekdayOffsets={DL:0,DT:1,DC:2,DJ:3,DV:4};
  const complements=[
    ["month3-tue","DT","MES 3 · CADENA POSTERIOR I TRACCIÓ",[
      ["A","MOBILITY",2,[
        ["Banded Ankle Mobility","8 / costat","Banda","Taló recolzat; avança el genoll sense forçar el rang.","mob"],
        ["Hamstring leg lowering stretch","6 / costat","Terra","Baixa la cama amb control i mantén la pelvis estable.","mob"],
        ["shoulder mobility wall","8","Paret","Mou les espatlles sense arquejar la lumbar.","mob"]
      ]],
      ["B","ACTIVATION",2,[
        ["Glute Bridge with feet on the wall","8","Paret","Eleva els malucs amb el tronc estable.","mob"],
        ["Dead bug","6 / costat","Terra","Mou amb control i mantén la zona lumbar estable.","core"]
      ]],
      ["C","STRENGTH 1",3,[
        ["Staggered RDL 1DB contralateral","6 / cama","DB","Pesa a la mà contrària i maluc enrere amb control.","leg"],
        ["Iso Single Leg Calf raise Hold","15–20 s / cama","Suport estable","Mantén el taló elevat amb suport si cal.","iso"]
      ]],
      ["D","STRENGTH 2",3,[
        ["Hamstring Slide","6–8","Discs lliscants","Llisca els talons lentament i mantén els malucs elevats.","leg"],
        ["Pallof press estàtic","6–8 / costat","Banda o politja","Pressiona endavant sense girar el tronc ni desplaçar els peus.","core"]
      ]],
      ["E","UPPER BODY",3,[
        ["Single arm bench row","8 / costat","DB + banc","Controla el retorn i mantén el tronc estable.","pull"],
        ["Single Arm DB Bench Press","8 / costat","DB + banc","Empeny sense rotar el tronc.","push"]
      ]]
    ]],
    ["month3-thu","DJ","MES 3 · TRONC I TREN SUPERIOR",[
      ["A","MOBILITY",2,[
        ["Cat Cow","6–8","Terra","Mobilitza la columna lentament i respira.","mob"],
        ["Banded Ankle Mobility","8 / costat","Banda","Taló recolzat; avança el genoll sense forçar el rang.","mob"],
        ["Hip internal rotation top 3","6 / costat","Terra","Fes la rotació de maluc amb control i en un rang còmode.","mob"]
      ]],
      ["B","ACTIVATION",2,[
        ["Band Face Pull","10–12","Banda","Porta la banda cap a la cara sense elevar les espatlles.","pull"],
        ["High Plank Shoulder Tap","6 / costat","Terra","Toca l’espatlla contrària sense balancejar la pelvis.","core"]
      ]],
      ["C","STRENGTH 1",3,[
        ["Close Grip Pull Up","4–6","Barra de dominades","Sense balanceig. Fes servir assistència si et cal.","pull"],
        ["Press de pit amb manuelles","8","DB + banc","Empeny amb control i deixa 2–3 repeticions en reserva.","push"]
      ]],
      ["D","STRENGTH 2",3,[
        ["Frontissa a una cama amb suport","6 / cama","Paret","Sense pes; porta el maluc enrere amb suport a la paret.","leg"],
        ["Side Plank Hip Abduction (on knee)","6 / costat","Terra","Eleva la cama superior sense girar la pelvis.","core"]
      ]],
      ["E","UPPER BODY",3,[
        ["DB Pull Over","8–10","DB + banc","Baixa amb control dins un rang còmode d’espatlla.","pull"],
        ["Alternating DB Hammer Curl","8 / costat","DB","Alterna els braços sense balanceig, amb presa neutra.","pull"]
      ]]
    ]]
  ];
  const categories={mob:'Mobilitat',mobtime:'Mobilitat',iso:'Cames',core:'Core i carries',leg:'Cames',jump:'Plyo i agilitat',pogo:'Plyo i agilitat',pogoTime:'Plyo i agilitat',power:'Plyo i agilitat',push:'Tren superior · empenta',pull:'Tren superior · tracció'};
  const timed=['iso','mobtime','pogoTime'];
  const power=['jump','pogo','pogoTime','power'];
  const trackFor=(kind,name)=>timed.includes(kind)?[['seconds','TEMPS','s']]:kind==='jump'?[[(name.includes('Lateral')?'distanceCm':'heightCm'),(name.includes('Lateral')?'DISTÀNCIA':'ALÇADA'),'cm']]:kind==='core'&&/peso|Medicine Ball|Pallof/i.test(name)?[['weight','KG','kg']]:['mob','pogo','core'].includes(kind)?[]:null;
  const days=rows.concat(complements).sort((a,b)=>weekdayOffsets[a[1]]-weekdayOffsets[b[1]]).map(([id,num,title,blocks])=>({id,num,title,mesocycle:true,source:'month3',offset:weekdayOffsets[num],...(id.startsWith('month3-')?{proposed:true}:{}),subtitle:id.startsWith('month3-')?'5 blocs · sessió complementària · sense salts':'5 blocs · rondes originals · dosi orientativa',exercises:blocks.flatMap(([letter,label,sets,items])=>items.map(([name,reps,equipment,cue,kind],i)=>{
    const block=letter+' · '+label,roundRest=letter==='A'?30:letter==='B'?60:90,track=trackFor(kind,name),isPower=power.includes(kind);
    return {name,sets,reps,equipment,cue,block,group:block+' · '+sets+' rondes',code:letter+(i+1),category:categories[kind],format:isPower?'plyometric quality':'circuit',rest:i===items.length-1?roundRest:isPower?60:0,roundRest,setup:'Prepara '+equipment+' i comprova que el moviment és tolerable.',steps:[cue],tempo:isPower?'Qualitat abans de fatiga; recupera entre intents.':'Execució controlada.',errors:'No forcis dolor, inestabilitat ni rangs no tolerats.',feel:'Control i qualitat de moviment.',progression:id.startsWith('month3-')?'Proposta: prova només un dels dos dies nous la primera setmana, amb 2 rondes també als blocs de força. Deixa 2–3 repeticions en reserva amb pes.':'Dosi orientativa. Confirma la prescripció original i ajusta segons tolerància i indicacions professionals.',...(track===null?{}:{track})};
  }))}));
  return {name:'MES 3 · 5 SESSIONS',days};
})();
/* Integració selectiva al mesocicle base: substitucions, no volum addicional. */
for (const day of MESO_DEC.days) {
  for (const ex of day.exercises) {
    if(ex.name==='Dead bug') {ex.cue+=' Variant del mes 3: pes lleuger mantingut isomètricament si hi ha control.';ex.steps=[ex.cue];}
    if(ex.name==='Ankle mobility knee to wall' && !ex.cue.includes('Banded Ankle Mobility')) {ex.cue+=' Opció: Banded Ankle Mobility amb tensió suau.';ex.steps=[ex.cue];}
    if(ex.name==='Single-leg RDL supported') {ex.name='Staggered RDL 1DB contralateral';ex.cue='Posició esglaonada amb suport si cal; pesa a la mà contrària i maluc enrere.';ex.equipment='DB';ex.steps=[ex.cue];}
    if(ex.name==='Cable face pull') {ex.name='Band Face Pull';ex.cue='Porta la banda cap a la cara sense elevar les espatlles.';ex.equipment='Banda';ex.steps=[ex.cue];}
    if(day.num==='DL' && ex.name==='Single-leg calf raise') {ex.name='Iso Single Leg Calf raise Hold';ex.reps='15–20 s / cama';ex.cue='Mantén el taló elevat amb suport si cal.';ex.track=[['seconds','TEMPS','s']];ex.steps=[ex.cue];}
    if(day.num==='DJ' && ex.name==='Side plank') {ex.cue+=' Opció: abducció de maluc sobre genoll amb pelvis estable.';ex.steps=[ex.cue];}
  }
}

/* Month 1: transcription of the physiotherapist screenshots 19–23 Oct 2026.
   Exercise order and rounds are source-derived; no rep/weight/time prescriptions are visible.
   Respiration/foot core days confirmed by user. */
const PHYSIO_MONTH1=(()=>{
 const raw=[["19/10/2026","Força vertical + tracció",[["RESPIRACIÓ",2,[["Cocodrile Breathing Prone","breaths","respiracions","Terra"],["Side Lying Breathing (2 sides)","breaths side","respiracions / costat","Terra"],["Child's Pose + 360 Breathing","breaths","respiracions","Terra"]]],["A · MOBILITY",2,[["Dorsiflexion Ankle mobility","reps side","reps / costat","Terra"],["90-90","reps side","reps / costat","Terra"],["Rotaciones OH con KTB","load reps side","reps / costat","Kettlebell"]]],["B · ACTIVATION",2,[["Glute Med Wall Activation","time side","segons / costat","Paret"],["split squat iso hold DB","db time side","segons / cama","DB"],["Forearm Plank","time","segons","Terra"]]],["C · STRENGTH 1",3,[["Fitball Wall DB Squat","db reps","reps","Fitball + DB"],["Box Jump","reps box quality","reps","Caixa estable"],["Drop Jump","reps drop height quality","reps","Caixa estable"],["dead bug","reps side","reps / costat","Terra"]]],["D · STRENGTH 2",3,[["Front foot elevated split squat","optionalLoad reps side","reps / cama","Suport estable"],["Hamstring Plank","time","segons","Terra / suport"],["DB drop split squat","db reps side","reps / cama","DB"],["Isometric Leg Extensión FB","time","segons","Fitball (variant a confirmar)"]]],["E · UPPERBODY",3,[["Single Arm Cable Pull Down","load reps side","reps / costat","Politja"],["Medicine Ball Slam","load reps","reps","Pilota medicinal"],["Band Pull Apart","reps","reps","Banda"]]]]],["20/10/2026","Tracció + core",[["FOOT CORE",3,[["Flat feet combo 3 - FOOT CORE","time side","temps / peu","Segons pauta del fisio"],["Halux valgus - FOOT CORE","time side","temps / peu","Segons pauta del fisio"],["Iso Single Leg Calf raise Hold","time side","segons / cama","Suport estable"],["Y-Balance Exercise","reps direction","reps / direcció / cama","Terra"],["Low Pogo Jump Bipodal","contacts","contactes","Terra"],["Switch Pogo Hops Extensive","contacts","contactes","Terra"]]],["A · MOBILITY",3,[["Spider Man Step","reps side","reps / costat","Terra"],["TRX Low Back Stretch","time","segons","TRX"],["Calf Foam Roll","time side","segons / costat","Foam roller"],["Quad Foam Roll","time side","segons / costat","Foam roller"],["T Spine Foam Roll","time","segons","Foam roller"]]],["B · BLOCK 1",3,[["Lat pulldown machine","load reps","reps","Màquina"],["Medicine Ball Rainbow Slam","load reps side","reps / costat","Pilota medicinal"],["Medicine Ball V Up","load reps","reps","Pilota medicinal"]]],["C · BLOCK 2",4,[["Cable Seated Row","load reps","reps","Politja"],["DB Pull Over","db reps","reps","DB + banc"],["KB Push Up to Renegade Row","load complexReps","seqüències completes","Kettlebells"]]]]],["21/10/2026","Unilateral + estabilitat",[["RESPIRACIÓ",2,[["Cocodrile Breathing Prone","breaths","respiracions","Terra"],["Side Lying Breathing (2 sides)","breaths side","respiracions / costat","Terra"],["Child's Pose + 360 Breathing","breaths","respiracions","Terra"]]],["A · MOBILITY",2,[["Lunge with Twist Stretch","reps side","reps / costat","Terra"],["posterior pelvic tilt","reps","reps","Terra"],["Glute Bridge with feet on the wall","reps","reps","Paret"]]],["B · ACTIVATION",3,[["Bodyweight Single leg Deadlift","reps side","reps / cama","Terra"],["Band Face Pull","reps","reps","Banda"]]],["C · STRENGTH 1",3,[["Weighted Step Up","load reps side","reps / cama","Caixa + pes"],["SL Hip Thrust","reps side","reps / cama","Banc / suport"],["Step Up Jump","reps side height quality","reps / cama","Caixa estable"]]],["D · STRENGTH 2",3,[["Reverse Lunge","optionalLoad reps side","reps / cama","Terra"],["Side Plank Clamshell","reps side","reps / costat","Terra"],["Single Leg Balance - Move weight side to side","optionalLoad reps side","reps / cama","Pes"],["Single Leg Calf Raise","reps side","reps / cama","Suport estable"]]],["E · UPPER BODY",3,[["DB Bench Press","db reps","reps","DB + banc"],["High Plank Shoulder Tap","reps side","reps / costat","Terra"],["Ring Row","reps","reps","Anelles"]]]]],["22/10/2026","Empenta + core",[["FOOT CORE",3,[["Flat feet combo 3 - FOOT CORE","time side","temps / peu","Segons pauta del fisio"],["Halux valgus - FOOT CORE","time side","temps / peu","Segons pauta del fisio"],["Iso Single Leg Calf raise Hold","time side","segons / cama","Suport estable"],["Y-Balance Exercise","reps direction","reps / direcció / cama","Terra"],["Low Pogo Jump Bipodal","contacts","contactes","Terra"],["Switch Pogo Hops Extensive","contacts","contactes","Terra"]]],["A · BLOCK 1",3,[["Weighted Push Up","load reps","reps","Llast"],["Laying Chest Med Ball Pass","load reps","reps","Pilota medicinal"],["Plancha abdominal en Fitball","time","segons","Fitball"]]],["B · BLOCK 2",3,[["Half Kneeling DB Shoulder Press","db reps side","reps / costat","DB"],["Med Ball Overhead Press Throw (Countermovement)","load reps","reps","Pilota medicinal"],["Bear Crawl Band Pull Through","reps side","reps / costat","Banda"]]],["C · BLOCK 3",3,[["W Raise","optionalLoad reps","reps","Segons variant"],["Alternating DB Hammer Curl","db reps side","reps / costat","DB"]]]]],["23/10/2026","Potència lateral + tren superior",[["RESPIRACIÓ",2,[["Cocodrile Breathing Prone","breaths","respiracions","Terra"],["Side Lying Breathing (2 sides)","breaths side","respiracions / costat","Terra"],["Child's Pose + 360 Breathing","breaths","respiracions","Terra"]]],["A · MOBILITY",2,[["Pigeon Stretch","time side","segons / costat","Terra"],["Cossack Squat","reps side","reps / costat","Terra"],["Cat Cow","reps","reps","Terra"]]],["B · ACTIVATION",3,[["ladder coordination drills (escaleta)","time","segons","Escala coordinació"],["Press Pallof","cable reps side","reps / costat","Banda o politja"],["Ice Skater","reps side","reps / costat","Terra"]]],["C · STRENGTH 1",3,[["DB Lateral Lunge","db reps side","reps / costat","DB"],["Repeated Lateral Jumps","contacts","contactes","Terra"],["Medicine Ball Rotational Row","load reps side","reps / costat","Pilota medicinal"]]],["D · STRENGTH 2",3,[["Barbell Hip Thrust","load reps","reps","Barra + banc"],["Broad Jump","reps distance quality","reps","Terra"],["Adductor Side Plank","time side","segons / costat","Suport segons variant"],["Reverse Nordic Band Assisted","reps","reps","Banda"]]],["E · UPPER BODY",3,[["Half Kneeling DB Shoulder Press","db reps side","reps / costat","DB"],["Alternating DB Hammer Curl","db reps side","reps / costat","DB"],["Box Push Up","reps","reps","Caixa estable"]]]]]];
 return raw.map(([date,focus,groups],i)=>({id:'physio-m1-'+(i+1),num:'2/5',difficulty:2,title:'MES 1 · '+focus,tone:'green',source:'physio-month1',mesocycle:true,subtitle:date+' · Rondes originals · dosis pendents'+(i===1?' · captura tallada després de C3':''),exercises:groups.flatMap(([block,sets,items])=>items.map(([name,metric,unit,equipment],j)=>({name,block,group:block,sets,reps:unit+' · pendent de pauta',equipment,code:(block.match(/^[A-E] ·/)||[])[0]?.[0]?block[0]+(j+1):'PRE'+(j+1),optional:false,rest:0,format:'rondes originals',cue:'Segueix la variant i la dosi del fisio. Les captures no mostren la prescripció de repeticions, càrrega, temps ni descans.',physioDosePending:true}))) }));
})();

/* Month 2: 9–13 Nov 2026. Tuesday A1–A3 and A rounds are not visible.
   Only A4/A5 transcribed; three rounds provisional from Month 1, explicitly flagged.
   Shared preparation blocks reused per user confirmation. */
const PHYSIO_MONTH2=(()=>{
 const raw=[["09/11/2026","Força vertical + tracció",[["A · MOBILITY",2,[["Dorsiflexion Ankle mobility","reps side","reps / costat","Terra"],["90-90 to Lunge","reps side","reps / costat","Terra"],["Band Rotation Stretch","reps side","reps / costat","Banda"]]],["B · ACTIVATION",2,[["Glute Med Wall Activation","time side","segons / costat","Paret"],["Iso Split Squat w/ Barbell (yielding)","load time side","segons / cama","Barra"],["Medicine Ball Forearm Plank","time","segons","Pilota medicinal"]]],["C · STRENGTH 1",3,[["Paused Front Squat","load reps","reps","Barra"],["DB Seated Box Jump","db reps box quality","reps","DB + caixa estable"],["Hurdle Hops","contacts quality","contactes","Tanques baixes"],["Dead bug banded","reps side","reps / costat","Banda"]]],["D · STRENGTH 2",3,[["DB Walking Lunge","db reps side","reps / cama","DB"],["Hamstring Curl with Fitball","reps","reps","Fitball"],["Leg Extension UL","load reps side","reps / cama","Màquina"]]],["E · UPPERBODY",3,[["Band Assisted Pull Up","reps","reps","Barra + banda"],["Single arm Medball Slam","load reps side","reps / costat","Pilota medicinal"],["Band Reverse Fly","reps","reps","Banda"]]]]],["10/11/2026","Tracció + core",[["A · MOBILITY (captura parcial)",3,[["Quad Foam Roll","time side","segons / costat","Foam roller","A4"],["T Spine Foam Roll","time","segons","Foam roller","A5"]]],["B · BLOCK 1",3,[["Lat pulldown machine","load reps","reps","Màquina"],["Medicine Ball Rainbow Slam","load reps side","reps / costat","Pilota medicinal"],["Medicine Ball V Up","load reps","reps","Pilota medicinal"]]],["C · BLOCK 2",4,[["Cable Seated Row","load reps","reps","Politja"],["DB Pull Over","db reps","reps","DB + banc"],["KB Push Up to Renegade Row","load complexReps","seqüències completes","Kettlebells"]]]]],["11/11/2026","Unilateral + acceleració",[["A · MOBILITY",2,[["Lunge with Twist Stretch","reps side","reps / costat","Terra"],["posterior pelvic tilt half keeling","reps side","reps / costat","Terra"],["SL Glute Bridge en pared 1P","reps side","reps / cama","Paret"]]],["B · ACTIVATION",3,[["DB Single Leg Deadlift contralateral","db reps side","reps / cama","DB"],["Cable Facepull","load reps","reps","Politja"],["Bulgarian Split Squat with Rotation","optionalLoad reps side","reps / cama","Banc"]]],["C · STRENGTH 1",3,[["Barbell Step Ups","load reps side","reps / cama","Barra + caixa"],["SL Hip Thrust","reps side","reps / cama","Banc / suport"],["Single Leg Calf Raise","reps side","reps / cama","Suport estable"],["first step acceleration banded 3 point stance","reps side quality","reps / costat","Banda"]]],["D · STRENGTH 2",3,[["DB Bulgarian Split Squat","db reps side","reps / cama","DB + banc"],["Side Plank Clamshell with band row","reps side","reps / costat","Banda"],["KB Halo","load reps side","reps / direcció","Kettlebell"],["banded nordic curl","reps","reps","Banda"]]],["E · UPPER BODY",3,[["Superman cuadrupedia cruzado","reps side","reps / costat","Terra"],["Renegade Row","db reps side","reps / costat","DB"]]]]],["12/11/2026","Empenta + core",[["A · BLOCK 1",3,[["Weighted Push Up","load reps","reps","Llast"],["Laying Chest Med Ball Pass","load reps","reps","Pilota medicinal"],["Plancha abdominal en Fitball","time","segons","Fitball"]]],["B · BLOCK 2",3,[["Half Kneeling DB Shoulder Press","db reps side","reps / costat","DB"],["Med Ball Overhead Press Throw (Countermovement)","load reps","reps","Pilota medicinal"],["Bear Crawl Band Pull Through","reps side","reps / costat","Banda"]]],["C · BLOCK 3",3,[["W Raise","optionalLoad reps","reps","Segons variant"],["Alternating DB Hammer Curl","db reps side","reps / costat","DB"]]]]],["13/11/2026","Potència lateral + tren superior",[["A · MOBILITY",2,[["Double Pigeon Stretch","time side","segons / costat","Terra"],["Cossack Squat","reps side","reps / costat","Terra"],["Cat Cow","reps","reps","Terra"]]],["B · ACTIVATION",3,[["plate reactive jumps","contacts quality","contactes","Disc estable"],["DB Russian Twist","db reps side","reps / costat","DB"],["Monster walk con miniband","steps side","passos / costat","Minibanda"]]],["C · STRENGTH 1",3,[["DB Lateral Step Up","db reps side","reps / cama","DB + caixa"],["Lunge Jumps","reps side quality","reps / cama","Terra"],["Medicine Ball Rotational Row split satance","load reps side","reps / costat","Pilota medicinal"]]],["D · STRENGTH 2",3,[["Barbell Hip Thrust","load reps","reps","Barra + banc"],["Weighted Sissy Squat","load reps","reps","Pes + suport"],["Band resisted broad jump","reps distance quality","reps","Banda"],["Copenhagen Plank high knee","time side","segons / costat","Suport segons variant"]]],["E · UPPER BODY",3,[["Bicep Curl to Shoulder Press","db complexReps","seqüències completes","DB"],["Bench Dip","reps","reps","Banc"],["Box Push Up","reps","reps","Caixa estable"]]]]]];
 return raw.map(([date,focus,groups],i)=>{
  const pre=PHYSIO_MONTH1[i].exercises.filter(e=>e.block==='RESPIRACIÓ'||e.block==='FOOT CORE').map(e=>({...e}));
  const exercises=groups.flatMap(([block,sets,items])=>items.map(([name,metric,unit,equipment,code],j)=>{
   const uncertain=i===1&&block.startsWith('A ·');
   return {name,block,group:block,sets,reps:unit+' · pendent de pauta',equipment,code:code||block[0]+(j+1),optional:false,rest:0,format:'rondes originals',cue:uncertain?'Només A4 i A5 visibles. 3 rondes provisionals com al mes 1; A1–A3 i rondes originals pendents de confirmar. Dosi pendent.':'Segueix la variant i la dosi del fisio. Les captures no mostren la prescripció de repeticions, càrrega, temps ni descans.',physioDosePending:true,...(uncertain?{roundsPending:true,format:'rondes provisionals'}:{})};
  }));
  return {id:'physio-m2-'+(i+1),num:'3/5',difficulty:3,title:'MES 2 · '+focus,tone:'yellow',source:'physio-month2',mesocycle:true,subtitle:date+' · Dosis pendents'+(i===1?' · Mobility parcial: A1–A3 i rondes pendents':' · Rondes originals'),exercises:[...pre,...exercises]};
 });
})();

/* New reusable athletic weeks: proposed prescriptions, independent of historic templates. */
const ATHLETIC_WEEKS=(()=>{
 const library={"ank":["Banded Ankle Mobility","8 / cama","reps side","Banda","mob","Genoll endavant, taló a terra."],"hip":["Hip internal rotation top 3","6 / costat","reps side","Terra","mob","Rang controlat sense compensar amb pelvis."],"breath":["Crocodile breathing","5 respiracions","breaths","Terra","mob","Expandeix costelles en totes direccions sense elevar espatlles."],"foot":["Foot tripod and toe control","8 / peu","reps foot","Terra","control","Mantén contacte taló, base del dit gros i petit."],"balance":["Single-leg balance reach","4 / direcció / cama","reps direction","Terra","control","Mantén el dit gros a terra i pelvis estable."],"calf":["Single-leg calf raise","12–15 / cama","reps side","Suport","burn","Puja i baixa amb control, rang complet tolerat."],"soleus":["Seated soleus raise","12–15","load reps","Màquina o pes","burn","Genoll flexionat, taló amb rang controlat."],"hinge":["Bodyweight Single leg Deadlift","6 / cama","reps side","Terra","control","Maluc enrere, columna neutra, suport si cal."],"wall":["Glute Med Wall Activation","20 s / costat","time side","Paret","control","Pressió lateral estable."],"pogo":["Low Pogo Jump Bipodal","8–10 contactes","contacts","Terra","jump","Rebot baix i ràpid; atura si el contacte es degrada."],"box":["Box Jump","3","reps box quality","Caixa estable","jump","Caixa baixa, aterratge silenciós, baixa caminant."],"bound":["Lateral Bound + Stick","3 / costat","reps side distance quality","Terra","jump","Salta lateralment i estabilitza abans de repetir."],"stepjump":["Step Up Jump","3 / cama","reps side height quality","Caixa estable","jump","Impuls controlat, aterratge estable."],"squat":["Back Squat","5–6","load reps","Barra","strength","Mantén tronc estable i genolls alineats."],"front":["Paused Front Squat","5–6","load reps","Barra","strength","Pausa breu al rang controlat."],"hipth":["Barbell Hip Thrust","8","load reps","Barra + banc","strength","Extensió de maluc sense arquejar esquena."],"split":["DB Bulgarian Split Squat","6–8 / cama","db reps side","DB + banc","strength","Control unilateral sense inclinar pelvis."],"step":["Barbell Step Ups","6 / cama","load reps side","Barra + caixa","strength","Puja sense impuls de la cama de darrere."],"rdl":["Staggered RDL 1DB contralateral","8 / cama","db reps side","DB","strength","Frontissa de maluc, pes proper al cos."],"lrdl":["Landmine RDL to Row","6–8","landmine complexReps","Landmine","complex","Fes frontissa amb esquena neutra, rem controlat i torna a redreçar-te."],"gorilla":["Gorilla Rows","8 / costat","db reps side","2 KB","complex","Frontissa estable i rem altern, evita girar tronc."],"halo":["KB Halo","6 / direcció","load reps side","KB","controlLoad","Mou el pes al voltant del cap sense arquejar l'esquena."],"chop":["Landmine Split Stance Chop","8 / costat","landmine reps side","Landmine","complex","Rotació controlada de maluc i tronc, pivot del peu quan calgui."],"lrot":["Landmine Trunk Rotations","8 / costat","landmine reps side","Landmine","complex","Arc curt controlat, acompanya amb peus i maluc."],"lpress":["Landmine Reverse Lunge to Press","6 / cama","landmine complexReps side","Landmine","complex","Zancada controlada, puja i press sense perdre alineació."],"lclean":["Landmine Alternating Clean & Press","5 / costat","landmine complexReps side","Landmine","power","Aprèn amb barra sense discos; press ràpid sense deixar anar la barra."],"lthr":["Landmine Thrusters","6–8","landmine complexReps","Landmine","complex","Squat i press continu; càrrega que permeti ritme fluid."],"sit":["Decline DB Sit-Up → Shoulder Press","8","db complexReps","Banc inclinat + DB","complex","Inclinació moderada, abdominal controlada i press estable al final."],"lsit":["Landmine Overhead Sit-Up","6–8","landmine reps","Landmine","controlLoad","Brazos estables, rang tolerat; no forcis zona lumbar."],"swing":["KB Swing to Goblet Squat","6–8","load complexReps","KB","complex","Domina swing i squat separats abans d'encadenar-los; recepció controlada."],"switch":["KB Lunge Switch (step-back)","6 / cama","load reps side","KB","complex","Alterna zancada enrere sense salt, passa la KB amb control."],"man":["Man Maker","5–6","db complexReps","DB","complex","Seqüència fluida de rem, flexió i incorporació/press, sense presses."],"ren":["DB Renegade Row → Push-Up","6 seqüències","db complexReps","DB estables","complex","Una flexió i un rem a cada costat; pelvis estable."],"bear":["Bear Crawl Band Pull Through","8 / costat","reps side","Banda","control","Genolls prop del terra, evita rotació de pelvis."],"drag":["Plank KB Pull Through","8 / costat","load reps side","KB","complex","Arrossega la KB sota el tronc mantenint pelvis quieta."],"clams":["Side Plank Clamshell with band row","8 / costat","reps side","Banda","control","Obre maluc i rema mantenint tronc alineat."],"bench":["DB Bench Press","6–8","db reps","DB + banc","strength","Baixa amb control i empenta ferma."],"push":["Weighted Push Up","6–8","load reps","Llast estable","strength","Tronc rígid, llast fix; sense càrrega si perds control."],"plypush":["Explosive Push-Up (incline)","4–5","reps quality","Suport estable","jumpUpper","Suport fix, mans tornen al mateix punt; sense buscar fallada."],"boxpush":["Box Push Up","12–15","reps","Caixa estable","burn","Tronc alineat, acaba amb tècnica."],"throw":["Laying Chest Med Ball Pass","5","load reps","Pilota medicinal","throw","Pilota lleugera, espai segur i recepció segura."],"slam":["Medicine Ball Rainbow Slam","5 / costat","load reps side","Pilota medicinal","throw","Intenció ràpida, rotació controlada i zona lliure."],"mbrow":["Medicine Ball Rotational Row","8 / costat","load reps side","Pilota medicinal","complex","Rotació i tracció coordinades, sense forçar rang."],"pull":["Close Grip Pull Up","5–8","reps ballast assist","Barra","strength","Autocàrrega o assistència suficient per mantenir control."],"row":["Cable Seated Row","8–10","load reps","Politja","strength","Rem sense impuls lumbar."],"press":["Half Kneeling DB Shoulder Press","8 / costat","db reps side","DB","strength","Pelvis i costelles estables."],"hammer":["Alternating DB Hammer Curl","12 / costat","db reps side","DB","burn","Sense balanceig."],"face":["Band Face Pull","15","reps","Banda","burn","Tensió moderada; no elevïs espatlles."],"pallof":["Pallof press","10 / costat","cable reps side","Banda/politja","controlLoad","Resisteix la rotació; banda lleugera o politja controlable."],"dead":["Dead bug","8 / costat","reps side","Terra","control","Mantén zona lumbar estable."],"ab":["Ab Wheel","6–8","reps","Roda","control","Rang curt si cal, sense extensió lumbar."],"ham":["Hamstring Slide","10","reps","Lliscadors","burn","Maluc estable, extensió controlada."],"leg":["Leg extension unilateral","10–12 / cama","load reps side","Màquina","burn","Rang tolerat i sense impuls."],"carry":["Heavy Farmer Carry","30 m","db route","DB","carry","Camina ferm sense inclinar tronc."],"sled":["Reverse Sled Drag","20 m","load route","Trineu","carry","Passos controlats; càrrega moderada."],"lat":["DB Lateral Lunge","8 / costat","db reps side","DB","strength","Maluc enrere, control lateral."],"coss":["Cossack Squat","6 / costat","reps side","Terra","mob","Rang còmode, controlat."],"ladder":["ladder coordination drills (escaleta)","20 s","time","Escala coordinació","control","Passos precisos; comença caminant."],"brake":["Acceleration → Hard Brake","3 × 5 m","reps route quality","Espai lliure","jump","Només amb permís del fisio; comença submàxim i frena progressivament."],"bike":["Bike steady","30 min","timeMin distanceKm watts rpm","Bici","cardio","30 min: ritme continu moderat, conversa possible."],"rower":["Rower steady","30 min","timeMin distanceKm watts","Rem","cardio","30 min a ritme moderat, frontissa de maluc controlada; si la zona lumbar està fatigada, fes bicicleta en comptes de rem."],"air":["AirBike steady","30 min","timeMin distanceKm watts rpm","AirBike","cardio","30 min: 5 min suaus + 8 rondes de 1 min viu i 2 min suaus + 1 min suau. Sense esprint màxim."],"walk":["Bear Plank Walks","6 passos / costat","steps side","Terra","control","Desplaça mans i peus en passos curts amb pelvis estable."],"mob":["Cat Cow","8","reps","Terra","mob","Mou columna lentament en rang còmode."],"squatcalf":["Bodyweight Squat to Calf Raise","8","reps","Terra","control","Baixa amb control, puja i eleva els talons. Mantén el trípode del peu durant el squat; sense salt."],"glute":["Glute Bridge with feet on the wall","8","reps","Paret","control","Peus ferms, activa glutis i isquiotibials sense arquejar l'esquena."],"bird":["Bird Dog","6 / costat","reps side","Terra","control","Braç i cama contraris, mantén la pelvis quieta i la columna neutra."],"good":["Banded Good Morning","8","reps","Banda suau","control","Genolls lleugerament flexionats, maluc enrere, tronc estable. Banda lleugera."],"scapPull":["Scapular Pull-Up","6–8","reps","Barra","control","Sense flexionar colzes, mou escàpules de manera controlada; usa suport als peus si cal."],"scapPush":["Scapular Push-Up","8–10","reps","Terra o suport elevat","control","Colzes estirats, separa i aproxima escàpules sense enfonsar la zona lumbar."],"extrot":["Band External Rotation","8 / costat","reps side","Banda suau","control","Colze a prop del cos, gira avantbraç sense moure el tronc."],"bandpress":["Band Chest Press","10","reps","Banda suau","control","Empenta controlada, costelles estables; usa una resistència fàcil."],"latreach":["Lateral Lunge with Reach","5 / costat","reps side","Terra","control","Pas lateral curt, maluc enrere, allarga braços endavant; sense càrrega."],"lungeRot":["Reverse Lunge with Thoracic Rotation","5 / costat","reps side","Terra","control","Zancada curta i controlada, gira el tòrax sense forçar el genoll."],"lightrow":["Band Row","10","reps","Banda suau","control","Tira amb colzes i escàpules, mantén pelvis i columna estables."],"squatReach":["Bodyweight Squat with Overhead Reach","6–8","reps","Terra","control","Squat còmode amb braços amunt; mobilitza turmell, maluc i espatlles sense compensar."],"haloPrep":["KB Halo (warm-up)","5 / direcció","load reps side","KB","controlLoad","KB molt lleugera, costelles baixes, arc lent al voltant del cap."],"ankleHip":["Ankle and Hip Mobility Flow","5 / cama","complexReps side","Terra","mob","Fes una dorsiflexió de turmell amb taló a terra i una rotació de maluc controlada per seqüència."],"stepPrep":["Bodyweight Step-Up to Balance","5 / cama","reps side","Caixa baixa estable","control","Puja amb control, acaba en equilibri sobre una cama, baixa lentament."],"tRotate":["Quadruped Thoracic Rotation","6 / costat","reps side","Terra","mob","En quadrupèdia, gira el tòrax amb pelvis quieta."],"bandchop":["Band Split Stance Chop","6 / costat","reps side","Banda suau","control","Rotació suau controlada amb peus estables i maluc lliure de girar."],"calfPrep":["Single-leg Calf Raise (warm-up)","6 / cama","reps side","Suport estable","control","Rang còmode, puja i baixa lentament sense fatiga."],"prone":["Prone Y-T Raise","6 seqüències","complexReps","Terra","control","Eleva braços en Y i després T sense arquejar l'esquena."],"bridgeMarch":["Glute Bridge March","6 / cama","reps side","Terra","control","Eleva maluc i alterna una cama sense deixar caure la pelvis."]};
 Object.assign(library,{
 "sand": [
  "Sandbag Deadlift → Bear Hug March",
  "4 cicles",
  "load complexReps",
  "Sac de sorra",
  "complex",
  "Sac elevat sobre suport estable. Maluc enrere, abraça el sac, aixeca’t i marca 4 passos curts al lloc. Deixa’l al suport amb control. Un cicle inclou els 4 passos."
 ],
 "crawl": [
  "Bear Crawl → Shoulder Tap",
  "3 cicles",
  "complexReps",
  "Terra",
  "control",
  "Fes 4 passos endavant, toca cada espatlla amb la mà contrària i torna 4 passos enrere. Pelvis estable i genolls baixos. Tot el recorregut és un cicle."
 ],
 "commando": [
  "Push-up → DB Renegade Row",
  "4 cicles",
  "db complexReps",
  "DB hexagonals",
  "complex",
  "Amb manuelles estables, fes una flexió i un rem per braç. Peus separats i maluc quiet. La seqüència sencera compta com un cicle."
 ],
 "suitcase": [
  "KB Suitcase Carry → March",
  "15 m / costat",
  "load routeSide",
  "KB",
  "controlLoad",
  "Camina 15 m amb el pes a un costat. Acaba amb 4 passos al lloc, sense inclinar el tronc. Repeteix amb l’altra mà."
 ],
 "stop": [
  "Step → Stick",
  "4 / cama",
  "reps side",
  "Terra",
  "control",
  "Fes un pas curt sense saltar, frena suaument i mantén la posició 2 s. Peu estable i genoll alineat. Torna caminant."
 ],
 "lower": [
  "Low Step Down",
  "5 / cama",
  "reps side",
  "Esglaó baix",
  "control",
  "Amb suport, baixa en 3 s fins a tocar suaument a terra amb el taló lliure. Torna amb ajuda si cal."
 ],
 "raise": [
  "Calf Raise → Hold",
  "8",
  "reps",
  "Terra",
  "control",
  "Amb suport, puja de puntetes i mantén 2 s. Baixa lentament."
 ],
 "shift": [
  "Lateral Weight Shift",
  "5 / costat",
  "reps side",
  "Terra",
  "control",
  "Desplaça el pes lateralment amb els dos peus a terra i torna al centre."
 ],
 "floorpress": [
  "DB Floor Press",
  "8",
  "db reps",
  "DB",
  "strength",
  "Estirat, baixa els braços fins a tocar suaument a terra i empeny."
 ],
 "dbhip": [
  "DB Glute Bridge",
  "10",
  "db reps",
  "DB",
  "strength",
  "Una manuella protegida sobre el maluc. Eleva la pelvis sense arquejar l’esquena."
 ],
 "wallpush": [
  "Wall Push-up",
  "8",
  "reps",
  "Paret",
  "control",
  "Mans a la paret, cos recte. Apropa el pit i empeny amb control."
 ]
});
 const defs=[
 [
  "titan",
  "TITAN",
  [
   [
    "Força vertical + potència",
    [
     [
      "ACTIVATION · Turmell, maluc i cadena posterior",
      2,
      "ankleHip glute squatcalf"
     ],
     [
      "CONTRAST · Força vertical",
      3,
      "squat box dead"
     ],
     [
      "SUPERSET · Cadena posterior",
      3,
      "hipth ham leg"
     ],
     [
      "CONTRAST · Empenta + core",
      3,
      "bench throw ab"
     ],
     [
      "SUPERSET · Sac, transport i peu",
      3,
      "sand carry calf"
     ]
    ]
   ],
   [
    "Tracció + core",
    [
     [
      "ACTIVATION · Peu, frontissa i dorsals",
      2,
      "foot good scapPull"
     ],
     [
      "SUPERSET · Esquena",
      3,
      "pull gorilla face"
     ],
     [
      "SUPERSET · Frontissa i core integrat",
      3,
      "lrdl crawl sit"
     ],
     [
      "CARDIO",
      1,
      "rower"
     ]
    ]
   ],
   [
    "Unilateral + potència",
    [
     [
      "ACTIVATION · Turmell, maluc i control unilateral",
      2,
      "ankleHip hinge stepPrep"
     ],
     [
      "CONTRAST · Unilateral",
      3,
      "step stepjump stop"
     ],
     [
      "SUPERSET · Estabilitat i genoll",
      3,
      "split clams leg"
     ],
     [
      "SUPERSET · Full body",
      3,
      "lpress mbrow drag"
     ],
     [
      "SUPERSET · Peu + maluc",
      3,
      "soleus calf sled"
     ]
    ]
   ],
   [
    "Empenta + potència",
    [
     [
      "ACTIVATION · Peu, serrat i manegot",
      2,
      "foot scapPush extrot"
     ],
     [
      "CONTRAST · Empenta i control",
      3,
      "push throw pallof"
     ],
     [
      "SUPERSET · Espatlles i core",
      3,
      "press lsit bear"
     ],
     [
      "CARDIO",
      1,
      "air"
     ]
    ]
   ],
   [
    "Activació abans de pista o cardio",
    [
     [
      "ACTIVATION · Peu, maluc i frenada",
      2,
      "foot ankleHip stop"
     ]
    ]
   ]
  ]
 ],
 [
  "spartan",
  "SPARTAN",
  [
   [
    "Força + rotació",
    [
     [
      "ACTIVATION · Turmell, frontissa i tronc",
      2,
      "ankleHip good squatReach"
     ],
     [
      "CONTRAST · Força vertical",
      3,
      "front pogo dead"
     ],
     [
      "SUPERSET · Frontissa",
      3,
      "lrdl hipth ham"
     ],
     [
      "SUPERSET · Landmine",
      3,
      "lclean chop pallof"
     ],
     [
      "SUPERSET · Tracció i peu",
      3,
      "pull face calf"
     ]
    ]
   ],
   [
    "Kettlebells + esquena",
    [
     [
      "ACTIVATION · Peu, tronc i escàpules",
      2,
      "foot bird lightrow"
     ],
     [
      "SUPERSET · Tracció i transport",
      3,
      "row suitcase face"
     ],
     [
      "SUPERSET · Kettlebell i core",
      3,
      "halo commando walk"
     ],
     [
      "CARDIO",
      1,
      "rower"
     ]
    ]
   ],
   [
    "Unilateral + lateral",
    [
     [
      "ACTIVATION · Adductors, maluc i control del peu",
      2,
      "ankleHip latreach stepPrep"
     ],
     [
      "CONTRAST · Potència lateral",
      3,
      "lat bound stop"
     ],
     [
      "SUPERSET · Unilateral",
      3,
      "split rdl clams"
     ],
     [
      "SUPERSET · Full body",
      3,
      "lpress slam bear"
     ],
     [
      "SUPERSET · Peu + genoll",
      3,
      "soleus leg sled"
     ]
    ]
   ],
   [
    "Empenta + complexes",
    [
     [
      "ACTIVATION · Peu, serrat i manegot",
      2,
      "foot scapPush extrot"
     ],
     [
      "CONTRAST · Empenta i control",
      3,
      "bench throw dead"
     ],
     [
      "SUPERSET · Press i antirotació",
      3,
      "press drag lsit"
     ],
     [
      "CARDIO",
      1,
      "air"
     ]
    ]
   ],
   [
    "Activació abans de pista o cardio",
    [
     [
      "ACTIVATION · Peu, maluc i frenada",
      2,
      "foot latreach stop"
     ]
    ]
   ]
  ]
 ]
];
 const advice={"mob":"Sense càrrega o banda suau; rang còmode.","control":"Autocàrrega o banda suau; prioritat al control, no a la fatiga.","controlLoad":"Pes lleuger: prova 2–5 kg si és una manuella/KB, o barra landmine sense discos; puja només si mantens control.","strength":"Càrrega que permeti les reps prescrites i encara 2 reps netes. Si coneixes el màxim tècnic, aproximadament 65–80%; no cal testar-lo.","complex":"Comença lleuger: DB 4–8 kg cadascuna, KB 6–10 kg o landmine sense discos segons material; puja quan tota la seqüència sigui fluida.","power":"Barra landmine sense discos inicialment; càrrega lleugera que permeti velocitat. Para abans de perdre potència.","jump":"Autocàrrega, baixa amplitud i només si el fisio ha validat l’impacte; substitueix per step-up o pas lateral controlat si no. Descansa fins recuperar qualitat.","jumpUpper":"Autocàrrega amb suport elevat; descansa fins recuperar velocitat. No saltis sobre suports inestables.","throw":"Pilota medicinal lleugera, orientativament 2–4 kg si la tècnica és segura; màxima intenció, no màxima càrrega.","burn":"Autocàrrega, banda o pes que permeti totes les reps amb tècnica; deixa 1–3 reps possibles.","carry":"Càrrega moderada que permeti acabar tota la distància sense perdre postura; prova lleuger i augmenta progressivament.","cardio":"Baixa resistència si necessites recuperar; no afegeixis aquesta sessió al bàsquet."};
 Object.assign(library,{
   drive:['Reverse Lunge → Knee Drive → Press','4 / cama','load complexReps side','Disc lleuger','complex','Disc al pit. Pas enrere curt, torna a pujar i estabilitza el genoll lliure amunt. Press vertical sense arquejar. Si et desequilibres, recolza el peu abans del press.'],
   boxdrive:['Low Step-Up → Knee Drive → Stick','5 / cama','reps side','Esglaó baix','control','Peu sencer al graó. Puja amb intenció ràpida, sense saltar. Fixa el genoll contrari a dalt 2 s i baixa en 3 s.'],
   sidestick:['Lateral Step → Stick → Return','4 / costat','reps side','Terra pla','control','Pas lateral curt, absorbeix amb maluc i genoll alineat amb el peu. Frena 2 s sobre el trípode del peu. Torna caminant, sense rebot.'],
   boxside:['Lateral Step-Up → March','5 / cama','reps side','Esglaó baix','control','De costat al graó, puja amb el peu més proper. Eleva el genoll lliure i acompanya amb el braç oposat. Baixa lent, sense saltar ni creuar els peus.']
 });
 defs.push(['achilles','ACHILLES',[
   ['Impuls vertical i força unilateral',[
     ['ACTIVATION · turmell i maluc',2,'ank glute stepPrep'],
     ['SUPERSET · impuls i tracció',3,'boxdrive pull soleus'],
     ['SUPERSET · força i estabilitat',3,'split floorpress face'],
     ['SUPERSET · complex militar',3,'lrdl crawl suitcase']]],
   ['Tracció i transport',[
     ['ACTIVATION · peu i cadena posterior',2,'foot good lightrow'],
     ['SUPERSET · càrrega i marxa',3,'sand bandpress calf'],
     ['SUPERSET · empenta i tracció',3,'commando haloPrep ham'],
     ['SUPERSET · control diagonal',3,'chop lower row'],
     ['CARDIO',1,'bike']]],
   ['Frenada lateral i canvi de suport',[
     ['ACTIVATION · suport lateral',2,'ank wall shift'],
     ['SUPERSET · desplaçament i control',3,'sidestick row calf'],
     ['SUPERSET · pla frontal',3,'boxside floorpress ham'],
     ['SUPERSET · cadena posterior',3,'rdl leg carry']]],
   ['Coordinació i força combinada',[
     ['ACTIVATION · peu, maluc i espatlla',2,'foot stepPrep scapPush'],
     ['SUPERSET · gambada i press',3,'drive lightrow soleus'],
     ['SUPERSET · landmine',3,'lrdl lrot push'],
     ['SUPERSET · marxa tàctica',3,'suitcase pull glute'],
     ['CARDIO',1,'bike']]],
   ['Activació de pista',[
     ['ACTIVATION · bàsquet o cardio',2,'ank calfPrep stop']]]
 ]]);
 const mat=[
   ['Dead bug amb braços llargs','Estén braç i cama contraris mentre treus aire. Mantén les lumbars a terra.'],
   ['Crunch invers','Enrotlla la pelvis fins a separar el sacre del terra. Baixa sense impuls.'],
   ['Hollow hold','Eleva les espatlles i allarga les cames. Flexiona els genolls si s’aixeca la zona lumbar.'],
   ['Bicicleta lenta','Gira les costelles cap al genoll contrari. Alterna sense estirar el coll.'],
   ['Planxa lateral · esquerra','Avantbraç esquerre a sota. Maluc alt i cos alineat.'],
   ['Planxa lateral · dreta','Avantbraç dret a sota. Maluc alt i cos alineat.'],
   ['Planxa amb tocs d’espatlla','Mans sota les espatlles. Alterna els tocs sense balancejar la pelvis.'],
   ['Body saw','Sobre els avantbraços, porta el cos enrere uns centímetres i torna en bloc.'],
   ['Planxa amb cama elevada','Aixeca un peu uns centímetres i alterna sense girar el maluc.'],
   ['Planxa RKC','Prem glutis i intenta apropar colzes i peus sense moure’ls. Respira.']
 ];
 // ARES: two movements per station. Use separate keys so saved sessions keep their doses.
 Object.assign(library,{
   aRock:['Ankle Rock → Toe Lift','6 / cama','reps side','Paret','mob','Porta el genoll endavant sense aixecar el taló. Torna i eleva els dits.'],
   aBox:['Box Squat → Overhead Reach','6','reps','Banc alt','control','Toca el banc amb el maluc i puja estirant els braços. Genolls alineats.'],
   aFront:['Landmine Squat → Calf Drive','6 cicles','landmine complexReps','Landmine','complex','Barra al pit. Puja de l’esquat fins a quedar dret. Eleva els talons i baixa lentament, sense saltar.'],
   aMeadow:['Landmine Row amb suport','8 / costat','landmine reps side','Landmine','strength','De costat a la barra, recolza la mà lliure a la cuixa i rema cap al maluc sense girar el tronc.'],
   aHeel:['Single-leg Press · pausa de 2 s','8 / cama','load reps side','Premsa','strength','Baixa en 3 s fins al rang controlat, fes pausa i empeny amb tot el peu sense bloquejar el genoll.'],
   aTib:['Wall Tibialis Raise','15','reps','Paret','burn','Esquena contra la paret, talons a terra. Aixeca les puntes i baixa en 2 s.'],
   aRamp:['Step-Up → Reverse Toe Tap','5 / cama','reps side','Graó baix','control','Puja sense impuls del peu de darrere. Baixa en 3 s fins a tocar lleument el terra amb la punta i torna a pujar.'],
   aPush:['Incline Push-Up → Cross Reach','5 / costat','complexReps side','Banc estable','control','Flexió al banc, després toca el canell oposat. Alterna la mà sense girar la pelvis.'],
   aArch:['Short Foot → Clock Tap','3 voltes / peu','reps foot','Terra','control','Fixa taló i bases del dit gros i petit. Amb l’altre peu toca davant, costat i darrere.'],
   aSlide:['Wall Slide → Lift-Off','6','reps','Paret','mob','Fes lliscar els avantbraços amunt i separa’ls suaument sense treure pit.'],
   aPress:['DB Crush Press → Pullover','6 cicles','db complexReps','Banc i dues manuelles','complex','Prem les manuelles juntes i empeny amunt. Porta-les lentament cap enrere amb colzes flexionats, sense arquejar.'],
   aChest:['Incline Chest-Supported Row','10','db reps','Banc i dues manuelles','strength','Pit al banc inclinat, estira els colzes cap enrere i pausa un segon.'],
   aCable:['Split-Stance Cable Punch','8 / costat','load reps side','Politja','strength','Peus esglaonats i maluc quiet. Empeny una nansa endavant i controla el retorn. Canvia braç i base.'],
   aRope:['Rope High Row → External Rotation','8 cicles','load complexReps','Politja i corda','controlLoad','Càrrega mínima. Estira la corda cap a la cara i gira els avantbraços amunt sense forçar.'],
   aRack:['Double KB Front Rack Carry','20 m','load route','Dues kettlebells','carry','Pes total de les dues KB. Mantén-les al pit, costelles baixes i passos curts.'],
   aCurl:['KB Horn Curl → Press','6 cicles','load complexReps','Kettlebell','complex','Agafa les banyes, flexiona els colzes i pressiona amunt. Baixa en ordre invers.'],
   aGate:['Hip Gate amb suport','5 / cama','reps side','Paret','mob','Amb una mà a la paret obre i tanca el maluc sense girar el peu de suport.'],
   aHinge:['Hip Hinge → Wall Tap','8','reps','Paret','control','D’esquena a un pam de la paret, envia el maluc enrere fins a tocar-la i torna dret.'],
   aBrake:['Lateral Box Toe Tap → Freeze','5 / cama','reps side','Graó baix','control','Des del graó, baixa el peu lliure de costat fins a tocar terra. Pausa 2 s amb el pes a la cama de dalt i torna.'],
   aSole:['Bent-Knee Calf Hold','20 s / cama','time side','Suport estable','control','Amb suport i genoll lleument flexionat, eleva el taló a mitja altura i mantén-lo quiet.'],
   aTrap:['Trap Bar Deadlift · reset','5','load reps','Barra hexagonal','strength','Nanses altes. Empeny el terra, acaba dret i torna a deixar la barra totalment quieta entre repeticions.'],
   aBand:['Mini-Band Monster Walk','8 passos / costat','reps side','Minibanda','burn','Banda damunt dels genolls. Avança en diagonal amb passes curtes, alternant els costats.'],
   aBack:['Reverse Sled Drag','15 m','load route','Trineu i corretges','carry','Camina enrere pel carril lliure amb passes curtes. Anota només els discos.'],
   aForward:['Sled Push · High Handles','15 m','load route','Trineu','carry','Torna pel mateix carril amb mans altes, tronc ferm i ritme constant. Registra els discos.'],
   aFoot:['Toe Yoga → Tripod Hold','5 / peu','reps foot','Terra','control','Alterna dit gros i quatre dits. Recupera els tres suports i aguanta 2 s.'],
   aW:['Prone W → Y','6 cicles','complexReps','Estoreta','control','Boca avall, porta els colzes a les costelles i allarga els braços en diagonal sense arquejar.'],
   aDrive:['Split Squat → March → DB Press','4 / cama','db complexReps side','Dues manuelles','complex','En base fixa, baixa poc. Puja, eleva el genoll del darrere i torna a recolzar el peu abans del press. Sense salt.'],
   aRear:['DB Rear Delt Fly','10','db reps','Manuelles','burn','Inclina el tronc amb esquena neutra i obre els braços amb els colzes lleugerament flexionats.'],
   aLat:['Neutral Grip Lat Pulldown','8','load reps','Politja alta','strength','Porta la nansa al pit sense balanceig i torna en 2 s.'],
   aTriceps:['Rope Pressdown → Spread','10','load reps','Politja alta','burn','Colzes al costat del tronc, estén els braços i separa la corda al final.'],
   aBear:['Bear Plank → DB Drag','5 / costat','db reps side','Manuella','controlLoad','Genolls a pocs centímetres del terra. Arrossega la manuella amb la mà contrària sense girar el maluc.'],
   aSit:['Sit-Up → Plate Press','6 cicles','load complexReps','Disc lleuger','controlLoad','Disc al pit. Incorpora’t sense impuls i empeny amunt assegut. Baixa el disc abans de tornar a terra.'],
   aPulse:['Ankle Roll-Through → March','6 / cama','reps side','Terra','control','Passa lentament del taló a la punta i eleva el genoll oposat. Alterna sense rebot.'],
   aCourt:['Defensive Shuffle → Set','3 / costat','reps side','Pista','control','Dues passes laterals curtes sense creuar els peus. Estabilitza 2 s sobre tots dos peus. Ritme suau.']
 });
 const pair=(label,keys,prep=false)=>[(prep?'ACTIVATION':'SUPERSET')+' · '+label,prep?2:3,keys];
 defs.push(['ares','ARES',[
   ['Força vertical i peu reactiu',[pair('Mobilitat en càrrega','aRock aBox',true),pair('Landmine','aFront aMeadow'),pair('Quàdriceps i tíbia','aHeel aTib'),pair('Control al banc','aRamp aPush')]],
   ['Torso i transport militar',[pair('Peu i escàpula','aArch aSlide',true),pair('Banc i manuelles','aPress aChest'),pair('Politja unilateral','aCable aRope'),pair('Transport frontal','aRack aCurl'),['CARDIO',1,'bike']]],
   ['Frenada i força posterior',[pair('Maluc i frontissa','aGate aHinge',true),pair('Control lateral i soli','aBrake aSole'),pair('Força de maluc','aTrap aBand'),pair('Trineu · anada i tornada','aBack aForward')]],
   ['Coordinació i força diagonal',[pair('Base i espatlla','aFoot aW',true),pair('Equilibri i press','aDrive aRear'),pair('Tracció vertical i tríceps','aLat aTriceps'),pair('Complex a terra','aBear aSit'),['CARDIO',1,'bike']]],
   ['Preparació de pista',[pair('Marxa i defensa','aPulse aCourt',true)]]
 ]]);
 const matMoves={
   heels:['Heel taps 90/90','Genolls sobre els malucs. Toca el terra amb un taló i alterna sense arquejar.'],
   scissor:['Tisores verticals','Cames altes i estirades. Alterna baixades curtes amb la lumbar recolzada.'],
   tuck:['Tuck-up','Acosta pit i genolls i obre’t a poc a poc sense perdre el suport lumbar.'],
   press:['Pressió creuada 90/90','Pressiona mà i genoll oposats mentre estires l’altra cama. Alterna.'],
   reach:['Crunch cap als peus','Cames amunt, eleva les escàpules i arriba cap als turmells sense estirar el coll.'],
   side:['Tocs laterals de taló','Genolls flexionats i espatlles elevades. Arriba a un taló i després a l’altre.'],
   twist:['Rotació asseguda','Talons a terra. Inclina’t lleument enrere i gira les costelles a cada costat.'],
   curl:['Crunch diagonal','Acosta una espatlla al genoll contrari amb els peus a terra. Alterna.'],
   pulse:['Crunch amb pausa','Aixeca les escàpules, expira durant dos segons i baixa lentament.'],
   march:['Pont amb marxa','Maluc amunt. Separa un peu uns centímetres i alterna amb la pelvis estable.'],
   long:['Planxa de palanca llarga','Colzes lleument avançats. Prem glutis. Apropa els colzes si perds la posició.'],
   out:['Planxa amb passos laterals','Des dels avantbraços, obre i tanca un peu cada vegada. No saltis.'],
   saw:['Planxa alta amb abast','Allarga un braç endavant i alterna amb els peus separats.'],
   cross:['Escalador creuat lent','En planxa alta, porta el genoll cap al colze contrari sense rebot. Alterna.'],
   bear:['Ós isomètric','Mans sota espatlles i genolls sota malucs. Separa els genolls dos dits del terra.'],
   dog:['Bird dog → colze i genoll','En quadrupèdia allarga braç i cama oposats i ajunta’ls a sota. Alterna.'],
   plank:['Planxa dofí','Avantbraços a terra. Eleva el maluc en V i torna fins que el cos quedi alineat.'],
   lower:['Descens doble de cames','Baixa les dues cames només fins on la lumbar segueixi recolzada. Flexiona si cal.'],
   rock:['Barqueta estàtica','Assegut, esquena llarga i braços endavant. Eleva els peus o deixa les puntes a terra.'],
   knees:['Parabrises amb genolls flexionats','Boca amunt, genolls junts. Inclina’ls poc a cada costat sense aixecar les espatlles.']
 };
 function matPair(name,cue){
   return ['esquerre','dret'].map(side=>[name+' · costat '+side,'Avantbraç '+side+' a terra. '+cue]);
 }
 const dips=matPair('Planxa lateral amb descens','Baixa el maluc uns centímetres i torna a pujar.'),
       rotate=matPair('Planxa lateral amb rotació','Passa el braç lliure sota les costelles i torna a obrir.'),
       star=matPair('Planxa lateral amb abast','Estira el braç lliure per damunt del cap. Mantén el maluc alt.');
 const circuit=(...items)=>items.map(item=>typeof item==='string'?matMoves[item]:item);
 const finishes=[
   circuit('press','reach','scissor','side',...dips,'out','dog','long','bear'),
   circuit('tuck','heels','curl','march','knees','twist','rock','cross','saw','plank'),
   circuit('pulse','lower','press','curl',...star,'dog','bear','out','long'),
   circuit('scissor','tuck','side','reach',...rotate,'cross','plank','saw','bear'),
   circuit('heels','press','pulse','knees','march','curl','twist','rock','dog','out')
 ];
 const weeks=defs.map(([slug,title,days])=>({slug,title,days:days.map(([focus,blocks],i)=>({id:'athletic-'+slug+'-'+(i+1),num:String(i+1),difficulty:null,title:focus,tone:slug==='titan'?'blue':'pink',source:'athletic-new',mesocycle:true,subtitle:title+' · '+(i===4?'1 activació · després bàsquet o cardio':i%2===0?'1 activació + 4 blocs':'1 activació + 2 blocs + 30 min cardio'),exercises:blocks.flatMap(([label,sets,keys],bi)=>keys.split(' ').map((key,j)=>{
 const [name,reps,metric,equipment,intent,tech]=library[key];const block=label==='CARDIO'?'CARDIO':String.fromCharCode(65+bi)+' · '+label;const contrast=label.startsWith('CONTRAST'),power=['jump','jumpUpper','throw','power'].includes(intent); const last=j===keys.split(' ').length-1;const prep=/MOBILITY|ACTIVATION/.test(label); const pause=label==='CARDIO'?0:contrast||power?120:prep?(last?30:10):last?90:20;
 const loadAdvice=(prep?'Activació: autocàrrega o resistència molt lleugera, sense fatiga. '+(intent==='controlLoad'?'Utilitza la KB més lleugera que puguis controlar.':''):advice[intent])+(equipment.includes('Landmine')?' Registra només kg de discos afegits, no el pes total de la barra.':'');
 return {key,name,reps,sets,block,group:block,code:String.fromCharCode(65+bi)+(j+1),equipment,optional:false,rest:pause,roundRest:label==='CARDIO'?0:contrast?120:prep?30:90,format:slug==='ares'&&label!=='CARDIO'?(prep?'superset d’activació':'superset'):contrast?'contrast · qualitat':prep?'triset d’activació':label==='CARDIO'?'cardio':'triset',intent,loadAdvice,metricCode:metric,cue:tech+' '+loadAdvice,setup:'Prepara material estable i espai suficient.',steps:[tech],tempo:power?'Moviment ràpid, descans complet; sense fallada.':'Execució controlada.',errors:'Atura si perds control, apareix dolor creixent, inflor o inestabilitat.',feel:'Treball muscular amb control.',progression:'Augmenta només una variable quan completes totes les rondes amb bona tècnica i recuperació; no augmentis càrrega i impacte simultàniament.'};
 }))}))}));
 weeks.find(w=>w.slug==='achilles').days.forEach((day,i)=>{
   day.core=mat;
   day.subtitle='ACHILLES · '+(i===4?'Activació → bàsquet o cardio':'Activació + 3 supersets'+(i%2?' + 30 min de bici':''))+' → 15 min de core';
 });
 weeks.find(w=>w.slug==='ares').days.forEach((day,i)=>{
   day.core=finishes[i];
   day.subtitle='ARES · '+(i===4?'Activació → bàsquet o cardio':'4 supersets inclosa l’activació'+(i%2?' + 30 min de bici':''))+' → 15 min de core';
 });
 const swaps={aBack:'suitcase',aForward:'carry',aDrive:'stepPrep',aBrake:'shift',aTrap:'dbhip',aRamp:'lower',aBear:'bird',aSit:'dead',drive:'stepPrep',boxdrive:'lower',boxside:'shift',sidestick:'shift',box:'squatcalf',pogo:'raise',stepjump:'lower',bound:'shift',sand:'carry',carry:'suitcase',suitcase:'carry',crawl:'bird',commando:'ren',hipth:'dbhip',bench:'floorpress',push:'floorpress',throw:'wallpush',slam:'bandchop',air:'bike',rower:'bike',row:'gorilla',pull:'row',lpress:'stepPrep',lclean:'press',sled:'lower',split:'lower',squat:'squatReach',front:'squatReach',ab:'dead',lrdl:'good',bear:'bird',walk:'bird',drag:'pallof',step:'stepPrep',leg:'lower',ham:'glute',calf:'raise',soleus:'raise',stop:'balance',foot:'calfPrep',ankleHip:'ank',latreach:'hip',scapPush:'bandpress',extrot:'lightrow'};
 for(const day of weeks.flatMap(w=>w.days))for(const e of day.exercises){
   const key=swaps[e.key];if(!key)continue;
   const [name,reps,metricCode,equipment,intent,tech]=library[key];
   const loadAdvice=e.block.includes('ACTIVATION')?'Molt suau, sense fatiga.':advice[intent];
   e.alternative={...e,key,name,reps,metricCode,equipment,intent,loadAdvice,steps:[tech],cue:tech+' '+loadAdvice,tempo:'Controla el moviment i mantén el ritme còmode.'};
 }
 return weeks;
})();

const ROUTINE_LEVELS=[{n:1,name:'Recovery'},{n:2,name:'Foundation'},{n:3,name:'Build'},{n:4,name:'Performance'},{n:5,name:'Peak'}];
const ROUTINE_CATALOG=(()=>{
 const clone=x=>JSON.parse(JSON.stringify(x)),lookup=new Map();
 [...MONTH3.days,...MESO_DEC.days,...DAYS].forEach(d=>d.exercises.forEach(e=>{let k=e.name.toLowerCase();if(!lookup.has(k))lookup.set(k,e);}));
 const templates=[["forge","FORGE · cames + empenta",false,[["Força vertical","Back Squat|8","Leg extension unilateral|12 / cama","Wall Sit|30 s"],["Cadena posterior","Barbell Hip Thrust|8","Hamstring Slide|12","Glute Bridge with feet on the wall|15"],["Pit","DB bench press|8","Single Arm DB Bench Press|12 / costat","Incline push-up|12–15"],["Turmell","Seated soleus raise|12","Single-leg calf raise|12 / cama","Iso Single Leg Calf raise Hold|25 s / cama"],["Espatlla i tronc","DB shoulder press|8","Band Face Pull|15","Dead bug|10 / costat"]]],["engine","ENGINE · tracció + motor",true,[["Tracció","Lat pulldown|8","Single arm bench row|12 / costat","Band Face Pull|15–20"],["Cadena posterior","Staggered RDL 1DB contralateral|8 / cama","Hamstring Slide|12","Glute Bridge with feet on the wall|15"],["Braços i tronc","DB hammer curl|8","Pallof press|12 / costat","Side plank|30 s / costat"]]],["axis","AXIS · unilateral + lateral",false,[["Unilateral","Bulgarian Split Squat|8 / cama","Step-up → knee drive|10 / cama","Single-leg balance reach|5 / direcció / cama"],["Lateral","Lateral Lunge carregat|8 / costat","Cossack Squat|10 / costat","Side Plank Hip Abduction (on knee)|10 / costat"],["Pit i esquena","Single arm bench row|8 / costat","DB bench press|12","High Plank Shoulder Tap|12 / costat"],["Genoll i peu","Leg extension unilateral|10 / cama","Single-leg calf raise|12 / cama","Iso Single Leg Calf raise Hold|25 s / cama"],["Braços i core","DB hammer curl|8","Pallof press|12 / costat","Dead bug|10 / costat"]]],["prime","PRIME · tren superior + motor",true,[["Empenta","DB bench press|8","Half-kneeling DB shoulder press|12 / costat","Incline push-up|12–15"],["Tracció","Seated cable row|8","DB Pull Over|12","Band Face Pull|15–20"],["Peu i tronc","Seated soleus raise|12","Pallof press|12 / costat","Side plank|30 s / costat"]]]];
 templates.push(["flow","FLOW · mobilitat, core + motor",true,[["Control i maluc","Staggered RDL 1DB contralateral|8 / cama","Glute Bridge with feet on the wall|12","Single-leg balance reach|5 / direcció / cama"],["Tracció i postura","Seated cable row|8","Band Face Pull|12–15","High Plank Shoulder Tap|8 / costat"],["Peu i tronc","Seated soleus raise|10–12","Single-leg calf raise|10 / cama","Side plank|20–30 s / costat"]]]);
 const tones={1:'blue',2:'green',3:'yellow',4:'pink'};
 function ex(spec,block,sets,index,level,contrast=false){
  const [name,reps]=spec.split('|'),old=lookup.get(name.toLowerCase())||{},cue=old.cue||'Recolza l’esquena a la paret, mantén un angle tolerable i respira.';
  const end=level===4?120:level===1?60:90, effort=level===1?'Molt suau':level===2?'Càrrega moderada; acaba podent fer 4–5 reps més':level===3?'Càrrega exigent; acaba podent fer 3 reps més':'Càrrega alta controlada; acaba podent fer 2 reps més';
  const e={...clone(old),name:old.name||name,reps,sets,block,group:block,code:'',optional:false,format:contrast?'contrast · qualitat':'triset',equipment:old.equipment||'Paret',rest:contrast?120:index===2?end:15,roundRest:contrast?120:end,cue:cue+' '+(contrast?'Conserva velocitat i recepció; no busquis fatiga.':(index===0?'Principal: càrrega exigent controlada. ':index===1?'Complement: càrrega més lleugera o dificultat moderada. ':'Final: autocàrrega, isometria o resistència baixa. ')+effort+'.'),setup:'Prepara el material i espai.',steps:[cue],tempo:contrast?'Reset i recuperació entre salts.':'Baixada controlada; pujada amb intenció.',errors:'Atura si perds control, apareix dolor creixent o inestabilitat.',feel:'Fatiga muscular, no dolor articular.',progression:'Tria els kg segons el marge de repeticions indicat. Quan completes totes les rondes amb bona tècnica i el genoll respon bé l’endemà, puja una mica la càrrega o les repeticions; no les dues alhora.'};delete e.intervals;delete e.reaction;delete e.machine;return e;
 }
 const warm=()=>['Banded Ankle Mobility|8 / costat','Hip internal rotation top 3|6 / costat','Glute Bridge with feet on the wall|8'].map((s,i)=>({...ex(s,'PREPARACIÓ · 2 rondes',2,i,1),rest:0,format:'mobilitat / activació'}));
 const bike=(l,slug)=>({...ex('Bike steady|'+(l===1?20:l===2?25:30)+' min','CARDIO',1,0,l),cue:slug==='prime'||slug==='flow'?'Ritme còmode. No acumulis aquesta sessió amb bàsquet.':l===4?'Ritme sostingut i exigent, acaba amb 3 min fàcils.':'Ritme continu i conversacional.',rest:0,roundRest:0,format:'cardio continu'});
 function blocks(groups,rounds,l,slug){return groups.flatMap(([label,...items],i)=>items.map((spec,j)=>{const contrast=l===4&&i===0&&['forge','axis'].includes(slug),letter=String.fromCharCode(65+i),block=letter+' · '+(contrast?'CONTRAST · ':'SUPERSET · ')+label;return {...ex(spec,block,rounds,j,l,contrast),code:letter+(j+1)};}));}
 function make(t,l){const [slug,title,cardio,base]=t,groups=clone(base),rounds=l===2||slug==='flow'?2:3;
  if(l===2&&slug==='forge')groups[0]=['Força vertical','Goblet squat|8','Leg extension unilateral|10 / cama','Wall Sit|20 s'];
  if(l===2&&slug==='axis')groups[0]=['Unilateral','Bulgarian Split Squat|6 / cama','Step-up → knee drive|8 / cama','Single-leg balance reach|4 / direcció / cama'];
  if(l===2&&slug==='engine')groups[0]=['Tracció','Lat pulldown|8','Single arm bench row|10 / costat','Band Face Pull|12–15'];
  if(l===4&&slug==='engine')groups[0]=['Tracció','Close Grip Pull Up|5–8','Single arm bench row|12 / costat','Band Face Pull|15–20'];
  if(l===4&&slug==='prime')groups[0]=['Empenta','DB bench press|6–8','Half-kneeling DB shoulder press|10–12 / costat','Incline push-up|15–18'];
  if(l===4&&slug==='flow')groups[1]=['Tracció i postura','Close Grip Pull Up|5–6','Band Face Pull|15','High Plank Shoulder Tap|10 / costat'];
  if(l===4&&slug==='forge')groups[0]=['Contrast vertical','CMJ → Stick|3','Back Squat|5–6','Pogo Jumps|8–10 contactes'];
  if(l===4&&slug==='axis')groups[0]=['Contrast unilateral','Step Up Jump|2–3 / cama','Barbell Step Ups|5–6 / cama','Iso Single Leg Calf raise Hold|20 s / cama'];
  return {id:'routine-'+l+'-'+slug,num:l+'/5',difficulty:l,title,tone:tones[l],source:'olympus-new',mesocycle:true,subtitle:(cardio?'3 supersets + cardio':'5 supersets')+' · '+rounds+' rondes'+(slug==='flow'?' · alternativa si no hi ha bàsquet':''),exercises:[...warm(),...blocks(groups,rounds,slug==='flow'?Math.min(l,3):l,slug),...(cardio?[bike(l,slug)]:[])]};
 }
 const reset={id:'routine-1-reset',num:'1/5',difficulty:1,title:'RESET · mobilitat + control',tone:'blue',source:'olympus-new',mesocycle:true,subtitle:'3 blocs suaus + cardio · recuperació',exercises:[...blocks([['Mobilitat','Banded Ankle Mobility|8 / costat','Hip internal rotation top 3|6 / costat','Cat Cow|8'],['Control','Glute Bridge with feet on the wall|10','Single-leg balance reach|5 / direcció / cama','Single-leg calf raise|10 / cama'],['Core','Dead bug|8 / costat','Side plank|20 s / costat','Band Face Pull|12']],2,1,'reset'),bike(1,'prime')]};
 const archive=(d,id,l,label)=>({...clone(d),id,source:d.source||'archive',difficulty:l,archive:true,mesocycle:true,tone:tones[l],num:l+'/5',subtitle:label+' · '+d.subtitle});
 return [reset,...PHYSIO_MONTH1,...PHYSIO_MONTH2,...ATHLETIC_WEEKS.flatMap(w=>w.days),...[2,3,4].flatMap(l=>templates.map(t=>({...make(t,l),archive:true}))),...DAYS.map(d=>({...archive(d,d.id,4,'Olympus V6 anterior'),mesocycle:false})),...MESO_DEC.days.filter(d=>d.num!=='DV').map((d,i)=>archive(d,'archive-base-'+i,2,'Olympus base anterior')),...MONTH3.days.map((d,i)=>archive(d,'archive-m3-'+i,d.proposed?3:4,d.proposed?'Complement Olympus · proposta':'Fisio mes 3 · captura original; dosis orientatives'))];
})();

/* Historical routine IDs remain in ROUTINE_CATALOG solely for compatibility with saved sessions. Retired weeks are not selectable. */
/* Weekly plans are reusable templates; no calendar records are generated. */
const WEEKLY_PLANS=(()=>{
 const slots=['Dilluns','Dimarts','Dimecres','Dijous','Divendres'];
 const make=(id,title,level,ids,description,options={})=>({id,title,level,description,...options,days:ids.map((routineId,i)=>({label:slots[i]||'Sessió '+(i+1),routineId,...(i===4&&id.startsWith('week-athletic-')?{note:'Bàsquet o cardio lliure després de l’activació.'}:{})}))});
 return [
  ...ATHLETIC_WEEKS.map(w=>make('week-athletic-'+w.slug,w.title,null,w.days.map(d=>d.id),w.slug==='ares'?'DL–DJ · 1 parella d’activació i 3 de treball. DT/DJ · 30 min de bici. DV · activació i pista o cardio. Cada dia, un circuit diferent de core de 15 min.':w.slug==='achilles'?'DL–DJ · 4 blocs amb activació inclosa. DT/DJ · també 30 min de bici. DV · activació i pista o cardio. Acaba cada dia amb 15 min de core a terra.':'DL/DC · activació + 4 blocs. DT/DJ · activació + 2 blocs + 30 min de cardio. DV · només activació. Dosis suggerides, no prescripció del fisio.')),
  make('week-athlete','ATHLETE ORIGINAL · Force / Complex / Spring / Brake',4,['day1','day2','day3','day4'],'4 sessions V6 originals de 90 min. Divendres bàsquet, sense sessió extra.'),
  make('week-physio-1','FISIO · Mes 1',2,PHYSIO_MONTH1.map(d=>d.id),'19–23 octubre 2026 · exercicis i rondes originals. Respiració DL/DC/DV, foot core DT/DJ. Dosis pendents de la pauta; dimarts la captura acaba al bloc C3.'),
  make('week-physio-2','FISIO · Mes 2',3,PHYSIO_MONTH2.map(d=>d.id),'9–13 novembre 2026 · Respiració DL/DC/DV i FOOT CORE DT/DJ. Dosis pendents; dimarts Mobility parcial (A1–A3 i rondes no visibles). Nivell 3/5 orientatiu.'),
  make('week-physio-3','FISIO · Mes 3 parcial',4,['archive-m3-0','archive-m3-1','archive-m3-2','archive-m3-3','archive-m3-4'],'3 captures del fisio i 2 complements Olympus; no és la setmana original completa.'),
 ];
})();
