import { useState } from 'react';
import { Calendar, Users, Target, CheckCircle, TrendingUp, MessageSquare, Sparkles, Link, Github, ExternalLink } from 'lucide-react';

const CommunityPlanner = () => {
  const [activeTab, setActiveTab] = useState<'calendar'|'rituals'|'partners'|'opportunities'|'metrics'>('calendar');
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});

  const toggleTask = (month: string, taskId: number) => {
    setCompletedTasks(prev => ({
      ...prev,
      [`${month}-${taskId}`]: !prev[`${month}-${taskId}`]
    }));
  };

  const monthlyPlan = {
    'December 2025': {
      focus: 'Foundation & Quick Wins',
      explanation: 'Kickstart with audits and setups while introducing web3 basics. Avoid heavy commitments due to holiday season and potential year-end exams (Dec 2025 finals in many Nigerian/Ghanaian unis). Focus on low-pressure onboarding.',
      goals: [
        { id: 1, text: 'Audit current community channels and member list', metric: 'Complete audit document shared in group' },
        { id: 2, text: 'Set up community management systems (e.g., Discord bots for web3 alerts)', metric: 'Tools like Notion/Base integrated' },
        { id: 3, text: 'Host 1 Welcome Call: Intro to web3 paying means (airdrops, bounties)', metric: '15+ attendees, 80% feedback positive' },
        { id: 4, text: 'Launch Chapter Host recruitment with web3 focus', metric: '3-5 applications, 1 web3-savvy host' }
      ],
      activities: [
        { text: '🎉 Holiday Networking Mixer (virtual/hybrid): Discuss web3 career paths', link: null },
        { text: '💬 Daily engagement: Post 1 web3 conversation starter (e.g., "What\'s your first Base transaction?")', link: null },
        { text: '📝 Create Chapter Host job description incl. web3 onboarding training', link: null },
        { text: '🤝 Identify 5 potential partners: Meet web3 org reps via LinkedIn (e.g., Web3 Ladies)', link: 'https://www.linkedin.com/company/web3-ladies/' }
      ],
      meetings: [
        { date: 'Dec 15', topic: 'Finance Talk: Web3 Earning Basics (Bounties & Freelance on Upwork Crypto gigs)', speakers: 'Guest from Binance Academy' },
        { date: 'Dec 22', topic: 'Goals Setting: Q1 2026 Web3 Onboarding to Base Chain', speakers: 'Internal Host + Base Community Lead' },
        { date: 'Dec 29', topic: 'Onboarding Session: Wallet Setup & First DApp Interaction', speakers: 'Chapter Host' }
      ]
    },
    'January 2026': {
      focus: 'Structure & Team Building',
      explanation: 'Build core team and rituals. Post-holiday energy high; schedule around potential Jan resumptions/exams. Introduce structured web3 learning paths.',
      goals: [
        { id: 1, text: 'Onboard 2-3 Chapter Hosts with web3 certification', metric: '2-3 active, certified via Web3 Ladies' },
        { id: 2, text: 'Establish weekly web3 engagement rituals', metric: '4 weeks consistent, 50+ interactions' },
        { id: 3, text: 'Host new year kickoff: Web3 Opportunities Overview', metric: '25+ attendees' },
        { id: 4, text: 'Secure 1 web3 partnership (e.g., training collab)', metric: '1 signed MOU with org like Women Techsters' }
      ],
      activities: [
        { text: '🚀 New Year Vision Board: Include web3 goals like "Earn first bounty"', link: null },
        { text: '🎤 Monthly AMA: Successful woman in web3 (e.g., from Unstoppable WoW3)', link: 'https://unstoppablewow3.com/' },
        { text: '📸 Launch Member Spotlight: Feature web3 journeys', link: null },
        { text: '☕ Coffee Chat Fridays: Speed network on web3 projects', link: null },
        { text: '📊 Monthly survey: Gauge interest in Base onboarding', link: null }
      ],
      meetings: [
        { date: 'Jan 10', topic: 'Finance Talk: DeFi Yield Farming Safely', speakers: 'Expert from She Leads Africa' },
        { date: 'Jan 17', topic: 'Goals Review: Track Dec progress, set Jan web3 targets', speakers: 'All Hosts' },
        { date: 'Jan 24', topic: 'Base Onboarding: Create wallets, bridge funds', speakers: 'Guest from Base Ecosystem' },
        { date: 'Jan 31', topic: 'Web3 Paying Means: DAOs, Grants & Airdrops Hunt', speakers: 'Community Member' }
      ]
    },
    'February 2026': {
      focus: 'Engagement & Stories',
      explanation: 'Boost participation with stories. Light schedule mid-semester; avoid exam peaks (Feb often light). Emphasize web3 testimonials.',
      goals: [
        { id: 1, text: 'Collect 10 web3 community stories/testimonials', metric: '10 documented, shared on X' },
        { id: 2, text: 'Grow active participation by 25% via web3 challenges', metric: 'Track Discord metrics' },
        { id: 3, text: 'Host 2 chapter activities: Web3 workshops', metric: '2 events, 20+ each' },
        { id: 4, text: 'Launch web3 collab challenge (e.g., build simple DApp)', metric: '15+ participate' }
      ],
      activities: [
        { text: '💕 Women\'s History: Web3 Pioneers Panel', link: null },
        { text: '✍️ Writing Room: Co-create web3 content (blogs on Base)', link: null },
        { text: '🎯 Skill-share: Hosted by Hosts on NFT basics', link: null },
        { text: '🌟 Wins Wednesday: Celebrate web3 milestones', link: null },
        { text: '🤝 Partner event: With co-working for web3 hack prep', link: 'https://www.impacthub.net/' }
      ],
      meetings: [
        { date: 'Feb 7', topic: 'Finance Talk: Crypto Taxes in Nigeria/Ghana', speakers: 'Legal Expert' },
        { date: 'Feb 14', topic: 'Goals Mid-Review: Adjust based on Jan data', speakers: 'Hosts' },
        { date: 'Feb 21', topic: 'Advanced Base: Smart Contracts Intro', speakers: 'Web3 Foundation Africa' },
        { date: 'Feb 28', topic: 'Earning in Web3: Freelance Platforms (e.g., Braintrust)', speakers: 'Guest Freelancer' }
      ]
    },
    'March 2026': {
      focus: 'Expansion & Visibility',
      explanation: 'Scale visibility. March lighter pre-exams; focus on partnerships. Tie into International Women\'s Day for web3 impact.',
      goals: [
        { id: 1, text: 'Expand to second city: Recruit web3-focused host', metric: '1 event hosted' },
        { id: 2, text: 'Secure 2 new partnerships (tech/web3 orgs)', metric: '2 active, joint events' },
        { id: 3, text: 'Create Q1 impact report with web3 stories', metric: 'Report shared publicly' },
        { id: 4, text: 'Host 3 micro-engagements: Web3 mini-hacks', metric: 'Avg 15+ attendees' }
      ],
      activities: [
        { text: '🎤 IWD Panel: Women in Web3 Africa', link: null },
        { text: '📚 Book Club: "Web3 for Good" reads', link: null },
        { text: '💼 Career Workshop: Web3 Job Hunting', link: null },
        { text: '🎨 Creative Collab: Design web3 avatars', link: null },
        { text: '📱 Social takeover: By Hosts on web3 tips', link: null }
      ],
      meetings: [
        { date: 'Mar 7', topic: 'Finance Talk: Web3 Investments (Safe Strategies)', speakers: 'Investor from MTN Foundation' },
        { date: 'Mar 14', topic: 'Q1 Goals Wrap: Celebrate wins, plan Q2', speakers: 'All' },
        { date: 'Mar 21', topic: 'Base Deep Dive: DeFi on Base', speakers: 'Partner Org' },
        { date: 'Mar 28', topic: 'Monetizing Web3: Bounties & Gitcoin', speakers: 'Gitcoin Rep' }
      ]
    },
    'April-June 2026': {
      focus: 'Sustainability & Scale',
      explanation: 'Build longevity. April-May exam-heavy (uni finals); keep virtual/light. June post-exams ramp up. Integrate ongoing web3 training.',
      goals: [
        { id: 1, text: 'Maintain 85%+ attendance, adjust for exams', metric: 'Monthly track' },
        { id: 2, text: 'Onboard 2 more Hosts (web3 certified)', metric: '5+ total' },
        { id: 3, text: 'Collect 25+ new web3 impact stories', metric: 'Documented portfolio' },
        { id: 4, text: 'Launch Q2 signature: Web3 Hackathon Prep', metric: '50+ attendees' }
      ],
      activities: [
        { text: '🌱 Q2 Town Hall: Web3 Roadmap Share', link: null },
        { text: '💡 Innovation Challenge: Web3 Pitches', link: null },
        { text: '🎓 Mentorship: Pair with web3 pros', link: 'https://afchix.org/' },
        { text: '🌍 Inter-chapter: Nigeria-Ghana Web3 Exchange', link: null },
        { text: '📸 Spotlights: Continue with web3 focus', link: null },
        { text: '🎉 Mid-year Showcase: Web3 Projects', link: null }
      ],
      meetings: [
        { date: 'Apr 11 (light)', topic: 'Finance Talk: Budgeting for Web3 Tools', speakers: 'Internal' },
        { date: 'May 9 (virtual)', topic: 'Exam Break Goals Check-in', speakers: 'Hosts' },
        { date: 'Jun 13', topic: 'Base Ecosystem Builds', speakers: 'Guest Dev' },
        { date: 'Jun 27', topic: 'Web3 Careers: Internships & DAOs', speakers: 'Women in DeFi' }
      ]
    },
    'July-September 2026': {
      focus: 'Deepening Impact',
      explanation: 'July-Aug exams/summer; virtual focus. September ramp up. Deepen web3 skills for earning.',
      goals: [
        { id: 1, text: 'Establish 5 active web3 partnerships', metric: 'Value-delivering collabs' },
        { id: 2, text: 'Host 1 external speaking: Web3 for Women', metric: '1 gig secured' },
        { id: 3, text: 'Launch community web3 project (e.g., DAO)', metric: 'Ongoing initiative' },
        { id: 4, text: 'Achieve 90% satisfaction, incl. web3 value', metric: 'Survey ≥90%' }
      ],
      activities: [
        { text: '🎯 Skills Series: Monthly Web3 Workshops', link: null },
        { text: '🤝 Partnership Showcases', link: null },
        { text: '💼 Job Board: Web3 Opportunities', link: null },
        { text: '🎤 TED-style: Member Web3 Talks', link: null },
        { text: '📝 Writing Sprint: Web3 Guides', link: null },
        { text: '🌟 Q3 Celebration: Web3 Wins', link: null }
      ],
      meetings: [
        { date: 'Jul 10 (light)', topic: 'Finance: Web3 Savings Protocols', speakers: 'DeFi Expert' },
        { date: 'Aug 14 (virtual)', topic: 'Mid-Q Goals: Pivot if needed', speakers: 'All' },
        { date: 'Sep 11', topic: 'Advanced Base: dApps Development', speakers: 'Hedera Partner' },
        { date: 'Sep 25', topic: 'Earning Deep: Web3 Freelance Mastery', speakers: 'Upwork Web3 Pro' }
      ]
    },
    'October-December 2026': {
      focus: 'Reflection & Planning',
      explanation: 'Wrap year, plan ahead. Oct-Nov lighter pre-exams; Dec holidays. Reflect on web3 growth.',
      goals: [
        { id: 1, text: 'Complete annual web3 impact report', metric: 'Published on site/X' },
        { id: 2, text: 'Host year-end: Web3 Gala', metric: '75+ attendees' },
        { id: 3, text: 'Plan 2027: Community web3 roadmap', metric: 'Input-driven doc' },
        { id: 4, text: 'Recognize web3 contributors', metric: 'Awards given' }
      ],
      activities: [
        { text: '🎊 Annual Summit: Web3 Focus', link: null },
        { text: '🏆 Awards: Web3 Innovators', link: null },
        { text: '📊 Impact Launch: Web3 Edition', link: null },
        { text: '🎯 2027 Workshops: Web3 Visions', link: null },
        { text: '💝 Gratitude Month: Web3 Shares', link: null },
        { text: '🎉 Holiday Gala: Network & Reflect', link: null }
      ],
      meetings: [
        { date: 'Oct 9', topic: 'Finance Year Review: Web3 Earnings Recap', speakers: 'Accountant' },
        { date: 'Nov 13 (light)', topic: 'Q4 Goals: Light Touch', speakers: 'Hosts' },
        { date: 'Dec 11', topic: 'Base Year Wrap: Future Plans', speakers: 'Community' },
        { date: 'Dec 18', topic: '2027 Web3 Opportunities Brainstorm', speakers: 'All' }
      ]
    }
  };

  const weeklyRituals = [
    { day: 'Monday', activity: 'Motivation Monday - Share web3 inspiring quote/story', time: '15 min' },
    { day: 'Tuesday', activity: 'Topic Tuesday - Web3 discussion prompt (e.g., Base updates)', time: '20 min' },
    { day: 'Wednesday', activity: 'Wins Wednesday - Celebrate web3 achievements', time: '15 min' },
    { day: 'Thursday', activity: 'Throwback Thursday - Past web3 event/member story', time: '15 min' },
    { day: 'Friday', activity: 'Feature Friday - Web3 resource or spotlight', time: '20 min' }
  ];

  const partnershipIdeas = {
    'Web3 Orgs': [
      { name: 'Web3 Ladies', desc: 'Blockchain skills training for African women', link: 'https://www.web3ladies.com/' },
      { name: 'Unstoppable Women of Web3', desc: 'Metaverse & web3 education for 6M women by 2028', link: 'https://unstoppablewow3.com/' },
      { name: 'Women Techsters', desc: 'Tech upskilling for 5M women/girls by 2030', link: 'https://womentechsters.org/' },
      { name: 'AfChix', desc: 'Access to African women in tech for partnerships', link: 'https://afchix.org/' },
      { name: 'Web3 Foundation Africa', desc: 'Developer training & startup support', link: 'https://web3foundation.africa/' }
    ],
    'Corporate/Training': [
      { name: 'Binance Charity', desc: 'Free web3 training for rural women', link: 'https://www.binance.charity/' },
      { name: 'Soronko Academy', desc: 'Digital skills for women via Mastercard', link: 'https://soronko.com/' },
      { name: 'She Code Africa', desc: 'Google scholarships & coding camps', link: 'https://www.shecodeafrica.org/' },
      { name: 'MTN Foundation', desc: 'Women entrepreneur programs (AWE)', link: 'https://www.mtn.com/foundation/' },
      { name: 'Women in Tech (South Africa)', desc: 'Web3 vocational training partnerships', link: 'https://womenintech.co.za/' }
    ],
    'Jobs & Opportunities': [
      { name: 'She Leads Africa', desc: 'Business training & funding for women', link: 'https://sheleadsafrica.org/' },
      { name: 'Andela', desc: 'Tech talent placement, web3 focus', link: 'https://andela.com/' },
      { name: 'AltSchool Africa', desc: 'Fellowships in tech/web3', link: 'https://altschoolafrica.com/' },
      { name: '1DF Future Fellowship', desc: 'Web3 grants & mentorship for women', link: 'https://1000dreamsfund.org/programs/1dfs-future-fund-fellowship-for-nextgen-women-in-web3/' }
    ]
  };

  const opportunities = [
    { month: 'Dec 2025', title: 'She Code Africa x Grow with Google Scholarship', desc: 'Full scholarships for tech upskilling', link: 'https://www.opportunitiesforafricans.com/she-code-africa-x-grow-with-google-scholarship-program-2025/', type: 'Scholarship' },
    { month: 'Jan 2026', title: 'Women Techsters Fellowship 2026', desc: '1-year free tech learning program', link: 'https://womentechsters.org/fellowship/', type: 'Fellowship' },
    { month: 'Feb 2026', title: 'GirlCode Hackathon 2026', desc: '30-hour hackathon across African cities', link: 'https://girlcode-hackathon-2026.devpost.com/', type: 'Hackathon' },
    { month: 'Mar 2026', title: 'African Girls Can Code Initiative (AGCCI) Camps', desc: 'Digital skills & mentorship for 100 girls', link: 'https://africa.unwomen.org/en/programme-implementation/2025/07/call-for-applications-african-girls-can-code-initiative-agcci-2025-camps', type: 'Training' },
    { month: 'Apr 2026', title: 'Women in DeFi Summit 2026', desc: 'Web3 learning, networking & laptop scholarships', link: 'https://womenindefi.org/summit/', type: 'Event' },
    { month: 'May 2026', title: 'NextGen Developers Hackathon', desc: 'For young Africans, up to N10M prizes', link: 'https://opportunitydesk.org/2026/05/nextgen-developers-hackathon-2026/', type: 'Hackathon' },
    { month: 'Jun 2026', title: 'Select Global Women in Tech Mentorship 2026', desc: 'Mentorship network for tech women', link: 'https://opportunitiesforyouth.org/2026/01/global-women-mentorship/', type: 'Mentorship' },
    { month: 'Jul 2026', title: 'Hedera Africa Hackathon 2026', desc: '$1M prizes for web3 innovations', link: 'https://hashgraphdev.com/africa-hackathon/', type: 'Hackathon' },
    { month: 'Aug 2026', title: 'Axia Africa Women in Tech Scholarship', desc: 'Learning access for women breaking barriers', link: 'https://witscholarship.axia.africa/', type: 'Scholarship' },
    { month: 'Sep 2026', title: 'ICP Hub Kenya Women Hackathon', desc: 'Web3 building for university women', link: 'https://icphubke.org/hackathons/', type: 'Hackathon' },
    { month: 'Oct 2026', title: 'MTN Advancing Women Entrepreneurs (AWE)', desc: 'Contracts, training for women businesses', link: 'https://www.mtn.com/uganda/awe/', type: 'Program' },
    { month: 'Nov 2026', title: 'Web3 Africa Women Fellowship 2026', desc: 'Entry-level web3 opportunities', link: 'https://web3africa.io/fellowship/', type: 'Fellowship' },
    { month: 'Dec 2026', title: '1DF Future Fellowship for Women in Web3', desc: '$1K grants & internships', link: 'https://1000dreamsfund.org/programs/1dfs-future-fund-fellowship-for-nextgen-women-in-web3/', type: 'Grant' }
  ];

  const trackingMetrics = [
    { metric: 'Active Members', target: 'Grow by 30% quarterly, incl. web3 active', measurement: 'Monthly Discord/X count' },
    { metric: 'Event Attendance', target: '80%+ , adjust for exam periods (Apr-May, Jul-Aug)', measurement: 'RSVPs vs actual' },
    { metric: 'Web3 Engagement', target: '50+ interactions/week (bounties claimed)', measurement: 'Track shared links/participation' },
    { metric: 'Chapter Hosts', target: '5 active web3-trained by Q2', measurement: 'Certifications earned' },
    { metric: 'Partnerships', target: '5 web3 collabs by Q3', measurement: 'Joint events/training' },
    { metric: 'Impact Stories', target: '50+ web3 testimonials by year-end', measurement: 'Portfolio docs' },
    { metric: 'Member Satisfaction', target: '85%+ on web3 value', measurement: 'Quarterly surveys' }
  ];

  const handleContribute = () => {
    window.open('https://github.com/your-repo/community-planner', '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 bg-gradient-to-br from-purple-50 to-pink-50 min-h-screen">
      <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-4">
          <Sparkles className="w-8 h-8 text-purple-600 flex-shrink-0" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Women in Web3 Community Planner</h1>
            <p className="text-gray-600 mt-1">Empowering African women in tech & web3 (Dec 2025 - Dec 2026). Open source – contribute ideas!</p>
          </div>
        </div>
        <button
          onClick={handleContribute}
          className="flex items-center gap-2 text-purple-600 hover:text-purple-800 text-sm font-medium"
        >
          <Github className="w-4 h-4" />
          Contribute on GitHub
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg mb-6 overflow-hidden">
        <div className="flex flex-col sm:flex-row border-b border-gray-200">
          {[
            { key: 'calendar' as const, icon: Calendar, label: 'Monthly Plan' },
            { key: 'rituals' as const, icon: MessageSquare, label: 'Weekly Rituals' },
            { key: 'partners' as const, icon: Users, label: 'Partnerships' },
            { key: 'opportunities' as const, icon: Link, label: 'Opportunities' },
            { key: 'metrics' as const, icon: TrendingUp, label: 'Metrics' }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 py-4 px-4 sm:px-6 flex items-center justify-center gap-2 transition-colors text-sm sm:text-base ${
                activeTab === tab.key ? 'bg-purple-100 text-purple-700 border-b-2 border-purple-600' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <tab.icon className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="font-semibold">{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="p-4 sm:p-6">
          {activeTab === 'calendar' && (
            <div className="space-y-6">
              {Object.entries(monthlyPlan).map(([month, data]) => (
                <div key={month} className="border border-purple-200 rounded-lg p-4 sm:p-6 bg-gradient-to-r from-purple-50 to-white">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-3">
                    <h2 className="text-xl sm:text-2xl font-bold text-purple-900">{month}</h2>
                    <span className="px-3 py-1 bg-purple-600 text-white rounded-full text-xs sm:text-sm font-semibold">
                      {data.focus}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4 italic">{data.explanation}</p>

                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                      <Target className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
                      SMART Goals
                    </h3>
                    <div className="space-y-2">
                      {data.goals.map(goal => (
                        <div key={goal.id} className="flex items-start gap-3 p-3 bg-white rounded-lg border border-gray-200">
                          <input
                            type="checkbox"
                            checked={completedTasks[`${month}-${goal.id}`] || false}
                            onChange={() => toggleTask(month, goal.id)}
                            className="mt-1 w-5 h-5 text-purple-600 rounded"
                          />
                          <div className="flex-1">
                            <p className={`font-medium ${completedTasks[`${month}-${goal.id}`] ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                              {goal.text}
                            </p>
                            <p className="text-sm text-purple-600 mt-1">📊 Success Metric: {goal.metric}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-pink-600" />
                      Activities & Events
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {data.activities.map((activity, idx) => (
                        <div key={idx} className="p-3 bg-white rounded-lg border border-pink-200 hover:shadow-md transition-shadow">
                          <p className="text-gray-700">{activity.text}</p>
                          {activity.link && (
                            <a href={activity.link} target="_blank" rel="noopener noreferrer" className="text-purple-600 text-sm flex items-center gap-1 mt-1">
                              Learn More <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
                      <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
                      Organized Meetings
                    </h3>
                    <div className="space-y-2">
                      {data.meetings.map((meeting, idx) => (
                        <div key={idx} className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                          <p className="font-medium text-blue-800">{meeting.date}: {meeting.topic}</p>
                          <p className="text-sm text-gray-600">Speakers: {meeting.speakers}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'rituals' && (
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-purple-900 mb-4">Weekly Engagement Rituals</h2>
              <p className="text-gray-600 mb-6">Build habits with web3 twists. Consistent, short sessions to fit busy schedules – skip during exam peaks.</p>
              
              <div className="space-y-4 mb-6">
                {weeklyRituals.map((ritual, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                    <div className="w-full sm:w-24 text-center">
                      <p className="font-bold text-purple-700">{ritual.day}</p>
                      <p className="text-sm text-gray-600">{ritual.time}</p>
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-800 font-medium">{ritual.activity}</p>
                    </div>
                    <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-500 flex-shrink-0" />
                  </div>
                ))}
              </div>

              <div className="p-6 bg-yellow-50 border border-yellow-200 rounded-lg">
                <h3 className="font-bold text-yellow-900 mb-3">💡 Pro Tips</h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>• Use tools like Buffer for scheduling web3 posts</li>
                  <li>• Rotate with Hosts; tag web3 influencers</li>
                  <li>• Respond fast; share real Base tx stories</li>
                  <li>• Track engagement: Aim for 20% reply rate</li>
                  <li>• Adapt for exams: Pre-record if needed</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'partners' && (
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-purple-900 mb-4">Strategic Partnerships</h2>
              <p className="text-gray-600 mb-6">Target orgs offering jobs, training, web3 opps. Start with outreach: Personalized emails highlighting mutual wins (e.g., co-host events for their audience).</p>

              <div className="space-y-6 mb-6">
                {Object.entries(partnershipIdeas).map(([category, partners]) => (
                  <div key={category} className="border border-purple-200 rounded-lg p-4 sm:p-6 bg-white">
                    <h3 className="text-lg font-bold text-purple-800 mb-4">{category}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {partners.map((partner, idx) => (
                        <div key={idx} className="p-3 bg-purple-50 rounded-lg border border-purple-100">
                          <p className="text-gray-800 font-medium">🤝 {partner.name}</p>
                          <p className="text-sm text-gray-600 mt-1">{partner.desc}</p>
                          <a href={partner.link} target="_blank" rel="noopener noreferrer" className="text-purple-600 text-xs flex items-center gap-1 mt-1">
                            Visit Site <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="font-bold text-blue-900 mb-3">📋 Action Plan</h3>
                <ol className="space-y-3 text-gray-700 text-sm">
                  <li className="flex gap-3"><span className="font-bold text-blue-600">1.</span>Build proposal template: Emphasize web3 impact for women.</li>
                  <li className="flex gap-3"><span className="font-bold text-blue-600">2.</span>Prioritize 10 from list; research via LinkedIn.</li>
                  <li className="flex gap-3"><span className="font-bold text-blue-600">3.</span>Outreach: 1-2/week, personalize (e.g., "Co-host Base workshop?").</li>
                  <li className="flex gap-3"><span className="font-bold text-blue-600">4.</span>Schedule chats; start small (guest speakers).</li>
                  <li className="flex gap-3"><span className="font-bold text-blue-600">5.</span>Track in Notion; follow up quarterly.</li>
                  <li className="flex gap-3"><span className="font-bold text-blue-600">6.</span>Measure: Joint events, member jobs placed.</li>
                </ol>
              </div>
            </div>
          )}

          {activeTab === 'opportunities' && (
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-purple-900 mb-4">Opportunities Corner</h2>
              <p className="text-gray-600 mb-6">Curated web3/tech opps for women/students in Africa. Share yours via GitHub! Filter by month for timely action.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {opportunities.map((opp, idx) => (
                  <div key={idx} className="p-4 bg-white rounded-lg border border-purple-200 shadow-sm hover:shadow-md transition-shadow">
                    <p className="text-xs text-purple-600 font-semibold mb-1">{opp.month} - {opp.type}</p>
                    <h4 className="font-bold text-gray-800 mb-2">{opp.title}</h4>
                    <p className="text-sm text-gray-600 mb-3">{opp.desc}</p>
                    <a href={opp.link} target="_blank" rel="noopener noreferrer" className="text-purple-600 text-sm flex items-center gap-1">
                      Apply Now <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-sm">
                <p className="font-semibold text-green-800 mb-2">💡 Tip: Bookmark & set reminders. Ladies love hackathons for networking – join 2-3/year!</p>
                <p className="text-green-700">Found more? <button onClick={handleContribute} className="underline">Contribute here</button>.</p>
              </div>
            </div>
          )}

          {activeTab === 'metrics' && (
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-purple-900 mb-4">Success Metrics & Tracking</h2>
              <p className="text-gray-600 mb-6">Monthly reviews; use Google Sheets. Adjust for exam seasons (e.g., virtual metrics focus).</p>

              <div className="space-y-4 mb-6">
                {trackingMetrics.map((item, idx) => (
                  <div key={idx} className="border border-purple-200 rounded-lg p-4 sm:p-6 bg-gradient-to-r from-white to-purple-50">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-bold text-purple-800">{item.metric}</h3>
                      <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                    </div>
                    <div className="space-y-2 text-sm">
                      <p className="text-gray-700"><span className="font-semibold text-purple-700">Target:</span> {item.target}</p>
                      <p className="text-gray-700"><span className="font-semibold text-purple-700">Measure:</span> {item.measurement}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 bg-green-50 border border-green-200 rounded-lg">
                <h3 className="font-bold text-green-900 mb-3">📊 Tracking Routine</h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  <li>• Last Friday monthly: Review data in shared sheet</li>
                  <li>• Tools: Google Sheets/Notion for dashboards</li>
                  <li>• Share wins: Post on X, celebrate web3 firsts</li>
                  <li>• Adapt: Lighter during Apr-May/Jul-Aug exams</li>
                  <li>• Iterate: Survey for what ladies want (e.g., more hackathons)</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl shadow-lg p-6 sm:p-8 text-white">
        <h2 className="text-xl sm:text-2xl font-bold mb-4">🎯 Success Formula</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
            <h3 className="font-bold mb-2">Consistency</h3>
            <p className="text-sm">Daily rituals + web3 shares = compounding growth. Keep it simple!</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
            <h3 className="font-bold mb-2">Community First</h3>
            <p className="text-sm">Listen, celebrate, connect. Web3 thrives on shared stories & support.</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur">
            <h3 className="font-bold mb-2">Measure & Adapt</h3>
            <p className="text-sm">Track web3 metrics, iterate fast. Progress  perfection, exam-friendly.</p>
          </div>
        </div>
        <p className="mt-4 text-sm opacity-90 text-center">Built for you – not overwhelming. Start small, scale with community input.</p>
      </div>
    </div>
  );
};

export default CommunityPlanner;