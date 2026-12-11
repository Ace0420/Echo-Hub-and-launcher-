// ============================================================
// ECHO STORY PATHS - STORY: THE GOBLIN BAKERY
// A silly job on floor three of Echo Dungeon.
// Copyright 2025 Asa Hartz Games - FREE for the community
// How to write a story is explained in stories/README.md.
// ============================================================

window.ECHO_STORIES = window.ECHO_STORIES || [];

window.ECHO_STORIES.push({
    id: 'goblinBakery',
    title: 'The Goblin Bakery',
    about: 'a silly first day at the bakery inside Echo Dungeon',
    names: ['grizzle', 'kindle', 'smoulder', 'dragon', 'goblin', 'merchant'],
    hears: ['goblin', 'goblins', 'bakery', 'baker', 'cake', 'goblin bakery'],
    start: 'sign',
    endings: ['the Golden Ending', 'the Sneezing Ending', 'the Honest Ending', 'the Soggy Ending'],
    scenes: {
        sign: {
            place: 'a warm bakery hidden on the third floor of a dungeon',
            sound: 'chime',
            text: [
                'The sign at the dungeon entrance said: Help wanted. Bakery. Floor three. No experience needed. Some danger.',
                'You push open the bakery door and a little bell jingles. It smells like cinnamon, smoke, and something that might be cheese.',
                'A goblin the height of your hip waddles over, covered in flour. I am Grizzle, he says. You are hired. Congratulations. The dragon\'s birthday cake is due at noon, and if it is bad, he eats the baker. Which is now you.'
            ],
            choices: [
                { label: 'knead the dough', hears: ['knead', 'need', 'dough', 'bread', 'mix'], to: 'dough' },
                { label: 'check on the ovens', hears: ['oven', 'ovens', 'check', 'fire', 'heat'], to: 'ovens' }
            ]
        },
        dough: {
            place: 'a floury bakery table with a huge lump of dough',
            text: [
                'The dough is the size of a sheep. You put your hands on it, and it burps.',
                'Then it slowly begins to slide off the table, toward the door, like it has somewhere better to be.',
                'Grizzle sighs. It is a bit alive, he says. Most of our ingredients are a bit alive.'
            ],
            choices: [
                { label: 'sing it a gentle song', hears: ['sing', 'song', 'gentle', 'lullaby', 'calm'], to: 'mixing', sets: 'calm' },
                { label: 'wrestle it back onto the table', hears: ['wrestle', 'grab', 'fight', 'tackle', 'push'], to: 'wrestle' }
            ]
        },
        wrestle: {
            place: 'a bakery floor covered in flour after a struggle',
            text: [
                'You dive. The dough dodges. You dive again and land on it with a sound like a whoopee cushion.',
                'You win, but the dough is sulking now. It has gone completely flat out of spite.',
                'Grizzle pokes it. We need rising crystals, he says. The merchant down the hall sells them. Or the ovens might perk it up, if Kindle is in a good mood.'
            ],
            choices: [
                { label: 'visit the merchant', hears: ['merchant', 'crystals', 'shop', 'buy', 'hall'], to: 'merchant' },
                { label: 'check on the ovens', hears: ['oven', 'ovens', 'kindle', 'check', 'fire'], to: 'ovens' }
            ]
        },
        ovens: {
            place: 'a row of great stone bakery ovens, crackling with fire',
            text: [
                'The ovens are huge, round, and made of stone. Only one is lit, and its fire is muttering.',
                'A tiny voice crackles out of the flames. I am Kindle. I am a fire spirit, and I am on strike. Nobody ever says thank you to the fire. Everyone thanks the baker.',
                'Grizzle groans. Not this again.'
            ],
            choices: [
                { label: 'tell Kindle he is the best fire you have ever met', hears: ['tell', 'best', 'compliment', 'thank', 'nice', 'kindle', 'praise'], to: 'mixing', sets: 'kindle' },
                { label: 'pour a bucket of water on him', hears: ['pour', 'water', 'bucket', 'splash', 'douse'], to: 'soggy' }
            ]
        },
        mixing: {
            place: 'a bakery counter with a giant bowl of cake batter',
            text: function (flags) {
                const lines = [];
                if (flags.calm) lines.push('The dough loved your song. It is snoring softly now, and rising like a happy cloud.');
                if (flags.kindle) lines.push('Kindle is roaring with pride. Every oven in the place is lit and toasty.');
                lines.push('The batter is ready in a bowl as big as a bathtub. Grizzle wipes his forehead and leaves a floury stripe.');
                lines.push('Now the secret ingredient, he says. Every dragon cake needs one. We have the merchant\'s golden honey, or there is the jar on the top shelf that says, Do Not.');
                return lines;
            },
            choices: [
                { label: 'get golden honey from the merchant', hears: ['honey', 'golden', 'merchant', 'buy', 'shop'], to: 'merchant' },
                { label: 'open the jar that says Do Not', hears: ['jar', 'do not', 'shelf', 'open', 'secret', 'mystery'], to: 'jar' }
            ]
        },
        merchant: {
            place: 'a cluttered merchant stall lit by a single candle',
            text: [
                'Down the hall is the merchant from Echo Dungeon, the very same one, sitting on a pile of potions and looking bored.',
                'Honey and rising crystals? he says. Free, for once. But only if you make me laugh. I have not laughed since the last adventurer tried to sell me a rock.'
            ],
            choices: [
                { label: 'tell him a joke', hears: ['joke', 'tell', 'funny', 'laugh'], to: 'joke' },
                { label: 'try to haggle', hears: ['haggle', 'bargain', 'deal', 'pay', 'money', 'gold'], to: 'haggle' }
            ]
        },
        joke: {
            place: 'a merchant stall, its owner wheezing with laughter',
            text: [
                'You tell him the one about the skeleton who would not go to the party, because he had no body to go with.',
                'There is a terrible silence. Then the merchant snorts. Then he wheezes. Then he falls off his potion pile.',
                'Wiping his eyes, he hands you a jar of golden honey and a pouch of rising crystals. Never come back, he gasps. I mean it kindly.'
            ],
            choices: [
                { label: 'hurry back and bake the cake', hears: ['hurry', 'back', 'bake', 'cake', 'go', 'run'], to: 'bake', sets: 'honey' },
                { label: 'stop to thank him first', hears: ['thank', 'thanks', 'stop', 'grateful'], to: 'bake', sets: 'honey' }
            ]
        },
        haggle: {
            place: 'a merchant stall, its owner yawning',
            text: [
                'You offer three copper. He offers nothing. You offer four copper. He yawns.',
                'In the end you walk away with a pouch of rising crystals and a very small jar of honey that is mostly the lid.',
                'It is noon in a few minutes, Grizzle shouts down the hall. Hurry!'
            ],
            choices: [
                { label: 'run back and bake', hears: ['run', 'back', 'bake', 'hurry', 'go', 'cake'], to: 'bake' },
                { label: 'grab the Do Not jar on the way', hears: ['jar', 'do not', 'grab', 'secret'], to: 'jar' }
            ]
        },
        jar: {
            place: 'a bakery top shelf with a dusty forbidden jar',
            text: [
                'You unscrew the lid. A tiny puff of red dust floats out, and your nose immediately begins to tingle.',
                'Grizzle reads the back of the label. Pepper of a Thousand Sneezes. Do not. Ah. That is what the Do Not was about.',
                'You both sneeze for a full minute. Some of the pepper goes in the batter. Quite a lot of it, actually.'
            ],
            choices: [
                { label: 'bake it anyway', hears: ['bake', 'anyway', 'keep', 'go', 'cake', 'oven'], to: 'bake', sets: 'pepper' },
                { label: 'scoop out what you can and bake', hears: ['scoop', 'out', 'remove', 'spoon', 'fix'], to: 'bake', sets: 'pepper' }
            ]
        },
        bake: {
            place: 'a bakery at noon, filled with the smell of hot cake',
            sound: 'chime',
            text: [
                'The cake comes out of the oven just as the bell over the door jingles.',
                'The whole floor shakes. Grizzle dives under the counter. A head the size of a wagon squeezes through the doorway, and sniffs.',
                'I am Smoulder, says the dragon, in a voice like a landslide. It is my birthday. Where is my cake?'
            ],
            choices: [
                { label: 'present the cake proudly', hears: ['present', 'proud', 'proudly', 'cake', 'give', 'serve', 'here'], to: 'present' },
                { label: 'tell the dragon the whole messy truth', hears: ['truth', 'tell', 'honest', 'confess', 'messy', 'admit'], to: 'honest' }
            ]
        },

        // ---------------- ENDINGS ----------------

        present: {
            ending: function (flags) { return flags.pepper ? 'the Sneezing Ending' : 'the Golden Ending'; },
            text: function (flags) {
                if (flags.pepper) {
                    return [
                        'You hold out the cake. Smoulder takes one enormous bite. He chews. His eyes water.',
                        'Then he sneezes. A sneeze of pure fire. It blows the bakery door off its hinges and removes both of Grizzle\'s eyebrows.',
                        'There is a long smoky silence. Then the dragon grins. Spicy, he rumbles. Nobody ever makes it spicy. Same time next year.',
                        'Grizzle, eyebrowless, faints with relief.'
                    ];
                }
                const lines = ['You hold out the cake. Smoulder takes one enormous bite, and the whole room holds its breath.'];
                if (flags.honey) {
                    lines.push('The dragon makes a small, high sound. A tear the size of a bucket rolls down his snout. My grandmother made cake with golden honey, he whispers.');
                } else {
                    lines.push('He chews thoughtfully. Hmm, he says. Not bad. Not bad at all.');
                }
                lines.push('He leaves you a tip: one shining golden scale, worth more than the whole bakery.');
                lines.push('Grizzle climbs out from under the counter and hands you his own hat. Head baker, he says. You start tomorrow. Some danger.');
                return lines;
            }
        },
        honest: {
            ending: 'the Honest Ending',
            text: [
                'You take a deep breath and tell him everything. The burping dough. The fire on strike. The jar that said Do Not.',
                'Smoulder listens to the whole thing. Then he starts to laugh, a laugh so big that cups fall off the shelves.',
                'That is the best birthday present I have had in three hundred years, he says. Nobody ever tells me the truth. They are all too busy being afraid.',
                'He eats the cake anyway, every crumb, and invites you to his party. You are the only guest without scales, and nobody minds.'
            ]
        },
        soggy: {
            ending: 'the Soggy Ending',
            text: [
                'You throw the water. There is a hiss, a cloud of steam, and a very offended little sizzle.',
                'Kindle is out. The ovens are out. The bakery fills with steam so thick the cake batter turns to soup.',
                'At noon, the dragon arrives, looks at the soggy bowl, sighs, and drinks it through a straw.',
                'It is not the worst birthday he has had, he admits. But Grizzle makes you wear the apron that says, I Am Sorry, Kindle, for the rest of the year.'
            ]
        }
    }
});
