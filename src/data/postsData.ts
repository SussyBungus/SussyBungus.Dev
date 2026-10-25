export interface BlogPost {
    slug: string;
    title: string;
    category: "Engineering" | "Photography" | "Hackathons" | "Student Life";
    date: string;
    readTime: string;
    excerpt: string;
    tags: string[];
    content: {
        intro: string;
        sections: {
            heading: string;
            body: string;
            callout?: string;
            bullets?: string[];
        }[];
        conclusion: string;
    };
}

export const postsData: BlogPost[] = [
    {
        slug: "building-with-nextjs-16-and-glassmorphism",
        title: "Engineering Apple-Grade Glassmorphism in Next.js 16",
        category: "Engineering",
        date: "October 2024",
        readTime: "4 min read",
        excerpt:
            "How I engineered a GPU-accelerated frosted glass token system using Tailwind CSS v4, multi-layer specular glares, and real-time Web Audio API synthesis.",
        tags: ["Next.js 16", "Tailwind CSS v4", "GSAP", "Web Audio API", "Design System"],
        content: {
            intro:
                "When you look at Apple's macOS Sonoma or iOS design language, the frosted glass effect looks effortlessly organic. But when you try to recreate that on the web, it frequently results in washed-out boxes, muddy contrast, or worse: choppy scrolling as mobile GPUs choke on unoptimized blur filters.",
            sections: [
                {
                    heading: "The Secret to Apple-Grade Glass: Layered Specular Borders",
                    body:
                        "Most developers slap `backdrop-blur-md bg-white/30` on a div and call it a day. The problem is that real optical glass has thickness and internal refraction. To emulate this in CSS, you need dual inner box-shadow highlights that simulate a light source striking the top edge:",
                    callout:
                        "Key CSS Token: box-shadow: 0 16px 36px -12px rgba(0,0,0,0.05), inset 0 1px 1px 0 rgba(255,255,255,0.95), inset 0 -1px 1px 0 rgba(0,0,0,0.02);",
                    bullets: [
                        "Top highlight: 1px crisp white highlight (rgba(255,255,255,0.95)) simulates the top bevel edge.",
                        "Bottom shadow: subtle dark undercut prevents the glass from blending into light backgrounds.",
                        "Color saturation: adding saturate(160%) to backdrop-filter prevents background colors from looking dull.",
                    ],
                },
                {
                    heading: "Hardware Acceleration & 60 FPS Compositing",
                    body:
                        "Backdrop filters force the browser engine to snapshot the pixels underneath every frame. When you animate multiple glass cards with GSAP, frame rates can plummet. The solution is forcing GPU layer isolation:",
                    callout:
                        "Rule of thumb: Always pair backdrop-filter with transform: translateZ(0) and backface-visibility: hidden to prevent composite re-rasterization.",
                },
                {
                    heading: "Procedural Shutter Audio via the Web Audio API",
                    body:
                        "For the interactive 3D camera hero, I wanted a tactile shutter sound whenever visitors clicked the shutter button. Instead of downloading a heavy MP3 audio file (which suffers from download latency and iOS autoplay restrictions), I synthesized the sound mathematically using dual oscillator nodes directly in Web Audio.",
                    bullets: [
                        "Oscillator 1: High-frequency sine wave dropping from 850Hz to 140Hz simulates the mechanical curtain click.",
                        "Oscillator 2: Low-frequency triangle wave at 420Hz fading to 70Hz simulates the internal mirror clack.",
                        "Zero bytes downloaded: Instant playback with 0ms network latency.",
                    ],
                },
            ],
            conclusion:
                "Modern web craft isn't just about throwing flashy animations together—it's about tuning sub-pixel specular highlights, respecting user motion preferences, and achieving buttery smooth 60fps performance.",
        },
    },
    {
        slug: "toronto-golden-hour-spots",
        title: "A Photographer's Notebook: 5 Golden-Hour Spots Across Toronto",
        category: "Photography",
        date: "September 2024",
        readTime: "5 min read",
        excerpt:
            "From the red-brick alleys of the Distillery District to sweeping skyline lookouts over Polson Pier—my favorite frames captured on the Canon EOS R50.",
        tags: ["Photography", "Toronto", "Canon EOS R50", "Street Photography", "Golden Hour"],
        content: {
            intro:
                "Toronto is often characterized by its dense concrete financial towers, but when the afternoon sun dips below 15 degrees, the city transforms into a massive optical diffuser. Here are the five locations I always return to with my Canon EOS R50 and 35mm prime lens.",
            sections: [
                {
                    heading: "1. Polson Pier & The Port Lands",
                    body:
                        "If you want the definitive Toronto skyline reflection with Lake Ontario in the foreground, this is the spot. Shoot around 30 minutes before official sunset: the CN Tower and surrounding skyscrapers reflect rich fiery copper tones across the calm water.",
                    bullets: [
                        "Best Lens: 35mm to 50mm for natural human-eye perspective.",
                        "Pro Tip: Bring an ND filter if you want silky long-exposure water motion.",
                    ],
                },
                {
                    heading: "2. The Distillery Historic District",
                    body:
                        "The Victorian-era red brick buildings and cobblestone corridors catch low-angle rim light like nowhere else in the city. Look for high-contrast shadows casting long silhouettes between the historic distillery stills.",
                    callout:
                        "Camera Setting: Expose for the highlights! Preserve the warm brick glow and let shadows fall into rich deep blacks.",
                },
                {
                    heading: "3. Riverdale Park East",
                    body:
                        "Sitting on the grassy hillside overlooking the Don Valley Parkway gives you an elevated panorama of the downtown skyline. In early autumn, the golden leaves in the valley match the evening sky perfectly.",
                },
                {
                    heading: "4. University of Toronto (St. George Campus)",
                    body:
                        "The gothic limestone archways around Trinity College and University College act as natural frames. When golden hour light filters through the ancient stone corridors, you get dramatic architectural chiaroscuro.",
                },
            ],
            conclusion:
                "Photography taught me to see light the same way coding taught me to think in logic: it's all about understanding inputs, finding patterns, and knowing exactly when to hit the shutter.",
        },
    },
    {
        slug: "diy4youth-hackathon-learnings",
        title: "From Idea to Bronze: What My First Hackathon Taught Me",
        category: "Hackathons",
        date: "November 2023",
        readTime: "6 min read",
        excerpt:
            "Building Study Smart AI in under 36 hours. Lessons on ruthless MVP scoping, staying calm during live judge demos, and the power of async Python.",
        tags: ["Hackathon", "Bronze Medal", "FastAPI", "Python", "MVP"],
        content: {
            intro:
                "Stepping into the DIY4Youth Hackathon in 2023 was my first time building under a strict ticking clock with judges watching. Our team went on to take home the Bronze Medal with Study Smart AI—an algorithmic spaced-repetition study planner. Here is what that intense weekend taught me about software delivery.",
            sections: [
                {
                    heading: "1. Ruthless Feature Scoping Beats Bloated Ambition",
                    body:
                        "At 10:00 PM on Friday night, our whiteboard was covered in grand ideas: multi-user social leaderboards, mobile notifications, calendar export sync, and custom theme editors. By 2:00 AM, we realized trying to build everything would mean shipping nothing properly.",
                    callout:
                        "The Golden Rule: Pick ONE core interaction loop and polish it until it feels magical. For us, that was: paste notes → click generate → get optimal review dates.",
                },
                {
                    heading: "2. The Power of Async Python & FastAPI",
                    body:
                        "We chose FastAPI for our backend because we needed to handle multiple simultaneous GPT-4 API calls without blocking the server event loop. It was my first deep dive into async/await in Python, and the automatic interactive Swagger documentation saved us hours of debugging frontend-backend API mismatches.",
                },
                {
                    heading: "3. The 3-Minute Pitch is 50% of the Product",
                    body:
                        "You can write the most elegant code in the world, but if you spend your 3 minutes stumbling through tech jargon that judges don't connect with, you lose. We structured our pitch around a universal student experience: the panic of cramming the night before an exam.",
                    bullets: [
                        "Start with a human story, not your tech stack.",
                        "Rehearse the live demo five times with a local backup recorded on video in case Wi-Fi dies.",
                        "State your metrics clearly: 'Reduces memory decay by 40% using the SM-2 algorithm.'",
                    ],
                },
            ],
            conclusion:
                "Winning the Bronze Medal was thrilling, but the real takeaway was proving to myself that with tight focus, a small team of students can take an abstract concept and turn it into working software in a single weekend.",
        },
    },
    {
        slug: "balancing-athletics-and-code",
        title: "Court, Track, and Code: Balancing 6 High School Sports with Software",
        category: "Student Life",
        date: "August 2024",
        readTime: "4 min read",
        excerpt:
            "How competing in badminton, volleyball, ice hockey, track, cross country, and tennis built the mental stamina, grit, and discipline to build complex software.",
        tags: ["Athletics", "High School", "Discipline", "Productivity", "Mindset"],
        content: {
            intro:
                "Whenever people look at my schedule, they ask: 'How do you balance Grade 10 academics, coding full-stack projects, and competing in six sports throughout the year?' The truth is that athletics isn't a distraction from engineering—it's the fuel that makes it possible.",
            sections: [
                {
                    heading: "1. Cross Country Taught Me How to Grind Through Bugs",
                    body:
                        "When you're running the 4th kilometer of a muddy 5K trail race in freezing rain, your lungs are burning and your brain screams at you to stop. You learn to silence the noise and focus exclusively on the next stride. Debugging a memory leak or cryptic API error at 1:00 AM requires the exact same psychological resilience.",
                },
                {
                    heading: "2. Badminton & Tennis: Microsecond Decision Making",
                    body:
                        "Racquet sports are played at blistering speeds. When a 200 km/h shuttlecock is smashed down your backhand line, you don't have time to deliberate—your muscle memory and situational awareness must take over. This rapid reflex loop carries directly over into coding flow states and keyboard-first productivity.",
                },
                {
                    heading: "3. Physical Fatigue Clears Cognitive Fog",
                    body:
                        "Staring at a compiler error for four hours straight produces diminishing returns. Stepping onto the volleyball court or ice rink completely flushes mental fatigue. Countless times, the architectural solution to a stubborn code bug popped into my head while waiting for a serve or skating a shift.",
                },
            ],
            conclusion:
                "You don't have to choose between being a 'sports person' or a 'tech person.' The physical discipline forged on the court gives you the stamina to build ambitious software that lasts.",
        },
    },
];
