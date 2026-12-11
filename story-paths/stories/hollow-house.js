// ============================================================
// ECHO STORY PATHS - STORY: THE HOLLOW HOUSE
// Copyright 2025 Asa Hartz Games - FREE for the community
// How to write a story is explained in stories/README.md.
// ============================================================

window.ECHO_STORIES = window.ECHO_STORIES || [];

window.ECHO_STORIES.push({
    id: 'hollowHouse',
    title: 'The Hollow House',
    about: 'a spooky night in a house that is not as empty as it sounds',
    names: ['edith', 'pip'],
    hears: ['hollow', 'hollow house', 'house', 'spooky', 'ghost', 'haunted'],
    start: 'porch',
    endings: ['the Long Night Ending', 'the Song Ending', 'the Party Ending', 'the Polite Ending'],
    scenes: {
        porch: {
            place: 'a sagging wooden porch in a rainstorm at night',
            sound: 'wind',
            text: [
                'Your car coughed, sputtered, and died on a back road, miles from anywhere. Then the rain started.',
                'There is one house with a light on. You are standing on its porch now, dripping.',
                'The front door is already open, just a crack. From somewhere inside, a piano plays one note. Over, and over, and over.'
            ],
            choices: [
                { label: 'knock on the door', hears: ['knock', 'door', 'polite', 'politely'], to: 'knock' },
                { label: 'walk right in', hears: ['walk', 'in', 'inside', 'enter', 'push'], to: 'hall' }
            ]
        },
        knock: {
            place: 'the doorway of an old house in the rain',
            sound: 'knock',
            text: [
                'You knock three times.',
                'From inside, three knocks answer you. Slower. Heavier.',
                'The door swings open by itself, and a thin, cold voice drifts out. Wipe your feet, please.'
            ],
            choices: [
                { label: 'wipe your feet and go in', hears: ['wipe', 'feet', 'go in', 'inside', 'enter', 'yes'], to: 'hall', sets: 'polite' },
                { label: 'run back to the car', hears: ['run', 'car', 'back', 'leave', 'nope', 'no'], to: 'car' }
            ]
        },
        car: {
            place: 'inside a dead car in heavy rain at night',
            text: [
                'You slam the car door and turn the key. Nothing. Not even a click.',
                'Then the radio turns on by itself. An old song, crackly, from long before you were born.',
                'Under the music, the same thin voice, very kind now. It is raining, dear. There is tea. Do come inside.'
            ],
            choices: [
                { label: 'go back to the house', hears: ['go', 'back', 'house', 'tea', 'inside', 'okay', 'fine'], to: 'hall', sets: 'polite' },
                { label: 'stay in the car until morning', hears: ['stay', 'car', 'morning', 'wait', 'hide', 'no'], to: 'longNight' }
            ]
        },
        hall: {
            place: 'a dark front hall that smells of lavender and dust',
            text: [
                'The hall is dark and smells of lavender and old dust.',
                'A grandfather clock ticks somewhere close by. You listen, and realize it is ticking backward.',
                'To one side, the piano is still playing its one lonely note. Upstairs, very softly, someone small is crying.'
            ],
            choices: [
                { label: 'go to the piano', hears: ['piano', 'note', 'music', 'parlor', 'side'], to: 'parlor' },
                { label: 'go upstairs to the crying', hears: ['upstairs', 'up', 'crying', 'stairs', 'small'], to: 'attic' }
            ]
        },
        parlor: {
            place: 'an old parlor with a dusty piano',
            text: [
                'You find the piano by following the note. The bench is ice cold. Nobody is sitting on it. Probably.',
                'The note stops. A voice beside your ear sighs. I am Edith. I used to know the rest of this song. Eighty years now, and I cannot remember how it goes.',
                'She sounds more sad than scary. Mostly.'
            ],
            choices: [
                { label: 'hum a tune to help her', hears: ['hum', 'tune', 'help her', 'sing', 'song'], to: 'edith', sets: 'song' },
                { label: 'ask what this house is', hears: ['ask', 'house', 'what', 'who', 'question'], to: 'edith' }
            ]
        },
        attic: {
            place: 'a cramped attic with a sloped ceiling and creaking boards',
            text: [
                'The stairs creak like they are complaining about you. At the top is a cramped attic, and the crying is coming from the corner.',
                'A small voice sniffles. I am Pip. I lost my marbles. All of them. Granny says that is a joke, but it is not funny, they are real marbles.',
                'Somewhere in the dark, you hear a single marble roll across the floor.'
            ],
            choices: [
                { label: 'help Pip find his marbles', hears: ['find', 'marbles', 'marble', 'pip', 'search', 'look'], to: 'marbles' },
                { label: 'go back down to the piano', hears: ['down', 'downstairs', 'piano', 'back', 'leave'], to: 'parlor' }
            ]
        },
        marbles: {
            place: 'an attic floor scattered with rolling glass marbles',
            text: [
                'You get down on your hands and knees and listen. Click. Roll. Click. You follow each sound and find them one by one.',
                'Under the trunk. Inside an old boot. One in a teacup, somehow.',
                'Pip gasps with joy, and the attic gets a little warmer. Thank you, he whispers. Granny Edith has not laughed in eighty years. Maybe tonight she will. Maybe we could all have a party.'
            ],
            choices: [
                { label: 'go downstairs to meet Granny Edith', hears: ['downstairs', 'down', 'granny', 'edith', 'meet', 'go'], to: 'edith', sets: 'pip' },
                { label: 'ask Pip about the party', hears: ['party', 'ask', 'pip', 'tell'], to: 'edith', sets: 'pip' }
            ]
        },
        edith: {
            place: 'a parlor gone cold, candles lighting by themselves',
            text: function (flags) {
                const lines = [
                    'One by one, the candles in the parlor light themselves. The air turns cold, and Edith is beside the piano.',
                    'This house has been waiting a long time for a guest, she says. Someone alive, with warm hands and a good ear.'
                ];
                if (flags.pip) lines.push('Pip comes clattering down the stairs behind you, his pockets jingling with marbles.');
                if (flags.song) lines.push('She is humming your tune under her breath, trying it out.');
                lines.push('So, dear. What shall we do with the rest of this night?');
                return lines;
            },
            choices: [
                { label: 'help Edith finish her song', hears: ['song', 'finish', 'play', 'piano', 'music', 'sing'], to: 'song' },
                { label: 'throw a party for the whole house', hears: ['party', 'throw', 'dance', 'everyone', 'whole house'], to: 'party', needs: 'pip' },
                { label: 'thank her and politely say goodnight', hears: ['thank', 'goodnight', 'good night', 'leave', 'bed', 'sleep'], to: 'polite' }
            ]
        },

        // ---------------- ENDINGS ----------------

        longNight: {
            ending: 'the Long Night Ending',
            text: [
                'You lock the doors and curl up in the back seat. All night, the radio plays softly, though the battery is dead.',
                'At dawn, the rain stops. You sit up and look toward the house.',
                'There is no house. Only an empty field, an old stone step, and a teacup sitting on it, still warm.'
            ]
        },
        song: {
            ending: 'the Song Ending',
            text: function (flags) {
                const lines = [];
                if (flags.song) {
                    lines.push('You hum your tune again, and this time Edith gasps. That is it, she cries. That is the bridge.');
                } else {
                    lines.push('You sit on the cold bench and play the note. Then you try the next note. Then the one after. Wrong, wrong, wrong. Then, suddenly, right.');
                }
                lines.push('The piano takes over by itself, and the whole song pours out. It is a waltz. Of course it is a waltz.');
                lines.push('Edith laughs, a real laugh, and the house laughs with her: every door, every floorboard, every pipe.');
                lines.push('In the morning, a tow truck finds you asleep on the porch swing. You have an open invitation, Edith told you, for every storm.');
                return lines;
            }
        },
        party: {
            ending: 'the Party Ending',
            text: [
                'Pip whoops. Edith claps her cold hands. And from the walls, the cellar, and the chimney, the house fills up.',
                'There are a dozen ghosts at least. A sea captain. Two dancing sisters. A very old dog who barks at nothing, which is fair, because everyone here is nothing.',
                'The piano plays itself. The clock ticks forward for the first time in eighty years.',
                'You dance until sunrise with a ghost who keeps stepping on your toes, which should be impossible, and yet.'
            ]
        },
        polite: {
            ending: 'the Polite Ending',
            text: function (flags) {
                const lines = ['You thank Edith for her hospitality and ask, very kindly, if there might be somewhere to sleep.'];
                if (flags.polite) {
                    lines.push('Such good manners, she says, delighted. You wiped your feet. Nobody wipes their feet anymore.');
                } else {
                    lines.push('Well, she sniffs, you did not wipe your feet. But you did say thank you, so I suppose that evens out.');
                }
                lines.push('She shows you to a bed with a quilt that smells of lavender. You sleep better than you have in years.');
                lines.push('In the morning your car starts on the first try. On the dashboard is a note in shaky old handwriting. Come back for tea.');
                return lines;
            }
        }
    }
});
