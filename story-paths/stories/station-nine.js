// ============================================================
// ECHO STORY PATHS - STORY: SIGNAL FROM STATION NINE
// Copyright 2025 Asa Hartz Games - FREE for the community
// How to write a story is explained in stories/README.md.
// ============================================================

window.ECHO_STORIES = window.ECHO_STORIES || [];

window.ECHO_STORIES.push({
    id: 'stationNine',
    title: 'Signal from Station Nine',
    about: 'something is knocking on the outside of a space station',
    names: ['hum', 'okafor', 'captain', 'whale', 'calf'],
    hears: ['station', 'station nine', 'signal', 'space', 'nine'],
    start: 'wake',
    endings: ['the Careful Ending', 'the Gift Ending', 'the Homecoming Ending', 'the Stowaway Ending'],
    scenes: {
        wake: {
            place: 'a sleep pod on a quiet space station',
            sound: 'beep',
            text: [
                'A sleep pod hisses open. Cold air pours in. An alarm is beeping, politely, the way an alarm beeps when it does not want to make a fuss.',
                'A soft voice fills the room. Good morning. I am Hum, the station computer. I am sorry to wake you. You are the only crew member I could rouse.',
                'Something is knocking on the outside of Station Nine. We are very far from anything that should be able to knock.'
            ],
            choices: [
                { label: 'go straight to the airlock', hears: ['airlock', 'air lock', 'straight', 'door', 'go'], to: 'airlock' },
                { label: 'ask Hum to check the cameras', hears: ['camera', 'cameras', 'check', 'hum', 'ask', 'look'], to: 'cameras' }
            ]
        },
        cameras: {
            place: 'a dim control room full of quiet screens',
            text: [
                'Hum hesitates. The cameras on that side are dark, it says. Something has been gently draining our power. Not much. Like sipping.',
                'There is also a signal. It is coming from right outside the hull. It is not words. It is more like, Hum pauses, a song made of pulses.'
            ],
            choices: [
                { label: 'listen to the signal', hears: ['listen', 'signal', 'song', 'pulses', 'hear', 'play'], to: 'signal' },
                { label: 'go to the airlock', hears: ['airlock', 'air lock', 'go', 'door'], to: 'airlock' }
            ]
        },
        signal: {
            place: 'a control room with an alien signal playing softly',
            sound: 'beep',
            text: [
                'Hum plays the signal through the speakers. Beep. Beep beep. Beep beep beep, then a pause, then the same again, but higher.',
                'It is counting, Hum says, wonder in its voice. Then it changes. The beeps go slow and low, and wobble, like someone shivering.',
                'I think, says Hum carefully, that it is asking for something.'
            ],
            choices: [
                { label: 'knock back on the wall in the same rhythm', hears: ['knock', 'back', 'wall', 'rhythm', 'tap', 'answer'], to: 'knockback', sets: 'understood' },
                { label: 'go to the airlock', hears: ['airlock', 'air lock', 'go', 'door'], to: 'airlock', sets: 'understood' }
            ]
        },
        airlock: {
            place: 'a narrow airlock corridor with a heavy outer door',
            sound: 'knock',
            text: [
                'The airlock is cold. Your breath clouds in front of you.',
                'Knock. Knock. Knock. From the other side of the outer door. Not hard. Almost shy.',
                'Hum speaks quietly. The captain is still asleep in pod two. I could wake her. Or you could decide.'
            ],
            choices: [
                { label: 'open the outer door', hears: ['open', 'outer', 'let', 'in'], to: 'open' },
                { label: 'tap back on the wall', hears: ['tap', 'knock', 'back', 'wall', 'answer'], to: 'knockback' },
                { label: 'wake the captain', hears: ['wake', 'captain', 'pod', 'okafor'], to: 'captain' }
            ]
        },
        captain: {
            place: 'a sleep pod bay with a groggy captain',
            text: [
                'Captain Okafor sits up, squinting, her hair flat on one side. Something is knocking, you tell her.',
                'She is quiet for a long moment. My grandmother had a rule, she says. Never open the door to things that knock in the night.',
                'Then again, she adds, my grandmother never lived in space.'
            ],
            choices: [
                { label: 'follow the rule and wait it out', hears: ['follow', 'rule', 'wait', 'stay', 'safe', 'agree'], to: 'careful' },
                { label: 'say it might be friendly', hears: ['friendly', 'might', 'argue', 'maybe', 'try', 'answer'], to: 'knockback' }
            ]
        },
        knockback: {
            place: 'a station corridor, tapping softly on the hull',
            sound: 'knock',
            text: [
                'You tap on the wall. Three taps.',
                'Three taps answer, right away, eager. Then a slow pattern, over and over.',
                'Hum translates, slowly, uncertain. Lost. Small. Cold. Then, after a moment: Warm in there?'
            ],
            choices: [
                { label: 'open the door and let it in', hears: ['open', 'let', 'in', 'door', 'warm'], to: 'open' },
                { label: 'share power with it through the hull', hears: ['share', 'power', 'hull', 'give', 'energy'], to: 'gift' }
            ]
        },
        open: {
            place: 'an airlock filling with soft drifting light',
            text: function (flags) {
                const lines = ['The outer door slides open. There is no rush of air, because something is filling the doorway.'];
                lines.push('It is light. Soft blue light, shaped something like a fish, and something like a cloud, and about the size of a pony.');
                if (flags.understood) lines.push('It hums the counting song, and you realize the beeps were its voice all along.');
                lines.push('It drifts in and presses against you, warm as a bath. Hum whispers. I believe, it says, this is a baby.');
                return lines;
            },
            choices: [
                { label: 'guide it back home', hears: ['guide', 'home', 'back', 'mother', 'return', 'family'], to: 'homecoming' },
                { label: 'let it stay on the station', hears: ['stay', 'keep', 'pet', 'station', 'let it stay'], to: 'stowaway' }
            ]
        },

        // ---------------- ENDINGS ----------------

        careful: {
            ending: 'the Careful Ending',
            text: [
                'You and the captain sit together in the dark and wait. The knocking goes on for an hour. Then it stops.',
                'Hum keeps a recording of the last thing it heard. A slow, low, wobbling pulse, getting quieter, moving away.',
                'You were safe. Everyone was safe. But some nights, years later, you play that recording, and wonder.'
            ]
        },
        gift: {
            ending: 'the Gift Ending',
            text: [
                'You tell Hum to send warmth through the hull. The lights dim. The heaters sigh.',
                'Outside, something begins to glow. The tapping turns to a song, a real song now, and far off in the dark, a much bigger song answers it.',
                'Hum gasps, if a computer can gasp. Something enormous is passing the station, light as a city. A mother, finding her child.',
                'As they leave, every battery on Station Nine fills to the top, and stays that way. Hum says the readings will not go down. It has been a century. They still have not.'
            ]
        },
        homecoming: {
            ending: 'the Homecoming Ending',
            text: [
                'You ask Hum to flash every light on the station, on and off, in the counting rhythm.',
                'For a while, nothing. Then, far away, the dark answers: a huge slow glow, pulsing back.',
                'The little one swims out of the airlock toward it, looping twice around the station like it is saying thank you.',
                'Captain Okafor stumbles into the corridor just in time to see two lights, one huge and one small, drift away together. Well, she says. I am not putting that in the report.'
            ]
        },
        stowaway: {
            ending: 'the Stowaway Ending',
            text: [
                'You cannot say no to that face. If it is a face. Hum agrees, quietly, that it is a very good face.',
                'The little light curls up around the reactor like a cat on a radiator and starts to purr. Station Nine has never run so smoothly.',
                'In the morning, Captain Okafor walks into the control room and finds a glowing blue creature asleep in her chair.',
                'She looks at it. She looks at you. She sighs. Fine, she says. But you are walking it.'
            ]
        }
    }
});
