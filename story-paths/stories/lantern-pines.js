// ============================================================
// ECHO STORY PATHS - STORY: THE LANTERN IN THE PINES
// A walk in the northern woods.
// Copyright 2025 Asa Hartz Games - FREE for the community
// How to write a story is explained in stories/README.md.
// ============================================================

window.ECHO_STORIES = window.ECHO_STORIES || [];

window.ECHO_STORIES.push({
    id: 'lanternPines',
    title: 'The Lantern in the Pines',
    about: 'a quiet walk in the northern woods, following a lantern',
    names: ['keeper', 'fox', 'turtle', 'turtles', 'owl'],
    hears: ['lantern', 'pines', 'pine', 'woods', 'forest', 'lantern in the pines'],
    start: 'woodpile',
    endings: ['the Porch Light Ending', 'the Seedling Ending', 'the First Snow Ending', 'the Listening Ending'],
    scenes: {
        woodpile: {
            place: 'a woodpile behind a small cabin in the pine woods at dusk',
            sound: 'wind',
            text: [
                'It is late autumn, up north, and the cold has teeth tonight. You are out back at the woodpile, gathering an armful before dark.',
                'The wind moves through the pines with a long soft hush.',
                'Then you hear it: the faint squeak of a lantern handle, swinging. A lantern is bobbing between the trees. Nobody is holding it.'
            ],
            choices: [
                { label: 'follow the lantern', hears: ['follow', 'lantern', 'trees', 'woods', 'after it'], to: 'path' },
                { label: 'go inside and lock the door', hears: ['inside', 'lock', 'door', 'home', 'cabin', 'nope'], to: 'porch' }
            ]
        },
        path: {
            place: 'a soft path of pine needles through dark woods',
            text: [
                'You set down the firewood and follow. The path is soft with pine needles, quiet under your boots.',
                'An owl asks its question somewhere above you. The lantern waits for you, swinging gently, then moves on.',
                'Soon you hear running water. The lantern stops at the edge of a creek.'
            ],
            choices: [
                { label: 'cross on the stepping stones', hears: ['cross', 'stones', 'stepping', 'step', 'over'], to: 'stones' },
                { label: 'walk downstream along the creek', hears: ['walk', 'downstream', 'along', 'creek', 'water'], to: 'creek' }
            ]
        },
        stones: {
            place: 'a cold creek with round stepping stones',
            text: [
                'You step onto the first stone. It is round, and smooth, and it moves.',
                'A deep, slow, grumbly voice comes from under your boot. Do you mind. Some of us are trying to sleep until spring.',
                'The stepping stones are turtles. Very large, very old, very sleepy turtles.'
            ],
            choices: [
                { label: 'apologize and step very gently', hears: ['apologize', 'sorry', 'gently', 'gentle', 'careful', 'soft'], to: 'clearing', sets: 'kind' },
                { label: 'hurry across before they wake up', hears: ['hurry', 'across', 'quick', 'fast', 'run', 'jump'], to: 'clearing' }
            ]
        },
        creek: {
            place: 'a creek bank near a small waterfall',
            text: [
                'You follow the creek downstream, toward the sound of a little waterfall.',
                'Under the splash, you hear something else. A thin, frightened whimper.',
                'A young fox is tangled in a loop of old fence wire, half in the water, shivering. The lantern hovers nearby, waiting to see what you will do.'
            ],
            choices: [
                { label: 'free the fox', hears: ['free', 'fox', 'help', 'untangle', 'save', 'wire'], to: 'clearing', sets: 'fox' },
                { label: 'keep following the lantern', hears: ['keep', 'follow', 'lantern', 'on', 'leave'], to: 'clearing' }
            ]
        },
        clearing: {
            place: 'a moonlit clearing ringed with old stones',
            text: function (flags) {
                const lines = [];
                if (flags.fox) lines.push('Behind you, soft paws follow. The fox has decided you are worth keeping an eye on.');
                if (flags.kind) lines.push('Behind you, the turtles are snoring again, which you choose to take as forgiveness.');
                lines.push('The lantern leads you into a clearing ringed with old mossy stones. It stops in the middle, and lowers, and is set down by a hand.');
                lines.push('Someone is holding it after all. An old woman, made, it seems, of moss and moonlight. Her voice sounds like branches creaking.');
                lines.push('I am the Keeper of these pines, she says. Every year the woods need someone to give them something, before the first snow can fall. This year, I hoped it might be you.');
                return lines;
            },
            choices: [
                { label: 'promise to plant a tree in the spring', hears: ['promise', 'plant', 'tree', 'spring', 'seed'], to: 'seedling' },
                { label: 'give her your warm scarf', hears: ['give', 'scarf', 'warm', 'wrap'], to: 'firstSnow' },
                { label: 'ask if you can just sit with her a while', hears: ['sit', 'stay', 'while', 'company', 'listen', 'rest'], to: 'listening' }
            ]
        },

        // ---------------- ENDINGS ----------------

        porch: {
            ending: 'the Porch Light Ending',
            text: [
                'You go inside, lock the door, and put the kettle on. Probably just a hunter. Probably.',
                'All evening, the wind hushes the pines. Once, you think you hear a gentle tap on the window. You do not look.',
                'In the morning there is frost on everything. And on your porch step sits an old lantern, cold now, and next to it a jar of wild honey with a note scratched into the lid. Maybe next year.'
            ]
        },
        seedling: {
            ending: 'the Seedling Ending',
            text: function (flags) {
                const lines = [
                    'The Keeper smiles, and the moss around her mouth creases. A promise is the best gift of all, she says. It lasts longer than the giver.',
                    'She presses a single seed into your palm, warm as a coal.'
                ];
                if (flags.fox) lines.push('The fox sniffs it, approves, and sits on your foot.');
                lines.push('In spring you plant it by the cabin. It grows faster than anything should. On windy nights, if you listen, it hums.');
                return lines;
            }
        },
        firstSnow: {
            ending: 'the First Snow Ending',
            text: function (flags) {
                const lines = [
                    'You unwind your scarf and wrap it around her shoulders. She closes her eyes. Oh, she says. Oh, that is warm.',
                    'She lifts the lantern high, and blows it out.',
                    'In the dark, the first snowflake lands on your nose. Then another. Then the whole sky lets go, slow and soft, and the woods go silent the way only snow can make them.'
                ];
                if (flags.kind) lines.push('Somewhere by the creek, a sleepy voice grumbles, about time.');
                lines.push('When you walk home, your neck should be cold. It is not. It never is again, all winter.');
                return lines;
            }
        },
        listening: {
            ending: 'the Listening Ending',
            text: function (flags) {
                const lines = [
                    'The Keeper is quiet for a moment. Then she laughs, a creaky, delighted sound. Nobody ever asks that, she says.',
                    'You sit on a cold stone beside her, and she tells you what the woods are saying. The pines are gossiping about the wind. The creek is humming to itself. The owl is asking, as always, who.'
                ];
                if (flags.fox) lines.push('The fox curls up in your lap and falls asleep.');
                lines.push('Somewhere near dawn, without either of you noticing, it starts to snow. Your company, it seems, was gift enough.');
                return lines;
            }
        }
    }
});
