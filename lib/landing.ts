/**
 * One page per service that buyers search for by name. Keep every statement true of what
 * WaterPlane does, and link only case studies that show that work.
 */
export type Landing = {
  slug: string;
  /** The matching group in SERVICES */
  service: 'web' | 'ai' | 'marketing' | 'content';
  /** Link text and breadcrumb */
  name: string;
  title: string;
  description: string;
  heading: string;
  lead: string;
  problems: { title: string; items: string[] };
  builds: { title: string; items: { name: string; text: string }[] };
  fit: { title: string; text: string[] };
  cost: { title: string; text: string; items: string[] };
  work: { title: string; slugs: string[] };
  faqs: { q: string; a: string }[];
  related: string[];
};

export const LANDING: Landing[] = [
  {
    slug: 'crm-development',
    service: 'web',
    name: 'CRM development',
    title: 'Custom CRM Development for Small Businesses',
    description: 'Custom CRM solutions for small businesses worldwide, built in Lucknow, India. Track leads, follow-ups, customers and reports the way your team works.',
    heading: 'Custom CRM development for small businesses.',
    lead: 'A CRM keeps every lead, customer and follow-up in one place. We build one around the way your team already sells.',
    problems: {
      title: 'When you need a CRM',
      items: [
        'Leads arrive from calls, WhatsApp, your website and Instagram, and some are never answered.',
        'Customer details sit in several Excel sheets, and nobody knows which one is current.',
        'Follow-ups depend on one person remembering them.',
        'You can’t see how many deals are open or why the last ones were lost.',
      ],
    },
    builds: {
      title: 'What your CRM can include',
      items: [
        { name: 'Lead capture', text: 'Enquiries from your website forms and other channels, saved in one list.' },
        { name: 'Sales pipeline', text: 'Stages that match your real sales steps, with an owner for every lead.' },
        { name: 'Follow-up reminders', text: 'Tasks and dates, so the next call isn’t left to memory.' },
        { name: 'Customer records', text: 'Contact details, notes, quotes and past work on one page.' },
        { name: 'Roles and access', text: 'Each person sees and edits only what their job needs.' },
        { name: 'Reports', text: 'Open deals, lead sources and results, without building a new sheet each week.' },
      ],
    },
    fit: {
      title: 'Custom or ready-made?',
      text: [
        'A ready-made CRM is often the better choice if your sales process is standard and your team is small. You can start the same day, and you only pay a subscription.',
        'A custom CRM makes sense when your process doesn’t fit those tools, when you pay for many features you never use, or when it must work with software you already have. Tell us how you work, and we’ll tell you which one suits you.',
      ],
    },
    cost: {
      title: 'What affects the cost',
      text: 'We don’t publish prices, because two CRMs are rarely the same size. Email us for a quote. These things change it most:',
      items: ['The number of users and roles', 'Links to WhatsApp, email, payments or accounting tools', 'How much old data has to be cleaned and moved', 'The reports you need'],
    },
    work: { title: 'Software we have built', slugs: ['pukaar'] },
    faqs: [
      { q: 'What does a CRM do?', a: 'CRM stands for customer relationship management. The software stores your leads and customers, records each conversation, and reminds your team what to do next.' },
      { q: 'What is the difference between a CRM and an ERP?', a: 'A CRM covers sales and customers. An ERP covers how the business runs inside: stock, purchases, orders, staff and accounts. Many small businesses start with a CRM and add other modules later.' },
      { q: 'Can a CRM replace our Excel sheets?', a: 'Usually, yes. Existing sheets can be imported once the columns are cleaned and matched, so you don’t start from an empty system.' },
      { q: 'Can it be made for real estate, coaching or service businesses?', a: 'Yes. The main steps change by industry: site visits for real estate, admissions for coaching institutes, or bookings for service teams. We plan the stages with you before building.' },
    ],
    related: ['whatsapp-chatbot', 'erp-software', 'app-development'],
  },
  {
    slug: 'erp-software',
    service: 'web',
    name: 'ERP software',
    title: 'Custom ERP Software Development Company',
    description: 'Custom ERP software for small and growing businesses worldwide, built in Lucknow, India. Stock, orders, purchases and reports, one module at a time.',
    heading: 'Custom ERP software development.',
    lead: 'An ERP brings stock, orders, purchases and reports into one system. We build it module by module, starting with the one you need most.',
    problems: {
      title: 'When you need an ERP',
      items: [
        'Stock in the system never matches stock on the shelf.',
        'The same order is typed into three different places.',
        'Month-end reports take days of copying between sheets.',
        'Each department has its own software, and none of it connects.',
      ],
    },
    builds: {
      title: 'Modules we can build',
      items: [
        { name: 'Inventory', text: 'Stock levels, movements and low-stock alerts across your locations.' },
        { name: 'Orders and billing', text: 'Orders followed from quote to invoice, entered once.' },
        { name: 'Purchases', text: 'Suppliers, purchase orders and what is due to arrive.' },
        { name: 'Staff and approvals', text: 'Staff records, tasks and approval steps.' },
        { name: 'Dashboards', text: 'The daily numbers managers ask for, on one screen.' },
        { name: 'Integrations', text: 'Links to payment gateways and other tools through their APIs.' },
      ],
    },
    fit: {
      title: 'Start with one module',
      text: [
        'Replacing everything at once is the riskiest way to bring in an ERP. We suggest starting with the module that causes the most trouble today, using it for real work, and then adding the next.',
        'If your needs are mostly accounting and billing, a standard accounting package may be enough. A custom ERP is worth it when your process is unusual or your current tools can’t share data.',
      ],
    },
    cost: {
      title: 'What affects the cost',
      text: 'An ERP can be one module or ten, so we quote after we understand your process. Email us with a short description. These things matter most:',
      items: ['The number of modules in the first version', 'Users, branches and approval levels', 'Moving data out of your old system', 'Links to machines, payment or accounting software'],
    },
    work: { title: 'Software we have built', slugs: ['pukaar'] },
    faqs: [
      { q: 'Is an ERP only for large companies?', a: 'No. Smaller businesses use them too, usually with fewer modules. A shop with two locations may only need stock, orders and a dashboard.' },
      { q: 'Can you build an ERP for a school or college?', a: 'Yes, it can be planned for one. Typical modules are admissions, fees, attendance and notices to parents. We would agree on the first modules with you before starting.' },
      { q: 'How does our team learn to use it?', a: 'Starting with one module keeps it manageable, because your team learns one part at a time. We also support and improve the system after launch.' },
      { q: 'Can it be used on a phone?', a: 'Yes. We build ERPs that run in the browser, so they can work on phones, tablets and computers without installing anything.' },
    ],
    related: ['crm-development', 'app-development', 'ecommerce-development'],
  },
  {
    slug: 'app-development',
    service: 'web',
    name: 'App development',
    title: 'Android, iPhone and Web App Development',
    description: 'Android, iPhone and web app development for startups and businesses worldwide, from Lucknow, India. Mobile apps, portals and prototypes, idea to launch.',
    heading: 'Android, iPhone and web app development.',
    lead: 'We design and build mobile apps, web apps and customer portals for startups and businesses, from the first version to launch and support.',
    problems: {
      title: 'When you need an app',
      items: [
        'You have a product idea and need a working version to show investors or first users.',
        'Customers call to ask for things they could look up themselves.',
        'Your team runs a daily process on sheets, messages and paper.',
        'Your data is spread over several tools, and you need one clear view.',
      ],
    },
    builds: {
      title: 'What we build',
      items: [
        { name: 'Android apps', text: 'Apps for Android phones, designed for the screens your customers use.' },
        { name: 'iPhone apps', text: 'iOS apps that follow the way iPhone users expect things to work.' },
        { name: 'Web apps', text: 'Apps that open in the browser on any phone or computer.' },
        { name: 'Prototypes and first versions', text: 'The core feature working, so you can test it with real people.' },
        { name: 'Customer portals', text: 'Logins where customers see their orders, bookings or documents.' },
        { name: 'Dashboards and admin panels', text: 'Live numbers, content, users and orders, managed by your team.' },
        { name: 'APIs', text: 'Connections between your app, payments and the other tools you use.' },
        { name: 'Interface design', text: 'Clear screens that people understand the first time.' },
        { name: 'Support after launch', text: 'Fixes, updates and improvements once people are using it.' },
      ],
    },
    fit: {
      title: 'Web app or mobile app?',
      text: [
        'A web app opens in the browser on any phone or computer. There is one version to build and update, and nothing for people to install. For portals, dashboards and internal tools, it is usually the right place to start.',
        'An Android or iPhone app is worth the extra work when you need the phone itself: notifications, the camera, location, working in the background or use without internet. We build both kinds, so tell us what the app has to do and we’ll say which one fits.',
      ],
    },
    cost: {
      title: 'What affects the cost',
      text: 'We don’t publish prices, because the scope decides them. Email us your idea for a quote. The biggest factors are:',
      items: ['Android, iPhone, web or a mix of them', 'The number of screens and user types', 'Logins, payments and notifications', 'Links to other software', 'Whether you need a prototype or a full product'],
    },
    work: { title: 'An app from idea to code in a week', slugs: ['pukaar'] },
    faqs: [
      { q: 'Do you build both Android and iPhone apps?', a: 'Yes, and web apps too. If your budget is limited, we suggest starting with the one most of your customers use and adding the other later.' },
      { q: 'What do I need to publish an app?', a: 'You need a developer account with Google Play for Android and with Apple for iPhone. Both charge a fee and review apps before they go live, so allow time for that before a launch date.' },
      { q: 'I only have an idea. Is that enough to start?', a: 'Yes. Pukaar came to us with a concept and a pitch one week away, and went into it with a live application. Tell us who the app is for and the one thing it must do.' },
      { q: 'How long does it take to build an app?', a: 'It depends on the scope. Our fastest prototype took seven days because we built only the core feature. A full product with logins, payments and an admin panel takes much longer. We give you a timeline before work starts.' },
      { q: 'Can the app use our existing Excel data?', a: 'Yes. Data can be imported once, or updated regularly if you will keep using the sheets.' },
      { q: 'What happens after launch?', a: 'We fix, improve and maintain the app. Real use always shows something worth changing.' },
    ],
    related: ['crm-development', 'website-development', 'erp-software'],
  },
  {
    slug: 'website-development',
    service: 'web',
    name: 'Website development',
    title: 'Website Development Company in Lucknow, India',
    description: 'Website design and development in Lucknow. Business websites, portfolios and WordPress sites that load fast, work on phones and are set up for Google search.',
    heading: 'Website design and development.',
    lead: 'We design and build business websites in Lucknow for clients everywhere: fast to load, clear on a phone and easy to contact you from.',
    problems: {
      title: 'When you need a new website',
      items: [
        'Your only online presence is an Instagram page.',
        'Your site is slow, or hard to use on a phone.',
        'People can’t find your business when they search for what you sell.',
        'Changing one line of text means calling a developer.',
      ],
    },
    builds: {
      title: 'What we build',
      items: [
        { name: 'Business websites', text: 'Clear pages for your services, your work and your contact details.' },
        { name: 'Portfolio websites', text: 'A professional home for photographers, editors and studios.' },
        { name: 'WordPress and CMS', text: 'Sites your team can update without a developer.' },
        { name: 'Website redesign', text: 'A new design on a faster build, keeping the content that works.' },
        { name: 'Logo and visual design', text: 'A matching look, if your brand needs one too.' },
        { name: 'Search setup', text: 'Page titles, descriptions, sitemap and structure that Google can read.' },
      ],
    },
    fit: {
      title: 'WordPress or custom?',
      text: [
        'WordPress suits sites that change often, such as blogs and news, because your team can edit pages on their own.',
        'A custom site suits businesses that want a particular design, very fast pages or special features. It has fewer parts to keep updated, but larger changes need a developer. We’ll suggest one after hearing what you need.',
      ],
    },
    cost: {
      title: 'What affects the cost',
      text: 'We quote by email, because a five-page site and a fifty-page site are different jobs. The main factors are:',
      items: ['The number of different page designs', 'Whether text, photos and logo are ready', 'Extras such as a blog, booking or payments', 'Domain and hosting, which are yearly costs'],
    },
    work: { title: 'Websites we have built', slugs: ['72-ai-labs', 'kunal-edits'] },
    faqs: [
      { q: 'How long does a website take?', a: 'That depends mostly on the number of pages and how soon the text and photos are ready. We send a clear timeline with the scope, before any work begins.' },
      { q: 'Can you redesign my current website?', a: 'Yes. We keep the pages and content that already work, and redirect old addresses so existing links and search results still lead to you.' },
      { q: 'Will my website appear on Google?', a: 'We set it up so Google can find and understand it. Nobody can promise a position, because that also depends on competition, your content and other sites linking to you.' },
      { q: 'What do you need from me to start?', a: 'A short description of your business, your logo if you have one, and two or three websites you like. We can help with the rest.' },
    ],
    related: ['ecommerce-development', 'social-media-marketing', 'app-development'],
  },
  {
    slug: 'ecommerce-development',
    service: 'web',
    name: 'Online stores',
    title: 'Ecommerce Website Development Company',
    description: 'Ecommerce website development for shops and brands worldwide, from Lucknow, India: product pages, payments, orders and stock in a store you run yourself.',
    heading: 'Ecommerce website development.',
    lead: 'We build online stores for shops and brands, with simple product pages, payments and order tracking.',
    problems: {
      title: 'When you need an online store',
      items: [
        'You take orders through Instagram messages and lose track of them.',
        'Marketplaces take a share of each sale and keep the customer relationship.',
        'Customers ask for photos, sizes and prices one by one.',
        'Your shop’s stock and your online stock don’t match.',
      ],
    },
    builds: {
      title: 'What your store can include',
      items: [
        { name: 'Product catalogue', text: 'Categories, sizes, colours and search that works on a phone.' },
        { name: 'Payments', text: 'Cards, UPI and other methods through a gateway such as Stripe or Razorpay.' },
        { name: 'Order management', text: 'New, packed and delivered orders in one list.' },
        { name: 'Stock control', text: 'Counts that go down as you sell, with low-stock alerts.' },
        { name: 'Admin panel', text: 'Add products, change prices and update photos yourself.' },
        { name: 'Product visuals', text: 'Mockups, graphics and short videos from our content team.' },
      ],
    },
    fit: {
      title: 'Hosted platform or custom store?',
      text: [
        'For a small catalogue with normal checkout, a hosted platform is often the sensible start. It is quick to open and simple to run, for a monthly fee.',
        'A custom store fits better when you have unusual pricing, products made to order, or stock and billing software it must connect to. We’ll recommend the simpler one if it does the job.',
      ],
    },
    cost: {
      title: 'What affects the cost',
      text: 'Email us what you sell and roughly how many products you have, and we’ll send a quote. The main factors are:',
      items: ['The number of products and variations', 'Custom design or a ready theme', 'Links to stock, billing or delivery software', 'Payment gateway fees, which the gateway charges per sale'],
    },
    work: { title: 'Work with a clothing brand', slugs: ['stitch-and-soul'] },
    faqs: [
      { q: 'Can I add and edit products myself?', a: 'Yes. The admin panel lets you add products, change prices and update stock without a developer.' },
      { q: 'Which payment methods can I accept?', a: 'It depends on your country and gateway. Stripe covers cards and wallets in many countries. In India, a gateway such as Razorpay adds UPI and net banking. Either will ask for your business and bank details.' },
      { q: 'Can the store connect to my shop’s stock?', a: 'Often, yes. It depends on whether your billing software lets other programs connect to it. Tell us which one you use and we’ll check.' },
      { q: 'Can you also bring customers to the store?', a: 'Yes. We plan and run Instagram and Facebook content and ads, and make the photos and videos for them.' },
    ],
    related: ['social-media-marketing', 'website-development', 'whatsapp-chatbot'],
  },
  {
    slug: 'whatsapp-chatbot',
    service: 'ai',
    name: 'WhatsApp and AI chatbots',
    title: 'WhatsApp Chatbot Development and AI Automation',
    description: 'WhatsApp and website chatbots and workflow automation for businesses worldwide, built in Lucknow, India. Answer questions, take bookings, collect leads.',
    heading: 'WhatsApp chatbots and AI automation.',
    lead: 'We build chatbots that answer common questions, take bookings and collect leads, and automate the repetitive work behind them.',
    problems: {
      title: 'When automation helps',
      items: [
        'Your team answers the same ten questions every day.',
        'Messages that arrive at night wait until morning, and some people go elsewhere.',
        'Bookings are written down by hand, and sometimes twice.',
        'Someone spends hours each week copying data into reports.',
      ],
    },
    builds: {
      title: 'What we can automate',
      items: [
        { name: 'Common questions', text: 'Timings, services, location and order status, answered at once.' },
        { name: 'Bookings', text: 'Appointments taken in the chat, with a confirmation and reminder.' },
        { name: 'Lead collection', text: 'Name, need and contact details, passed straight to your team.' },
        { name: 'Handover to a person', text: 'Your staff take over when the bot can’t help.' },
        { name: 'Reports and data entry', text: 'Regular reports built from your data without copying.' },
        { name: 'Social media scheduling', text: 'Posts planned ahead and published on time.' },
      ],
    },
    fit: {
      title: 'Do you need the WhatsApp API?',
      text: [
        'The free WhatsApp Business app has quick replies and an away message. If one person can handle your chats, that may be all you need.',
        'A chatbot uses the WhatsApp Business Platform, also called the API. It suits businesses with many chats, several staff, or a CRM or booking system that the chat should update.',
      ],
    },
    cost: {
      title: 'What affects the cost',
      text: 'We quote after hearing what the bot should do. Email us your most common customer questions to start. The main factors are:',
      items: ['The number of tasks it handles', 'Fixed replies or AI-written answers', 'Links to a CRM, calendar or payment system', 'Message and AI usage fees, charged by those providers'],
    },
    work: { title: 'Working with an AI company', slugs: ['72-ai-labs'] },
    faqs: [
      { q: 'Is a WhatsApp chatbot free?', a: 'No. The WhatsApp Business app is free, but a chatbot needs the Business Platform, where Meta charges for some types of message. Building and running the bot is a separate cost.' },
      { q: 'Which languages can the bot use?', a: 'AI-written answers can work in many languages. We work in English and Hindi ourselves, so for any other language we would ask your team to check the replies before launch.' },
      { q: 'What happens when the bot doesn’t know the answer?', a: 'It should say so and pass the chat to a person. We plan that step first, because a bot that guesses costs you customers.' },
      { q: 'Can it save leads to our CRM?', a: 'Yes, if your CRM allows connections. If you don’t have one yet, we can build that as well.' },
    ],
    related: ['crm-development', 'social-media-marketing', 'app-development'],
  },
  {
    slug: 'social-media-marketing',
    service: 'marketing',
    name: 'Social media marketing',
    title: 'Social Media Marketing Company in Lucknow',
    description: 'Social media marketing in Lucknow: Instagram, Facebook, YouTube and Google Business Profile, from content and scheduling to ads. See our client work.',
    heading: 'Social media marketing in Lucknow.',
    lead: 'We plan, make and publish your content, run your ads and keep your Google Business Profile in good shape.',
    problems: {
      title: 'When to get help',
      items: [
        'You post for a week, get busy and stop for a month.',
        'Your feed doesn’t match the quality of your work.',
        'You pay for ads but can’t tell what they bring in.',
        'People nearby search for what you do and find someone else.',
      ],
    },
    builds: {
      title: 'What we handle',
      items: [
        { name: 'Google Business Profile', text: 'Accurate details, categories, photos and posts for local searches.' },
        { name: 'Instagram', text: 'Grid design, reels, captions and a posting plan.' },
        { name: 'Facebook', text: 'Posts, audience building and Meta ads.' },
        { name: 'YouTube', text: 'Channel setup, uploads, titles and thumbnails.' },
        { name: 'Ad creatives', text: 'Images and videos made for the ad, not borrowed from a post.' },
        { name: 'Analytics', text: 'What worked, what didn’t and what we’ll change next.' },
      ],
    },
    fit: {
      title: 'Which channel should you start with?',
      text: [
        'If customers visit you or search nearby, start with your Google Business Profile. It appears when someone is already looking for what you offer.',
        'If people choose you by what they see, such as fashion, food, weddings or events, start with Instagram. YouTube takes longer to grow, and suits businesses with something to teach or show. One channel done well beats four done now and then.',
      ],
    },
    cost: {
      title: 'What affects the cost',
      text: 'Email us your goals and current pages for a quote. These things change it most:',
      items: ['How many channels we manage', 'How many posts and videos you need each month', 'Whether we shoot, edit or both', 'Your ad budget, which is paid to Meta or Google'],
    },
    work: { title: 'Brands we have worked with', slugs: ['priyanka-studio', 'stitch-and-soul', 'parikshit-events'] },
    faqs: [
      { q: 'How can my Google Business Profile rank higher?', a: 'Google looks at relevance, distance and how well known the business is. Complete details, the right category, recent photos and honest reviews all help. Nobody can guarantee the first position.' },
      { q: 'How soon will I see results?', a: 'Ads can bring visits within days. Regular posts and local search usually take months. We look at the numbers with you and adjust the plan.' },
      { q: 'Do you make the content too?', a: 'Yes. We design graphics, write captions, plan reels and edit videos. For Stitch & Soul we write the scripts, the brand shoots the footage, and we do the final edit.' },
      { q: 'Do I need to run ads?', a: 'Not always. If your profile and content aren’t ready, ads send people to a weak page. We usually fix those first.' },
    ],
    related: ['video-editing-graphic-design', 'website-development', 'whatsapp-chatbot'],
  },
  {
    slug: 'video-editing-graphic-design',
    service: 'content',
    name: 'Video editing and graphic design',
    title: 'Video Editing and Graphic Design Services',
    description: 'Video editing and graphic design for brands and creators worldwide, from Lucknow, India: reels, YouTube videos, posters, logos and motion graphics.',
    heading: 'Video editing and graphic design.',
    lead: 'We edit reels, YouTube videos and event highlights, and design the posters, logos and graphics that go with them.',
    problems: {
      title: 'When to hand it over',
      items: [
        'You have hours of footage and no time to edit it.',
        'Every poster looks like it came from a different company.',
        'Your reels are good but take a full evening each.',
        'You need launch visuals, and the date is already fixed.',
      ],
    },
    builds: {
      title: 'What we make',
      items: [
        { name: 'Reels and short videos', text: 'Cut for phones, with captions and a strong first second.' },
        { name: 'YouTube videos', text: 'Full edits with titles, sound and thumbnails.' },
        { name: 'Event highlights', text: 'Filming and editing for college fests, launches and events.' },
        { name: 'Posters and mockups', text: 'Print and social sizes, plus product mockups.' },
        { name: 'Logos and branding', text: 'A logo, colours and type that work everywhere you use them.' },
        { name: 'Motion graphics', text: 'Animated logos, text and explainers.' },
      ],
    },
    fit: {
      title: 'What to send us',
      text: [
        'For a video, send the raw footage, where it will be posted, how long it should be and one or two videos you like. Original files give a better result than clips sent over WhatsApp, which compresses them.',
        'For a design, send the exact text, the sizes you need, your logo file and the date you need it by.',
      ],
    },
    cost: {
      title: 'What affects the cost',
      text: 'Email us a short brief for a quote. For regular work, tell us how many pieces you need each month. The main factors are:',
      items: ['The length of the final video and the amount of footage', 'Animation, subtitles and sound work', 'The number of designs and sizes', 'Whether we also film'],
    },
    work: { title: 'Work for brands and events', slugs: ['stitch-and-soul', 'parikshit-events', 'shakti-center'] },
    faqs: [
      { q: 'Do you edit reels and YouTube videos?', a: 'Yes, both. We can also cut one long video into several reels, which gives you more to post from a single shoot.' },
      { q: 'Can you design in Hindi?', a: 'Yes. Posters, captions and thumbnails can be in Hindi, English or both. Please send the Hindi text typed, so the spelling is right.' },
      { q: 'Can you film as well?', a: 'Yes, for some projects. We have filmed a college festival and set up a live stream for an event. Tell us the date and place, and we’ll confirm.' },
      { q: 'Do you design logos?', a: 'Yes. We designed the identities of 72 AI Labs and Parikshit Events. You can see both in our work.' },
    ],
    related: ['social-media-marketing', 'website-development', 'ecommerce-development'],
  },
];

export const getLanding = (slug: string) => LANDING.find((l) => l.slug === slug);

/** Service pages whose work section shows this case study. */
export const landingsForWork = (work: string) => LANDING.filter((l) => l.work.slugs.includes(work));
