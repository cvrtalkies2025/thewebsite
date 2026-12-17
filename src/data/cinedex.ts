import type {
  BreakdownFilm,
  CinedexCategoryItem,
  CraftDiscipline,
  ImageAsset,
  ResourceCategory,
  ResourceItem,
} from "@/types/content";

export const CINEDEX_CATEGORIES: CinedexCategoryItem[] = [
  {
    id: "filmcraft",
    code: "01",
    title: "FILMCRAFT",
    slug: "filmcraft",
    href: "/cinedex/filmcraft",
    description:
      "Explore the craft behind bringing stories to life.",
    image: {
      src: "/images/photos/film_craft.webp",
      alt: "Filmmakers setting up cameras and lighting for a production",
      focalPoint: "50% 40%",
      isPlaceholder: false,
    },
  },
  {
    id: "film-breakdown",
    code: "02",
    title: "FILM BREAKDOWN",
    slug: "film-breakdown",
    href: "/cinedex/film-breakdown",
    description:
      "Discover the creative choices behind every film.",
    image: {
      src: "/images/photos/breakdown.jpg",
      alt: "Silhouetted filmmaker standing against an explosive cinematic landscape",
      focalPoint: "50% 45%",
      isPlaceholder: false,
    },
  },
  {
    id: "postcraft",
    code: "03",
    title: "POSTCRAFT",
    slug: "postcraft",
    href: "/cinedex/postcraft",
    description:
      "Transform raw footage into cinematic experiences.",
    image: {
      src: "/images/photos/postcraft.jpg",
      alt: "Film editor working at monitors in a dark colour suite",
      focalPoint: "50% 45%",
      isPlaceholder: false,
    },
  },
  {
    id: "resources-room",
    code: "04",
    title: "RESOURCES ROOM",
    slug: "resources-room",
    href: "/cinedex/resources-room",
    description:
      "Access verified tools, shot-list templates, foundational books, and study references to start creating.",
    image: {
      src: "/images/photos/resource_room.jpg",
      alt: "Find tools, references and inspiration to create.",
      focalPoint: "50% 50%",
      isPlaceholder: false,
    },
  },
];

export const FILMCRAFT_BANNER = {
  code: "CINEDEX / 01",
  title: "FILMCRAFT",
  tagline: "THE GRAMMAR OF CAMERA, LIGHT & STAGING.",
  description:
    "Explore the core production disciplines that turn written ideas into expressive, deliberate images on set.",
  image: {
    src: "/images/photos/film_craft.webp",
    alt: "Filmmakers setting up cameras and lighting for a production",
    focalPoint: "50% 45%",
    isPlaceholder: false,
  } satisfies ImageAsset,
};

export const FILMCRAFT_DISCIPLINES: CraftDiscipline[] = [
  {
    id: "cinematography",
    code: "01",
    title: "Cinematography",
    description:
      "How lens placement, shadow density, and camera motion direct audience attention before a single word is spoken.",
    subtopics: [
      {
        id: "camera-angles-framing",
        code: "01.A",
        title: "Camera Angles & Framing",
        description:
          "Using height, headroom, and negative space to express vulnerability, power, or isolation.",
        examples: [
          {
            id: "fc-low-angle-scale",
            code: "01 / FRAMING",
            category: "Camera Angles",
            title: "Low-Angle Architectural Scale",
            shortDescription:
              "Positioning the lens below eye level emphasizes vertical geometry and makes a character appear either monumental or dwarfed by space.",
            image: {
              src: "/images/concept-framing-wide.svg",
              alt: "Person standing inside a sunlit brutalist concrete stairwell shot from a low angle",
              focalPoint: "50% 50%",
              isPlaceholder: true,
            },
            modal: {
              introduction:
                "Camera elevation is never neutral. Dropping the tripod below chest height alters how the viewer relates physically to the subject and their surroundings.",
              understanding:
                "When paired with a wide focal length (18mm–28mm), low angles stretch vertical lines and amplify ceiling height. Paired with generous negative space above or beside the subject, the environment begins to exert psychological weight on the character.",
              inSceneUsage:
                "Place the subject near the lower third intersection while allowing sunlit architectural lines to converge behind them. Keep horizon lines intentional—either strictly level for classical restraint or canted only when narrative disorientation demands it.",
              technicalNotes: [
                "Suggested focal length: 24mm or 28mm full-frame equivalent",
                "Tripod height: Knee-to-waist level pointing slightly upward",
                "Watch background geometry so bright highlights frame the silhouette cleanly",
              ],
              references: [
                {
                  label: "Reference A — Full Frame Composition",
                  caption:
                    "Wide framing isolates the subject within strong diagonal shadows.",
                  image: {
                    src: "/images/concept-framing-wide.svg",
                    alt: "Wide framing of stairwell with strong diagonal shadow",
                    isPlaceholder: true,
                  },
                },
                {
                  label: "Reference B — Motivated Doorway Frame",
                  caption:
                    "Sub-framing with architectural edges creates depth without extra props.",
                  image: {
                    src: "/images/banner-film-breakdown.svg",
                    alt: "Character silhouetted inside a concrete doorway frame",
                    isPlaceholder: true,
                  },
                },
              ],
            },
          },
          {
            id: "fc-frame-within-frame",
            code: "02 / COMPOSITION",
            category: "Composition",
            title: "Sub-Framing & Threshold Depth",
            shortDescription:
              "Doorways, corridors, and foreground silhouettes compress attention toward a character while separating foreground from background.",
            image: {
              src: "/images/banner-film-breakdown.svg",
              alt: "Silhouette standing inside a concrete doorway with warm interior light",
              focalPoint: "50% 45%",
              isPlaceholder: true,
            },
            modal: {
              introduction:
                "A frame within a frame uses physical architecture on location—doorframes, windows, columns—to crop excess clutter and anchor the viewer's eye.",
              understanding:
                "By placing dark foreground walls on the left and right edges, the bright central corridor reads like a stage. Even on a modest campus location, foreground framing immediately adds three-dimensional layering.",
              inSceneUsage:
                "Keep the foreground frame roughly one to two stops darker than the subject plane. When a character steps across the threshold from shadow into warm practical light, the visual transition mirrors an internal decision.",
              technicalNotes: [
                "Expose for the illuminated doorway plane to preserve crisp silhouette edges",
                "Maintain clean vertical wall lines aligned with sensor edges",
              ],
            },
          },
          {
            id: "fc-over-shoulder-eyeline",
            code: "03 / FRAMING",
            category: "Composition",
            title: "Eyeline & Negative Space Balance",
            shortDescription:
              "Giving or denying 'looking room' changes whether a frame feels open and conversational or trapped and tense.",
            image: {
              src: "/images/hero-filmmaking.jpg",
              alt: "Filmmakers monitoring framing around a tungsten key light",
              focalPoint: "50% 40%",
              isPlaceholder: true,
            },
            modal: {
              introduction:
                "Short-siding a character—placing them close to the frame edge they are looking toward—breaks conventional lead-room habits to build subtle tension.",
              understanding:
                "Standard framing leaves open space in front of a subject's gaze. Reversing that space leaves a void behind their back, implying unobserved pressure, distance, or withheld information.",
              inSceneUsage:
                "Use conventional lead room during calm dialogue, then tighten or short-side the close-up when a character conceals a motive or receives unexpected news.",
            },
          },
        ],
      },
      {
        id: "lighting-contrast",
        code: "01.B",
        title: "Lighting & Contrast",
        description:
          "Shaping faces and rooms with motivated sources, soft wrap, and deliberate shadow falloff.",
        examples: [
          {
            id: "fc-chiaroscuro-key",
            code: "04 / LIGHTING",
            category: "Lighting",
            title: "Motivated Chiaroscuro Side Key",
            shortDescription:
              "Using a single directional window or side source creates sculpted facial depth and leaves the opposite side in rich shadow.",
            image: {
              src: "/images/concept-lighting-chiaroscuro.svg",
              alt: "Actor lit from the side by a window with deep falloff on the shadow cheek",
              focalPoint: "50% 38%",
              isPlaceholder: true,
            },
            modal: {
              introduction:
                "Great lighting rarely looks like 'lights were set up.' It looks like existing light in the room happened to fall in the most expressive possible way.",
              understanding:
                "Moving the key light 75–90 degrees off the camera axis (away from the lens) carves texture across the face and separates foreground planes from the room behind.",
              inSceneUsage:
                "Shoot from the shadow side of the face ('upstage lighting') so the camera sees mostly shadow turning into light. Control spill onto the back wall using black cloth or foam core flags rather than adding brighter fill.",
              technicalNotes: [
                "Key-to-fill ratio: roughly 4:1 to 8:1 for dramatic interior scenes",
                "Use negative fill (black cloth) close to the shadow cheek to deepen contrast",
              ],
            },
          },
          {
            id: "fc-soft-diffused-fill",
            code: "05 / LIGHTING",
            category: "Lighting",
            title: "Controlled Softbox & Bounce Wrap",
            shortDescription:
              "Large diffusion and passive bounce boards soften harsh LEDs into flattering, natural skin transitions.",
            image: {
              src: "/images/event-workshop.jpg",
              alt: "Student filmmakers positioning a softbox and bounce reflector around a subject",
              focalPoint: "50% 42%",
              isPlaceholder: true,
            },
            modal: {
              introduction:
                "Light quality depends on the apparent size of the source relative to the subject, not just wattage.",
              understanding:
                "A small bare fixture produces hard, crisp shadow edges. Passing that same light through a large diffusion frame or bouncing it off white foam core wraps light gently around facial contours.",
              inSceneUsage:
                "Move the diffused source as close to the actor as framing permits—the closer the diffuser, the softer the falloff across the subject while keeping the background darker.",
            },
          },
        ],
      },
      {
        id: "camera-movement",
        code: "01.C",
        title: "Camera Movement",
        description:
          "Motivating pans, tracks, and handheld energy through character rhythm rather than spectacle.",
        examples: [
          {
            id: "fc-motivated-dolly-track",
            code: "06 / MOVEMENT",
            category: "Camera Movement",
            title: "Motivated Corridor Tracking Shot",
            shortDescription:
              "Gliding backward ahead of a walking character sustains continuous tension and reveals environmental depth in real time.",
            image: {
              src: "/images/concept-movement-dolly.svg",
              alt: "Camera operator riding a compact dolly track along a corridor",
              focalPoint: "50% 45%",
              isPlaceholder: true,
            },
            modal: {
              introduction:
                "Every camera move should have a clear dramatic verb: to approach, to retreat, to reveal, or to stay trapped beside a character.",
              understanding:
                "A steady dolly track maintains constant horizon stability, allowing the audience to absorb subtle shifts in posture and background overhead fixtures without handheld jitter.",
              inSceneUsage:
                "Start the track just a half-beat after the actor begins moving so the camera feels responsive to human intent rather than mechanical.",
              technicalNotes: [
                "Match actor stride speed to dolly push/pull tempo",
                "Pre-light practical ceiling fixtures along the entire corridor run",
              ],
            },
          },
          {
            id: "fc-handheld-intimacy",
            code: "07 / MOVEMENT",
            category: "Camera Movement",
            title: "Handheld Proximity & Breath",
            shortDescription:
              "Operating from the shoulder lets the camera react organically to improvisation, glance shifts, and physical urgency.",
            image: {
              src: "/images/event-48hr.svg",
              alt: "Student crew operating a compact handheld rig outdoors at night",
              focalPoint: "50% 42%",
              isPlaceholder: true,
            },
            modal: {
              introduction:
                "Handheld cinematography is not 'messy camera work'—it is controlled human presence inside the scene.",
              understanding:
                "A heavier, well-balanced rig dampens micro-jitters while preserving natural breathing rhythm. Wide lenses reduce perceived shake; longer lenses amplify urgency.",
              inSceneUsage:
                "Anchor elbows to your ribcage and step smoothly heel-to-toe when following dialogue in tight campus rooms.",
            },
          },
        ],
      },
    ],
  },
  {
    id: "direction-and-staging",
    code: "02",
    title: "Direction & Staging",
    description:
      "Translating script subtext into actor blocking, sightlines, and spatial relationships across a scene.",
    subtopics: [
      {
        id: "blocking-screen-space",
        code: "02.A",
        title: "Blocking & Screen Space",
        description:
          "Arranging movement inside the frame so staging reduces the need for excessive coverage.",
        examples: [
          {
            id: "fc-depth-blocking",
            code: "08 / DIRECTION",
            category: "Direction",
            title: "Foreground-to-Background Blocking",
            shortDescription:
              "Staging one character close to the lens and another deep in the room turns a single static frame into a shifting power dynamic.",
            image: {
              src: "/images/banner-filmcraft.svg",
              alt: "Crew checking camera monitor and lens setup on location",
              focalPoint: "50% 45%",
              isPlaceholder: true,
            },
            modal: {
              introduction:
                "Before deciding where to cut, ask how actors can move toward or away from the lens within a single composition.",
              understanding:
                "Depth staging lets an actor step into a tight close-up simply by walking forward—saving shoot time while delivering earned emotional impact.",
              inSceneUsage:
                "Rehearse blocking without the camera first, mark clear floor positions, and choose a single master angle that honors every beat of the turn.",
            },
          },
          {
            id: "fc-screen-direction-axis",
            code: "09 / DIRECTION",
            category: "Direction",
            title: "Eyeline Continuity & The 180° Axis",
            shortDescription:
              "Respecting the line of action keeps spatial geography clear so viewers never lose track of where characters stand.",
            image: {
              src: "/images/event-screening.svg",
              alt: "Audience watching a projected narrative scene in a dark auditorium",
              focalPoint: "50% 50%",
              isPlaceholder: true,
            },
            modal: {
              introduction:
                "Spatial clarity is invisible when done right—and instantly distracting when broken accidentally.",
              understanding:
                "Draw an imaginary axis between two conversing characters. Keeping every coverage setup on one side of that line ensures character A always looks screen-right and character B always answers screen-left.",
              inSceneUsage:
                "If you cross the axis intentionally, motivate it with a neutral POV shot, a character crossing frame, or an overhead cut.",
            },
          },
        ],
      },
    ],
  },
  {
    id: "production-design-sound",
    code: "03",
    title: "Production Design & Sound",
    description:
      "Controlling colour palette, tactile props, and clean location audio so the world feels lived-in.",
    subtopics: [
      {
        id: "set-palette-sound",
        code: "03.A",
        title: "Palette, Props & Production Sound",
        description:
          "Practical texture in front of the lens and clean dialogue capture on location.",
        examples: [
          {
            id: "fc-tactile-props",
            code: "10 / PRODUCTION DESIGN",
            category: "Production Design",
            title: "Restrained Colour & Tactile Surfaces",
            shortDescription:
              "Limiting wardrobe and wall tones to two or three disciplined hues prevents visual clutter and focuses attention on faces.",
            image: {
              src: "/images/banner-resources.svg",
              alt: "Curated dark surface with lenses, notebooks, and production tools",
              focalPoint: "50% 50%",
              isPlaceholder: true,
            },
            modal: {
              introduction:
                "Production design starts with subtraction: removing bright plastic distractions, stray logos, and clashing colours before rolling.",
              understanding:
                "Textured matte surfaces—concrete, weathered wood, linen, matte paper—hold cinematic light far better than glossy painted walls.",
              inSceneUsage:
                "Establish a colour swatch for each scene before shoot day so costume, set dressing, and lighting gels reinforce the same mood.",
            },
          },
          {
            id: "fc-boom-room-tone",
            code: "11 / SOUND",
            category: "Production Sound",
            title: "Boom Placement & Room Tone Discipline",
            shortDescription:
              "Getting the microphone inches above the frame line captures natural dialogue weight that no plugin can fake later.",
            image: {
              src: "/images/cinedex-filmcraft.jpg",
              alt: "Camera and lighting crew working quietly on a controlled dark set",
              focalPoint: "50% 35%",
              isPlaceholder: true,
            },
            modal: {
              introduction:
                "Audiences forgive imperfect pixels long before they forgive muddy, echoey dialogue.",
              understanding:
                "Close mic placement improves direct-to-reverb ratio dramatically. Always record 30 seconds of pure 'room tone' before wrapping each location so editors can stitch silent pauses seamlessly.",
              inSceneUsage:
                "Ask the camera operator to call out the exact top frame line before every take so the boom operator rides just above it.",
            },
          },
        ],
      },
    ],
  },
];

export const FILM_BREAKDOWN_DATA: BreakdownFilm = {
  id: "breakdown-study-01",
  title: "THRESHOLD IN RAIN — VISUAL STUDY [EDITABLE ENTRY]",
  metadata: "CINEDEX STUDY 01 · ANAMORPHIC RATIO 16:9 · VISUAL GRAMMAR CASE STUDY",
  introduction:
    "An editorial frame-by-frame study showing how motivated light, restrained camera motion, soundbeds, and pacing work together to convey hesitation without exposition. Replace this editable study template with any curated film breakdown chosen by the CVR TALKIES editorial desk.",
  posterImage: {
    src: "/images/photos/breakdown.jpg",
    alt: "Silhouetted filmmaker standing against an explosive cinematic landscape",
    focalPoint: "50% 45%",
    isPlaceholder: false,
  },
  isPlaceholderContent: true,
  sections: [
    {
      id: "bd-cinematography",
      code: "01",
      title: "Cinematography",
      explanation:
        "How sensor exposure, depth of field, and lens perspective separate the protagonist from an indifferent exterior.",
      examples: [
        {
          id: "bd-cine-01",
          code: "01 / CINEMATOGRAPHY",
          category: "Cinematography",
          title: "Exposing for Highlights in Low-Key Interiors",
          shortDescription:
            "Protecting warm doorway highlights preserves rich blacks across the surrounding concrete without artificial grey lift.",
          image: {
            src: "/images/banner-film-breakdown.svg",
            alt: "Lone figure framed in warm interior doorway light against dark rain",
            focalPoint: "50% 45%",
            isPlaceholder: true,
          },
          modal: {
            introduction:
              "Low-key cinematography succeeds because true shadow darkness gives bright accents emotional weight.",
            understanding:
              "Rather than brightening the entire courtyard, the exposure centers on the warm practical lamp inside the threshold, letting peripheral walls drop organically into deep Charcoal tones.",
            inSceneUsage:
              "When the character pauses at the door, their silhouette remains readable solely through edge contrast against the interior floor reflection.",
          },
        },
        {
          id: "bd-cine-02",
          code: "02 / CINEMATOGRAPHY",
          category: "Cinematography",
          title: "Naturalistic Exterior Night Exposure",
          shortDescription:
            "Balancing practical street fixtures with subtle skin fill keeps night exteriors grounded and tactile.",
          image: {
            src: "/images/event-48hr.svg",
            alt: "Night exterior shoot with focused portable LED key light",
            focalPoint: "50% 42%",
            isPlaceholder: true,
          },
          modal: {
            introduction:
              "Night scenes feel believable when light clearly comes from plausible sources—streetlights, shopfronts, or mobile screens.",
            understanding:
              "Keeping background practicals slightly warm or cool relative to a soft neutral key light provides separation without breaking realism.",
            inSceneUsage:
              "Use wet pavement or subtle haze to catch specular reflections behind the actor rather than blasting flat front light.",
          },
        },
      ],
    },
    {
      id: "bd-framing",
      code: "02",
      title: "Framing",
      explanation:
        "Architectural lines and deliberate scale relationships that isolate or anchor characters inside the frame.",
      examples: [
        {
          id: "bd-frame-01",
          code: "03 / FRAMING",
          category: "Framing",
          title: "Diagonal Geometry & Isolation",
          shortDescription:
            "Intersecting concrete stairways create natural leading lines straight toward a small human silhouette.",
          image: {
            src: "/images/concept-framing-wide.svg",
            alt: "Lone figure inside geometric stairwell bathed in diagonal afternoon light",
            focalPoint: "50% 50%",
            isPlaceholder: true,
          },
          modal: {
            introduction:
              "Architecture can act as an unspoken antagonist or shelter depending on how much of the frame it occupies.",
            understanding:
              "Giving 85% of the frame to stark concrete geometry immediately communicates solitude before any dialogue begins.",
            inSceneUsage:
              "Hold the wide frame slightly longer than feels comfortable so the viewer registers the space before cutting closer.",
          },
        },
        {
          id: "bd-frame-02",
          code: "04 / FRAMING",
          category: "Framing",
          title: "Foreground Monitor & Crew Perspective",
          shortDescription:
            "Layering foreground shapes creates visual depth while grounding attention on the central focal plane.",
          image: {
            src: "/images/hero-filmmaking.jpg",
            alt: "Filmmakers gathered around a monitor and tungsten light stand",
            focalPoint: "50% 42%",
            isPlaceholder: true,
          },
          modal: {
            introduction:
              "Foreground depth cues tell the brain how large a room is even inside a flat 2D rectangle.",
            understanding:
              "Placing an out-of-focus shoulder, fixture, or doorframe near the lens edge creates parallax during even the smallest camera shift.",
            inSceneUsage:
              "Keep foreground elements soft and slightly darker than the main subject plane.",
          },
        },
      ],
    },
    {
      id: "bd-lighting",
      code: "03",
      title: "Lighting",
      explanation:
        "Contrast ratios, colour temperature splits, and motivated shadows that reinforce internal conflict.",
      examples: [
        {
          id: "bd-light-01",
          code: "05 / LIGHTING",
          category: "Lighting",
          title: "Split Facial Contrast",
          shortDescription:
            "One half of the subject holds warm window key while the shadowed half recedes into quiet ambiguity.",
          image: {
            src: "/images/concept-lighting-chiaroscuro.svg",
            alt: "Side-lit portrait with dramatic window shadow falloff",
            focalPoint: "50% 38%",
            isPlaceholder: true,
          },
          modal: {
            introduction:
              "Lighting contrast mirrors moral or emotional ambiguity without needing heavy musical cues.",
            understanding:
              "Allowing one eye to stay mostly in shadow invites the viewer to lean in and search the performance.",
            inSceneUsage:
              "Position the actor perpendicular to a single window and turn off all overhead room tube lights.",
          },
        },
        {
          id: "bd-light-02",
          code: "06 / LIGHTING",
          category: "Lighting",
          title: "Soft Practical Wrap in Dialogue",
          shortDescription:
            "A soft bounced key preserves warmth on skin while keeping background corners subdued.",
          image: {
            src: "/images/event-workshop.jpg",
            alt: "Softbox lighting wrap on a seated subject",
            focalPoint: "50% 40%",
            isPlaceholder: true,
          },
          modal: {
            introduction:
              "Soft lighting isn't flat lighting—when directional, it still carves clean shadow gradients across the cheek.",
            understanding:
              "Feathering the softbox slightly forward of the actor's nose keeps light off the back wall.",
            inSceneUsage:
              "Use skirted flags beside the softbox to stop light spill onto background props.",
          },
        },
      ],
    },
    {
      id: "bd-movement",
      code: "04",
      title: "Camera Movement",
      explanation:
        "Rhythmic tracking and restrained stillness that guide emotional momentum.",
      examples: [
        {
          id: "bd-move-01",
          code: "07 / MOVEMENT",
          category: "Camera Movement",
          title: "Measured Corridor Pull-Back",
          shortDescription:
            "A slow backward dolly keeps pace with a character's resolve while stretching the hallway ahead.",
          image: {
            src: "/images/concept-movement-dolly.svg",
            alt: "Camera operator moving backward on a dolly track down a corridor",
            focalPoint: "50% 45%",
            isPlaceholder: true,
          },
          modal: {
            introduction:
              "Pulling back ahead of a walking character creates simultaneous intimacy and distance.",
            understanding:
              "Because the subject stays roughly the same size in frame while the walls glide past, the audience feels locked inside the character's headspace.",
            inSceneUsage:
              "End the move cleanly on a stationary beat as the actor reaches a doorway.",
          },
        },
        {
          id: "bd-move-02",
          code: "08 / MOVEMENT",
          category: "Camera Movement",
          title: "Deliberate Static Lock-Off",
          shortDescription:
            "Stopping all camera movement forces attention onto micro-expressions and room ambience.",
          image: {
            src: "/images/banner-filmcraft.svg",
            alt: "Heavy tripod setup locked off for steady exterior framing",
            focalPoint: "50% 45%",
            isPlaceholder: true,
          },
          modal: {
            introduction:
              "Stillness is one of the strongest tools in cinema precisely because viewers expect constant motion.",
            understanding:
              "On a locked tripod, even a small hand gesture or blink carries enormous narrative weight.",
            inSceneUsage:
              "Contrast moving sequences with locked-off frames at moments of realization.",
          },
        },
      ],
    },
    {
      id: "bd-editing",
      code: "05",
      title: "Editing",
      explanation:
        "Cut timing, visual continuity, and withholding information to sustain curiosity.",
      examples: [
        {
          id: "bd-edit-01",
          code: "09 / EDITING",
          category: "Editing",
          title: "Cutting on Emotional Reaction, Not Speech",
          shortDescription:
            "Holding on the listener's face before cutting back reveals what a dialogue exchange actually costs.",
          image: {
            src: "/images/banner-postcraft.jpg",
            alt: "Editor reviewing cut pacing on a timeline monitor",
            focalPoint: "50% 50%",
            isPlaceholder: true,
          },
          modal: {
            introduction:
              "Dialogue editing is rarely about who is speaking—it is about who is changing inside the room.",
            understanding:
              "L-cuts and J-cuts let audio bridge cleanly across picture edits, smoothing emotional transitions and hiding mechanical rhythm.",
            inSceneUsage:
              "Start the next scene's ambient sound 12 to 24 frames underneath the outgoing image.",
          },
        },
        {
          id: "bd-edit-02",
          code: "10 / EDITING",
          category: "Editing",
          title: "Breathing Room Between Beats",
          shortDescription:
            "Allowing two extra seconds of silence after a line alters the emotional register of an entire sequence.",
          image: {
            src: "/images/cinedex-postcraft.svg",
            alt: "Post-production workstation showing sequence cut timeline",
            focalPoint: "50% 45%",
            isPlaceholder: true,
          },
          modal: {
            introduction:
              "Beginners often trim every pause until scenes feel rushed. Strategic pauses invite the audience to feel the aftermath.",
            understanding:
              "Pacing is the contrast between dense rapid cuts and lingering held shots.",
            inSceneUsage:
              "Watch your rough cut muted first to verify whether visual rhythms hold up without dialogue.",
          },
        },
      ],
    },
    {
      id: "bd-sound",
      code: "06",
      title: "Sound Design",
      explanation:
        "Off-screen space, room acoustics, and layered foley that expand the world beyond frame edges.",
      examples: [
        {
          id: "bd-sound-01",
          code: "11 / SOUND DESIGN",
          category: "Sound Design",
          title: "Building Off-Screen Space With Ambience",
          shortDescription:
            "Distant rain, footsteps, and room resonance suggest an entire building outside what the lens shows.",
          image: {
            src: "/images/cinedex-film-breakdown.jpg",
            alt: "Dark cinema room filled by projector beam and atmospheric space",
            focalPoint: "50% 45%",
            isPlaceholder: true,
          },
          modal: {
            introduction:
              "Half of cinematic world-building happens outside the rectangle of the screen—through sound.",
            understanding:
              "Layering subtle low-frequency room air, distant exterior weather, and close foley footsteps anchors viewers physically inside the scene.",
            inSceneUsage:
              "Drop ambient beds gradually just before an emotional turning point so silence itself feels electric.",
          },
        },
        {
          id: "bd-sound-02",
          code: "12 / SOUND DESIGN",
          category: "Sound Design",
          title: "Tactile Foley Over Heavy Score",
          shortDescription:
            "Fabric rustle, breath, and mechanical clicks often create deeper tension than wall-to-wall music.",
          image: {
            src: "/images/cinedex-resources-room.svg",
            alt: "Close-up film workstation with tactile tools and lenses",
            focalPoint: "50% 50%",
            isPlaceholder: true,
          },
          modal: {
            introduction:
              "Music tells the audience what to feel; foley lets them feel as if they are standing inside the room.",
            understanding:
              "Recording crisp close-up prop sounds after picture lock gives micro-actions physical weight.",
            inSceneUsage:
              "Mute the temporary music track during fine cut and rebuild tension purely with environmental and foley layers first.",
          },
        },
      ],
    },
  ],
};

export const POSTCRAFT_BANNER = {
  code: "CINEDEX / 03",
  title: "POSTCRAFT",
  tagline: "WHERE THE FILM IS WRITTEN A THIRD TIME.",
  description:
    "Explore timeline rhythm, colour grading contrast, sound mixing, subtle visual finishing, and reliable delivery pipelines.",
  image: {
    src: "/images/photos/postcraft.jpg",
    alt: "Film editor working at monitors in a dark colour suite",
    focalPoint: "50% 50%",
    isPlaceholder: false,
  } satisfies ImageAsset,
};

export const POSTCRAFT_DISCIPLINES: CraftDiscipline[] = [
  {
    id: "editing",
    code: "01",
    title: "Editing",
    description:
      "Shaping story architecture, performance continuity, and temporal momentum on the timeline.",
    subtopics: [
      {
        id: "pacing-and-cuts",
        code: "01.A",
        title: "Pacing, L-Cuts & Rhythm",
        description:
          "Controlling when the eye and ear arrive at the next emotional beat.",
        examples: [
          {
            id: "pc-j-l-cuts",
            code: "01 / EDITING",
            category: "Editing",
            title: "Pre-Lapping Audio With J-Cuts & L-Cuts",
            shortDescription:
              "Separating audio and picture edit points creates natural flow across scene transitions.",
            image: {
              src: "/images/banner-postcraft.jpg",
              alt: "Editor working on staggered audio and video tracks in an NLE",
              focalPoint: "50% 50%",
              isPlaceholder: true,
            },
            modal: {
              introduction:
                "Hard straight cuts—where sound and picture change on the exact same frame—can feel abrupt and mechanical.",
              understanding:
                "A J-cut lets the incoming scene's sound arrive early; an L-cut carries outgoing dialogue over a reaction or establishing image.",
              inSceneUsage:
                "Trim the audio edit 10–20 frames offset from the picture cut, then listen with your eyes closed to test conversational rhythm.",
            },
          },
          {
            id: "pc-assembly-to-fine",
            code: "02 / EDITING",
            category: "Editing",
            title: "Assembly, Rough Cut & Fine Trim",
            shortDescription:
              "Separating structural assembly from micro-trimming keeps big-picture story clarity intact.",
            image: {
              src: "/images/cinedex-postcraft.svg",
              alt: "Dark post-production suite with calibrated dual monitors",
              focalPoint: "50% 45%",
              isPlaceholder: true,
            },
            modal: {
              introduction:
                "Do not colour grade or add heavy effects during your first assembly.",
              understanding:
                "Build a clean story spine first, watch it uninterrupted for structure, and save frame-accurate trims for the fine cut.",
              inSceneUsage:
                "Duplicate your timeline at every milestone (v01_Assembly, v02_Rough, v03_Fine) so bold experiments carry zero risk.",
            },
          },
        ],
      },
    ],
  },
  {
    id: "colour-grading",
    code: "02",
    title: "Colour Grading",
    description:
      "Balancing exposure across shots, preserving natural skin tones, and building disciplined contrast.",
    subtopics: [
      {
        id: "contrast-and-skin",
        code: "02.A",
        title: "Shot Matching & Skin Tone Integrity",
        description:
          "Using scopes, lift/gamma/gain, and subtle colour separation before stylized looks.",
        examples: [
          {
            id: "pc-primary-balance",
            code: "03 / COLOUR GRADING",
            category: "Colour Grading",
            title: "Primary Balance & Waveform Discipline",
            shortDescription:
              "Matching black points, white balance, and midtone exposure across angles makes a sequence feel cohesive.",
            image: {
              src: "/images/cinedex-postcraft.svg",
              alt: "Colour grading interface showing calibrated cinema frame and controls",
              focalPoint: "50% 45%",
              isPlaceholder: true,
            },
            modal: {
              introduction:
                "Stylized LUTs fail when underlying exposure and white balance differ from shot to shot.",
              understanding:
                "Read waveform and vectorscope monitors before trusting your eyes alone. Anchor black levels consistently and verify skin tones sit cleanly along the skin-tone indicator line.",
              inSceneUsage:
                "Apply primary balance on Node 1, shot matching on Node 2, and global look/contrast on Node 3 or a timeline node.",
            },
          },
          {
            id: "pc-restrained-palette",
            code: "04 / COLOUR GRADING",
            category: "Colour Grading",
            title: "Shadow Neutrality & Subtle Highlight Warmth",
            shortDescription:
              "Keeping deep shadows clean and neutral prevents muddy colour casts while letting warm tungsten accents breathe.",
            image: {
              src: "/images/concept-lighting-chiaroscuro.svg",
              alt: "Warm window highlights balanced against neutral deep shadows",
              focalPoint: "50% 40%",
              isPlaceholder: true,
            },
            modal: {
              introduction:
                "Restrained grading feels cinematic because it respects what was photographed on set.",
              understanding:
                "Over-saturating shadows smears colour noise across dark frames. Neutralizing the lowest 10% of luminance sharpens perceived contrast.",
              inSceneUsage:
                "Use luma-vs-saturation curves to gently desaturate deep shadows while keeping natural warmth in skin and practical bulbs.",
            },
          },
        ],
      },
    ],
  },
  {
    id: "sound-design-post",
    code: "03",
    title: "Sound Design",
    description:
      "Cleaning production dialogue, layering ambience, and balancing dynamic headroom for screening rooms.",
    subtopics: [
      {
        id: "dialogue-and-mix",
        code: "03.A",
        title: "Dialogue Cleanup & Ambience Layering",
        description:
          "Separating vocal frequencies, subtle room beds, and impact foley cleanly.",
        examples: [
          {
            id: "pc-loudness-headroom",
            code: "05 / SOUND DESIGN",
            category: "Sound Design",
            title: "Bus Structure: DX, SFX, AMB, MX",
            shortDescription:
              "Routing tracks into Dialogue, Sound Effects, Ambience, and Music buses makes final mixing fast and controllable.",
            image: {
              src: "/images/event-screening.svg",
              alt: "Screening room auditorium balanced for dialogue and dynamic sound playback",
              focalPoint: "50% 50%",
              isPlaceholder: true,
            },
            modal: {
              introduction:
                "A clean audio mix begins with disciplined track organization before touching a single fader.",
              understanding:
                "Group dialogue, foley/SFX, room ambience, and score onto dedicated stems so you can adjust music under speech in seconds.",
              inSceneUsage:
                "Aim for dialogue peaks around -12dB to -6dB with clean headroom so auditorium playback never clips.",
            },
          },
          {
            id: "pc-foley-depth",
            code: "06 / SOUND DESIGN",
            category: "Sound Design",
            title: "Perspective-Matched Reverb & EQ",
            shortDescription:
              "Rolling off low rumble and matching room reflection ensures added foley blends into production audio.",
            image: {
              src: "/images/banner-film-breakdown.svg",
              alt: "Moody rainy doorway frame requiring perspective-matched ambience",
              focalPoint: "50% 45%",
              isPlaceholder: true,
            },
            modal: {
              introduction:
                "Dry studio recordings sound pasted-on unless they share the acoustic space of the shot.",
              understanding:
                "Apply subtle high-pass filtering below 80Hz on dialogue and add a touch of room impulse reverb to match wide shots.",
              inSceneUsage:
                "Automate reverb wetness down in close-ups and slightly up in wide architectural frames.",
            },
          },
        ],
      },
    ],
  },
  {
    id: "vfx-and-delivery",
    code: "04",
    title: "Visual Effects & Workflow Delivery",
    description:
      "Invisible clean-up compositing, media organization, proxy workflows, and festival-ready exports.",
    subtopics: [
      {
        id: "cleanup-and-delivery",
        code: "04.A",
        title: "Invisible Cleanup & Reliable Delivery",
        description:
          "Removing stray boom mics, managing proxies, and exporting master files without compression artifacts.",
        examples: [
          {
            id: "pc-invisible-paintout",
            code: "07 / VISUAL EFFECTS",
            category: "Visual Effects",
            title: "Invisible Boom & Rig Paint-Out",
            shortDescription:
              "Clean planar tracking and static patch plates rescue great actor takes with minor frame intrusions.",
            image: {
              src: "/images/concept-movement-dolly.svg",
              alt: "Corridor tracking setup where clean frame edges require disciplined tracking",
              focalPoint: "50% 45%",
              isPlaceholder: true,
            },
            modal: {
              introduction:
                "Most student VFX work isn't explosions—it is invisible clean-up that saves the best emotional performance.",
              understanding:
                "Sampling a clean frame without the microphone or light stand and tracking it across the shot removes distractions effortlessly.",
              inSceneUsage:
                "Always shoot a 5-second 'clean plate' at the end of complex setups on set so paint-out takes minutes instead of hours.",
            },
          },
          {
            id: "pc-proxy-master-export",
            code: "08 / DELIVERY",
            category: "Workflow and Delivery",
            title: "Proxy Organization & Master Archival",
            shortDescription:
              "Consistent folder trees, proxies for smooth playback, and ProRes/H.264 delivery checks protect every project.",
            image: {
              src: "/images/banner-resources.svg",
              alt: "Production toolkit and organized film craft materials",
              focalPoint: "50% 50%",
              isPlaceholder: true,
            },
            modal: {
              introduction:
                "Great shoots get stalled when footage is unlabelled or drives fill up mid-edit.",
              understanding:
                "Separate 01_FOOTAGE, 02_AUDIO, 03_PROJECT, 04_GRAPHICS, and 05_EXPORTS from day one. Archive a high-bitrate master before generating web or competition deliverables.",
              inSceneUsage:
                "Watch your final exported MP4 from start to finish in a standalone player before submitting to any festival or screening.",
            },
          },
        ],
      },
    ],
  },
];

export const RESOURCES_BANNER = {
  code: "CINEDEX / 04",
  title: "RESOURCES ROOM",
  tagline: "YOUR TOOLKIT FOR FILMMAKING",
  description:
    "Discover tools, references and learning materials to support your filmmaking journey.",
  image: {
    src: "/images/photos/resource_room.jpg",
    alt: "Filmmaking equipment arranged around a slate and storyboard",
    focalPoint: "50% 50%",
    isPlaceholder: false,
  } satisfies ImageAsset,
};

export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  "Tools & Software",
  "Learning Platforms",
  "Templates & Assets",
  "Books & References",
  "Creative Inspiration",
];

export const RESOURCES_DATA: ResourceItem[] = [
  {
    id: "res-davinci-resolve",
    title: "DaVinci Resolve",
    category: "Tools & Software",
    resourceType: "Editing & Colour Grading Software (Free Tier)",
    description:
      "Industry-standard non-linear editing, colour grading, Fairlight audio mixing, and Fusion compositing in one studio suite.",
    image: {
      src: "/images/cinedex-postcraft.svg",
      alt: "Colour grading and NLE timeline workstation",
      isPlaceholder: true,
    },
    href: "https://www.blackmagicdesign.com/products/davinciresolve",
  },
  {
    id: "res-blender",
    title: "Blender",
    category: "Tools & Software",
    resourceType: "Open-Source 3D, Pre-Vis & Compositing",
    description:
      "Free, open-source 3D suite useful for blocking camera setups in pre-visualization, titles, and clean VFX integration.",
    image: {
      src: "/images/banner-postcraft.jpg",
      alt: "Digital workstation screen in dark post suite",
      isPlaceholder: true,
    },
    href: "https://www.blender.org/",
  },
  {
    id: "res-audacity",
    title: "Audacity",
    category: "Tools & Software",
    resourceType: "Open-Source Audio Editor",
    description:
      "Lightweight multi-track audio recorder and waveform editor for cleaning dialogue stems, foley tracks, and narration.",
    image: {
      src: "/images/event-screening.svg",
      alt: "Screening room environment for sound review",
      isPlaceholder: true,
    },
    href: "https://www.audacityteam.org/",
  },
  {
    id: "res-fountain",
    title: "Fountain Screenplay Syntax",
    category: "Learning Platforms",
    resourceType: "Plain-Text Screenwriting Standard",
    description:
      "Simple plain-text markup standard for writing properly formatted screenplays in any text editor without lock-in.",
    image: {
      src: "/images/cinedex-resources-room.svg",
      alt: "Filmmaker notebook and reference pages",
      isPlaceholder: true,
    },
    href: "https://fountain.io/",
  },
  {
    id: "res-nofilmschool",
    title: "No Film School",
    category: "Learning Platforms",
    resourceType: "Articles & Production Guides",
    description:
      "Accessible essays, gear breakdowns, cinematography interviews, and independent filmmaking craft guides for student crews.",
    image: {
      src: "/images/banner-filmcraft.svg",
      alt: "Camera crew adjusting cinema lens outdoors",
      isPlaceholder: true,
    },
    href: "https://nofilmschool.com/",
  },
  {
    id: "res-shot-list-csv",
    title: "CVR TALKIES Shot List Template",
    category: "Templates & Assets",
    resourceType: "Downloadable CSV Spreadsheet",
    description:
      "Editable production shot-list sheet covering scene, shot size, angle, movement, lens focal length, lighting, and audio notes.",
    image: {
      src: "/images/banner-resources.svg",
      alt: "Production templates and lenses on slate desk",
      isPlaceholder: true,
    },
    href: "/downloads/cvr-talkies-shot-list-template.csv",
    isDownload: true,
    downloadFilename: "cvr-talkies-shot-list-template.csv",
  },
  {
    id: "res-call-sheet-md",
    title: "Student Crew Call Sheet Template",
    category: "Templates & Assets",
    resourceType: "Downloadable Markdown Template",
    description:
      "Clean campus shoot call sheet covering location schedule, department gear checklists, and safety clearances.",
    image: {
      src: "/images/event-workshop.jpg",
      alt: "Student film crew collaborating on campus set",
      isPlaceholder: true,
    },
    href: "/downloads/cvr-talkies-call-sheet-template.md",
    isDownload: true,
    downloadFilename: "cvr-talkies-call-sheet-template.md",
  },
  {
    id: "res-five-cs",
    title: "The Five C's of Cinematography — Reading Guide",
    category: "Books & References",
    resourceType: "Internal Study Reference",
    description:
      "Study checklist covering Joseph Mascelli's five pillars: Camera Angles, Continuity, Cutting, Close-Ups, and Composition.",
    image: {
      src: "/images/concept-framing-wide.svg",
      alt: "Architectural framing study in concrete stairwell",
      isPlaceholder: true,
    },
    internalDetail: {
      overview: [
        "Joseph V. Mascelli's 'The Five C's of Cinematography' remains one of the clearest foundations for student filmmakers transitioning from photography to narrative motion.",
        "This internal reference summarizes how its core principles apply on low-budget campus shoots.",
      ],
      howToUse: [
        "1. Camera Angles: Match lens height to emotional status before picking pretty locations.",
        "2. Continuity: Track screen direction, eyelines, and prop positions between takes.",
        "3. Cutting: Shoot clear overlapping action so editors have clean entry and exit frames.",
        "4. Close-Ups: Earn close-ups by reserving them for key realizations.",
        "5. Composition: Balance foreground, midground, and negative space deliberately.",
      ],
    },
  },
  {
    id: "res-in-the-blink-of-an-eye",
    title: "In the Blink of an Eye — Editing Notes",
    category: "Books & References",
    resourceType: "Internal Study Reference",
    description:
      "Core takeaways from Walter Murch's Rule of Six on why emotion and story always outrank mechanical continuity.",
    image: {
      src: "/images/concept-lighting-chiaroscuro.svg",
      alt: "Dramatic portrait lit by side window light",
      isPlaceholder: true,
    },
    internalDetail: {
      overview: [
        "Walter Murch ranks six criteria for every cut: Emotion (51%), Story (23%), Rhythm (10%), Eye-trace (7%), Two-dimensional plane of screen (5%), and Three-dimensional space of action (4%).",
      ],
      howToUse: [
        "Never sacrifice an actor's genuine emotional truth just to match a tiny hand position error.",
        "Pay close attention to where the viewer's eye lands at the end of a shot before choosing the next frame.",
      ],
    },
  },
  {
    id: "res-film-grab",
    title: "FilmGrab — Visual Frame Archive",
    category: "Creative Inspiration",
    resourceType: "Curated Still Frame Library",
    description:
      "Searchable archive of high-resolution cinema stills useful for studying aspect ratios, blocking geometry, and colour palettes.",
    image: {
      src: "/images/banner-film-breakdown.svg",
      alt: "Atmospheric cinema doorway composition",
      isPlaceholder: true,
    },
    href: "https://film-grab.com/",
  },
  {
    id: "res-club-curated-watchlist",
    title: "CVR TALKIES Curated Watchlist [Configurable Slot]",
    category: "Creative Inspiration",
    resourceType: "Club Watchlist Placeholder",
    description:
      "Editable destination ready for the club's official shared watchlist, Letterboxd list, or festival short-film archive link.",
    image: {
      src: "/images/cinedex-film-breakdown.jpg",
      alt: "Cinema projector beam in screening room",
      isPlaceholder: true,
    },
    isPlaceholderUrl: true,
  },
];
