/* English-first language switch for the whole site.
   English stays the source text in the HTML. In Sinhala mode each known text
   is swapped for its Sinhala translation; English (default) restores the original.
   Single source of truth: <html data-lang="si|en">. Pages that carry their own
   toggle (#lang-si) keep it; this script only translates the shared parts for them. */
(function () {
  var DICT = {"Business Therapy starts on demand": "Business Therapy ඉල්ලුම අනුව ආරම්භ වෙනවා", "On demand": "ඉල්ලුම අනුව", "Your name": "ඔයාගේ නම", "Topic": "මාතෘකාව", "LKR 3,000/=": "රු. 3,000/=", "“to build Sri Lanka's most impactful life transformation platform, both online & in person.”": "“ශ්‍රී ලංකාවේ වඩාත්ම බලපෑම් සහගත ජීවිත පරිවර්තන වේදිකාව, ඔන්ලයින් සහ මුහුණට මුහුණ දෙකෙන්ම ගොඩනඟන්න.”", "What is NLP, and why understanding your mind changes everything": "NLP කියන්නේ මොකක්ද, ඔයාගේ මනස තේරුම් ගැනීම හැමදේම වෙනස් කරන්නේ ඇයි", "Meta Ads Crash Course page": "Meta Ads Crash Course පිටුව", "Start where your problem is. If you feel stuck in yourself, start with Mirror Clinic. If you have a business idea or a young business, start with Business Therapy. Not sure? Message us on WhatsApp and we'll help you choose.": "ඔයාගේ ප්‍රශ්නය තියෙන තැනින් පටන් ගන්න. ඔයාට ඔයාගේ ඇතුළත හිරවෙලා වගේ දැනෙනවා නම් Mirror Clinic එකෙන් පටන් ගන්න. ව්‍යාපාර අදහසක් හෝ අලුත් ව්‍යාපාරයක් තියෙනවා නම් Business Therapy එකෙන් පටන් ගන්න. අවිනිශ්චිතද? WhatsApp එකෙන් පණිවිඩයක් එවන්න, අපි තෝරගන්න උදව් කරන්නම්.", "Live online on Zoom": "Zoom හරහා සජීවී ඔන්ලයින්", "Meet the Holland Code, and find the work that gives you energy.": "Holland Code එක හඳුනාගෙන, ඔයාට ශක්තිය දෙන වැඩේ සොයාගන්න.", "Your why, leads system, offer, money model and systems thinking.": "ඔයාගේ 'ඇයි', leads පද්ධතිය, දීමනාව, මුදල් මාදිලිය සහ පද්ධති චින්තනය.", "Most business programmes teach you what to do. We teach you who you need to become to do it. Weeks 1 and 2 change how you think and decide. Weeks 3 and 4 build the business itself.": "බොහෝ ව්‍යාපාර වැඩසටහන් ඔයාට කියන්නේ මොනවා කරන්නද කියලයි. අපි කියන්නේ ඒක කරන්න ඔයා කවුරුන් බවට පත්වෙන්න ඕනද කියලයි. 1 සහ 2 සති ඔයා හිතන සහ තීරණ ගන්න විදිය වෙනස් කරනවා. 3 සහ 4 සති ව්‍යාපාරයම ගොඩනඟනවා.", "4 live sessions over 4 weeks, on Zoom": "සති 4ක් පුරා Zoom හරහා සජීවී සැසි 4ක්", "See the programmes": "වැඩසටහන් බලන්න", "Language": "භාෂාව", "Three programmes.": "වැඩසටහන් තුනයි.", "Business · English & සිංහල": "ව්‍යාපාරය · English & සිංහල", "Ways to find your next business idea.": "ඔයාගේ ඊළඟ ව්‍යාපාර අදහස සොයාගන්න ක්‍රම.", "LKR 15,000": "රු. 15,000", "The right offer, right person, right time.": "නිවැරදි දීමනාව, නිවැරදි පුද්ගලයා, නිවැරදි වෙලාව.", "LKR 15,000 ·": "රු. 15,000 ·", "Private one-hour sessions with Darshana, focused on your own problem.": "ඔයාගේම ප්‍රශ්නය කෙරෙහි අවධානය යොමු කරන, දර්ශන එක්ක පැය එකේ පෞද්ගලික සැසි.", "02 · Your business · Enrolling now": "02 · ඔයාගේ ව්‍යාපාරය · දැන් ලියාපදිංචි වෙන්න පුළුවන්", "Email": "ඊමේල්", "One-day course": "එක් දින පාඨමාලාව", "Built for small businesses in Sri Lanka. No website needed to start.": "ශ්‍රී ලංකාවේ කුඩා ව්‍යාපාර සඳහා හදපු එකක්. පටන් ගන්න වෙබ් අඩවියක් අවශ්‍ය නෑ.", "Sinhala & English": "සිංහල සහ English", "400 Business Ideas": "ව්‍යාපාර අදහස් 400ක්", "Which programme should I start with?": "මම මුලින්ම පටන් ගන්න ඕන මොන වැඩසටහනෙන්ද?", "Find the business that fits your personality.": "ඔයාගේ පෞරුෂයට ගැලපෙන ව්‍යාපාරය සොයාගන්න.", "From business registration to your website and your first customer, get the practical guidance you need to bring your business to life.": "ව්‍යාපාර ලියාපදිංචියේ ඉඳන් වෙබ් අඩවිය දක්වා, ඔයාගේ පළමු පාරිභෝගිකයා දක්වා, ඔයාගේ ව්‍යාපාරයට ජීවය දෙන්න ඕන ප්‍රායෝගික මග පෙන්වීම ලබාගන්න.", "NLP Practitioner": "NLP ප්‍රායෝගික පුහුණුකරු", "4 weeks · Online on Zoom": "සති 4ක් · Zoom හරහා ඔන්ලයින්", "Train the Trainer · ABNLP": "Train the Trainer · ABNLP", "Business Therapy page": "Business Therapy පිටුව", "Change within. Change everything.": "ඇතුළතින් වෙනස් වෙන්න. හැමදේම වෙනස් වෙනවා.", "A 4-week live online personal development programme for anyone ready to understand themselves, break limiting patterns, and create meaningful change from within.": "තමන්ව තේරුම් ගන්න, තමන්ව හිර කරන රටා කඩන්න, ඇතුළතින්ම අර්ථවත් වෙනසක් කරගන්න කැමති ඕනෑම කෙනෙකුට සති 4ක සජීවී ඔන්ලයින් පුද්ගල සංවර්ධන වැඩසටහනක්.", "New articles are on their way. Until then, read the older ones on the": "අලුත් ලිපි ඉක්මනින් එනවා.", "Courses": "පාඨමාලා", "Money Works. Wealth Grows.": "මුදල් වැඩ කරනවා. ධනය වැඩෙනවා.", "Zoom": "Zoom", "Mirror Clinic, Business Therapy and 1-to-1 coaching are in Sinhala and English.": "Mirror Clinic, Business Therapy සහ 1-to-1 coaching සිංහල සහ English භාෂාවලින් තියෙනවා.", "Thursdays, 8 pm (On Demand)": "බ්‍රහස්පතින්දා රෑ 8 (On Demand)", "Saturdays, 8 pm (On Demand)": "සෙනසුරාදා රෑ 8 (On Demand)", "Where": "කොහේද", "Mindset": "මානසිකත්වය", "Founder of Gurutharuva. NLP coach, hypnotherapist and trainer.": "ගුරුතරුවේ නිර්මාතෘ. NLP කෝච්, හිප්නොතෙරපිස්ට් සහ පුහුණුකරු.", "The 24 Assets scorecard": "24 Assets ලකුණු පත", "3 sessions · LKR 5,500 each": "සැසි 3ක් · එකක් රු. 5,500", "© 2026 Gurutharuva. All rights reserved.": "© 2026 Gurutharuva. සියලු හිමිකම් ඇවිරිණි.", "All articles": "සියලු ලිපි", "Time Line Therapy®": "Time Line Therapy®", "Mirror Clinic page": "Mirror Clinic පිටුව", "AI, social media, a website, warm outreach and your first sale.": "AI, සමාජ මාධ්‍ය, වෙබ් අඩවියක්, උණුසුම් සම්බන්ධතා සහ ඔයාගේ පළමු විකුණුම.", "Being designed now": "දැන් සැලසුම් කරමින් පවතිනවා", "Money Models": "මුදල් මාදිලි", "WK 2": "සති 2", "Wealth Code page": "Wealth Code පිටුව", "Personal Development, Entrepreneurship & Wealth Creation, taught as one journey by NLP coach and entrepreneur Darshana Godawaththa.": "පුද්ගල සංවර්ධනය, ව්‍යවසායකත්වය සහ ධන නිර්මාණය, එකම ගමනක් විදියට NLP පුහුණුකරු සහ ව්‍යවසායකයෙකු වන දර්ශන ගොඩවත්තගෙන් ඉගෙන ගන්න.", "Publications": "ප්‍රකාශන", "Discover how you think, challenge the beliefs that hold you back, and learn to respond to life with greater awareness, clarity, and intention.": "ඔයා හිතන විදිය හඳුනාගන්න, ඔයාව පස්සට ඇදපු විශ්වාසයන්ට අභියෝග කරන්න, ජීවිතයට වැඩි දැනුවත්කමකින්, පැහැදිලි බවකින්, අරමුණකින් පිළිතුරු දෙන්න ඉගෙන ගන්න.", "NLP Coaching": "NLP කෝචින්", "Starting soon": "ඉක්මනින් ආරම්භ වෙනවා", "Business DNA: why most people choose the wrong business": "Business DNA: බොහෝ දෙනා වැරදි ව්‍යාපාරය තෝරාගන්නේ ඇයි", "Thank you!": "ස්තූතියි!", "Class size": "පන්ති ප්‍රමාණය", "WK 1": "සති 1", "Before you join": "එකතු වෙන්න කලින්", "Register my interest": "මගේ උනන්දුව ලියාපදිංචි කරන්න", "What happens after I join?": "මම එකතු වුණාට පස්සේ මොකද වෙන්නේ?", "1-to-1 coaching": "තනි තනිව කෝචින්", "Free guides": "නොමිලේ මාර්ගෝපදේශ", "Start. Fix. Grow.": "පටන් ගන්න. හදාගන්න. වර්ධනය කරන්න.", "03 · Your wealth · Coming soon": "03 · ඔයාගේ ධනය · ඉක්මනින් එනවා", "Brand": "සන්නාමය", "A free live Zoom session, every Monday at 8 pm.": "සෑම සඳුදාම රාත්‍රී 8ට නොමිලේ සජීවී Zoom සැසියක්.", "WK 3": "සති 3", "Systems": "පද්ධති", "Funding": "අරමුදල්", "WK 4": "සති 4", "Status": "තත්ත්වය", "Every Monday, 8 pm": "සෑම සඳුදාම රාත්‍රී 8ට", "IP": "IP", "Every Wednesday, 8 pm": "සෑම බදාදාම රාත්‍රී 8ට", "Money beliefs, identity, language, decisions and your capital strategy.": "මුදල් ගැන විශ්වාස, අනන්‍යතාව, භාෂාව, තීරණ සහ ඔයාගේ ප්‍රාග්ධන උපායමාර්ගය.", "Register your interest": "ඔයාගේ උනන්දුව ලියාපදිංචි කරන්න", "Free live session": "නොමිලේ සජීවී සැසිය", "You don't attract what you want. You attract what you are.": "ඔයා ආකර්ෂණය කරන්නේ ඔයා කැමති දේ නෙවෙයි. ඔයා කවුද ඒ දේ.", "Change how you think, build a business that fits you, then grow the wealth it creates. Start at the step where you are today.": "ඔයා හිතන විදිය වෙනස් කරන්න, ඔයාට ගැලපෙන ව්‍යාපාරයක් හදන්න, ඊට පස්සේ ඒකෙන් හැදෙන ධනය වර්ධනය කරන්න. අද ඔයා ඉන්න තැනින් පටන් ගන්න.", "But behind every business decision was a deeper question: what truly makes people change, grow, and thrive?": "ඒත් හැම ව්‍යාපාරික තීරණයක් පිටිපස්සේම තිබුණේ ගැඹුරු ප්‍රශ්නයක්: මිනිසුන් සැබවින්ම වෙනස් වෙන්නේ, වැඩෙන්නේ, සාර්ථක වෙන්නේ මොකක් නිසාද?", "Ready to start?": "පටන් ගන්න සූදානම්ද?", "Manifestation: why most people get it wrong": "Manifestation: බොහෝ දෙනා මේක වැරදියට කරන්නේ ඇයි", "Growing the institute": "ආයතනය වර්ධනය කරමින්", "The Execution": "ක්‍රියාත්මක කිරීම", "That question led him to his true calling. Today, Darshana is a certified practitioner in Neuro-Linguistic Programming, NLP Coaching, Hypnotherapy, Time Line Therapy®, and Train the Trainer, accredited through ABNLP.": "ඒ ප්‍රශ්නය ඔහුව ඔහුගේ සැබෑ ඇමතුමට ගෙනාවා. අද දර්ශන, ABNLP හරහා පිළිගත් Neuro-Linguistic Programming, NLP Coaching, Hypnotherapy, Time Line Therapy® සහ Train the Trainer සහතික ලත් පුහුණුකරුවෙක්.", "Next Batch": "ඊළඟ කණ්ඩායම", "WhatsApp us": "WhatsApp එකෙන් අපිට කතා කරන්න", "Questions": "ප්‍රශ්න", "Find Your Direction": "Find Your Direction", "1-to-1 Coaching": "තනි තනිව කෝචින්", "Fee": "ගාස්තුව", "4 weeks": "සති 4ක්", "Format": "ආකෘතිය", "Start solving today, for free.": "අදම විසඳන්න පටන් ගන්න, නොමිලේ.", "The Gurutharuva journey": "ගුරුතරුවේ ගමන", "Personal coaching sessions": "පුද්ගලික කෝචින් සැසි", "Journal": "ජර්නලය", "New every week": "සෑම සතියකම අලුත්", "Bookings": "වෙන්කිරීම්", "Message us on WhatsApp": "WhatsApp එකෙන් පණිවිඩයක් එවන්න", "Schedule": "කාලසටහන", "Next batch": "ඊළඟ කණ්ඩායම", "Born and raised in Badulla, Darshana studied Film & Television at the Sri Lanka Rupavahini Training Institute, then spent 10 years in Beijing on a scholarship, learning to understand people across cultures, languages and mindsets. After leading strategy at Sri Road and Ceylon Tips, he followed one deeper question: what truly makes people change, grow and thrive? That question led him to found Gurutharuva.": "බදුල්ලේ ඉපදී හැදී වැඩුණු දර්ශන, ශ්‍රී ලංකා රූපවාහිනී පුහුණු ආයතනයෙන් චිත්‍රපට හා රූපවාහිනී අධ්‍යයනය කළා. ඊට පස්සේ ශිෂ්‍යත්වයක් මත වසර 10ක් බීජිං නගරයේ ගතකරමින්, විවිධ සංස්කෘතීන්, භාෂා සහ මානසිකත්වයන් අතර මිනිසුන්ව තේරුම් ගන්න ඉගෙන ගත්තා. Sri Road සහ Ceylon Tips හි උපාය මාර්ග මෙහෙයවූ පසු, ඔහු එක ගැඹුරු ප්‍රශ්නයක් පස්සේ ගියා: මිනිසුන් සැබවින්ම වෙනස් වෙන්නේ, වැඩෙන්නේ, සාර්ථක වෙන්නේ මොකක් නිසාද? ඒ ප්‍රශ්නය ඔහුව ගුරුතරුව පිහිටුවීමට ගෙනාවා.", "Every Tuesday, 8 pm": "සෑම අඟහරුවාදාම රාත්‍රී 8ට", "Business Therapy starts soon": "Business Therapy ඉක්මනින් ආරම්භ වෙනවා", "Read Darshana's full story →": "දර්ශනගේ සම්පූර්ණ කතාව කියවන්න →", "The right offer, right person, right time. Coming soon.": "නිවැරදි දීමනාව, නිවැරදි පුද්ගලයා, නිවැරදි වෙලාව. ඉක්මනින් එනවා.", "New · Business Therapy": "අලුත් · Business Therapy", "The science and art of training: how people learn, how to design powerful sessions, and the psychology of influence. For coaches, teachers and leaders.": "පුහුණුවීමේ විද්‍යාව සහ කලාව: මිනිසුන් ඉගෙන ගන්නේ කොහොමද, ප්‍රබල සැසි සැලසුම් කරන්නේ කොහොමද, සහ බලපෑමේ මනෝවිද්‍යාව. කෝච්වරුන්ට, ගුරුවරුන්ට සහ නායකයන්ට.", "Programmes": "වැඩසටහන්", "(optional)": "(අවශ්‍ය නම් පමණක්)", "LKR 30,000": "රු. 30,000", "Learn more": "වැඩි විස්තර", "The Clarity": "පැහැදිලි බව", "3 hours": "පැය 3ක්", "Discover how wealth is created, understand the principles of ownership and compounding, and develop your own philosophy for building wealth, growing your capital, and creating the freedom to live life on your terms.": "ධනය හැදෙන්නේ කොහොමද කියා හඳුනාගන්න, අයිතිය සහ සංයුක්ත වර්ධනයේ මූලධර්ම තේරුම් ගන්න, ධනය ගොඩනඟන, ප්‍රාග්ධනය වැඩි කරගන්න, ඔයාගේම කැමැත්තට ජීවිතය ගතකරන නිදහස හදාගන්න ඔයාටම ආවේණික දර්ශනයක් වර්ධනය කරගන්න.", "LKR 16,500": "රු. 16,500", "30 seats": "ආසන 30ක්", "He founded Gurutharuva with one clear mission:": "ඔහු ගුරුතරුව පිහිටෙව්වේ එක පැහැදිලි මෙහෙවරක් සමඟයි:", "Meta Ads Crash Course": "Meta Ads Crash Course", "From the journal": "ජර්නලයෙන්", "A wealth creation and investing programme for anyone ready to think differently about money, build productive assets, and create lasting wealth.": "මුදල් ගැන වෙනස් විදියට හිතන්න, ඵලදායී වත්කම් හදාගන්න, කල් පවතින ධනයක් නිර්මාණය කරගන්න කැමති ඕනෑම කෙනෙකුට ධන නිර්මාණ සහ ආයෝජන වැඩසටහනක්.", "Website": "වෙබ් අඩවිය", "Book": "වෙන් කරන්න", "New 2027 Programs Announced:": "2027 නව වැඩසටහන් නිවේදනය කළා:", "Which days and times suit you?": "ඔයාට ගැලපෙන දවස් සහ වෙලාවන් මොනවාද?", "That global perspective led naturally into international business leadership. He began his career at Sri Road, a Sri Lankan-owned company based in Beijing bridging China–Sri Lanka trade, and later served as Chief Strategy Officer at Ceylon Tips, Sri Lanka's award-winning premium export brand recognised by the National Chamber of Exporters of Sri Lanka. Along the way, Darshana built a reputation as a sharp strategic thinker who understands both people and organisations.": "ඒ ගෝලීය දෘෂ්ටිකෝණය ඉබේම ඔහුව ජාත්‍යන්තර ව්‍යාපාර නායකත්වය වෙත ගෙනගියා. ඔහු තමන්ගේ වෘත්තිය ආරම්භ කළේ චීන–ශ්‍රී ලංකා වෙළඳාම සම්බන්ධ කරන, බීජිං පදනම් කරගත් ශ්‍රී ලාංකික හිමිකාරිත්වයෙන් යුත් Sri Road ආයතනයෙන්. පසුව ශ්‍රී ලංකා ජාතික අපනයනකරුවන්ගේ වාණිජ මණ්ඩලයේ පිළිගැනීමට ලක්වූ, සම්මානලාභී ශ්‍රී ලංකාවේ ප්‍රමුඛ අපනයන සන්නාමය වන Ceylon Tips හි ප්‍රධාන උපාය මාර්ග නිලධාරියා (Chief Strategy Officer) ලෙස සේවය කළා. ඒ අතරේ, මිනිසුන්ව සහ සංවිධාන දෙකම තේරුම් ගන්න තියුණු උපාය මාර්ගික චින්තකයෙකු ලෙස දර්ශන කීර්තියක් ගොඩනඟාගත්තා.", "See the programs": "වැඩසටහන් බලන්න", "Message us on WhatsApp to reserve your place. We'll send you the bank details, and your place is confirmed when we receive your payment slip.": "ඔයාගේ ස්ථානය වෙන් කරගන්න WhatsApp එකෙන් අපිට පණිවිඩයක් එවන්න. අපි බැංකු විස්තර එවනවා, ඔයාගේ ගෙවීම් රිසිට්පත ලැබුණාම ඔයාගේ ස්ථානය තහවුරු වෙනවා.", "You'll be added to the programme's WhatsApp group, where you get the session links, resource materials and updates.": "ඔයාව වැඩසටහනේ WhatsApp group එකට එකතු කරනවා. එහිදී සැසි ලින්ක්, සම්පත් සහ යාවත්කාලීන විස්තර ලැබෙනවා.", "Train the Trainer": "Train the Trainer", "Three live hours on Facebook and Instagram ads: how they work, how to build a Sinhala static-image ad with a real hook, how to launch it, and how to read the numbers so you stop guessing with your money.": "Facebook සහ Instagram ads ගැන සජීවී පැය තුනක්: ඒවා වැඩ කරන්නේ කොහොමද, සැබෑ hook එකක් සහිත සිංහල static-image ad එකක් හදන්නේ කොහොමද, launch කරන්නේ කොහොමද, සහ ඔයාගේ සල්ලි අනුමානයෙන් වියදම් කිරීම නවත්වන්න සංඛ්‍යා කියවන්නේ කොහොමද.", "Market": "වෙළඳපොළ", "Register to hear first": "මුලින්ම දැනගන්න ලියාපදිංචි වෙන්න", "Download and take action.": "බාගත කරගෙන ක්‍රියාත්මක වෙන්න.", "He believes one thing above all else:": "ඔහු හැමදේටම වඩා එක දෙයක් විශ්වාස කරනවා:", "WhatsApp number": "WhatsApp අංකය", "02 · Your business": "02 · ඔයාගේ ව්‍යාපාරය", "Business DNA Prompt": "Business DNA Prompt", "The Inner Game & Mindset": "අභ්‍යන්තර ක්‍රීඩාව සහ මානසිකත්වය", "We'll only use your details for this programme. You can ask us to remove them at any time.": "ඔයාගේ විස්තර අපි පාවිච්චි කරන්නේ මේ වැඩසටහන සඳහා පමණයි. ඕනෑම වෙලාවක ඒවා ඉවත් කරන්න කියලා අපෙන් ඉල්ලන්න පුළුවන්.", "LKR 6,000": "රු. 6,000", "Become the future version of yourself.": "ඔයාගේ අනාගත අනුවාදය බවට පත්වෙන්න.", "Join the WhatsApp group": "WhatsApp group එකට එකතු වෙන්න", "Hypnotherapy": "හිප්නොතෙරපි", "Read Daniel Priestley's 24 Assets in English and Sinhala, then score your business from 0 to 5 on each one and find your three weakest assets.": "Daniel Priestley ගේ 24 Assets English සහ සිංහල භාෂාවෙන් කියවන්න. ඊට පස්සේ ඔයාගේ ව්‍යාපාරයට හැම එකකටම 0 සිට 5 දක්වා ලකුණු දෙන්න, දුර්වලම වත්කම් තුන සොයාගන්න.", "Resources": "සම්පත්", "Enrolling now": "දැන් ලියාපදිංචි වෙන්න පුළුවන්", "Register interest": "උනන්දුව ලියාපදිංචි කරන්න", "Born and raised in Badulla, Sri Lanka, Darshana Godawaththa's journey has never followed a straight line, and that's exactly what shaped him into the coach he is today.": "ශ්‍රී ලංකාවේ බදුල්ලේ ඉපදී හැදී වැඩුණු දර්ශන ගොඩවත්තගේ ගමන කවදාවත් සරල රේඛාවක් අනුගමනය කළේ නෑ. ඒක තමයි අද ඔහුව මේ කෝච්වරයා බවට හැඩගැස්වූයේ.", "You are the guiding star of your own life.": "ඔයා ඔයාගේම ජීවිතයේ ගුරු තරුවයි.", "Complete Rewire": "Complete Rewire", "පුංචි ව්‍යවසායකයා page": "පුංචි ව්‍යවසායකයා පිටුව", "Score my business": "මගේ ව්‍යාපාරයට ලකුණු දෙන්න", "Pick your problem, open the guide, take action. Every guide is free to download.": "ඔයාගේ ප්‍රශ්නය තෝරන්න, මාර්ගෝපදේශය විවෘත කරන්න, ක්‍රියාත්මක වෙන්න. හැම මාර්ගෝපදේශයක්ම නොමිලේ බාගත කරගන්න පුළුවන්.", "When": "කවදාද", "Manifestation": "Manifestation", "Limited to 30 students": "සිසුන් 30කට පමණයි", "Meet your mentor": "ඔයාගේ පුහුණුකරුව හඳුනාගන්න", "You're on the list. We'll message you on WhatsApp when the programme opens.": "ඔයා ලැයිස්තුවට එකතු වුණා. වැඩසටහන ආරම්භ වෙද්දී අපි WhatsApp එකෙන් පණිවිඩයක් එවනවා.", "Coming soon": "ඉක්මනින් එනවා", "Close": "වසන්න", "“You don't have to live with your problems. You have the power to solve them.”": "“ඔයාට ඔයාගේ ප්‍රශ්න එක්ක ජීවත් වෙන්න වුවමනා නෑ. ඒවා විසඳන්න ඔයාට බලය තියෙනවා.”", "01 · Yourself": "01 · ඔයා", "Book your seat": "ආසනය වෙන් කරගන්න", "Free": "නොමිලේ", "The Strategy": "උපායමාර්ගය", "Contact": "සම්බන්ධ වෙන්න", "Free Live Sessions": "නොමිලේ සජීවී සැසි", "New": "අලුත්", "A free live Zoom session for small business owners, every Tuesday at 8 pm. The topic changes every week, based on what entrepreneurs are asking for.": "කුඩා ව්‍යාපාරිකයන් සඳහා සෑම අඟහරුවාදාම රාත්‍රී 8ට නොමිලේ සජීවී Zoom සැසියක්. ව්‍යවසායකයන් ඉල්ලන දේ අනුව මාතෘකාව සෑම සතියකම වෙනස් වෙනවා.", "03 · Your wealth": "03 · ඔයාගේ ධනය", "Book a session with Darshana": "දර්ශන එක්ක සැසියක් වෙන් කරගන්න", "What language are the sessions in?": "සැසි පැවැත්වෙන්නේ මොන භාෂාවෙන්ද?", "1 session": "සැසි 1ක්", "Leave your details and we'll tell you first when the programme opens.": "ඔයාගේ විස්තර දාන්න. වැඩසටහන ආරම්භ වෙද්දී අපි ඔයාට මුලින්ම කියනවා.", "Talk on WhatsApp": "WhatsApp කතාබහ", "You are not reacting to reality. You are reacting to your version of it.": "ඔයා යථාර්ථයට ප්‍රතික්‍රියා කරන්නේ නෑ. ඔයාගේම අනුවාදයට ප්‍රතික්‍රියා කරන්නේ.", "Follow": "අපිව අනුගමනය කරන්න", "Opens": "ආරම්භය", "ජීවිතයට මතුරමු page": "ජීවිතයට මතුරමු පිටුව", "Investment": "ආයෝජනය", "Rewire & Rise": "Rewire & Rise", "Length": "කාලය", "Find the business that fits you, validate it with real people, register it.": "ඔයාට ගැලපෙන ව්‍යාපාරය සොයාගන්න, සැබෑ මිනිසුන් එක්ක ඒක පරීක්ෂා කරන්න, ලියාපදිංචි කරන්න.", "Product": "නිෂ්පාදනය", "Run your first Meta ads in one afternoon.": "ඔයාගේ පළමු Meta ads එක දවසක හවසක් ඇතුළත දාන්න.", "From studying Film & Television at the Sri Lanka Rupavahini Training Institute, to earning a scholarship to China where he spent 10 years between the Beijing Language and Culture University and the Beijing Film Academy, living and working within Beijing's vibrant expat community, Darshana developed a rare ability to understand people across cultures, languages, and mindsets.": "ශ්‍රී ලංකා රූපවාහිනී පුහුණු ආයතනයේ චිත්‍රපට හා රූපවාහිනී අධ්‍යයනයේ ඉඳන්, චීනයට ශිෂ්‍යත්වයක් ලබාගෙන බීජිං භාෂා හා සංස්කෘතික විශ්වවිද්‍යාලයේ සහ බීජිං චිත්‍රපට ඇකඩමියේ අතර වසර 10ක් බීජිංහි ජවසම්පන්න විදේශික ප්‍රජාව මැද ජීවත් වෙමින්, වැඩ කරමින්, දර්ශන විවිධ සංස්කෘතීන්, භාෂා සහ මානසිකත්වයන් අතර මිනිසුන්ව තේරුම් ගැනීමේ දුර්ලභ හැකියාවක් වර්ධනය කරගත්තා.", "Book your seat in Business Therapy": "Business Therapy එකට ඔයාගේ ආසනය වෙන් කරගන්න", "How do I pay?": "මම ගෙවන්නේ කොහොමද?", "Culture": "සංස්කෘතිය", "Waiting list": "රැඳී සිටින ලැයිස්තුව", "Reserve my seat": "මගේ ආසනය වෙන් කරන්න", "Join the waiting list": "රැඳී සිටින ලැයිස්තුවට එකතු වෙන්න", "Request my session": "මගේ සැසිය ඉල්ලන්න", "Sending…": "යවමින්…", "This batch is full. Leave your details and we'll offer you the first free seat or a place in the next batch.": "මේ කණ්ඩායම පිරී ඇත. ඔයාගේ විස්තර දාන්න, අපි පළමුවෙන් හිස් වෙන ආසනය හෝ ඊළඟ කණ්ඩායමේ ස්ථානයක් ඔයාට දෙන්නම්.", "Business Therapy is taught in Sinhala and English.": "Business Therapy සිංහල සහ English භාෂාවලින් ඉගැන්වෙනවා.", "New articles are on their way.": "අලුත් ලිපි ඉක්මනින් එනවා.", "Only 1 seat left": "ආසන 1ක් පමණයි ඉතිරි", "Batch full · waiting list open": "කණ්ඩායම පිරී ඇත · රැඳී සිටින ලැයිස්තුව විවෘතයි", "Batch full": "කණ්ඩායම පිරී ඇත", "· join the waiting list": "· රැඳී සිටින ලැයිස්තුවට එකතු වෙන්න", "6 sessions · LKR 5,000 each": "සැසි 6ක් · එකක් රු. 5,000", "January": "ජනවාරි", "February": "පෙබරවාරි", "March": "මාර්තු", "April": "අප්‍රේල්", "May": "මැයි", "June": "ජූනි", "July": "ජූලි", "August": "අගෝස්තු", "September": "සැප්තැම්බර්", "October": "ඔක්තෝබර්", "November": "නොවැම්බර්", "December": "දෙසැම්බර්", "Mon": "සඳු", "Tue": "අඟ", "Wed": "බදා", "Thu": "බ්‍රහ", "Fri": "සිකු", "Sat": "සෙන", "Sun": "ඉරි", "Every Mon": "සෑම සඳුදා", "Every Tue": "සෑම අඟහරුවාදා", "Every Wed": "සෑම බදාදා", "Every Thu": "සෑම බ්‍රහස්පතින්දා", "Every Fri": "සෑම සිකුරාදා", "Every Sat": "සෑම සෙනසුරාදා", "Every Sun": "සෑම ඉරිදා", "Programmes, courses and free sessions": "වැඩසටහන්, පාඨමාලා සහ නොමිලේ සැසි", "Today": "අද", "Nothing scheduled this week.": "මේ සතියට කිසිවක් සැලසුම් කරලා නෑ.", "Paid": "ගෙවීමෙන්", "Starts": "ආරම්භය", "Time": "වෙලාව", "Price": "මිල", "8:00 pm": "රාත්‍රී 8:00", "Course": "පාඨමාලාව", "Programme": "වැඩසටහන", "Live on Zoom · Free": "Zoom හරහා සජීවී · නොමිලේ", "Live on Zoom · Paid": "Zoom හරහා සජීවී · ගෙවීමෙන්", "LKR 3,000": "රු. 3,000", "View session": "සැසිය බලන්න", "View course": "පාඨමාලාව බලන්න", "View programme": "වැඩසටහන බලන්න", "A free weekly live Zoom session, every Monday evening.": "සෑම සඳුදා සවසම Zoom හරහා නොමිලේ සජීවී සතිපතා සැසියක්.", "A free weekly live Zoom session for small business owners. A new topic every week, chosen by what entrepreneurs are asking for.": "කුඩා ව්‍යාපාරිකයන් සඳහා නොමිලේ සජීවී සතිපතා Zoom සැසියක්. ව්‍යවසායකයන් ඉල්ලන දේ අනුව සෑම සතියකම අලුත් මාතෘකාවක්.", "A one-day, hands-on course on running profitable Facebook and Instagram ads, from your first campaign to your first sale.": "ඔයාගේ පළමු campaign එකේ ඉඳන් පළමු විකුණුම දක්වා, ලාභදායී Facebook සහ Instagram ads දාන හැටි ඉගැන්වෙන එක් දින ප්‍රායෝගික පාඨමාලාවක්.", "A 4-week live online personal development programme: understand how you think, break limiting patterns and create change from within.": "සති 4ක සජීවී ඔන්ලයින් පුද්ගල සංවර්ධන වැඩසටහනක්: ඔයා හිතන විදිය තේරුම් ගන්න, හිර කරන රටා කඩන්න, ඇතුළතින් වෙනස් වෙන්න.", "The first stage of Business Therapy: a live programme for people who want to start a business, taught live on Zoom.": "Business Therapy හි පළමු අදියර: ව්‍යාපාරයක් පටන් ගන්න කැමති අයට Zoom හරහා සජීවීව ඉගැන්වෙන වැඩසටහනක්.", "The second stage of Business Therapy: a live programme for fixing what is not working in a business you already run.": "Business Therapy හි දෙවෙනි අදියර: දැනටමත් කරගෙන යන ව්‍යාපාරයක වැඩ නොකරන දේ හදාගන්න සජීවී වැඩසටහනක්.", "4-week Programme": "සති 4ක වැඩසටහන", "From the channel": "චැනලයෙන්", "Visit YouTube channel": "YouTube චැනලය බලන්න", "No reviews yet": "තවම අදහස් නැහැ", "No reviews yet. Be the first.": "තවම අදහස් නැහැ. පළමුවැන්නා ඔයා වෙන්න.", "All programmes": "සියලු වැඩසටහන්", "On Zoom": "Zoom හරහා"};
  var SM = {Jan:'ජන',Feb:'පෙබ',Mar:'මාර්',Apr:'අප්‍රේ',May:'මැයි',Jun:'ජූනි',Jul:'ජූලි',Aug:'අගෝ',Sep:'සැප්',Oct:'ඔක්',Nov:'නොවැ',Dec:'දෙසැ'};
  var RULES = [
    [/^([A-Z][a-z]{2}) – ([A-Z][a-z]{2})$/, function (m) { return (SM[m[1]] || m[1]) + ' – ' + (SM[m[2]] || m[2]); }],
    [/^ of (\d+) seats left$/, function (m) { return ' ක් ඉතිරියි (ආසන ' + m[1] + 'න්)'; }],
    [/^(\d+) of (\d+) seats left$/, function (m) { return 'ආසන ' + m[2] + 'න් ' + m[1] + 'ක් ඉතිරියි'; }]
  ];
  var doc = document.documentElement;
  var STORE = 'gt-lang';
  var orig = new WeakMap();      // text node -> original text
  var origHTML = new WeakMap();  // element -> original innerHTML
  var busy = false;

  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }
  function inSkipped(n) {
    for (var e = n.parentNode; e && e.nodeType === 1; e = e.parentNode) {
      var t = e.tagName;
      if (t === 'SCRIPT' || t === 'STYLE' || t === 'TEXTAREA') return true;
      var c = e.classList;
      if (c && (c.contains('en') || c.contains('si') || c.contains('sk2-lang') || c.contains('hl-lang'))) return true;
      if (e.hasAttribute && (e.hasAttribute('data-no-i18n') || e.hasAttribute('data-si'))) return true;
    }
    return false;
  }
  function chromeOnly() { return document.body && document.body.getAttribute('data-i18n') === 'chrome'; }
  function inChrome(n) { return !!(n.parentNode && n.parentNode.closest && n.parentNode.closest('.site-header, .site-footer')); }
  function lookup(text) {
    var k = norm(text);
    if (!k) return null;
    if (Object.prototype.hasOwnProperty.call(DICT, k)) return DICT[k];
    for (var i = 0; i < RULES.length; i++) { var m = RULES[i][0].exec(text.replace(/\s+$/, '')); if (m) return RULES[i][1](m); }
    return null;
  }
  function toSi(textNode) {
    if (orig.has(textNode) || inSkipped(textNode)) return;
    if (chromeOnly() && !inChrome(textNode)) return;
    var v = textNode.nodeValue, s = lookup(v);
    if (s == null) return;
    var lead = /^\s*/.exec(v)[0], trail = /\s*$/.exec(v)[0];
    orig.set(textNode, v);
    textNode.nodeValue = lead + s + trail;
  }
  function walk(root, fn) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(fn);
  }
  function applySi(root) {
    busy = true;
    try {
      if (root.nodeType === 3) toSi(root); else walk(root, toSi);
      var scope = root.nodeType === 1 ? root : root.parentNode;
      if (scope && scope.querySelectorAll && !chromeOnly()) {
        var els = scope.querySelectorAll('[data-si]');
        for (var i = 0; i < els.length; i++) {
          var el = els[i];
          if (!origHTML.has(el)) { origHTML.set(el, el.innerHTML); el.innerHTML = el.getAttribute('data-si'); }
        }
      }
    } finally { busy = false; }
  }
  function restore() {
    busy = true;
    try {
      walk(document.body, function (n) { if (orig.has(n)) { n.nodeValue = orig.get(n); orig.delete(n); } });
      document.querySelectorAll('[data-si]').forEach(function (el) {
        if (origHTML.has(el)) { el.innerHTML = origHTML.get(el); origHTML.delete(el); }
      });
    } finally { busy = false; }
  }
  function currentLang() { return doc.getAttribute('data-lang') === 'en' ? 'en' : 'si'; }
  function sync() {
    var l = currentLang();
    if (l === 'si') applySi(document.body); else restore();
    document.querySelectorAll('.hl-lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-l') === l ? 'true' : 'false');
    });
  }
  function setLang(l) {
    doc.setAttribute('data-lang', l);
    doc.setAttribute('lang', l);
    try { sessionStorage.setItem(STORE, l); } catch (e) {}
  }

  // One language switch in the site header, on every page.
  // On an article with a translation (html[data-alt-url]) it opens the other article.
  // On a page with its own in-card toggle, it presses that toggle so the page's own logic runs.
  function pageBtn(l) {
    return document.getElementById('lang-' + l) || document.querySelector('.sk2-lang button[data-l="' + l + '"]');
  }
  function addToggle() {
    if (document.querySelector('.hl-lang')) return;
    var host = document.querySelector('.site-header .wrap, .site-header .sh-wrap');
    if (!host) return;
    var box = document.createElement('div');
    box.className = 'hl-lang';
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Language / භාෂාව');
    box.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/></svg>' +
      '<button type="button" data-l="en" lang="en" aria-pressed="true">English</button><button type="button" data-l="si" lang="si" aria-pressed="false">සිංහල</button>';
    var cta = host.querySelector('.header-cta, .sh-cta');
    host.insertBefore(box, cta || host.querySelector('.menu-toggle, .sh-toggle'));
    if (pageBtn('si')) doc.classList.add('hl-own');
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var l = b.getAttribute('data-l');
      if (l === currentLang()) return;
      var alt = doc.getAttribute('data-alt-url');
      if (alt) { try { sessionStorage.setItem(STORE, l); } catch (x) {} window.location.href = alt; return; }
      var own = pageBtn(l);
      if (own) { own.click(); try { sessionStorage.setItem(STORE, l); } catch (x) {} return; }
      setLang(l);
    });
  }
  var css = document.createElement('style');
  css.textContent =
    '.hl-lang{display:inline-flex;align-items:center;gap:2px;border:1.5px solid rgba(255,255,255,.55);border-radius:999px;padding:3px;margin:0 12px 0 auto;flex:none;background:rgba(255,255,255,.07)}' +
    '.hl-lang svg{width:18px;height:18px;margin:0 3px 0 7px;color:#E0D45C;flex:none}' +
    '.hl-lang button{border:0;background:none;border-radius:999px;padding:7px 14px;font:700 14px/1.2 Figtree,"Noto Sans Sinhala","Segoe UI",system-ui,sans-serif;cursor:pointer;color:#fff}' +
    '.hl-lang button:hover{background:rgba(255,255,255,.14)}' +
    '.hl-lang button[aria-pressed="true"]{background:#E0D45C;color:#131A2B}' +
    '.hl-lang button:focus-visible{outline:2px solid #E0D45C;outline-offset:2px}' +
    'html.hl-own .sk2-lang,html.hl-own .lang[role="group"]{display:none!important}' +
    '@media (max-width:900px){.site-header .hl-lang{order:2;margin-left:auto;margin-right:0}.site-header .header-cta,.site-header .sh-cta{margin-left:0}}' +
    '@media (max-width:760px){.site-header .wrap,.site-header .sh-wrap{column-gap:10px;row-gap:12px}.site-header .hl-lang{order:4;flex-basis:100%;margin:0 0 4px}.site-header .hl-lang button{flex:1;padding:9px 10px;font-size:15px}.site-header .header-cta,.site-header .sh-cta{margin-left:auto}.site-header .main-nav,.site-header .sh-nav{order:5}}' +
    '.site-header .main-nav,.site-header .sh-nav{gap:2px 14px;font-size:14px}' +
    '.site-header .header-cta,.site-header .sh-cta{padding-inline:16px;font-size:14px;white-space:nowrap}' +
    '@media (min-width:901px) and (max-width:1340px){.site-header .wrap,.site-header .sh-wrap{column-gap:10px}.site-header .main-nav,.site-header .sh-nav{gap:2px 9px;font-size:13px}.site-header .hl-lang{margin-right:0}.site-header .header-cta,.site-header .sh-cta{gap:7px;padding-inline:12px;font-size:13px}}' +
    '@media (min-width:1341px){html[data-lang="si"] .site-header .wrap,html[data-lang="si"] .site-header .sh-wrap{column-gap:10px}html[data-lang="si"] .site-header .main-nav,html[data-lang="si"] .site-header .sh-nav{gap:2px 10px;font-size:13px}html[data-lang="si"] .site-header .hl-lang{margin-right:0}html[data-lang="si"] .site-header .header-cta,html[data-lang="si"] .site-header .sh-cta{gap:7px;padding-inline:12px;font-size:13px}}' +
    '@media (min-width:1101px) and (max-width:1279px){.site-header .wrap,.site-header .sh-wrap{column-gap:8px}.site-header .main-nav,.site-header .sh-nav{gap:2px 7px;font-size:12px}.site-header .header-cta,.site-header .sh-cta{gap:6px;padding-inline:10px;font-size:12px}.site-header .hl-lang button{padding:6px 10px;font-size:13px}}' +
    '@media (min-width:901px) and (max-width:1100px){.site-header .main-nav,.site-header .sh-nav{order:4;flex-basis:100%;justify-content:center}.site-header .hl-lang{margin-left:auto}}' +
    'html[data-lang="si"] .hero h1:not([data-no-i18n]){font-size:clamp(32px,4.3vw,58px)}' +
    'html[data-lang="si"] body{font-family:Figtree,"Noto Sans Sinhala","Iskoola Pota",system-ui,sans-serif}' +
    'html[data-lang="si"] h1,html[data-lang="si"] h2,html[data-lang="si"] h3{font-family:"Noto Serif Sinhala",Gloock,serif;letter-spacing:normal;text-transform:none;line-height:1.35}' +
    'html[data-lang="si"] .hero h1[data-no-i18n]{font-family:var(--serif);letter-spacing:-0.01em;line-height:1.02}';
  document.head.appendChild(css);

  function init() {
    if (doc.hasAttribute('data-alt-url')) { try { sessionStorage.setItem(STORE, doc.getAttribute('data-lang') === 'si' ? 'si' : 'en'); } catch (e) {} }
    if (!doc.hasAttribute('data-lang')) {
      var saved = null; try { saved = sessionStorage.getItem(STORE); } catch (e) {}
      doc.setAttribute('data-lang', saved === 'si' ? 'si' : 'en');
    }
    addToggle();
    sync();
    new MutationObserver(function (list) {
      if (busy) return;
      if (currentLang() !== 'si') return;
      list.forEach(function (m) {
        if (m.type === 'characterData') toSi(m.target);
        else m.addedNodes.forEach(function (n) { if (n.nodeType === 1 || n.nodeType === 3) applySi(n); });
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
    new MutationObserver(sync).observe(doc, { attributes: true, attributeFilter: ['data-lang'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
