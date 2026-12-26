/* =========================================================
   Client discovery questionnaire: questions and settings
   Edit wording, hints and tap options here.

   Question fields
     q      the question
     hint   optional nudge behind "Need a nudge?"
     tap    optional list of answers to tap (she can always type too)
     one    true = only one tap answer at a time
     max    most tap answers allowed
     own    true = she can add her own words to the list
     scale  [left end, right end] shows a five-stop scale
     sms    'in' text for a client message; '' for just a reply bubble
     looks  true = shows the colour palettes
   Keep each question's position once a client has started:
   saved answers are matched by part, chapter and question number.
   ========================================================= */
window.ELEVARTEMIS_DISCOVERY = {

  client: 'Jaiden',

  /* Paste a Formspree form link here so "Send" delivers straight to the inbox,
     e.g. 'https://formspree.io/f/abcd1234' (use its own form, separate from Contact).
     While this is blank, "Send" copies the answers and opens an email to paste them into. */
  action: '',
  email: 'Elevartemis@gmail.com',

  palettes: [
    { name: 'Black and gray', c: ['#151515', '#55555A', '#9A9A9E', '#E4E4E4'] },
    { name: 'Bone and ink', c: ['#1D1B1A', '#8C7F70', '#D8CCB8', '#F4EEE2'] },
    { name: 'Forest floor', c: ['#1F2B22', '#4C6149', '#93A07F', '#D9D8C3'] },
    { name: 'Desert clay', c: ['#4A2A20', '#A8573A', '#D79B76', '#F0DCC8'] },
    { name: 'Moonlit blue', c: ['#0F1A2B', '#34506E', '#8CA4B8', '#DDE5EA'] },
    { name: 'Faded rose', c: ['#4B2E35', '#A06A72', '#D4A9A8', '#F2E3DF'] },
    { name: 'Deep wine', c: ['#1E0D13', '#5B1A2B', '#93475A', '#D9BFC2'] },
    { name: 'Candlelight', c: ['#2B2017', '#8A5A26', '#DDA855', '#F7E7C4'] }
  ],

  parts: [
    {
      name: 'You and your art',
      intro: "I'd love to get to know you as an artist so we can build a website that feels genuinely like you and attracts the kinds of tattoo projects you love. Write as if we were having a conversation. Short answers, stories and voice recordings are all welcome. Skip anything you're unsure of. There's no need to polish your wording.",
      chapters: [
        {
          name: 'Your story', art: 'sprig', lead: 'Where you came from, and what keeps you drawing.',
          qs: [
            { q: 'Tell me a little about yourself outside of tattooing.', hint: 'What does a really good day off look like?' },
            { q: 'What first sparked your interest in art?', hint: 'Think of the earliest thing you remember drawing, or someone who handed you a pencil.' },
            { q: 'What inspired you to become a tattoo artist?', hint: 'Was there one moment, or did it creep up on you?' },
            { q: 'How long have you been tattooing, and how did you learn your craft?', hint: 'A rough year is fine. Apprenticeship, self-taught, a mentor?' },
            { q: 'How has your artistic style evolved throughout your career?', hint: 'If you put your first tattoo next to your latest, what changed?' },
            { q: 'Who or what inspires your artwork?', hint: 'Artists, places, books, music, plants on your windowsill. Anything counts.' },
            { q: 'What do you love most about being a tattoo artist?', hint: 'Which part of the day would you never give up?' },
            { q: 'What accomplishment as an artist are you particularly proud of?', hint: "It can be small. A piece, a person, or something you kept going with." },
            { q: 'What do you hope people remember about their experience with you?', hint: 'Finish this: "I left feeling..."' }
          ]
        },
        {
          name: 'Your artistic identity', art: 'moth', lead: 'What you make, and what you want to make more of.',
          qs: [
            { q: 'How would you describe your tattoo style to someone unfamiliar with tattoo terminology?', hint: 'Imagine explaining it to a friendly neighbor.' },
            { q: 'What draws you to black and gray illustrative tattooing?', hint: 'What can it do that color can\'t?' },
            { q: 'What makes your artwork different from that of other tattoo artists?', hint: 'What do people recognize as yours before they see your name?' },
            { q: 'Which additional styles or techniques are part of your work?', tap: ['Fine line', 'Botanical', 'Ornamental', 'Realism', 'Surrealism', 'Blackwork', 'Dotwork', 'Engraving', 'Abstract'], own: true },
            { q: 'Which subjects or themes are you most excited to tattoo?', hint: 'What request would make you start sketching right away?' },
            { q: 'Are there recurring themes, imagery or symbolism in your artwork?', hint: 'Flip through your sketchbook. What keeps showing up?' },
            { q: 'Do you prefer small, intricate pieces, medium-sized designs or larger multi-session projects?', tap: ['Small, intricate pieces', 'Medium-sized designs', 'Larger multi-session projects'] },
            { q: 'What types of tattoos would you like to be commissioned for more often?', hint: 'If your inbox had five perfect requests tomorrow, what would they be?' },
            { q: 'Are there styles, subjects or projects you prefer not to take on?', hint: 'Being clear here saves you awkward messages later.' },
            { q: 'Do you create flash designs, fully custom artwork or both?', tap: ['Flash designs', 'Fully custom artwork', 'Both'], one: true },
            { q: 'How important is storytelling or personal meaning in your designs?', scale: ['Beautiful is enough', 'Meaning is everything'] }
          ]
        },
        {
          name: 'Your ideal client', art: 'bloom', lead: 'The people you light up for.',
          qs: [
            { q: 'Describe your absolute dream client.', hint: 'Think of a real person you loved tattooing. No names needed.' },
            { q: 'What qualities make someone particularly enjoyable to work with?', tap: ['Trusting', 'Curious', 'Patient', 'Prepared', 'Open-minded', 'Good company', 'Happy in silence', 'Decisive'], own: true },
            { q: 'Do your ideal clients typically arrive with a specific design idea or give you creative freedom?', scale: ['A specific idea', 'Full creative freedom'] },
            { q: 'What motivates your clients to get tattoos?', hint: 'Memorials, milestones, reclaiming their body, pure love of the art?' },
            { q: 'What concerns or fears do clients commonly express before working with you?', hint: 'Pain, regret, cost, not knowing what to ask?' },
            { q: 'What are the most common misconceptions people have about getting a tattoo?', hint: 'What do you find yourself gently correcting?' },
            { q: 'What would you like a first-time tattoo client to know before contacting you?', hint: 'The thing that would make them breathe easier.' },
            { q: 'What compliments or feedback do you hear most often from clients?', hint: "This isn't bragging. Quote them if you can." },
            { q: 'What makes clients choose you instead of another tattoo artist?', hint: 'What have they told you when you asked, or when they came back?' }
          ]
        },
        {
          name: 'Your personality and voice', art: 'moon', lead: 'How you sound when you\'re just being you.',
          qs: [
            { q: 'Choose five words that describe your personality.', tap: ['Warm', 'Quiet', 'Playful', 'Curious', 'Calm', 'Bold', 'Dry-humored', 'Gentle', 'Intense', 'Dreamy', 'Grounded', 'Honest', 'Patient', 'Weird', 'Thoughtful', 'Spirited'], max: 5, own: true },
            { q: 'Choose five words that describe your artwork.', tap: ['Delicate', 'Dark', 'Organic', 'Detailed', 'Moody', 'Romantic', 'Whimsical', 'Bold', 'Soft', 'Haunting', 'Elegant', 'Raw', 'Symbolic', 'Timeless', 'Strange', 'Flowing'], max: 5, own: true },
            { q: 'Which communication styles feel most like you?', tap: ['Warm and reassuring', 'Playful and witty', 'Bold and confident', 'Artistic and expressive', 'Thoughtful and introspective', 'Relaxed and conversational', 'Direct and professional', 'Edgy and unconventional'] },
            { q: 'Do you prefer your website to feel like a personal conversation with you or a more formal artist portfolio?', scale: ['Personal conversation', 'Formal portfolio'] },
            { q: 'Are there words, expressions or phrases you frequently use?', hint: 'Scroll through your last few texts. What do you always say?' },
            { q: 'Are there words or marketing phrases that make you cringe?', hint: 'Be merciless. This list is really useful.' },
            { q: 'How comfortable are you sharing your personality and personal story on your website?', scale: ['Keep it private', 'Open book'] },
            { q: 'What are your most important values as an artist?', hint: 'What would you walk away from a job over?' },
            { q: 'If your brand were a person walking into a room, what would their energy be like?', hint: 'What are they wearing? Do they head for the crowd or the bookshelf?' },
            { q: 'Imagine someone has just booked their first tattoo with you. Write a short message welcoming them in your own words.', sms: "I'm booked! This is my first tattoo." },
            { q: 'Imagine a nervous client asks, "What if I don\'t know exactly what I want?" How would you respond?', sms: "What if I don't know exactly what I want?" }
          ]
        },
        {
          name: 'Your future', art: 'peak', lead: 'Where you\'d love this to go.',
          qs: [
            { q: 'Where would you like your tattoo career to be in one year?', hint: 'What would feel noticeably better than today?' },
            { q: 'Where would you like it to be in five years?', hint: "Dream a little. Nobody's holding you to it." },
            { q: 'Do you envision opening your own studio someday?', tap: ['Yes', 'Maybe someday', 'Not for me'], one: true, hint: 'If yes, what does it feel like inside?' },
            { q: 'Would you like to participate in conventions, collaborations, guest spots or other creative projects?', tap: ['Conventions', 'Collaborations', 'Guest spots', 'Other creative projects', 'Not right now'] },
            { q: 'Beyond getting more bookings, what would make this website a success for you?', hint: 'Fewer repeat questions? Feeling proud to share the link?' }
          ]
        }
      ]
    },
    {
      name: 'Your website and booking',
      intro: "These questions will help me plan how clients find your work, learn what to expect and request a tattoo. Our goal is to help you build a healthy booking schedule up to six months ahead. If a policy or preference is still undecided, just say so. Please send links or files separately when helpful; don't include passwords or private client information.",
      chapters: [
        {
          name: 'Your business and location', art: 'compass', lead: 'The basics of where people find you.',
          qs: [
            { q: 'What name should your tattoo business operate under publicly?' },
            { q: 'What studio do you currently work from?' },
            { q: 'What city is your studio located in? Can its address be publicly displayed?', tap: ['Show the full address', 'Show the city only', 'Share it after booking'], one: true },
            { q: 'Do you work in a private studio, shared studio or traditional tattoo shop?', tap: ['Private studio', 'Shared studio', 'Traditional tattoo shop'], one: true },
            { q: 'Which areas of the Salt Lake Valley would you most like to attract clients from?', hint: 'Cities, neighborhoods, or "anyone willing to drive".' },
            { q: 'Where have you previously tattooed in Logan and Arizona?', hint: 'Studio names and rough dates are plenty.' },
            { q: 'Do you plan to return to those locations for guest appearances?', tap: ['Yes, Logan', 'Yes, Arizona', 'Maybe', 'No plans'] },
            { q: 'Are you interested in traveling to additional cities, conventions or studios?', tap: ['Additional cities', 'Conventions', 'Other studios', 'Not right now'] },
            { q: 'What professional training, certifications, awards or publications would you like to highlight?', hint: 'Bloodborne pathogen training counts. So does "none yet".' },
            { q: 'What are your current social media profiles and preferred public business contact methods?', hint: 'Handles are fine. Note which one you actually check.' }
          ]
        },
        {
          name: 'Services, pricing and availability', art: 'hourglass', lead: 'How your time works. Undecided is a real answer here.',
          qs: [
            { q: 'What tattoo services do you currently offer?' },
            { q: 'Do you offer cover-ups, touch-ups or reworking existing tattoos?', tap: ['Cover-ups', 'Touch-ups', 'Reworking existing tattoos', 'None of these'] },
            { q: 'Do you offer consultations? Are they free or paid, virtual or in person?', tap: ['Free', 'Paid', 'Virtual', 'In person', 'No consultations'] },
            { q: 'How do you currently price your work?', tap: ['Hourly rate', 'Flat project rate', 'Half-day sessions', 'Full-day sessions', 'Minimum tattoo price'] },
            { q: 'Are you comfortable publishing starting prices or estimated price ranges?', tap: ['Starting prices', 'Estimated ranges', 'I\'d rather not publish prices'] },
            { q: 'What is your deposit policy?', hint: 'How much, when it\'s due, and whether it comes off the final price.' },
            { q: 'What are your cancellation and rescheduling policies?', hint: 'How much notice feels fair to you?' },
            { q: 'How many days per week do you ideally want to tattoo?', tap: ['1', '2', '3', '4', '5', '6', '7'], one: true },
            { q: 'How many appointments per week would be ideal?', hint: 'Leave room for drawing and rest.' },
            { q: 'How far in advance are you currently booked?', tap: ['Less than 2 weeks', '2 to 4 weeks', '1 to 2 months', '3 months or more'], one: true },
            { q: 'What would being successfully booked six months in advance look like for you?', hint: 'Every day full, or a few big projects with breathing room?' },
            { q: 'Would you like to maintain a waitlist for cancellations or future appointments?', tap: ['For cancellations', 'For future appointments', 'No waitlist'] }
          ]
        },
        {
          name: 'The tattoo experience', art: 'candle', lead: 'What it\'s like to be your client, start to finish.',
          qs: [
            { q: 'Walk me through the entire process from a client\'s initial inquiry to their completed tattoo.', hint: 'Try: they message me, then... then... A list is perfect.' },
            { q: 'What information do you need before accepting a project?', tap: ['Placement', 'Size', 'Reference images', 'Budget', 'Preferred dates', 'Skin or health notes', 'The story behind it', 'Photo of the area'], own: true },
            { q: 'How do you determine whether a tattoo request is a good creative fit?', hint: 'What makes you say yes straight away?' },
            { q: 'How do you collaborate with clients on their designs?' },
            { q: 'When do clients first see their artwork?', tap: ['A week or more before', 'A few days before', 'The night before', 'The day of the appointment'], one: true },
            { q: 'How do you handle requested design changes?', hint: 'Small tweaks versus starting over: where\'s your line?' },
            { q: 'How should clients prepare for their appointment?', hint: 'Food, sleep, clothing, what to bring.' },
            { q: 'What can clients expect during their session? Describe the atmosphere.', hint: 'What\'s playing? What does it smell like? Chatty or quiet?' },
            { q: 'What accommodations or considerations can you offer clients who are nervous or have accessibility needs?', hint: 'Breaks, a support person, quiet sessions, step-free access?' },
            { q: 'What aftercare instructions do you provide?', hint: 'If you have a handout or saved message, just say so and send it to me.' },
            { q: 'What is your policy on healed-tattoo photographs and follow-up appointments?' }
          ]
        },
        {
          name: 'Portfolio and social proof', art: 'eye', lead: 'The work you want to be known for. Send photos and files to me separately.',
          qs: [
            { q: 'Which ten tattoos best represent the artist you want to be known as?', hint: 'A quick description or post link for each. Fewer than ten is a fine start.' },
            { q: 'Do you have photographs of healed tattoos as well as freshly completed work?', tap: ['Healed', 'Freshly completed', 'Not many yet'] },
            { q: 'Do you have original drawings, sketches or time-lapse videos we can feature?', tap: ['Original drawings', 'Sketches', 'Time-lapse videos', 'Not yet'] },
            { q: 'Are there particular tattoos with meaningful stories that you have permission to share?', hint: 'Leave out names and private details.' },
            { q: 'Do you have client testimonials or reviews?', hint: 'Google, Instagram comments, a kind text. Where do they live?' },
            { q: 'Do you have professional photographs of yourself and your studio?', tap: ['Of me', 'Of my studio', 'Not yet'] },
            { q: 'Are there any photographs or types of work you do not want featured publicly?' }
          ]
        },
        {
          name: 'Your website vision', art: 'key', lead: 'The fun part: how it should look and feel.',
          qs: [
            { q: 'How should someone feel when they first arrive at your website?', tap: ['Calm', 'Curious', 'Welcome', 'Inspired', 'Safe', 'Intrigued', 'Impressed', 'Understood'], own: true },
            { q: 'What three things should a visitor immediately understand about you?', hint: 'One line each.' },
            { q: 'What is the most important action you want someone to take on your website?', tap: ['Request a tattoo', 'Book a consultation', 'Look through my portfolio', 'Join the waitlist', 'Follow me on Instagram'], one: true },
            { q: 'What colors, textures, visual styles or aesthetics feel most authentic to you?', looks: true, hint: 'Paper, velvet, moss, old books, bare concrete? Tap any palettes you like, or ignore them all.' },
            { q: 'Are there artists, brands or websites whose visual identity you admire?', hint: 'Paste links if you have them. They don\'t need to be tattoo related.' },
            { q: 'What do you dislike about other tattoo artist websites?', hint: 'Vent freely.' },
            { q: 'Would you like a section featuring available flash designs?', tap: ['Yes', 'Maybe later', 'No'], one: true },
            { q: 'Would you like to sell prints, merchandise, gift certificates or original artwork in the future?', tap: ['Prints', 'Merchandise', 'Gift certificates', 'Original artwork', 'Not right now'] },
            { q: 'What questions do you find yourself repeatedly answering through Instagram messages or texts?', hint: 'Your website can answer these for you.' },
            { q: 'Is there anything else you want your website to communicate about you?', hint: 'Anything we missed. Last one!' }
          ]
        }
      ]
    }
  ]
};
