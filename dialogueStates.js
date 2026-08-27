// array positions are used as debugging IDs
// message conditions are checked from top to bottom
// enterWhen is optional; states without it can be entered at any window size
// intro is optional; it appears before the state's regular messages
const dialogueStates = [
    {
        messages: [
            {
                text: "This is too much space",
                when: { minWidth: 900, minHeight: 600 }
            },
            {
                text: "give me some space please!",
                when: { maxWidth: 450 }
            },
            {
                text: "this window is way too wide"
            }
        ],
        exits: [
            {
                text: "No, now I can barely breathe.",
                when: { maxWidth: 460 },
                holdMs: 6200
            }
        ]
    },
    {
        messages: [
            {
                text: "This might be perfect, now give me a second...",
                when: {
                    minWidth: 460,
                    maxWidth: 760,
                    minHeight: 360,
                    maxHeight: 660
                },
                exitAfterMs: 10000,
                exitText: "Nope, this won't do.",
                holdMs: 1500
            },
            {
                text: "This feels awfully tall and narrow.",
                when: { maxAspect: 0.9 }
            },
            {
                text: "Try a little wider"
            }
        ],
        exits: [
            {
                text: "This is probably too wide. Please readjust the window",
                when: { minWidth: 2100 },
                holdMs: 2200
            }
        ]
    },
    {
        messages: [
            {
                text: "Please make this shape a little more square",
                when: { minAspect: 1.35 }
            },
            {
                text: "Not quite that tall. Please try widening it.",
                when: { maxAspect: 0.85 }
            },
            {
                text: "This is perfectly square, get ready...",
                when: { minAspect: 0.96, maxAspect: 1.04 },
                exitAfterMs: 5000,
                exitText: "Actually, squares are overrated.",
                holdMs: 1400
            },
            {
                text: "Closer. Keep adjusting the proportions."
            }
        ]
    },
    {
        enterWhen: { maxWidth: 899, maxHeight: 499 },
        messages: [
            {
                text: "This window is too small, please make it bigger"
            }
        ],
        exits: [
            {
                text: "I said bigger, not enormous",
                when: { minWidth: 900, minHeight: 500 },
                holdMs: 2500
            }
        ]
    },
    {
        enterWhen: { maxHeight: 699 },
        messages: [
            {
                text: "Please make this window tall and narrow"
            }
        ],
        exits: [
            {
                text: "I didn't ask for a skyscraper.",
                when: { minHeight: 700, maxAspect: 0.65 },
                holdMs: 2500
            }
        ]
    },
    {
        enterWhen: { minWidth: 351, minHeight: 251 },
        messages: [
            {
                text: "Please make this window super small."
            }
        ],
        exits: [
            {
                text: "I'm getting claustrophobic.",
                when: { maxWidth: 450, maxHeight: 250 },
                holdMs: 2500
            }
        ]
    },
    {
        enterWhen: { maxWidth: 875 },
        messages: [
            {
                text: "This window is less than 876 pixels wide. Make it wider.",
                when: { maxWidth: 875 }
            },
            {
                text: "This window is more than 876 pixels wide. Make it narrower.",
                when: { minWidth: 877 }
            }
        ],
        exits: [
            {
                text: "Perfect. Exactly 876 pixels...",
                when: { minWidth: 876, maxWidth: 876 },
                holdMs: 7500
            }
        ]
    },
    {
        messages: [
            {
                text: "please take a moment to breath",
                exitAfterMs: 7000
            }
        ]
    },
    {
        enterWhen: { maxWidth: 799 },
        messages: [
            {
                text: "Could you widen the window a little?"
            }
        ],
        exits: [
            {
                when: { minWidth: 1000 }
            }
        ]
    },
    {
        enterWhen: { minHeight: 651 },
        messages: [
            {
                text: "Please make the window a little shorter."
            }
        ],
        exits: [
            {
                when: { maxHeight: 450 }
            }
        ]
    },
    {
        enterWhen: { maxAspect: 0.95 },
        messages: [
            {
                text: "Try making the window wider than it is tall."
            }
        ],
        exits: [
            {
                when: { minAspect: 1.25 }
            }
        ]
    },
    {
        enterWhen: { minAspect: 1.8 },
        messages: [
            {
                text: "Bring the width and height a little closer together."
            }
        ],
        exits: [
            {
                when: { maxAspect: 1.4 }
            }
        ]
    },
    {
        enterWhen: {
            minWidth: 905,
            maxWidth: 910,
            minHeight: 535,
            maxHeight: 540
        },
        intro: {
            text: "Okay, I am going to give you very important instructions, follow them carefully",
            holdMs: 3500
        },
        messages: [
            {
                text: "First, increase the width to exactly 913 pixels.",
                when: { maxWidth: 912 }
            },
            {
                text: "The width is too large. Bring it back to exactly 913 pixels.",
                when: { minWidth: 914 }
            },
            {
                text: "Good. Now increase the height to exactly 543 pixels.",
                when: { minWidth: 913, maxWidth: 913, maxHeight: 542 }
            },
            {
                text: "The height is too large. Reduce it to exactly 543 pixels.",
                when: { minWidth: 913, maxWidth: 913, minHeight: 544 }
            }
        ],
        exits: [
            {
                text: "Good. Please leave it exactly like that.",
                when: {
                    minWidth: 913,
                    maxWidth: 913,
                    minHeight: 543,
                    maxHeight: 543
                },
                holdMs: 4500
            }
        ]
    }
];
