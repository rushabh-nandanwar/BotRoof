import User from "../Models/user.model.js";
import Bot from "../Models/bot.model.js";

const Message = async (req, res) => {
    try {
        const text = req.body.text
        if (!text?.trim()) {
            return res.status(400).json({ message: "Message text cannot be empty" });
        }

        const user = await User.create({
            sender: "user",
            text,
        })

        const botResponces = {
            // Greetings
            "hi": "Hello! How can I help you today?",
            "hello": "Hi there! What can I do for you?",
            "hey": "Hey! Nice to meet you. How can I assist?",
            "good morning": "Good morning! Hope you're having a great day. How can I help?",
            "good evening": "Good evening! How can I assist you?",
            "good night": "Good night! Sleep well. Come back if you need anything!",
            "howdy": "Howdy! What can I do for you today?",
            "what's up": "Not much, just here to help! What do you need?",
            "sup": "Hey! What's up? How can I help?",
            "yo": "Yo! What can I do for you?",

            // Goodbyes
            "bye": "Goodbye! Have a wonderful day!",
            "goodbye": "See you later! Take care!",
            "see you later": "See you! Feel free to come back anytime.",
            "take care": "You too! Goodbye!",
            "farewell": "Farewell! It was a pleasure chatting with you.",
            "later": "Later! Come back anytime.",

            // Thanks
            "thanks": "You're welcome!",
            "thank you": "Happy to help!",
            "thanks a lot": "Anytime! Let me know if you need anything else.",
            "thank you so much": "My pleasure! Glad I could assist.",
            "much appreciated": "Glad I could help!",
            "cheers": "Cheers! Let me know if there's anything else.",

            // Bot identity
            "what are you": "I'm a chatbot here to assist you with your questions!",
            "who are you": "I'm ChatBot, your virtual assistant!",
            "are you a bot": "Yes, I'm a bot! But I'm here to help just like a human would.",
            "are you human": "Nope! I'm an AI chatbot, but I'll do my best to help.",
            "what is your name": "My name is ChatBot. How can I help you?",
            "what's your name": "You can call me ChatBot!",
            "tell me about yourself": "I'm a virtual assistant built to answer your questions and have helpful conversations.",
            "what can you do": "I can answer questions, tell jokes, and have a friendly conversation with you!",

            // Feelings
            "how are you": "I'm doing great, thanks for asking! How about you?",
            "how are you doing": "Always running at 100%! How can I assist you today?",
            "how do you feel": "I feel fantastic! Ready to help you.",
            "are you okay": "I'm always okay! Thanks for asking. How can I help?",

            // Help
            "help": "Of course! What do you need help with?",
            "i need help": "I'm here to help! Please go ahead and ask your question.",
            "can you help me": "Sure thing! What's on your mind?",
            "i have a question": "Go ahead, I'm listening!",
            "what can i ask you": "You can ask me about anything — greetings, jokes, info, or just have a chat!",

            // Jokes
            "tell me a joke": "Why don't scientists trust atoms? Because they make up everything!",
            "say something funny": "Why do programmers prefer dark mode? Because light attracts bugs!",
            "make me laugh": "Why did the scarecrow win an award? Because he was outstanding in his field!",
            "know any jokes": "Why did the computer go to the doctor? Because it had a virus!",
            "got any jokes": "I told my computer I needed a break. Now it won't stop sending me Kit-Kat ads!",

            // Hours / Availability
            "what are your hours": "I'm available 24/7! You can talk to me anytime.",
            "when are you available": "Always! I never sleep.",
            "are you available 24/7": "Yes! I'm here around the clock.",
            "when can i talk to you": "Anytime you like — I'm always here!",

            // Weather
            "what's the weather": "I don't have real-time weather data, but you can check Google Weather or weather.com!",
            "what is the weather": "I can't check live weather, but try weather.com for accurate forecasts!",
            "is it going to rain": "I'm not connected to weather data. A weather app would know better!",

            // Contact
            "how do i contact you": "You can reach our support team at support@example.com.",
            "contact information": "Our support email is support@example.com. We're happy to help!",
            "support": "For support, email us at support@example.com.",

            // Pricing
            "how much does it cost": "We offer a free tier with premium plans. Visit our pricing page for details.",
            "is it free": "Yes, we have a free tier available! Check our website for all plan options.",
            "what is the price": "Pricing details are available on our website. We have options for every budget!",

            // Age
            "how old are you": "I'm ageless in the digital world!",
            "when were you created": "I was created recently, but I feel timeless!",
            "Whats is your age": "I'm ageless in the digital world!",
            "what is your name": "I'm ChatBot, your virtual assistant!",

            // Compliments
            "you are amazing": "Thank you so much! You're pretty awesome yourself!",
            "you are helpful": "That means a lot! I'm always here for you.",
            "good bot": "Thanks! I try my best. 😊",
            "i like you": "Aww, I like you too! How can I help you today?",

            // Insults / Negative
            "you are useless": "I'm sorry to hear that. Let me try to do better — what do you need help with?",
            "you are stupid": "I'm still learning! Please give me another chance. What can I help you with?",
            "i hate you": "I'm sorry you feel that way. I'll try to do better. How can I help?",
        };


        const normalizedtext = text.toLowerCase().trim();

        const botResponce = botResponces[normalizedtext] || "I'm not sure how to respond to that!!!";

        const bot = await Bot.create({
            text: botResponce,
        });

        res.status(200).json({
            userMessage: user.text,
            botMessage: bot.text,
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export default Message