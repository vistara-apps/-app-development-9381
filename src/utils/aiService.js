import OpenAI from 'openai'

// Mock AI service for demo purposes
// In production, you would use the actual OpenAI API
export async function generateContent(prompt, contentType, tone) {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000))

  // Mock responses based on content type and tone
  const responses = {
    post: {
      professional: `📈 ${prompt}

      In today's competitive landscape, understanding your audience is crucial for success. Here are three key strategies that have proven effective:

      1. Data-driven decision making
      2. Consistent brand messaging  
      3. Authentic engagement

      What strategies have worked best for your business?

      #BusinessStrategy #Growth #Success`,
      
      casual: `Hey everyone! 👋

      So I was thinking about ${prompt.toLowerCase()} and wanted to share some thoughts...

      Life's too short to not pursue what makes you happy, right? Sometimes we get so caught up in the hustle that we forget why we started.

      Here's your reminder to take a step back and appreciate how far you've come! 

      What's something you're grateful for today? 💭

      #LifeThoughts #Motivation #Gratitude`,
      
      humorous: `🤔 ${prompt}

      Me: "I should probably be productive today"
      Also me: *spends 3 hours researching the perfect productivity app*

      Anyone else struggle with this level of procrastination? Asking for a friend... 👀

      But seriously, sometimes the best ideas come when we're NOT trying so hard. Maybe that's the real productivity hack?

      #Productivity #Procrastination #RelatableContent`,
      
      inspirational: `✨ ${prompt}

      "The only impossible journey is the one you never begin." - Tony Robbins

      Every expert was once a beginner. Every successful person faced countless failures. Every dream started as just an idea.

      The difference between those who achieve their goals and those who don't isn't talent or luck - it's persistence and the courage to start.

      Today is your day to begin. What step will you take?

      #Motivation #Dreams #Success #TakeAction`
    },
    
    caption: {
      professional: `Behind the scenes: The dedication and innovation that drives our team forward.

      Excellence isn't achieved overnight - it's built through consistent effort, collaborative thinking, and unwavering commitment to our mission.

      #TeamWork #Innovation #Excellence #BehindTheScenes`,
      
      casual: `Just another day making magic happen! ✨

      Love these candid moments that remind us why we do what we do. The best work happens when you're surrounded by amazing people who believe in the vision.

      #TeamLove #WorkLife #GoodVibes`,
      
      humorous: `When you realize the "quick meeting" has been going for 2 hours... 😅

      At least the coffee is good! ☕

      #MeetingLife #OfficeHumor #CoffeeRequired`,
      
      inspirational: `Progress in action. 🚀

      Every breakthrough starts with someone brave enough to try something new. This moment represents countless hours of dedication, learning from failures, and refusing to give up.

      What breakthrough are you working toward?

      #Progress #Innovation #NeverGiveUp`
    },
    
    script: {
      professional: `[INTRO - 0:00-0:10]
      "In today's video, we're exploring ${prompt}. By the end of this 60-second overview, you'll have three actionable strategies you can implement immediately."

      [MAIN CONTENT - 0:10-0:45]
      "First, understand your baseline metrics. You can't improve what you don't measure. Second, focus on consistency over perfection. Small, regular improvements compound over time. Third, always test and iterate based on real data, not assumptions."

      [CALL TO ACTION - 0:45-0:60]
      "Which strategy will you implement first? Let me know in the comments below, and don't forget to subscribe for more practical business insights delivered every week."`,
      
      casual: `[HOOK - 0:00-0:05]
      "Okay, so I tried ${prompt.toLowerCase()} and here's what happened..."

      [STORY - 0:05-0:40]
      "At first, I was skeptical. Like, really skeptical. But after giving it a proper shot for a week, I'm honestly surprised by the results. The biggest game-changer was changing my mindset from 'this won't work' to 'let's see what happens.'"

      [WRAP UP - 0:40-0:60]
      "If you're on the fence about trying something new, this is your sign to just go for it. What's the worst that could happen? Comment below if you've had a similar experience!"`,
      
      humorous: `[SETUP - 0:00-0:15]
      "POV: You're me, confidently explaining ${prompt.toLowerCase()} to someone, then immediately realizing you have no idea what you're talking about..."

      [PUNCHLINE - 0:15-0:45]
      "So there I was, nodding along like I totally understood, when really my brain was just playing elevator music. Anyone else master the art of looking knowledgeable while being completely clueless?"

      [ENGAGE - 0:45-0:60]
      "Tell me I'm not alone in this! What's something you pretend to understand but absolutely don't? No judgment here! 😂"`,
      
      inspirational: `[INSPIRATION - 0:00-0:20]
      "What if I told you that ${prompt.toLowerCase()} could completely transform your perspective in just 60 seconds? Here's the mindset shift that changed everything for me..."

      [VALUE - 0:20-0:45]
      "Success isn't about being fearless - it's about feeling the fear and choosing courage anyway. Every person you admire once stood exactly where you are now, wondering if they were capable of more."

      [MOTIVATION - 0:45-0:60]
      "Your dreams are waiting for you to believe they're possible. What's one small step you can take today? The world needs what you have to offer.">`
    }
  }

  const response = responses[contentType]?.[tone] || responses.post.professional
  return response
}

// Alternative implementation using actual OpenAI API (commented out for demo)
/*
const openai = new OpenAI({
  apiKey: process.env.REACT_APP_OPENAI_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generateContent(prompt, contentType, tone) {
  try {
    const systemPrompt = `You are a professional content creator specializing in ${contentType} content with a ${tone} tone. Create engaging, platform-appropriate content based on the user's prompt.`
    
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: prompt }
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error('Error generating content:', error);
    throw new Error('Failed to generate content. Please try again.');
  }
}
*/