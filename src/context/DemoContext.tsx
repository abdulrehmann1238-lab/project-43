"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import confetti from "canvas-confetti";

// Types
export interface Profile {
  id: string;
  name: string;
  age: number;
  gender: string;
  profession: string;
  location: string;
  bio: string;
  compatibility: number; // 0-100
  images: string[];
  interests: string[];
  lifestyle: string[];
  education: string;
  career: string;
  relationshipGoals: string;
  personality: string[];
  verified: boolean;
  activeTimeline: string[];
  isLiked?: boolean;
  isFavorite?: boolean;
}

export interface Message {
  id: string;
  sender: "me" | "them";
  content: string;
  timestamp: string; // HH:MM
  status: "sent" | "delivered" | "read";
  reaction?: string;
  media?: string;
  voiceNoteDuration?: string; // e.g. "0:24"
}

export interface ChatThread {
  id: string;
  user: Profile;
  messages: Message[];
  isTyping: boolean;
  isPinned: boolean;
  isArchived: boolean;
  lastActive: string; // date/time description
}

export interface SystemLog {
  id: string;
  timestamp: string;
  event: string;
  type: "info" | "success" | "warning" | "error";
}

export interface UserReport {
  id: string;
  reportedUser: Profile;
  reason: string;
  date: string;
  status: "pending" | "resolved" | "dismissed";
  reportedBy: string;
}

export interface AppNotification {
  id: string;
  type: "match" | "like" | "visitor" | "message" | "system";
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  sender?: Profile;
}

export interface UserStory {
  id: string;
  user: Profile;
  media: string;
  timestamp: string;
}

export interface AuraEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  attendees: number;
  rsvpStatus: "going" | "maybe" | "none";
}

// Context Type definition
interface DemoContextType {
  currentUser: {
    name: string;
    age: number;
    profession: string;
    location: string;
    bio: string;
    images: string[];
    verified: "none" | "pending" | "verified";
    membership: "free" | "vip";
    profileCompletion: number;
    hidden: boolean;
    suspended: boolean;
    disabled: boolean;
    interests: string[];
    lifestyle: string[];
    education: string;
    relationshipGoals: string;
  };
  updateCurrentUser: (updates: Partial<DemoContextType["currentUser"]>) => void;
  
  discoverDeck: Profile[];
  setDiscoverDeck: React.Dispatch<React.SetStateAction<Profile[]>>;
  likeProfile: (id: string) => void;
  passProfile: (id: string) => void;
  toggleFavorite: (id: string) => void;
  
  chats: ChatThread[];
  setChats: React.Dispatch<React.SetStateAction<ChatThread[]>>;
  sendMessage: (threadId: string, content: string, media?: string, voiceNoteDuration?: string) => void;
  addReaction: (threadId: string, messageId: string, emoji: string) => void;
  togglePinChat: (threadId: string) => void;
  toggleArchiveChat: (threadId: string) => void;
  activeChatId: string | null;
  setActiveChatId: (id: string | null) => void;
  
  notifications: AppNotification[];
  markNotificationsAsRead: () => void;
  
  visitors: Profile[];
  likesYou: Profile[];
  favoritesList: Profile[];
  
  stories: UserStory[];
  events: AuraEvent[];
  toggleRsvp: (eventId: string, status: "going" | "maybe" | "none") => void;
  
  // Admin & Security Logic
  reports: UserReport[];
  systemLogs: SystemLog[];
  blockedUsers: string[];
  mutedUsers: string[];
  verificationQueue: Profile[];
  
  blockUser: (profileId: string) => void;
  muteUser: (profileId: string) => void;
  reportUser: (profileId: string, reason: string) => void;
  suspendUser: (profileId: string) => void;
  restoreUser: (profileId: string) => void;
  approveVerification: (profileId: string) => void;
  rejectVerification: (profileId: string) => void;
  
  triggerConfetti: () => void;
  logAction: (event: string, type?: SystemLog["type"]) => void;
  resetDemo: () => void;
}

const DemoContext = createContext<DemoContextType | undefined>(undefined);

// High quality mock portrait photos from Unsplash for Luxury boutique feel
const MOCK_IMAGES = {
  me: [
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop"
  ],
  isabella: [
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=600&auto=format&fit=crop"
  ],
  sophia: [
    "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop"
  ],
  marcus: [
    "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1489980508314-941910ded1f4?q=80&w=600&auto=format&fit=crop"
  ],
  sienna: [
    "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop"
  ],
  julian: [
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?q=80&w=600&auto=format&fit=crop"
  ]
};

const INITIAL_PROFILES: Profile[] = [
  {
    id: "p1",
    name: "Isabella Vance",
    age: 30,
    gender: "female",
    profession: "Art Curator",
    location: "Kensington, London",
    bio: "Curating contemporary art exhibitions by day, seeking quiet bistros by night. Inspired by architectural symmetry, Mid-century design, and cello concertos.",
    compatibility: 98,
    images: MOCK_IMAGES.isabella,
    interests: ["Contemporary Art", "Architecture", "Minimalism", "Classical Cello", "Wine Tasting"],
    lifestyle: ["Early Riser", "Vegan", "Pilates Enthusiast", "Non-smoker"],
    education: "MA in Fine Arts, Courtauld Institute",
    career: "Director at Vance Contemporary",
    relationshipGoals: "Long-term partnership with creative alignment",
    personality: ["Introverted", "Intuitive", "Calm", "Reflective"],
    verified: true,
    activeTimeline: ["Opened a new gallery branch in Soho", "Featured in Sotheby's Magazine"]
  },
  {
    id: "p2",
    name: "Sophia Laurent",
    age: 29,
    gender: "female",
    profession: "Classical Pianist",
    location: "Paris / London",
    bio: "Splitting time between Paris and London concert halls. I find peace in Chopin's nocturnes, clean pour-over coffees, and morning walks in Regent's Park.",
    compatibility: 95,
    images: MOCK_IMAGES.sophia,
    interests: ["Classical Music", "Opera", "Travel", "Photography", "Espresso"],
    lifestyle: ["Night Owl", "Flexitarian", "Yoga", "Occasional wine"],
    education: "Conservatoire National de Paris",
    career: "Solo Concert Pianist",
    relationshipGoals: "Meaningful connection and artistic support",
    personality: ["Expressive", "Deep thinker", "Elegant", "Passionate"],
    verified: true,
    activeTimeline: ["Debuted at Royal Albert Hall", "Recording third studio album"]
  },
  {
    id: "p3",
    name: "Marcus Sterling",
    age: 34,
    gender: "male",
    profession: "Venture Partner",
    location: "Mayfair, London",
    bio: "Investing in sustainable tech. Passionate about sailing, vintage timepiece restoration, and culinary experiments. Seeking an intellectually curious equal.",
    compatibility: 92,
    images: MOCK_IMAGES.marcus,
    interests: ["Sailing", "Watchmaking", "Venture Capital", "Gastronomy", "Skiing"],
    lifestyle: ["Active traveler", "Gym 4x/week", "Charity board member"],
    education: "MBA, Oxford Said Business School",
    career: "Partner at Sterling Green Ventures",
    relationshipGoals: "Marriage & family minded",
    personality: ["Charismatic", "Analytical", "Generous", "Driven"],
    verified: true,
    activeTimeline: ["Closed a £50M sustainability fund", "Completed Atlantic crossing regatta"]
  },
  {
    id: "p4",
    name: "Sienna Martinez",
    age: 27,
    gender: "female",
    profession: "Landscape Architect",
    location: "Richmond, London",
    bio: "Designing urban green spaces. I believe in nature-immersed architecture and slow Sunday mornings. Let's explore greenhouse gardens or botanical libraries.",
    compatibility: 89,
    images: MOCK_IMAGES.sienna,
    interests: ["Botanics", "Sketching", "Sustainability", "Hiking", "Tea Rituals"],
    lifestyle: ["Vegetarian", "Hiker", "Morning meditation", "Non-smoker"],
    education: "M.Arch in Landscape, Edinburgh University",
    career: "Lead Designer at Wildwood Studio",
    relationshipGoals: "A companion to grow and build a home with",
    personality: ["Gentle", "Observant", "Optimistic", "Grounded"],
    verified: false,
    activeTimeline: ["Awarded City Green Space of the Year", "Designing Richmond Community Forest garden"]
  },
  {
    id: "p5",
    name: "Julian Sterling",
    age: 33,
    gender: "male",
    profession: "Boutique Hotel Owner",
    location: "Chelsea, London",
    bio: "Re-imagining luxury hospitality. Constantly searching for artisanal textiles, local organic recipes, and forgotten coastlines. Let's plan a weekend escape.",
    compatibility: 87,
    images: MOCK_IMAGES.julian,
    interests: ["Hotels", "Textile Design", "Organic Culinary", "Sailing", "Indie Cinema"],
    lifestyle: ["Active traveler", "Wine collector", "Gym enthusiast"],
    education: "BS in Hospitality, Cornell University",
    career: "Founder of The Velvet Hideaway Hotels",
    relationshipGoals: "Deep romantic connection and travel partner",
    personality: ["Sociable", "Aesthetic", "Warm", "Decisive"],
    verified: false,
    activeTimeline: ["Opening third boutique hotel in Tuscany", "Guest speaker at Luxury Travel Forum"]
  }
];

export const DemoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Current user state
  const [currentUser, setCurrentUser] = useState<DemoContextType["currentUser"]>({
    name: "Alexander Thorne",
    age: 32,
    profession: "Lead Architect",
    location: "London, UK",
    bio: "Design partner focused on luxury residential spaces. Seeking someone who appreciates modern minimalism, vinyl records, and remote travel.",
    images: MOCK_IMAGES.me,
    verified: "verified",
    membership: "vip", // Default to VIP for high-fidelity feel, user can checkout to toggle
    profileCompletion: 85,
    hidden: false,
    suspended: false,
    disabled: false,
    interests: ["Minimalism", "Architecture", "Vinyl Records", "Modern Art", "Hiking"],
    lifestyle: ["Early Riser", "Active", "Non-smoker"],
    education: "M.Arch, Royal College of Art",
    relationshipGoals: "Long-term partnership"
  });

  // Database of member profiles
  const [discoverDeck, setDiscoverDeck] = useState<Profile[]>(INITIAL_PROFILES);
  
  // Custom states
  const [blockedUsers, setBlockedUsers] = useState<string[]>([]);
  const [mutedUsers, setMutedUsers] = useState<string[]>([]);
  const [reports, setReports] = useState<UserReport[]>([]);
  const [verificationQueue, setVerificationQueue] = useState<Profile[]>([]);
  const [favoritesList, setFavoritesList] = useState<Profile[]>([]);
  const [systemLogs, setSystemLogs] = useState<SystemLog[]>([]);

  // Chats thread database
  const [chats, setChats] = useState<ChatThread[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);

  // Visitors & Likes You grids
  const [visitors, setVisitors] = useState<Profile[]>([]);
  const [likesYou, setLikesYou] = useState<Profile[]>([]);
  
  // App-wide notifications
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  
  // Stories and Events
  const [stories, setStories] = useState<UserStory[]>([]);
  const [events, setEvents] = useState<AuraEvent[]>([]);

  // Helper: Log custom actions in admin logs
  const logAction = (event: string, type: SystemLog["type"] = "info") => {
    const newLog: SystemLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
      event,
      type
    };
    setSystemLogs(prev => [newLog, ...prev].slice(0, 100)); // Cap logs at 100
  };

  // Upgrades/Checkout trigger confetti
  const triggerConfetti = () => {
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors: ["#C5A880", "#FAFAF8", "#6B8A84", "#617A92"]
    });
  };

  // Reset demo state back to default
  const resetDemo = () => {
    setCurrentUser({
      name: "Alexander Thorne",
      age: 32,
      profession: "Lead Architect",
      location: "London, UK",
      bio: "Design partner focused on luxury residential spaces. Seeking someone who appreciates modern minimalism, vinyl records, and remote travel.",
      images: MOCK_IMAGES.me,
      verified: "verified",
      membership: "vip",
      profileCompletion: 85,
      hidden: false,
      suspended: false,
      disabled: false,
      interests: ["Minimalism", "Architecture", "Vinyl Records", "Modern Art", "Hiking"],
      lifestyle: ["Early Riser", "Active", "Non-smoker"],
      education: "M.Arch, Royal College of Art",
      relationshipGoals: "Long-term partnership"
    });
    setDiscoverDeck(INITIAL_PROFILES);
    setBlockedUsers([]);
    setMutedUsers([]);
    setReports([]);
    setFavoritesList([]);
    setVerificationQueue([INITIAL_PROFILES[3], INITIAL_PROFILES[4]]); // Sienna and Julian are pending
    setupInitialData();
    logAction("Demo state database reset to initial values", "warning");
  };

  // Handle current user state update
  const updateCurrentUser = (updates: Partial<typeof currentUser>) => {
    setCurrentUser(prev => {
      const next = { ...prev, ...updates };
      // Calculate mock completion percentage
      let filled = 0;
      if (next.name) filled++;
      if (next.age) filled++;
      if (next.bio) filled++;
      if (next.profession) filled++;
      if (next.location) filled++;
      if (next.images.length > 0) filled++;
      if (next.interests.length > 0) filled++;
      if (next.education) filled++;
      next.profileCompletion = Math.round((filled / 8) * 100);
      return next;
    });
    logAction("User updated their profile details", "success");
  };

  // Setup initial notifications, stories, chat logs
  const setupInitialData = () => {
    // 1. Stories
    const initialStories: UserStory[] = [
      { id: "s1", user: INITIAL_PROFILES[0], media: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=600&auto=format&fit=crop", timestamp: "2h ago" },
      { id: "s2", user: INITIAL_PROFILES[1], media: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?q=80&w=600&auto=format&fit=crop", timestamp: "4h ago" },
      { id: "s3", user: INITIAL_PROFILES[2], media: "https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?q=80&w=600&auto=format&fit=crop", timestamp: "6h ago" }
    ];
    setStories(initialStories);

    // 2. Events
    const initialEvents: AuraEvent[] = [
      {
        id: "e1",
        title: "Champagne & Vernissage",
        date: "Thursday, June 18",
        time: "19:00 - 22:00",
        location: "Vance Contemporary, Kensington",
        description: "An exclusive members-only gallery viewing hosted by Isabella Vance. Private curator tour with vintage Krug champagne tasting.",
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=600&auto=format&fit=crop",
        attendees: 18,
        rsvpStatus: "none"
      },
      {
        id: "e2",
        title: "Regent's Park Morning Classical Walk",
        date: "Saturday, June 20",
        time: "09:30 - 11:30",
        location: "The Regent's Bar, Regent's Park",
        description: "Start the weekend with curated artisan coffees, a crisp garden walk, followed by an intimate piano recital inside the conservatory garden chambers.",
        image: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=600&auto=format&fit=crop",
        attendees: 12,
        rsvpStatus: "none"
      }
    ];
    setEvents(initialEvents);

    // 3. Visitors & Likes list
    setVisitors([INITIAL_PROFILES[0], INITIAL_PROFILES[1], INITIAL_PROFILES[3]]);
    setLikesYou([INITIAL_PROFILES[0], INITIAL_PROFILES[1]]);

    // 4. Initial chat threads
    const initialChats: ChatThread[] = [
      {
        id: "c-isabella",
        user: INITIAL_PROFILES[0],
        isTyping: false,
        isPinned: true,
        isArchived: false,
        lastActive: "10m ago",
        messages: [
          { id: "m1", sender: "them", content: "Hi Alexander, I saw your design portfolio link. Your residential designs in Hampstead are stunning.", timestamp: "18:40", status: "read" },
          { id: "m2", sender: "me", content: "Thank you Isabella. They were inspired by Japanese spatial structure. I hear you are launching a new sculpture vernissage this week?", timestamp: "18:45", status: "read" },
          { id: "m3", sender: "them", content: "Yes! Thursday evening. I would love to invite you to the private opening. We are serving some special reserves.", timestamp: "18:47", status: "read" }
        ]
      },
      {
        id: "c-sophia",
        user: INITIAL_PROFILES[1],
        isTyping: false,
        isPinned: false,
        isArchived: false,
        lastActive: "2h ago",
        messages: [
          { id: "sm1", sender: "them", content: "Loved the vinyl record selections on your profile. Chopin's Nocturnes are indeed best on heavy vinyl.", timestamp: "Yesterday", status: "read" },
          { id: "sm2", sender: "me", content: "Exactly. The warmth of the analog press matches the composition perfectly. Do you play mostly Steinways or Yamahas?", timestamp: "Yesterday", status: "read" },
          { id: "sm3", sender: "them", content: "Steinway D always, the bass resonance is unmatched. Let me send you a clip from my rehearsals.", timestamp: "Yesterday", status: "read", voiceNoteDuration: "0:42" }
        ]
      }
    ];
    setChats(initialChats);

    // 5. Verification queues
    setVerificationQueue([INITIAL_PROFILES[3], INITIAL_PROFILES[4]]); // Sienna and Julian

    // 6. Setup initial logs
    logAction("Aura server initialized at London node 4", "info");
    logAction("Premium matching engines standing by", "info");
  };

  useEffect(() => {
    setupInitialData();
  }, []);

  // 1. Like profile action
  const likeProfile = (id: string) => {
    const profile = discoverDeck.find(p => p.id === id);
    if (!profile) return;

    // Mark as liked in discover deck
    setDiscoverDeck(prev => prev.map(p => p.id === id ? { ...p, isLiked: true } : p));
    logAction(`User liked profile: ${profile.name}`, "info");

    // Simulated "Match Reveal" if they liked us back (Isabella and Sophia already 'likesYou')
    const hasLikedUs = likesYou.some(p => p.id === id);
    if (hasLikedUs) {
      setTimeout(() => {
        // Trigger matched notification
        const matchNotif: AppNotification = {
          id: `notif-${Date.now()}`,
          type: "match",
          title: "It's an Aura Alliance!",
          description: `You and ${profile.name} share high compatibility (${profile.compatibility}%). Send a message now.`,
          timestamp: "Just Now",
          read: false,
          sender: profile
        };
        setNotifications(prev => [matchNotif, ...prev]);

        // Add to active chat list if not already there
        setChats(prev => {
          const exists = prev.some(c => c.user.id === id);
          if (exists) return prev;
          return [
            {
              id: `c-${profile.id}`,
              user: profile,
              isTyping: false,
              isPinned: false,
              isArchived: false,
              lastActive: "Just now",
              messages: [
                { id: `m-match-${Date.now()}`, sender: "them", content: `Hello Alexander, we have aligned! High compatibility of ${profile.compatibility}%. Let's connect.`, timestamp: "12:00", status: "delivered" }
              ]
            },
            ...prev
          ];
        });

        logAction(`ALLIANCE MATCH CREATED: ${currentUser.name} & ${profile.name} (Score: ${profile.compatibility}%)`, "success");
        triggerConfetti();
      }, 800);
    }
  };

  // 2. Pass profile
  const passProfile = (id: string) => {
    const profile = discoverDeck.find(p => p.id === id);
    if (!profile) return;
    setDiscoverDeck(prev => prev.filter(p => p.id !== id));
    logAction(`User skipped profile: ${profile.name}`, "info");
  };

  // 3. Toggle favorite
  const toggleFavorite = (id: string) => {
    setDiscoverDeck(prev =>
      prev.map(p => {
        if (p.id === id) {
          const updated = { ...p, isFavorite: !p.isFavorite };
          if (updated.isFavorite) {
            setFavoritesList(fav => [...fav, updated]);
            logAction(`Added ${p.name} to VIP Favorites`, "success");
          } else {
            setFavoritesList(fav => fav.filter(f => f.id !== id));
            logAction(`Removed ${p.name} from VIP Favorites`, "info");
          }
          return updated;
        }
        return p;
      })
    );
  };

  // 4. Send Message with typing responses simulation
  const sendMessage = (threadId: string, content: string, media?: string, voiceNoteDuration?: string) => {
    const timeNow = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const messageId = `msg-${Date.now()}`;
    const newMsg: Message = {
      id: messageId,
      sender: "me",
      content,
      timestamp: timeNow,
      status: "sent",
      media,
      voiceNoteDuration
    };

    setChats(prev =>
      prev.map(t => {
        if (t.id === threadId) {
          return {
            ...t,
            lastActive: "Just now",
            messages: [...t.messages, newMsg]
          };
        }
        return t;
      })
    );
    logAction(`Message sent in thread ${threadId}`, "info");

    // Simulate delivered and read receipts animations
    setTimeout(() => {
      setChats(prev =>
        prev.map(t => {
          if (t.id === threadId) {
            return {
              ...t,
              messages: t.messages.map(m => m.id === messageId ? { ...m, status: "delivered" as const } : m)
            };
          }
          return t;
        })
      );
      
      setTimeout(() => {
        setChats(prev =>
          prev.map(t => {
            if (t.id === threadId) {
              return {
                ...t,
                messages: t.messages.map(m => m.id === messageId ? { ...m, status: "read" as const } : m)
              };
            }
            return t;
          })
        );

        // Simulate Typing response logic from match partner
        setChats(prev => prev.map(t => t.id === threadId ? { ...t, isTyping: true } : t));
        logAction(`User ${threadId} is typing a response...`, "info");

        setTimeout(() => {
          const matchReplies = [
            "That sounds lovely, Alexander. Let's arrange a meetup.",
            "I completely agree. Designing with a soul makes all the difference.",
            "Would you like to hop on a quick video call? I'm free now.",
            "Fascinating. Tell me more about your design inspirations."
          ];
          const responseMsg: Message = {
            id: `msg-${Date.now()}-reply`,
            sender: "them",
            content: matchReplies[Math.floor(Math.random() * matchReplies.length)],
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            status: "read"
          };

          setChats(prev =>
            prev.map(t => {
              if (t.id === threadId) {
                return {
                  ...t,
                  isTyping: false,
                  lastActive: "Just now",
                  messages: [...t.messages, responseMsg]
                };
              }
              return t;
            })
          );
          logAction(`Received message response in thread ${threadId}`, "success");
        }, 3000); // 3 seconds typing indicator
      }, 1500); // read after 1.5s
    }, 800); // delivered after 800ms
  };

  // 5. Add reaction to message
  const addReaction = (threadId: string, messageId: string, emoji: string) => {
    setChats(prev =>
      prev.map(t => {
        if (t.id === threadId) {
          return {
            ...t,
            messages: t.messages.map(m => m.id === messageId ? { ...m, reaction: emoji } : m)
          };
        }
        return t;
      })
    );
    logAction(`Added emoji reaction '${emoji}' to message ${messageId}`, "info");
  };

  // Pin & Archive Chats
  const togglePinChat = (threadId: string) => {
    setChats(prev => prev.map(t => t.id === threadId ? { ...t, isPinned: !t.isPinned } : t));
    logAction(`Toggled pin state for thread ${threadId}`, "info");
  };

  const toggleArchiveChat = (threadId: string) => {
    setChats(prev => prev.map(t => t.id === threadId ? { ...t, isArchived: !t.isArchived } : t));
    logAction(`Toggled archive state for thread ${threadId}`, "info");
  };

  // Notifications mark read
  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Events RSVP
  const toggleRsvp = (eventId: string, status: "going" | "maybe" | "none") => {
    setEvents(prev =>
      prev.map(e => {
        if (e.id === eventId) {
          const delta = status === "going" && e.rsvpStatus !== "going" ? 1 : status !== "going" && e.rsvpStatus === "going" ? -1 : 0;
          return {
            ...e,
            rsvpStatus: status,
            attendees: e.attendees + delta
          };
        }
        return e;
      })
    );
    logAction(`RSVP updated for event ${eventId} to '${status}'`, "success");
  };

  // 6. Security actions (Block, Report, Mute)
  const blockUser = (profileId: string) => {
    setBlockedUsers(prev => [...prev, profileId]);
    setDiscoverDeck(prev => prev.filter(p => p.id !== profileId));
    setChats(prev => prev.filter(c => c.user.id !== profileId));
    setFavoritesList(prev => prev.filter(p => p.id !== profileId));
    setVisitors(prev => prev.filter(p => p.id !== profileId));
    setLikesYou(prev => prev.filter(p => p.id !== profileId));
    logAction(`SECURITY: Blocked user profile ${profileId}`, "warning");
  };

  const muteUser = (profileId: string) => {
    setMutedUsers(prev => [...prev, profileId]);
    logAction(`SECURITY: Muted user notifications for ${profileId}`, "info");
  };

  const reportUser = (profileId: string, reason: string) => {
    const target = discoverDeck.find(p => p.id === profileId) || chats.find(c => c.user.id === profileId)?.user;
    if (!target) return;

    const newReport: UserReport = {
      id: `rep-${Date.now()}`,
      reportedUser: target,
      reason,
      date: new Date().toLocaleDateString(),
      status: "pending",
      reportedBy: currentUser.name
    };

    setReports(prev => [newReport, ...prev]);
    logAction(`REPORT SUBMITTED: ${target.name} flagged for '${reason}'`, "error");

    // Auto-block reported user for convenience
    blockUser(profileId);
  };

  // Admin Panel moderation controls
  const suspendUser = (profileId: string) => {
    // If we suspend the current user (demo)
    if (profileId === "me") {
      setCurrentUser(prev => ({ ...prev, suspended: true }));
      logAction(`ADMIN: SUSPENDED CURRENT ACCOUNT`, "error");
    } else {
      logAction(`ADMIN: Suspended user account ID ${profileId}`, "warning");
    }
  };

  const restoreUser = (profileId: string) => {
    if (profileId === "me") {
      setCurrentUser(prev => ({ ...prev, suspended: false }));
      logAction(`ADMIN: RESTORED CURRENT ACCOUNT`, "success");
    } else {
      logAction(`ADMIN: Restored user account ID ${profileId}`, "success");
    }
  };

  const approveVerification = (profileId: string) => {
    // Check if it's the current user
    if (profileId === "me") {
      setCurrentUser(prev => ({ ...prev, verified: "verified" }));
      logAction(`ADMIN: Approved profile verification for CURRENT USER`, "success");
    } else {
      setDiscoverDeck(prev => prev.map(p => p.id === profileId ? { ...p, verified: true } : p));
      setVerificationQueue(prev => prev.filter(p => p.id !== profileId));
      logAction(`ADMIN: Verified photo profile for ID ${profileId}`, "success");
    }
  };

  const rejectVerification = (profileId: string) => {
    if (profileId === "me") {
      setCurrentUser(prev => ({ ...prev, verified: "none" }));
      logAction(`ADMIN: Rejected profile verification for CURRENT USER`, "warning");
    } else {
      setVerificationQueue(prev => prev.filter(p => p.id !== profileId));
      logAction(`ADMIN: Rejected verification request for ID ${profileId}`, "warning");
    }
  };

  return (
    <DemoContext.Provider
      value={{
        currentUser,
        updateCurrentUser,
        discoverDeck,
        setDiscoverDeck,
        likeProfile,
        passProfile,
        toggleFavorite,
        chats,
        setChats,
        sendMessage,
        addReaction,
        togglePinChat,
        toggleArchiveChat,
        activeChatId,
        setActiveChatId,
        notifications,
        markNotificationsAsRead,
        visitors,
        likesYou,
        favoritesList,
        stories,
        events,
        toggleRsvp,
        reports,
        systemLogs,
        blockedUsers,
        mutedUsers,
        verificationQueue,
        blockUser,
        muteUser,
        reportUser,
        suspendUser,
        restoreUser,
        approveVerification,
        rejectVerification,
        triggerConfetti,
        logAction,
        resetDemo
      }}
    >
      {children}
    </DemoContext.Provider>
  );
};

export const useDemo = () => {
  const context = useContext(DemoContext);
  if (!context) throw new Error("useDemo must be used within a DemoProvider");
  return context;
};
