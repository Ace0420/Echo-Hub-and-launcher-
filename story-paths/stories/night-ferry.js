// ============================================================
// ECHO STORY PATHS - STORY: THE NIGHT FERRY
// Copyright 2025 Asa Hartz Games - FREE for the community
// How to write a story is explained at the top of
// stories/README.md. Each story is one file like this one.
// ============================================================

window.ECHO_STORIES = window.ECHO_STORIES || [];

window.ECHO_STORIES.push({
    id: 'nightFerry',
    title: 'The Night Ferry',
    about: 'a gentle mystery on a ferry in the fog',
    names: ['mara', 'tobias', 'biscuit'],
    hears: ['ferry', 'night ferry', 'boat', 'fog'],
    start: 'bench',
    scenes: {
        bench: {
            place: 'a wooden bench below deck on a small ferry at night',
            sound: 'foghorn',
            text: [
                'You wake on a wooden bench. The whole room is rocking, gently, like a cradle.',
                'A foghorn moans somewhere above you. You are on a boat, at night, and you do not remember getting on.',
                'In your coat pocket is a brass ticket. It hums, very softly, when you hold it.',
                'Footsteps pace on the deck overhead. Down the hall, a radio crackles.'
            ],
            choices: [
                { label: 'go up to the deck', hears: ['deck', 'up', 'upstairs', 'footsteps', 'stairs'], to: 'deck' },
                { label: 'follow the radio', hears: ['radio', 'hall', 'hallway', 'crackle'], to: 'radio' }
            ]
        },
        deck: {
            place: 'the open deck of a small ferry in thick night fog',
            text: [
                'Cold wet air slaps your face. The fog is so thick it feels like walking into a cloud.',
                'A woman speaks from the railing. Her voice is low and amused. I am Mara. I run this ferry.',
                'She hears the ticket humming in your pocket and goes quiet. Nobody has carried one of those in years, she says.',
                'This ferry crosses once a year, she tells you. It carries what people have lost. Tonight the fog is bad, and I could use a second pair of ears.'
            ],
            choices: [
                { label: 'help Mara steer', hears: ['steer', 'wheel', 'mara', 'drive'], to: 'wheel' },
                { label: 'search the cargo hold', hears: ['search', 'hold', 'cargo', 'look'], to: 'hold' }
            ]
        },
        radio: {
            place: 'a narrow ship cabin with an old crackling radio',
            text: [
                'The hall ends in a tiny cabin. It smells of coffee that was made a very long time ago.',
                'An old radio sits on a shelf. Through the hiss, a man\'s voice repeats the same words.',
                'Ferry, ferry, this is the lighthouse. Can anyone hear me? Ferry, please answer.'
            ],
            choices: [
                { label: 'answer the radio', hears: ['answer', 'talk', 'reply', 'radio', 'speak', 'yes'], to: 'answer' },
                { label: 'leave it and go up to the deck', hears: ['leave', 'deck', 'up', 'upstairs', 'go'], to: 'deck' }
            ]
        },
        answer: {
            place: 'a ship cabin, talking on an old radio',
            text: [
                'You press the button and say hello. The voice laughs with relief.',
                'My name is Tobias. I keep the lighthouse. Listen close, because the fog out there is hungry.',
                'When you hear the bell ring three times, turn left. Left, toward my light. Anything else, and the fog will keep you.'
            ],
            choices: [
                { label: 'run up and tell the ferryman', hears: ['run', 'tell', 'ferryman', 'deck', 'up', 'go'], to: 'wheel' },
                { label: 'keep Tobias talking', hears: ['keep', 'talking', 'tobias', 'stay', 'ask', 'more'], to: 'tobias' }
            ]
        },
        tobias: {
            place: 'a ship cabin, a quiet voice on the radio',
            text: [
                'You ask about the ticket. Tobias goes quiet for a moment.',
                'Whoever holds that ticket gets one lost thing back, he says. Just one.',
                'Years ago I lost my dog, Biscuit, off these rocks. Best dog that ever lived. Snored like a tractor.',
                'I am not asking you to use it for him. But if you did, I would never forget it.'
            ],
            choices: [
                { label: 'promise to bring Biscuit home', hears: ['promise', 'biscuit', 'dog', 'yes', 'okay', 'i will'], to: 'wheel', sets: 'promised' },
                { label: 'tell him you will think about it', hears: ['think', 'maybe', 'later', 'decide', 'not sure'], to: 'wheel' }
            ]
        },
        hold: {
            place: 'a dark cargo hold full of old lost things',
            text: [
                'You climb down into the hold. It is full of lost things, and every one of them hums, like your ticket.',
                'You hear the soft clatter of umbrellas, the rustle of letters that were never sent, and one single sock, being dramatic about it.',
                'Then, through it all, a music box starts to play. You know this tune. Somebody used to sing it to you.'
            ],
            choices: [
                { label: 'open the music box', hears: ['open', 'music', 'box', 'tune', 'song'], to: 'musicbox' },
                { label: 'go back up and help steer', hears: ['back', 'up', 'steer', 'wheel', 'leave'], to: 'wheel' }
            ]
        },
        musicbox: {
            place: 'the corner of a dark cargo hold, beside a music box',
            text: [
                'The lid opens with a tiny click. The tune grows warmer, and for a moment you can almost remember the face of the person who sang it.',
                'Inside the box is a small iron key. It is warm, as if someone was just holding it.',
                'Your ticket hums louder, as if it approves.'
            ],
            choices: [
                { label: 'take the key', hears: ['take', 'key', 'grab', 'pocket', 'yes'], to: 'wheel', sets: 'key' },
                { label: 'leave it where it is', hears: ['leave', 'no', 'close', 'not'], to: 'wheel' }
            ]
        },
        wheel: {
            place: 'the wheelhouse of a ferry in thick fog',
            sound: 'bell',
            text: [
                'You find Mara at the wheel. The fog presses against the windows like a curious animal.',
                'Quiet, she says. Listen.',
                'Out in the dark, a bell rings. Once. Twice. Three times.',
                'Mara looks at you. You have the better ears tonight, she says. Which way?'
            ],
            choices: [
                { label: 'turn left', hears: ['left', 'port', 'light', 'lighthouse'], to: 'harbor' },
                { label: 'turn right', hears: ['right', 'write', 'starboard'], to: 'fog' },
                { label: 'go straight ahead', hears: ['straight', 'ahead', 'forward', 'keep going'], to: 'fog' }
            ]
        },
        fog: {
            place: 'a ferry drifting deep in silent fog',
            text: [
                'The ferry turns, and the fog closes behind you like a curtain.',
                'The engine goes quiet. Then the water goes quiet. Then everything does.',
                'Very far away, you think you hear a voice calling. Or maybe it is only the fog, pretending.'
            ],
            choices: [
                { label: 'shout as loud as you can', hears: ['shout', 'call', 'yell', 'scream', 'loud'], to: 'found' },
                { label: 'stay silent and drift', hears: ['silent', 'quiet', 'drift', 'wait', 'nothing', 'stay'], to: 'drift' }
            ]
        },
        found: {
            place: 'a ferry in fog as a lighthouse beam breaks through',
            sound: 'foghorn',
            text: [
                'You shout until your throat burns. For a long moment, nothing.',
                'Then a beam of light sweeps across the water, and a foghorn answers you.',
                'There you are, Mara mutters, swinging the wheel hard. Never let anyone tell you yelling does not solve problems.'
            ],
            choices: [
                { label: 'follow the light into the harbor', hears: ['follow', 'light', 'harbor', 'go', 'yes', 'continue'], to: 'harbor' },
                { label: 'hold the ticket up to the light', hears: ['ticket', 'hold', 'up', 'show'], to: 'harbor' }
            ]
        },
        harbor: {
            place: 'a quiet harbor lit by hundreds of hanging lanterns',
            text: [
                'The fog peels away, and the ferry glides into a harbor made of lantern light.',
                'Mara ties the rope and turns to you. This is where the ticket works, she says. Hold it up, and say what should come home.',
                'The ticket is humming so hard now it tickles your hand.'
            ],
            choices: [
                { label: 'ask for something of your own', hears: ['mine', 'my own', 'myself', 'me', 'own'], to: 'mine' },
                { label: 'bring Biscuit home to Tobias', hears: ['biscuit', 'dog', 'tobias', 'promise'], to: 'biscuit', needs: 'promised' },
                { label: 'give the ticket to Mara', hears: ['give', 'mara', 'her', 'ferryman'], to: 'keeper' }
            ]
        },

        // ---------------- ENDINGS ----------------

        drift: {
            ending: 'the Quiet Ending',
            text: [
                'You let the quiet hold you. It is not frightening. It is like the moment just before sleep.',
                'When you open your eyes, you are on your own couch at home. It is morning. A bird is complaining outside.',
                'Your pocket is empty. But somewhere, very faintly, you can still hear a foghorn.'
            ]
        },
        mine: {
            ending: 'the Remembering Ending',
            text: function (flags) {
                if (flags.key) {
                    return [
                        'You hold up the ticket, and the iron key in your pocket grows warm.',
                        'The tune from the music box rises from every lantern in the harbor at once, and you remember. Her name. Her kitchen. The way she hummed while she worked.',
                        'You did not get back a thing. You got back a person, the way she lives in you. The ticket goes quiet, its job done.'
                    ];
                }
                return [
                    'You hold up the ticket and think of everything you have ever lost.',
                    'Something small drops into your palm. A button. Blue, with a chipped edge. From your favorite coat, when you were six.',
                    'It is such a small thing. You are surprised how hard you laugh, and how much your eyes sting.'
                ];
            }
        },
        biscuit: {
            ending: 'the Kind Ending',
            text: [
                'You hold up the ticket and say the name. Biscuit.',
                'From the end of the dock comes the sound of paws, a lot of paws for one dog, and a bark that could wake a whole town.',
                'A large, wet, extremely happy dog thunders past you and down the shore toward the lighthouse.',
                'Over the radio in the wheelhouse, you hear a man start to laugh, and then he cannot stop.'
            ]
        },
        keeper: {
            ending: 'the Keeper\'s Ending',
            text: [
                'You hold the ticket out to Mara. She stares at it for a long time.',
                'I have not been home in a hundred years, she says softly. She takes it, and steps onto the dock, and the lanterns lean toward her like old friends.',
                'Over her shoulder she calls back. The wheel is yours now. Mind the fog. Listen for the bell.',
                'And you do. Once a year, for a very long time.'
            ]
        }
    }
});
