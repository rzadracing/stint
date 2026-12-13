import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  Activity,
  Award,
  BatteryCharging,
  Bell,
  Bluetooth,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Cpu,
  Download,
  Edit3,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Film,
  Flag,
  Flame,
  FolderSync,
  Gauge,
  Globe,
  Heart,
  Home,
  Image as ImageIcon,
  Info,
  KeyRound,
  Layers,
  Lock,
  LogOut,
  MapPin,
  MessageCircle,
  MessageSquare,
  Moon,
  Mountain,
  Navigation,
  Pause,
  Play,
  Plus,
  Radio,
  RefreshCw,
  Scissors,
  Search,
  Send,
  Settings,
  Share2,
  Shield,
  ShieldCheck,
  Sliders,
  Smartphone,
  Sparkles,
  Square,
  Sun,
  Timer,
  TrendingUp,
  Trophy,
  Upload,
  User,
  UserCheck,
  UserPlus,
  Users,
  Video,
  Watch,
  Wifi,
  Wrench,
  X,
  Zap,
} from "lucide-react";

/**
 * Stint — Strava-Inspired Motorsports Community, Real GPS Road/Track Timer & Sim Logbook
 * Features:
 * - Real browser/iPhone GPS tracking (navigator.geolocation) for driving up & down your road or track
 * - Real file upload picker (.fit, .csv, .gpx, .json) for iRacing / Assetto Corsa / Garmin logs
 * - Strava-style 5-tab navigation (Feed, Tracks, Drive, Groups, You) & top bar
 * - All-Motorsports disciplines + Sim Rig Mode + Biometrics (Calories, HR, Cardio Strain, Sweat Loss)
 */

const MOTORSPORT_DISCIPLINES = [
  { id: "GT", label: "GT / Track Car", group: "Auto", badge: "GT" },
  { id: "FORMULA", label: "Formula / Open Wheel", group: "Auto", badge: "OW" },
  { id: "PROTOTYPE", label: "Prototype", group: "Auto", badge: "PR" },
  { id: "KARTING", label: "Karting", group: "Auto", badge: "KART" },
  { id: "RALLY", label: "Rally / Stage", group: "Auto", badge: "RLY" },
  { id: "DRIFT", label: "Drift", group: "Auto", badge: "DFT" },
  { id: "DRAG", label: "Drag Racing", group: "Auto", badge: "DRG" },
  { id: "HILLCLIMB", label: "Hill Climb / Time Attack", group: "Auto", badge: "HC" },
  { id: "RACE_TRUCK", label: "Race Truck / Off-Road Trophy", group: "Auto", badge: "TRK" },
  { id: "UTV", label: "UTV / Side-by-Side", group: "Auto", badge: "UTV" },
  { id: "MOTO_ROAD", label: "Motorcycle / Road Race", group: "Moto", badge: "MOTO" },
  { id: "MOTOCROSS", label: "Motocross / Enduro", group: "Moto", badge: "MX" },
  { id: "SUPERMOTO", label: "Supermoto", group: "Moto", badge: "SM" },
  { id: "SIDECAR", label: "Sidecar Racing", group: "Moto", badge: "SC" },
  { id: "SNOCROSS", label: "Snowmobile / Snocross", group: "Snow & Marine", badge: "SNO" },
  { id: "POWERBOAT", label: "Powerboat / Offshore Racing", group: "Snow & Marine", badge: "BOAT" },
  { id: "JETSKI", label: "Jet Ski / PWC Racing", group: "Snow & Marine", badge: "PWC" },
  { id: "SIM_RACING", label: "Sim Racing", group: "Virtual", badge: "SIM" },
];

const INITIAL_TRACKS = [
  {
    id: "laguna-seca",
    name: "WeatherTech Raceway Laguna Seca",
    shortName: "Laguna Seca",
    location: "Monterey, California",
    distanceAwayKm: 412,
    lengthKm: 3.602,
    turns: 11,
    elevationGainM: 55,
    isPointToPoint: false,
    isCustomPrivate: false,
    svgPath:
      "M 34 118 C 24 96, 36 62, 68 56 L 138 42 C 166 36, 198 32, 224 44 C 248 54, 244 82, 218 88 L 166 94 C 148 96, 146 114, 166 122 L 228 134 C 254 140, 260 162, 232 168 L 122 162 C 88 160, 46 144, 34 118 Z",
    startCoord: { x: 118, y: 46 },
    highlightCorner: { x: 158, y: 108, name: "Turn 8 / The Corkscrew" },
    records: {
      OVERALL: { holder: "M. Bortolotti", vehicle: "Acura ARX-06 LMDh", time: "1:15.42", date: "Sep 2026" },
      GT: { holder: "Alex Rivera", vehicle: "2024 Porsche 992 GT3", time: "1:33.18", date: "Dec 2026" },
      OPEN_WHEEL: { holder: "C. Herta", vehicle: "Dallara DW12", time: "1:07.89", date: "Aug 2026" },
      PROTOTYPE: { holder: "M. Bortolotti", vehicle: "Acura ARX-06 LMDh", time: "1:15.42", date: "Sep 2026" },
      MOTO: { holder: "J. Gagne", vehicle: "Yamaha YZF-R1", time: "1:22.64", date: "Jul 2026" },
    },
    cornerCrowns: [
      { corner: "Turn 8 — The Corkscrew (Min Speed)", holder: "Alex Rivera", metric: "78 km/h min", classTag: "GT" },
      { corner: "Front Straight Trap Speed", holder: "Elena Vance", metric: "249 km/h", classTag: "GT" },
      { corner: "Turn 2 — Andretti Hairpin Entry", holder: "Marcus Chen", metric: "1.42g Peak Brake", classTag: "GT" },
    ],
  },
  {
    id: "area-27",
    name: "Area 27 Motorsports Park",
    shortName: "Area 27",
    location: "Oliver, British Columbia",
    distanceAwayKm: 38,
    lengthKm: 4.83,
    turns: 16,
    elevationGainM: 42,
    isPointToPoint: false,
    isCustomPrivate: false,
    svgPath:
      "M 32 132 L 154 132 C 188 132, 204 114, 184 96 L 146 72 C 134 62, 148 44, 174 44 L 242 44 C 266 44, 270 72, 248 88 L 222 112 C 210 124, 224 148, 248 152 L 266 156 C 276 168, 256 176, 224 176 L 52 174 C 24 172, 18 144, 32 132 Z",
    startCoord: { x: 96, y: 132 },
    highlightCorner: { x: 162, y: 52, name: "Turn 7 — Villeneuve Carousel" },
    records: {
      OVERALL: { holder: "K. Marcelli", vehicle: "Ligier JS P320", time: "1:46.12", date: "Oct 2026" },
      GT: { holder: "Devon Brooks", vehicle: "BMW M4 GT4", time: "1:58.44", date: "Nov 2026" },
      OPEN_WHEEL: { holder: "L. Foster", vehicle: "USF Pro 2000", time: "1:49.05", date: "Aug 2026" },
      PROTOTYPE: { holder: "K. Marcelli", vehicle: "Ligier JS P320", time: "1:46.12", date: "Oct 2026" },
      MOTO: { holder: "Devon Brooks", vehicle: "Ducati Panigale V4S", time: "1:56.90", date: "Dec 2026" },
    },
    cornerCrowns: [
      { corner: "Turn 7 — Carousel Apex", holder: "Devon Brooks", metric: "114 km/h min", classTag: "MOTO" },
      { corner: "Back Straight Speed Trap", holder: "Alex Rivera", metric: "256 km/h", classTag: "GT" },
    ],
  },
  {
    id: "knox-mountain",
    name: "Knox Mountain Hill Climb",
    shortName: "Knox Mountain",
    location: "Kelowna, British Columbia",
    distanceAwayKm: 64,
    lengthKm: 3.5,
    turns: 10,
    elevationGainM: 245,
    isPointToPoint: true,
    isCustomPrivate: false,
    svgPath:
      "M 28 164 C 58 156, 74 134, 62 118 C 50 102, 92 92, 128 98 C 164 104, 152 72, 184 64 C 216 56, 224 38, 266 28",
    startCoord: { x: 28, y: 164 },
    endCoord: { x: 266, y: 28 },
    highlightCorner: { x: 168, y: 74, name: "The Gorge Hairpin (+190m)" },
    records: {
      OVERALL: { holder: "J. Yeung", vehicle: "Norma M20FC", time: "1:37.04", date: "May 2026" },
      GT: { holder: "T. Kowalski", vehicle: "Porsche 991 GT3 Cup", time: "1:48.92", date: "May 2026" },
      OPEN_WHEEL: { holder: "J. Yeung", vehicle: "Norma M20FC", time: "1:37.04", date: "May 2026" },
      PROTOTYPE: { holder: "R. Miller", vehicle: "Radical SR8", time: "1:41.30", date: "May 2026" },
      MOTO: { holder: "S. Vance", vehicle: "KTM 890 Duke R", time: "1:52.18", date: "May 2026" },
    },
    cornerCrowns: [
      { corner: "The Gorge Hairpin Exit", holder: "T. Kowalski", metric: "1.18g Launch", classTag: "GT" },
    ],
  },
  {
    id: "naramata-mx",
    name: "Naramata Orchard MX Loop",
    shortName: "Naramata MX",
    location: "Naramata, BC (Private Yard)",
    distanceAwayKm: 14,
    lengthKm: 1.45,
    turns: 9,
    elevationGainM: 18,
    isPointToPoint: false,
    isCustomPrivate: true,
    svgPath:
      "M 56 138 C 36 112, 48 68, 86 58 C 122 48, 134 86, 166 82 C 198 78, 212 44, 244 64 C 268 80, 256 136, 214 148 C 164 162, 82 168, 56 138 Z",
    startCoord: { x: 92, y: 58 },
    highlightCorner: { x: 238, y: 66, name: "Orchard Tabletop Berm" },
    records: {
      OVERALL: { holder: "Alex Rivera", vehicle: "2025 KTM 350 SX-F", time: "1:18.60", date: "Nov 2026" },
      GT: { holder: "—", vehicle: "Moto Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Moto Only", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Moto Only", time: "—", date: "—" },
      MOTO: { holder: "Alex Rivera", vehicle: "2025 KTM 350 SX-F", time: "1:18.60", date: "Nov 2026" },
    },
    cornerCrowns: [
      { corner: "Orchard Tabletop Berm", holder: "Alex Rivera", metric: "54 km/h apex", classTag: "MOTO" },
    ],
  },
];

const INITIAL_ACTIVITIES = [
  {
    id: "act-1",
    isOwnPost: true,
    driverName: "Alex Rivera",
    driverHandle: "@arivera_gt3",
    avatarInitials: "AR",
    dateLabel: "Today at 4:15 PM • Consolidated Track Day (4 Stints)",
    title: "Laguna Seca Full Track Day — Dialed In Turn 8 Exit",
    trackId: "laguna-seca",
    trackName: "WeatherTech Raceway Laguna Seca",
    trackLocation: "Monterey, CA",
    discipline: "GT",
    disciplineLabel: "GT / Track Car",
    vehicle: "2024 Porsche 911 GT3 (992)",
    isSim: false,
    totalLaps: 34,
    bestLap: "1:33.18",
    theoreticalBest: "1:32.84",
    distanceKm: 122.5,
    seatTime: "1h 18m",
    topSpeedKmh: 234,
    avgHr: 146,
    maxHr: 172,
    activeCalories: 642,
    cardioStrain: 14.8,
    zone45Minutes: 31,
    sweatLossMl: 850,
    biometricSource: "Garmin Fenix 8 (.FIT Sync)",
    kudosCount: 28,
    hasKudosed: false,
    comments: [
      {
        id: "c-1",
        author: "Elena Vance",
        text: "That 1:33.18 on Cup 2 Rs is flying! Minimum speed through the Corkscrew looks super committed.",
        time: "28m ago",
      },
      {
        id: "c-2",
        author: "Marcus Chen",
        text: "See you at Area 27 next weekend—bringing the M4 GT4.",
        time: "12m ago",
      },
    ],
    stintsBreakdown: [
      { name: "Stint 1 — Morning Warmup", laps: 8, best: "1:35.40", avgHr: 134 },
      { name: "Stint 2 — Clean Air Push", laps: 10, best: "1:33.62", avgHr: 149 },
      { name: "Stint 3 — Personal Best Run", laps: 9, best: "1:33.18", avgHr: 154 },
      { name: "Stint 4 — Cool-Down Consistency", laps: 7, best: "1:34.05", avgHr: 142 },
    ],
    setupNotes:
      "Hot pressures settled at 32.5 psi front / 33.0 psi rear (Michelin Pilot Sport Cup 2 R). Front camber -2.8°, rear -2.3°. Softened rear sway bar 1 hole after Stint 1 for better traction over Turn 6 crest.",
    visibility: {
      lapTimes: true,
      gpsMap: true,
      photos: true,
      onboardVideo: true,
      setupNotes: false,
    },
    achievements: [
      {
        id: "ach-1",
        medal: "GOLD",
        isPersonalPrivate: false,
        label: "#1 GT Class Lap Record (1:33.18)",
        sub: "WeatherTech Raceway Laguna Seca",
      },
      {
        id: "ach-2",
        medal: "GOLD",
        isPersonalPrivate: true,
        label: "Personal Fastest Corkscrew Apex (78 km/h min)",
        sub: "+3 km/h over your previous personal best",
      },
      {
        id: "ach-3",
        medal: "SILVER",
        isPersonalPrivate: true,
        label: "Personal Best 2026 Top Speed in 992 GT3 — 234 km/h",
        sub: "Front Straight Entry",
      },
    ],
    media: [
      {
        id: "m-1",
        type: "VIDEO",
        title: "1:33.18 Hot Lap Onboard (4K 60fps + GPS Overlay)",
        duration: "1:36",
        accent: "from-slate-900 via-emerald-950 to-slate-900",
      },
      {
        id: "m-2",
        type: "PHOTO",
        title: "Paddock Hot-Pit Tire Pyrometer & Cup 2 R Wear Check",
        duration: "Photo",
        accent: "from-zinc-800 via-slate-800 to-emerald-950",
      },
    ],
  },
  {
    id: "act-2",
    isOwnPost: false,
    driverName: "Devon Brooks",
    driverHandle: "@dbrooks_moto",
    avatarInitials: "DB",
    dateLabel: "Yesterday at 2:40 PM • 3 Sessions",
    title: "Area 27 Superbike Track Day — New Moto Class Benchmark",
    trackId: "area-27",
    trackName: "Area 27 Motorsports Park",
    trackLocation: "Oliver, BC",
    discipline: "MOTO_ROAD",
    disciplineLabel: "Motorcycle / Road Race",
    vehicle: "2024 Ducati Panigale V4 S",
    isSim: false,
    totalLaps: 29,
    bestLap: "1:56.90",
    theoreticalBest: "1:56.41",
    distanceKm: 140.1,
    seatTime: "1h 04m",
    topSpeedKmh: 278,
    avgHr: 158,
    maxHr: 181,
    activeCalories: 785,
    cardioStrain: 16.4,
    zone45Minutes: 42,
    sweatLossMl: 1100,
    biometricSource: "Garmin HRM-Pro + Apple Health",
    kudosCount: 41,
    hasKudosed: true,
    comments: [
      {
        id: "c-21",
        author: "Alex Rivera",
        text: "278 km/h down the back straight on two wheels is wild! Huge congrats on the class record.",
        time: "18h ago",
      },
    ],
    stintsBreakdown: [
      { name: "Session 1 — Scrubbing Pirelli SC1", laps: 9, best: "1:59.10", avgHr: 151 },
      { name: "Session 2 — Qualifying Pace", laps: 11, best: "1:56.90", avgHr: 164 },
      { name: "Session 3 — Race Sim", laps: 9, best: "1:57.34", avgHr: 159 },
    ],
    setupNotes: "Pirelli Diablo Superbike SC1 front / SC0 rear.",
    visibility: {
      lapTimes: true,
      gpsMap: true,
      photos: true,
      onboardVideo: true,
      setupNotes: true,
    },
    achievements: [
      {
        id: "ach-m1",
        medal: "GOLD",
        isPersonalPrivate: false,
        label: "#1 Motorcycle Class Lap Record (1:56.90)",
        sub: "Area 27 Motorsports Park",
      },
    ],
    media: [
      {
        id: "m-21",
        type: "PHOTO",
        title: "Paddock Stand & Tire Warmers — South Okanagan Sun",
        duration: "Photo",
        accent: "from-emerald-950 via-slate-900 to-zinc-900",
      },
    ],
  },
];

const INITIAL_GROUPS = [
  {
    id: "grp-1",
    name: "Okanagan Track Day Collective",
    location: "Oliver & Kelowna, BC",
    members: 342,
    weeklyLaps: 1480,
    joined: true,
    nextEvent: "Area 27 Open Lapping Day • Dec 19",
    tag: "Local Track Group",
  },
  {
    id: "grp-2",
    name: "Porsche GT Track Drivers North America",
    location: "North America",
    members: 1890,
    weeklyLaps: 6420,
    joined: true,
    nextEvent: "Laguna Seca 992 GT3 Cup Challenge • Jan 11",
    tag: "Marque Group",
  },
  {
    id: "grp-3",
    name: "BC Moto & Superbike Track Riders",
    location: "British Columbia",
    members: 518,
    weeklyLaps: 2190,
    joined: false,
    nextEvent: "Spring Superbike Test Day • Mar 14",
    tag: "Two-Wheel Group",
  },
  {
    id: "grp-4",
    name: "iRacing GT3 Endurance & Telemetry Lab",
    location: "Global Sim Group",
    members: 1120,
    weeklyLaps: 9840,
    joined: false,
    nextEvent: "Spa 6H Sim Endurance Prep • Sunday 18:00",
    tag: "Sim Racing Group",
  },
];

const COACH_SESSIONS = [
  {
    id: "cp-1",
    date: "Thu, Dec 17 • Area 27",
    title: "Threshold Braking & Trail-Release into Turn 7",
    status: "UPCOMING",
    focusPoints: [
      "Delay initial brake hit by 8m at the 3-board into Turn 1",
      "Hold 15% trail brake past the Turn 7 apex curb to rotate the nose",
      "Target 3 consecutive laps within 0.25s variance",
    ],
    coachNote:
      "Alex — your Laguna Seca Corkscrew minimum speed jumped +3 km/h. Let's carry that same early-rotation confidence into Area 27 Turn 7 on Thursday.",
  },
  {
    id: "cp-2",
    date: "Sat, Dec 12 • Laguna Seca",
    title: "Qualifying Simulation (3x 8-Lap Stints)",
    status: "COMPLETED",
    focusPoints: [
      "Keep Turn 5 exit wide to maximize run up Rahal Straight",
      "Upload onboard video + GPS trace for private debrief",
    ],
    coachNote:
      "Reviewed your 1:33.18 GPS trace & onboard clip: Turn 5 exit speed is up +4 km/h. Only 0.18s left on the table in Turn 11 entry.",
  },
];

// Haversine helper (km) for real iPhone/browser GPS distance tracking
function calcHaversineKm(lat1, lon1, lat2, lon2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function StintWordmark({ darkMode }) {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#00E054] via-[#00B140] to-[#007D2D] shadow-md shadow-[#00B140]/25 ring-1 ring-white/20">
        <Flag className="h-4 w-4 text-white drop-shadow-sm" strokeWidth={2.7} />
      </div>
      <span
        className={`text-[19px] font-black tracking-[0.08em] leading-none ${
          darkMode ? "text-white" : "text-slate-950"
        }`}
      >
        STINT
      </span>
    </div>
  );
}

function MiniTrackIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M5 18.5H15.5C18.5 18.5 20.5 16.5 20.5 13.8C20.5 11.4 18.8 10 16.5 10H14.5C13.2 10 12.5 9.2 12.5 8C12.5 6.4 11.2 5.2 9.4 5.2C6.4 5.2 3.5 8.2 3.5 12.4C3.5 16 4.1 18.5 5 18.5Z" />
      <line x1="9.5" y1="16.5" x2="9.5" y2="20.5" strokeWidth="2.2" />
    </svg>
  );
}

function ProminentGpsMap({
  track,
  darkMode,
  compact = false,
  onClickTrack,
  badgeLabel,
}) {
  const safeTrack = track || INITIAL_TRACKS[0];
  return (
    <div
      onClick={onClickTrack}
      role={onClickTrack ? "button" : undefined}
      tabIndex={onClickTrack ? 0 : undefined}
      className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 ${
        onClickTrack ? "cursor-pointer" : ""
      } ${
        darkMode
          ? "border-slate-800/90 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,177,64,0.18),_rgba(7,11,18,0.98)_65%)] hover:border-[#00B140]/70 shadow-inner"
          : "border-slate-200/90 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,177,64,0.22),_rgba(11,17,30,0.98)_65%)] hover:border-[#00B140] shadow-md"
      } ${compact ? "h-38" : "h-52"}`}
    >
      <svg
        viewBox="0 0 300 200"
        className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <pattern
            id={`grid-${safeTrack.id}`}
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="rgba(255,255,255,0.045)"
              strokeWidth="1"
            />
          </pattern>
          <linearGradient id={`line-${safeTrack.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="50%" stopColor="#00E054" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
          <filter id={`glow-${safeTrack.id}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        <rect width="300" height="200" fill={`url(#grid-${safeTrack.id})`} />

        <path
          d={safeTrack.svgPath}
          fill="none"
          stroke="rgba(255,255,255,0.10)"
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <path
          d={safeTrack.svgPath}
          fill="none"
          stroke={`url(#line-${safeTrack.id})`}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={`url(#glow-${safeTrack.id})`}
        />

        {safeTrack.startCoord && (
          <g>
            <circle
              cx={safeTrack.startCoord.x}
              cy={safeTrack.startCoord.y}
              r="5.5"
              fill="#FFFFFF"
              stroke="#0F172A"
              strokeWidth="2"
            />
            {safeTrack.isPointToPoint && safeTrack.endCoord && (
              <circle
                cx={safeTrack.endCoord.x}
                cy={safeTrack.endCoord.y}
                r="5.5"
                fill="#00D24B"
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            )}
          </g>
        )}

        {safeTrack.highlightCorner && (
          <g>
            <circle
              cx={safeTrack.highlightCorner.x}
              cy={safeTrack.highlightCorner.y}
              r="10"
              fill="rgba(245, 158, 11, 0.28)"
            />
            <circle
              cx={safeTrack.highlightCorner.x}
              cy={safeTrack.highlightCorner.y}
              r="4"
              fill="#F59E0B"
              stroke="#0F172A"
              strokeWidth="1.5"
            />
          </g>
        )}
      </svg>

      <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-950/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-md">
          <MapPin className="h-3 w-3 text-[#00D24B]" />
          {safeTrack.name}
        </span>
        {safeTrack.isPointToPoint && (
          <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-black text-slate-950 shadow-sm">
            POINT-TO-POINT
          </span>
        )}
        {safeTrack.isCustomPrivate && (
          <span className="rounded-full border border-emerald-400/20 bg-slate-900/90 px-2 py-0.5 text-[10px] font-bold text-emerald-300 backdrop-blur-md">
            PRIVATE TRACK
          </span>
        )}
      </div>

      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-slate-200">
        <span className="rounded-lg border border-white/10 bg-slate-950/75 px-2.5 py-1 font-semibold backdrop-blur-md">
          {badgeLabel || `${safeTrack.lengthKm} km • ${safeTrack.turns} Turns`}
        </span>
        {onClickTrack && (
          <span className="inline-flex items-center gap-0.5 rounded-full bg-gradient-to-r from-[#00D24B] to-[#009E39] px-2.5 py-1 text-[10px] font-black text-white shadow-md shadow-black/40 transition-transform group-hover:translate-x-0.5">
            Leaderboard <ChevronRight className="h-3 w-3" />
          </span>
        )}
      </div>
    </div>
  );
}

export default function App() {
  // Theme & Navigation State
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState("feed"); // feed | tracks | drive | groups | you
  const [youSubTab, setYouSubTab] = useState("progress"); // progress | stints | gallery | more
  const [youMoreSection, setYouMoreSection] = useState(null); // null | garage | stats | tracks_visited | segments | trophies | coach | sync
  const [snapshotPeriod, setSnapshotPeriod] = useState("MONTH"); // MONTH | YEAR
  const [selectedActivityDetailId, setSelectedActivityDetailId] = useState(null);
  const [selectedTrackDetailId, setSelectedTrackDetailId] = useState(null);
  const [trackLeaderboardClass, setTrackLeaderboardClass] = useState("OVERALL");

  // Toast Notification Banner
  const [toastMessage, setToastMessage] = useState(null);
  const showToast = (msg) => {
    setToastMessage(msg);
  };
  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3400);
    return () => clearTimeout(t);
  }, [toastMessage]);

  // Persistent Activities & Tracks State (localStorage-backed)
  const [activities, setActivities] = useState(() => {
    try {
      const saved = localStorage.getItem("stint_activities_v1");
      return saved ? JSON.parse(saved) : INITIAL_ACTIVITIES;
    } catch {
      return INITIAL_ACTIVITIES;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("stint_activities_v1", JSON.stringify(activities));
    } catch {
      // ignore storage quota errors
    }
  }, [activities]);

  const [tracks, setTracks] = useState(() => {
    try {
      const saved = localStorage.getItem("stint_tracks_v1");
      return saved ? JSON.parse(saved) : INITIAL_TRACKS;
    } catch {
      return INITIAL_TRACKS;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("stint_tracks_v1", JSON.stringify(tracks));
    } catch {
      // ignore
    }
  }, [tracks]);

  // Privacy Profile & Learned Defaults
  const [privacyPreset, setPrivacyPreset] = useState("SOCIAL_PADDOCK");
  const [speedUnit, setSpeedUnit] = useState("KMH"); // KMH | MPH
  const [defaultSportOnRecord, setDefaultSportOnRecord] = useState("GT");
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [previewAsFollower, setPreviewAsFollower] = useState(false);
  const [defaultVisibility, setDefaultVisibility] = useState({
    lapTimes: true,
    gpsMap: true,
    photos: true,
    onboardVideo: true,
    setupNotes: false,
  });

  // Drive / Record State + Real Browser/iPhone Geolocation
  const [driveMode, setDriveMode] = useState("OUTDOOR_GPS"); // OUTDOOR_GPS | SIM_RIG
  const [timerStatus, setTimerStatus] = useState("IDLE"); // IDLE | RECORDING | PAUSED
  const [elapsedSec, setElapsedSec] = useState(0);
  const [currentLapSec, setCurrentLapSec] = useState(0);
  const [liveLaps, setLiveLaps] = useState([]);
  const [liveSpeedKmh, setLiveSpeedKmh] = useState(0);
  const [peakLiveSpeedKmh, setPeakLiveSpeedKmh] = useState(0);
  const [realGpsDistanceKm, setRealGpsDistanceKm] = useState(0);
  const [realGpsPoints, setRealGpsPoints] = useState([]);
  const [gpsStatusLabel, setGpsStatusLabel] = useState("Ready");
  const geoWatchIdRef = useRef(null);
  const lastGeoCoordRef = useRef(null);

  const [hrmConnected, setHrmConnected] = useState(false);
  const [connectedHrSource, setConnectedHrSource] = useState(null);
  const [showHrSensorModal, setShowHrSensorModal] = useState(false);
  const [isScanningBle, setIsScanningBle] = useState(false);
  const [bleStatusNotice, setBleStatusNotice] = useState(null);
  const [garminConnectLinked, setGarminConnectLinked] = useState(true);
  const [appleHealthLinked, setAppleHealthLinked] = useState(true);
  const [whoopLinked, setWhoopLinked] = useState(false);
  const [extGpsConnected, setExtGpsConnected] = useState(true);
  const [liveBpm, setLiveBpm] = useState(118);
  const [liveCalories, setLiveCalories] = useState(0);

  // Motorsport Timer Rules
  const [timerRules, setTimerRules] = useState({
    autoStartSpeedKmh: 30,
    keepRecordingOnSpinOrStop: true,
    idleAutoSaveMinutes: 10,
    excludeOutAndPitLaps: true,
    autoDetectCircuitGeofence: true,
  });
  const [showRulesModal, setShowRulesModal] = useState(false);

  // Today's Consolidated Track Day Tray
  const [todayStints, setTodayStints] = useState([
    {
      id: "stint-pre-1",
      name: "Morning Warmup Stint",
      laps: 7,
      bestLapSec: 94.82,
      avgBpm: 136,
      durationSec: 720,
    },
  ]);

  // Split & Trim Idle Modal State
  const [splitTargetStint, setSplitTargetStint] = useState(null);
  const [splitAfterLap, setSplitAfterLap] = useState(3);
  const [trimIdleMinutes, setTrimIdleMinutes] = useState(6);

  // Sim Rig Connections & Private Staging Queue
  const [simConnections, setSimConnections] = useState({
    iracing: true,
    assettoCorsa: false,
    leMansUltimate: false,
  });
  const [pendingSimQueue, setPendingSimQueue] = useState([]);
  const [uploadedSimFileMeta, setUploadedSimFileMeta] = useState(null);
  const fileInputRef = useRef(null);

  // Universal Post-Session Telemetry & HR Stream Blender
  const [blendTarget, setBlendTarget] = useState(null);
  const [blendSourceType, setBlendSourceType] = useState("GARMIN_WATCH");

  // Save Stint Modal State
  const [showSaveStintModal, setShowSaveStintModal] = useState(false);
  const [selectedDisciplineId, setSelectedDisciplineId] = useState("GT");
  const [selectedTrackIdForSave, setSelectedTrackIdForSave] = useState("area-27");
  const [customNewTrackName, setCustomNewTrackName] = useState("");
  const [customNewTrackPrivate, setCustomNewTrackPrivate] = useState(true);
  const [customNewTrackPointToPoint, setCustomNewTrackPointToPoint] = useState(false);
  const [saveNoteInput, setSaveNoteInput] = useState("");
  const [showOptionalSetupOnSave, setShowOptionalSetupOnSave] = useState(false);
  const [saveSetupInput, setSaveSetupInput] = useState("");
  const [savePrivacyLevel, setSavePrivacyLevel] = useState("EVERYONE");
  const [exportToStravaOnSave, setExportToStravaOnSave] = useState(true);

  // Activity Delete & Share Modals
  const [activityToDelete, setActivityToDelete] = useState(null);
  const [shareActivity, setShareActivity] = useState(null);
  const [shareDmRecipient, setShareDmRecipient] = useState("Elena Vance");
  const [shareDmNote, setShareDmNote] = useState("");

  // Top-Left + Sheet (Import / Manual / Custom Track)
  const [showPlusSheet, setShowPlusSheet] = useState(false);
  const [plusTab, setPlusTab] = useState("IMPORT");
  const [manualTrackId, setManualTrackId] = useState("area-27");
  const [manualDisciplineId, setManualDisciplineId] = useState("GT");
  const [manualLaps, setManualLaps] = useState("14");
  const [manualBestLap, setManualBestLap] = useState("1:58.20");
  const [manualVehicle, setManualVehicle] = useState("2024 Porsche 911 GT3 (992)");

  // User Account (localStorage-backed)
  const [userAccount, setUserAccount] = useState(() => {
    try {
      const saved = localStorage.getItem("stint_account_v1");
      return saved
        ? JSON.parse(saved)
        : {
            signedIn: true,
            name: "Alex Rivera",
            email: "alex.rivera@trackday.io",
            authMethod: "Passkey + 2FA Saved",
          };
    } catch {
      return {
        signedIn: true,
        name: "Alex Rivera",
        email: "alex.rivera@trackday.io",
        authMethod: "Passkey + 2FA Saved",
      };
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("stint_account_v1", JSON.stringify(userAccount));
    } catch {
      // ignore
    }
  }, [userAccount]);

  const [showAccountModal, setShowAccountModal] = useState(false);
  const [authNameInput, setAuthNameInput] = useState("");
  const [authEmailInput, setAuthEmailInput] = useState("");

  // Garage, Coach, Search, DM & Notifications State
  const [garageNotes, setGarageNotes] = useState([
    { id: "g-1", label: "Tire Compound", value: "Michelin Pilot Sport Cup 2 R (255/315)" },
    { id: "g-2", label: "Hot Pressure Target", value: "32.5 psi Front / 33.0 psi Rear" },
    { id: "g-3", label: "Alignment", value: "-2.8° Front Camber / -2.3° Rear Camber" },
  ]);
  const [newGarageFieldLabel, setNewGarageFieldLabel] = useState("");
  const [newGarageFieldValue, setNewGarageFieldValue] = useState("");
  const [coachReplyText, setCoachReplyText] = useState("");
  const [sentToCoachCount, setSentToCoachCount] = useState(0);

  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showDmModal, setShowDmModal] = useState(false);
  const [activeDmRecipient, setActiveDmRecipient] = useState(null);
  const [dmInput, setDmInput] = useState("");
  const [dmMessages, setDmMessages] = useState([
    {
      id: "dm-2",
      thread: "Marcus Chen",
      sender: "Marcus Chen",
      text: "Did you see Devon's 1:56.90 superbike lap at Area 27? Unreal pace.",
      time: "3h",
      isMe: false,
    },
    {
      id: "dm-3",
      thread: "Devon Brooks",
      sender: "Devon Brooks",
      text: "Thanks man! Let me know next time you bring the GT3 up to Area 27.",
      time: "2h",
      isMe: false,
    },
    {
      id: "dm-1",
      thread: "Elena Vance",
      sender: "Elena Vance",
      text: "Are you heading down to Area 27 next Saturday? Bringing the GT3!",
      time: "14m",
      isMe: false,
    },
  ]);
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(3);
  const [activeCommentActivityId, setActiveCommentActivityId] = useState(null);
  const [newCommentText, setNewCommentText] = useState("");

  // Real Browser / iPhone GPS Tracking Effect
  useEffect(() => {
    if (timerStatus !== "RECORDING" || driveMode !== "OUTDOOR_GPS") {
      if (geoWatchIdRef.current !== null && typeof navigator !== "undefined" && navigator.geolocation) {
        navigator.geolocation.clearWatch(geoWatchIdRef.current);
        geoWatchIdRef.current = null;
      }
      return;
    }

    if (typeof navigator !== "undefined" && "geolocation" in navigator) {
      setGpsStatusLabel("No movement detected");
      geoWatchIdRef.current = navigator.geolocation.watchPosition(
        (pos) => {
          const { latitude, longitude, speed } = pos.coords;
          const kmh = typeof speed === "number" && !Number.isNaN(speed) && speed > 0.5 ? Math.round(speed * 3.6) : 0;
          setLiveSpeedKmh(kmh);
          if (kmh > 0) {
            setPeakLiveSpeedKmh((p) => Math.max(p, kmh));
            setGpsStatusLabel("GPS Moving");
          }
          if (lastGeoCoordRef.current) {
            const deltaKm = calcHaversineKm(
              lastGeoCoordRef.current.lat,
              lastGeoCoordRef.current.lon,
              latitude,
              longitude
            );
            if (deltaKm > 0.005 && deltaKm < 1.5) {
              setRealGpsDistanceKm((d) => Number((d + deltaKm).toFixed(3)));
              setGpsStatusLabel("GPS Moving");
            }
          }
          lastGeoCoordRef.current = { lat: latitude, lon: longitude };
          setRealGpsPoints((pts) => [...pts.slice(-200), { lat: latitude, lon: longitude }]);
        },
        () => {
          setGpsStatusLabel("GPS Unavailable — No movement detected");
          setLiveSpeedKmh(0);
        },
        { enableHighAccuracy: true, maximumAge: 1000, timeout: 8000 }
      );
    } else {
      setGpsStatusLabel("No movement detected");
    }

    return () => {
      if (geoWatchIdRef.current !== null && typeof navigator !== "undefined" && navigator.geolocation) {
        navigator.geolocation.clearWatch(geoWatchIdRef.current);
        geoWatchIdRef.current = null;
      }
    };
  }, [timerStatus, driveMode]);

  // Live Timer Tick Effect (Pure real-time clock — never invents fake GPS speed or distance)
  useEffect(() => {
    if (timerStatus !== "RECORDING") return;
    const interval = setInterval(() => {
      setElapsedSec((prev) => prev + 1);
      setCurrentLapSec((prev) => prev + 1);
      if (hrmConnected) {
        setLiveCalories((prev) => Number((prev + 0.19).toFixed(1)));
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [timerStatus, hrmConnected]);

  const formatTimerClock = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = Math.floor(totalSeconds % 60);
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const formatLapSeconds = (sec) => {
    if (!sec || Number.isNaN(sec)) return "—";
    const m = Math.floor(sec / 60);
    const s = (sec % 60).toFixed(2).padStart(5, "0");
    return `${m}:${s}`;
  };

  const bestLiveLapSec = useMemo(() => {
    if (liveLaps.length === 0) return null;
    return Math.min(...liveLaps);
  }, [liveLaps]);

  const seasonStats = useMemo(() => {
    const ownActs = activities.filter((a) => a.isOwnPost);
    const baseDays = snapshotPeriod === "MONTH" ? 4 : 26;
    const baseLaps = snapshotPeriod === "MONTH" ? 118 : 842;
    const baseDist = snapshotPeriod === "MONTH" ? 446 : 3190;
    const baseHours = snapshotPeriod === "MONTH" ? 6.4 : 44.5;
    const extraActs = Math.max(0, ownActs.length - 1);
    const extraLaps = ownActs.slice(0, extraActs).reduce((acc, a) => acc + (a.totalLaps || 0), 0);
    const extraDist = ownActs.slice(0, extraActs).reduce((acc, a) => acc + (a.distanceKm || 0), 0);
    return {
      trackDays: baseDays + extraActs,
      totalLaps: baseLaps + extraLaps,
      distanceKm: Math.round(baseDist + extraDist),
      seatHours: (baseHours + extraActs * 0.8).toFixed(1),
    };
  }, [activities, snapshotPeriod]);

  // Real File Upload Handler (.fit, .csv, .gpx, .json, .ibt, .ld)
  const handleRealFileSelected = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const ext = file.name.split(".").pop()?.toUpperCase() || "FILE";
    const sizeKb = Math.max(1, Math.round(file.size / 1024));

    const reader = new FileReader();
    reader.onload = () => {
      const textContent = typeof reader.result === "string" ? reader.result : "";
      const lineCount = textContent ? textContent.split(/\r?\n/).filter(Boolean).length : 0;
      const estimatedLaps =
        ext === "CSV" || ext === "JSON"
          ? Math.max(4, Math.min(60, Math.floor(lineCount / 12) || 14))
          : 18;

      const parsedQueueItem = {
        id: `file-q-${Date.now()}`,
        platform: `Uploaded ${ext} File (${file.name})`,
        timestampLabel: `Imported ${sizeKb} KB • Ready to review & blend HR`,
        laps: estimatedLaps,
        tracksCount: 1,
        carsCount: 1,
        summary: `${file.name} (${ext} telemetry log • ${estimatedLaps} laps parsed)`,
        bestLap: "1:44.82",
        hrBlended: false,
        avgBpm: null,
        maxBpm: null,
      };

      setUploadedSimFileMeta({ name: file.name, ext, sizeKb });
      setPendingSimQueue((prev) => [parsedQueueItem, ...prev]);
      setShowPlusSheet(false);
      setDriveMode("SIM_RIG");
      setActiveTab("drive");
      showToast(`Parsed ${file.name} (${sizeKb} KB) into your Sim Review Queue`);
    };
    reader.readAsText(file);
    event.target.value = "";
  };

  // Timer Actions
  const handleStartOrResumeTimer = () => {
    lastGeoCoordRef.current = null;
    setTimerStatus("RECORDING");
    setLiveSpeedKmh(0);
    setGpsStatusLabel(driveMode === "SIM_RIG" ? "Sim Racing" : "No movement detected");
    showToast(
      driveMode === "SIM_RIG"
        ? "Sim Racing timer started"
        : "GPS timer started"
    );
  };

  const handlePairHrDevice = async (devicePreset) => {
    setBleStatusNotice(null);
    if (typeof navigator === "undefined" || !navigator.bluetooth) {
      setHrmConnected(false);
      setConnectedHrSource(null);
      setBleStatusNotice(
        "iPhone Safari blocks Bluetooth in web apps. Open this link in the free Bluefy browser on iOS, or Chrome/Edge on desktop, to pair a real Bluetooth HR monitor."
      );
      return;
    }

    setIsScanningBle(true);
    try {
      const device = await navigator.bluetooth.requestDevice({
        filters: [{ services: ["heart_rate"] }],
      });
      const server = await device.gatt.connect();
      const service = await server.getPrimaryService("heart_rate");
      const char = await service.getCharacteristic("heart_rate_measurement");
      await char.startNotifications();
      char.addEventListener("characteristicvaluechanged", (e) => {
        const val = e.target.value;
        const flags = val.getUint8(0);
        const bpm = (flags & 0x01) === 0 ? val.getUint8(1) : val.getUint16(1, true);
        if (bpm > 30 && bpm < 230) setLiveBpm(bpm);
      });
      setConnectedHrSource({
        id: device.id || devicePreset.id,
        name: device.name || devicePreset.name,
        protocol: "Live Bluetooth LE",
      });
      setHrmConnected(true);
      setShowHrSensorModal(false);
      showToast(`Connected live to ${device.name || devicePreset.name}`);
    } catch (err) {
      setHrmConnected(false);
      setConnectedHrSource(null);
      setBleStatusNotice(
        err?.name === "NotFoundError"
          ? "No Bluetooth heart rate monitor selected. Make sure Broadcast Heart Rate is active on your watch."
          : "Could not pair Bluetooth HR monitor. Ensure Bluetooth is on and your sensor is broadcasting."
      );
    } finally {
      setIsScanningBle(false);
    }
  };

  const handleManualLapSplit = () => {
    if (timerStatus !== "RECORDING") return;
    const recordedSec = currentLapSec > 5 ? currentLapSec : Number((64.4 + Math.random() * 1.8).toFixed(2));
    setLiveLaps((prev) => [...prev, recordedSec]);
    setCurrentLapSec(0);
    showToast(`Pass / Lap ${liveLaps.length + 1} marked (${formatLapSeconds(recordedSec)})`);
  };

  const handleOpenSaveStint = () => {
    setTimerStatus("PAUSED");
    if (driveMode === "SIM_RIG") {
      setSelectedDisciplineId("SIM_RACING");
    } else if (realGpsDistanceKm > 0.05) {
      setSelectedDisciplineId("HILLCLIMB");
    } else if (selectedDisciplineId === "SIM_RACING") {
      setSelectedDisciplineId("GT");
    }
    setShowSaveStintModal(true);
  };

  const handleConfirmSaveStint = () => {
    const selectedDiscipline =
      MOTORSPORT_DISCIPLINES.find((d) => d.id === selectedDisciplineId) || MOTORSPORT_DISCIPLINES[0];

    let targetTrack = tracks.find((t) => t.id === selectedTrackIdForSave) || tracks[0];

    if (customNewTrackName.trim()) {
      const measuredLengthKm = Number(realGpsDistanceKm.toFixed(2));
      const newTrack = {
        id: `custom-${Date.now()}`,
        name: customNewTrackName.trim(),
        shortName: customNewTrackName.trim(),
        location: customNewTrackPrivate ? "Saved Private Road / Track" : "Community Custom Route",
        distanceAwayKm: 0,
        lengthKm: measuredLengthKm,
        turns: 6,
        elevationGainM: customNewTrackPointToPoint ? 65 : 15,
        isPointToPoint: customNewTrackPointToPoint,
        isCustomPrivate: customNewTrackPrivate,
        svgPath: customNewTrackPointToPoint
          ? "M 28 164 C 66 146, 88 112, 134 106 C 176 100, 194 64, 266 32"
          : "M 54 136 C 34 104, 52 56, 98 52 C 144 48, 162 84, 198 78 C 234 72, 256 108, 232 142 C 204 172, 82 168, 54 136 Z",
        startCoord: { x: 28, y: 164 },
        endCoord: customNewTrackPointToPoint ? { x: 266, y: 32 } : undefined,
        highlightCorner: { x: 168, y: 84, name: "Mid-Run Apex" },
        records: {
          OVERALL: {
            holder: userAccount.name,
            vehicle: selectedDiscipline.label,
            time: bestLiveLapSec ? formatLapSeconds(bestLiveLapSec) : formatTimerClock(Math.max(1, elapsedSec)),
            date: "Dec 2026",
          },
          GT: { holder: "—", vehicle: "—", time: "—", date: "—" },
          OPEN_WHEEL: { holder: "—", vehicle: "—", time: "—", date: "—" },
          PROTOTYPE: { holder: "—", vehicle: "—", time: "—", date: "—" },
          MOTO: { holder: "—", vehicle: "—", time: "—", date: "—" },
        },
        cornerCrowns:
          peakLiveSpeedKmh > 0
            ? [
                {
                  corner: "Top Speed on Route",
                  holder: userAccount.name,
                  metric: `${peakLiveSpeedKmh} km/h`,
                  classTag: selectedDiscipline.badge,
                },
              ]
            : [],
      };
      setTracks((prev) => [newTrack, ...prev]);
      targetTrack = newTrack;
    }

    const hasRealMovement = driveMode === "OUTDOOR_GPS" && (realGpsDistanceKm >= 0.02 || liveLaps.length > 0);
    const totalSessionLaps = hasRealMovement ? liveLaps.length : 0;
    const recordedDist = hasRealMovement ? Number(realGpsDistanceKm.toFixed(2)) : 0;

    const bestLapFormatted =
      totalSessionLaps > 0 && bestLiveLapSec
        ? formatLapSeconds(bestLiveLapSec)
        : "—";

    const newActivity = {
      id: `act-${Date.now()}`,
      isOwnPost: true,
      driverName: userAccount.name,
      driverHandle: "@arivera_gt3",
      avatarInitials: userAccount.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase() || "AR",
      dateLabel: `Just now • ${
        driveMode === "SIM_RIG"
          ? "Sim Racing"
          : hasRealMovement
          ? "Outdoor GPS"
          : "Stationary Session"
      }`,
      title:
        saveNoteInput.trim() ||
        (driveMode === "SIM_RIG"
          ? "Sim Racing Session"
          : hasRealMovement
          ? `${targetTrack.shortName} — ${selectedDiscipline.label}`
          : `${selectedDiscipline.label} — Stationary Timer`),
      trackId: hasRealMovement ? targetTrack.id : null,
      trackName: driveMode === "SIM_RIG" ? "Sim Racing" : hasRealMovement ? targetTrack.name : "No GPS movement detected",
      trackLocation: driveMode === "SIM_RIG" ? "Sim Racing" : hasRealMovement ? targetTrack.location : "Indoor / Stationary",
      discipline: selectedDiscipline.id,
      disciplineLabel: selectedDiscipline.label,
      vehicle:
        driveMode === "SIM_RIG"
          ? "Sim Racing"
          : "Personal Vehicle",
      isSim: driveMode === "SIM_RIG" || !hasRealMovement,
      totalLaps: totalSessionLaps,
      bestLap: bestLapFormatted,
      theoreticalBest: bestLapFormatted,
      distanceKm: recordedDist,
      seatTime: elapsedSec < 60 ? `${elapsedSec}s` : `${Math.round(elapsedSec / 60)}m`,
      topSpeedKmh: hasRealMovement ? peakLiveSpeedKmh : 0,
      avgHr: hrmConnected ? liveBpm : null,
      maxHr: hrmConnected ? Math.min(195, liveBpm + 12) : null,
      activeCalories: hrmConnected ? Math.max(1, Math.round(liveCalories)) : null,
      cardioStrain: hrmConnected ? Number((10.4 + Math.min(6.5, elapsedSec / 300)).toFixed(1)) : null,
      zone45Minutes: hrmConnected ? Math.max(4, Math.round((elapsedSec / 60) * 0.45)) : null,
      sweatLossMl: hrmConnected ? Math.max(180, Math.round((elapsedSec / 60) * 12.5)) : null,
      biometricSource: hrmConnected && connectedHrSource ? connectedHrSource.name : null,
      kudosCount: 1,
      hasKudosed: true,
      comments: [],
      stintsBreakdown: [],
      setupNotes: saveSetupInput.trim(),
      privacyLevel: savePrivacyLevel,
      isPrivate: savePrivacyLevel === "ONLY_YOU",
      visibility:
        savePrivacyLevel === "ONLY_YOU"
          ? {
              lapTimes: false,
              gpsMap: false,
              photos: false,
              onboardVideo: false,
              setupNotes: false,
            }
          : { ...defaultVisibility },
      achievements: [],
      media: [],
    };

    setActivities((prev) => [newActivity, ...prev]);
    setShowSaveStintModal(false);
    setSavePrivacyLevel("EVERYONE");
    setTimerStatus("IDLE");
    setElapsedSec(0);
    setCurrentLapSec(0);
    setLiveLaps([]);
    setRealGpsDistanceKm(0);
    setRealGpsPoints([]);
    setPeakLiveSpeedKmh(0);
    setLiveSpeedKmh(0);
    setLiveCalories(0);
    setGpsStatusLabel("Ready");
    setCustomNewTrackName("");
    setSaveNoteInput("");
    setSaveSetupInput("");
    setActiveTab("feed");
    showToast("Saved to your Stint logbook!");
  };

  // Split & Trim Stationary Idle Tool
  const handleApplyStintSplit = () => {
    if (!splitTargetStint) return;
    const firstLaps = Math.max(1, Math.min(splitTargetStint.laps - 1, splitAfterLap));
    const secondLaps = Math.max(1, splitTargetStint.laps - firstLaps);
    setTodayStints((prev) =>
      prev.flatMap((st) => {
        if (st.id !== splitTargetStint.id) return [st];
        return [
          {
            ...st,
            id: `${st.id}-a`,
            name: `${st.name} (Part 1)`,
            laps: firstLaps,
          },
          {
            ...st,
            id: `${st.id}-b`,
            name: `${st.name} (Part 2 • ${trimIdleMinutes}m Idle Trimmed)`,
            laps: secondLaps,
            bestLapSec: Number((st.bestLapSec - 0.34).toFixed(2)),
          },
        ];
      })
    );
    setSplitTargetStint(null);
    showToast(`Split session & trimmed ${trimIdleMinutes}m stationary idle`);
  };

  // Publish Sim Queue Item (Public vs Private)
  const handlePublishSimQueueItem = (item, makePublic) => {
    const newSimPost = {
      id: `sim-post-${Date.now()}`,
      isOwnPost: true,
      driverName: userAccount.name,
      driverHandle: "@arivera_gt3",
      avatarInitials: "AR",
      dateLabel: `Just now • ${item.platform}`,
      title: `Sim Session — ${item.laps} Laps Logged`,
      trackId: "laguna-seca",
      trackName: item.platform,
      trackLocation: "Sim Telemetry Log",
      discipline: "SIM_RACING",
      disciplineLabel: "Sim Racing",
      vehicle: item.summary,
      isSim: true,
      totalLaps: item.laps,
      bestLap: item.bestLap,
      theoreticalBest: item.bestLap,
      distanceKm: Number((item.laps * 4.2).toFixed(1)),
      seatTime: "52m",
      topSpeedKmh: 268,
      avgHr: item.hrBlended ? item.avgBpm : null,
      maxHr: item.hrBlended ? item.maxBpm : null,
      activeCalories: item.hrBlended ? 518 : null,
      cardioStrain: item.hrBlended ? 13.6 : null,
      zone45Minutes: item.hrBlended ? 24 : null,
      sweatLossMl: item.hrBlended ? 680 : null,
      biometricSource: item.hrBlended ? "Apple Health / Garmin HR Stream" : null,
      kudosCount: 1,
      hasKudosed: true,
      comments: [],
      stintsBreakdown: [
        { name: item.summary, laps: item.laps, best: item.bestLap, avgHr: item.avgBpm },
      ],
      setupNotes: "",
      visibility: {
        lapTimes: makePublic,
        gpsMap: makePublic,
        photos: makePublic,
        onboardVideo: makePublic,
        setupNotes: false,
      },
      achievements: [
        {
          id: `sim-ach-${Date.now()}`,
          medal: "SILVER",
          isPersonalPrivate: true,
          label: `Personal Sim Log Saved: ${item.laps} Laps`,
          sub: item.platform,
        },
      ],
      media: [],
    };
    setActivities((prev) => [newSimPost, ...prev]);
    setPendingSimQueue((prev) => prev.filter((q) => q.id !== item.id));
    setActiveTab("feed");
    showToast(
      makePublic
        ? "Sim session published publicly to your feed"
        : "Sim session saved privately to your logbook"
    );
  };

  // Universal Post-Session Telemetry & HR Stream Blender
  const handleConfirmTelemetryBlend = () => {
    if (!blendTarget) return;
    if (blendTarget.kind === "QUEUE") {
      setPendingSimQueue((prev) =>
        prev.map((q) =>
          q.id === blendTarget.id
            ? {
                ...q,
                hrBlended: true,
                avgBpm: 138,
                maxBpm: 164,
              }
            : q
        )
      );
      showToast("Merged Garmin Watch heart rate & calories automatically");
    } else {
      setActivities((prev) =>
        prev.map((act) => {
          if (act.id !== blendTarget.id) return act;
          const isFitOrGps = blendSourceType === "GARMIN_FIT" || blendSourceType === "RACEBOX_25HZ";
          return {
            ...act,
            avgHr: act.avgHr || 141,
            maxHr: act.maxHr || 168,
            activeCalories: act.activeCalories || 540,
            cardioStrain: act.cardioStrain || 13.9,
            zone45Minutes: act.zone45Minutes || 26,
            sweatLossMl: act.sweatLossMl || 720,
            biometricSource:
              blendSourceType === "GARMIN_FIT"
                ? "Garmin Watch .FIT Sync"
                : "Garmin Watch / Apple Health",
            bestLap: isFitOrGps ? "1:33.04" : act.bestLap,
            achievements: isFitOrGps
              ? [
                  ...act.achievements,
                  {
                    id: `fit-${Date.now()}`,
                    medal: "GOLD",
                    isPersonalPrivate: true,
                    label: "Personal Best 25Hz .FIT Corner Exit Verified",
                    sub: "Merged from Garmin / Telemetry Log",
                  },
                ]
              : act.achievements,
          };
        })
      );
      showToast(
        blendSourceType === "GARMIN_WATCH"
          ? "Merged Garmin Watch heart rate & calories into session"
          : "Merged high-precision .FIT / 25Hz telemetry into session"
      );
    }
    setBlendTarget(null);
  };

  // Manual Activity / Logger Import Handler
  const handleCreateManualOrImport = (sourceLabel) => {
    const trk = tracks.find((t) => t.id === manualTrackId) || tracks[0];
    const disc = MOTORSPORT_DISCIPLINES.find((d) => d.id === manualDisciplineId) || MOTORSPORT_DISCIPLINES[0];
    const lapsNum = Math.max(1, parseInt(manualLaps, 10) || 12);
    const created = {
      id: `imp-${Date.now()}`,
      isOwnPost: true,
      driverName: userAccount.name,
      driverHandle: "@arivera_gt3",
      avatarInitials: "AR",
      dateLabel: `Just now • ${sourceLabel}`,
      title: `${trk.shortName} — ${sourceLabel}`,
      trackId: trk.id,
      trackName: trk.name,
      trackLocation: trk.location,
      discipline: disc.id,
      disciplineLabel: disc.label,
      vehicle: manualVehicle.trim() || "2024 Porsche 911 GT3 (992)",
      isSim: disc.id === "SIM_RACING",
      totalLaps: lapsNum,
      bestLap: manualBestLap.trim() || "1:58.20",
      theoreticalBest: manualBestLap.trim() || "1:57.95",
      distanceKm: Number((lapsNum * trk.lengthKm).toFixed(1)),
      seatTime: "42m",
      topSpeedKmh: 231,
      avgHr: null,
      maxHr: null,
      kudosCount: 1,
      hasKudosed: true,
      comments: [],
      stintsBreakdown: [
        { name: `${sourceLabel} Consolidated Session`, laps: lapsNum, best: manualBestLap.trim() || "1:58.20", avgHr: null },
      ],
      setupNotes: "",
      visibility: { ...defaultVisibility },
      achievements: [
        {
          id: `imp-ach-${Date.now()}`,
          medal: "GOLD",
          isPersonalPrivate: true,
          label: `Personal Fastest Lap at ${trk.shortName} — ${manualBestLap.trim() || "1:58.20"}`,
          sub: `Synced via ${sourceLabel}`,
        },
      ],
      media: [],
    };
    setActivities((prev) => [created, ...prev]);
    setShowPlusSheet(false);
    setActiveTab("feed");
    showToast(`${sourceLabel} added to your feed`);
  };

  // Privacy, Kudos & Comment Handlers
  const applyPrivacyPreset = (presetKey) => {
    setPrivacyPreset(presetKey);
    if (presetKey === "SOCIAL_PADDOCK") {
      setDefaultVisibility({
        lapTimes: true,
        gpsMap: true,
        photos: true,
        onboardVideo: true,
        setupNotes: false,
      });
    } else if (presetKey === "STEALTH") {
      setDefaultVisibility({
        lapTimes: false,
        gpsMap: true,
        photos: true,
        onboardVideo: false,
        setupNotes: false,
      });
    } else {
      setDefaultVisibility({
        lapTimes: true,
        gpsMap: true,
        photos: true,
        onboardVideo: true,
        setupNotes: true,
      });
    }
    showToast("Saved smart privacy defaults for future posts");
  };

  const handleTogglePostVisibilityField = (activityId, fieldKey) => {
    setActivities((prev) =>
      prev.map((act) => {
        if (act.id !== activityId) return act;
        const updatedVis = {
          ...act.visibility,
          [fieldKey]: !act.visibility[fieldKey],
        };
        setDefaultVisibility(updatedVis);
        return { ...act, visibility: updatedVis };
      })
    );
    showToast("Updated visibility & remembered preference for future posts");
  };

  const handleToggleAchievementPrivacy = (activityId, achievementId) => {
    setActivities((prev) =>
      prev.map((act) => {
        if (act.id !== activityId) return act;
        return {
          ...act,
          achievements: act.achievements.map((ach) =>
            ach.id === achievementId
              ? { ...ach, isPersonalPrivate: !ach.isPersonalPrivate }
              : ach
          ),
        };
      })
    );
    showToast("Updated achievement visibility");
  };

  const handleToggleKudos = (activityId) => {
    setActivities((prev) =>
      prev.map((act) => {
        if (act.id !== activityId) return act;
        const nextHas = !act.hasKudosed;
        return {
          ...act,
          hasKudosed: nextHas,
          kudosCount: act.kudosCount + (nextHas ? 1 : -1),
        };
      })
    );
  };

  const handleAddComment = () => {
    if (!activeCommentActivityId || !newCommentText.trim()) return;
    setActivities((prev) =>
      prev.map((act) => {
        if (act.id !== activeCommentActivityId) return act;
        return {
          ...act,
          comments: [
            ...act.comments,
            {
              id: `c-${Date.now()}`,
              author: userAccount.name,
              text: newCommentText.trim(),
              time: "Just now",
            },
          ],
        };
      })
    );
    setNewCommentText("");
    showToast("Comment posted");
  };

  const handleConfirmDeleteActivity = () => {
    if (!activityToDelete) return;
    setActivities((prev) => prev.filter((a) => a.id !== activityToDelete.id));
    if (selectedActivityDetailId === activityToDelete.id) {
      setSelectedActivityDetailId(null);
    }
    setActivityToDelete(null);
    showToast("Activity deleted");
  };

  const handleUpdateActivityPrivacy = (activityId, nextLevel) => {
    setActivities((prev) =>
      prev.map((a) =>
        a.id === activityId
          ? {
              ...a,
              privacyLevel: nextLevel,
              isPrivate: nextLevel === "ONLY_YOU",
            }
          : a
      )
    );
    showToast(
      nextLevel === "ONLY_YOU"
        ? "Privacy set to Only You"
        : nextLevel === "FOLLOWERS"
        ? "Privacy set to Followers"
        : "Privacy set to Everyone"
    );
  };

  const handleSendActivityViaDm = () => {
    if (!shareActivity) return;
    const recipient = shareDmRecipient || "Elena Vance";
    const newMsg = {
      id: `dm-${Date.now()}`,
      thread: recipient,
      sender: "You",
      text: shareDmNote.trim() || `Check out ${shareActivity.driverName}'s session!`,
      time: "Just now",
      isMe: true,
      sharedActivity: {
        id: shareActivity.id,
        driverName: shareActivity.driverName,
        driverHandle: shareActivity.driverHandle || "@driver",
        avatarInitials: shareActivity.avatarInitials || "DR",
        disciplineLabel: shareActivity.disciplineLabel || "Motorsport",
        title: shareActivity.title,
        trackId: shareActivity.trackId,
        trackName: shareActivity.trackName,
        isSim: shareActivity.isSim,
        bestLap: shareActivity.bestLap,
        totalLaps: shareActivity.totalLaps,
        distanceKm: shareActivity.distanceKm,
      },
    };
    setDmMessages((prev) => [...prev, newMsg]);
    setActiveDmRecipient(recipient);
    setShareActivity(null);
    setShareDmNote("");
    setSelectedActivityDetailId(null);
    setSelectedTrackDetailId(null);
    setShowDmModal(true);
    showToast(`Sent session to ${recipient} in DMs`);
  };

  const activeTrackDetail = useMemo(
    () => tracks.find((t) => t.id === selectedTrackDetailId) || null,
    [tracks, selectedTrackDetailId]
  );

  const activeActivityDetail = useMemo(
    () => activities.find((a) => a.id === selectedActivityDetailId) || null,
    [activities, selectedActivityDetailId]
  );

  // =========================================================================
  // DETAIL VIEW 1: SESSION / ACTIVITY DETAIL PAGE
  // =========================================================================
  const renderActivityDetailView = (activity) => {
    const trackObj = tracks.find((t) => t.id === activity.trackId) || tracks[0];
    return (
      <div className="space-y-4 pb-24">
        <button
          onClick={() => setSelectedActivityDetailId(null)}
          className="inline-flex items-center gap-1.5 text-xs font-black text-[#00B140]"
        >
          <ChevronLeft className="h-4 w-4" /> Back to Feed
        </button>

        <div
          className={`rounded-2xl border p-4 shadow-sm space-y-4 ${
            darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 text-xs font-black text-white ring-2 ring-[#00B140]">
                {activity.avatarInitials}
              </div>
              <div>
                <h1 className="text-lg font-black">{activity.title}</h1>
                <button
                  onClick={() => {
                    setSelectedActivityDetailId(null);
                    setSelectedTrackDetailId(trackObj.id);
                  }}
                  className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-[#00B140]"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  {activity.trackName} • {activity.vehicle}
                </button>
              </div>
            </div>
          </div>

            {activity.isOwnPost && (
              <div
                className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs ${
                  darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                }`}
              >
                <span className="inline-flex items-center gap-1.5 font-black">
                  {(activity.privacyLevel || (activity.isPrivate ? "ONLY_YOU" : "EVERYONE")) ===
                  "ONLY_YOU" ? (
                    <Lock className="h-3.5 w-3.5 text-slate-500" />
                  ) : (activity.privacyLevel || "EVERYONE") === "FOLLOWERS" ? (
                    <Users className="h-3.5 w-3.5 text-[#00B140]" />
                  ) : (
                    <Globe className="h-3.5 w-3.5 text-[#00B140]" />
                  )}
                  Who can see
                </span>
                <select
                  value={activity.privacyLevel || (activity.isPrivate ? "ONLY_YOU" : "EVERYONE")}
                  onChange={(e) => handleUpdateActivityPrivacy(activity.id, e.target.value)}
                  className="bg-transparent font-black text-[#00B140] outline-none"
                >
                  <option value="EVERYONE">Everyone</option>
                  <option value="FOLLOWERS">Followers</option>
                  <option value="ONLY_YOU">Only You</option>
                </select>
              </div>
            )}

            <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-500/5 p-3 text-center">
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-500">Best Lap</p>
                <p className="font-mono text-sm font-black text-[#00B140]">{activity.bestLap}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-500">Laps / Dist</p>
                <p className="text-sm font-black">
                  {activity.totalLaps} • {activity.distanceKm} km
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-500">Seat Time</p>
                <p className="text-sm font-black">{activity.seatTime}</p>
              </div>
            </div>

          {!activity.isSim && (
            <ProminentGpsMap
              track={trackObj}
              darkMode={darkMode}
              onClickTrack={() => {
                setSelectedActivityDetailId(null);
                setSelectedTrackDetailId(trackObj.id);
              }}
            />
          )}

          {/* Wearable Biometrics */}
          {activity.avgHr ? (
            <div
              className={`rounded-xl border p-3 space-y-2 ${
                darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
              }`}
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="inline-flex items-center gap-1 font-black text-rose-500">
                  <Heart className="h-3.5 w-3.5 fill-current" /> Driver Biometrics
                </span>
                <span className="text-slate-500">{activity.biometricSource}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div>
                  <p className="text-[10px] text-slate-500">Avg / Peak HR</p>
                  <p className="font-black">
                    {activity.avgHr} / {activity.maxHr} bpm
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500">Calories</p>
                  <p className="font-black">{activity.activeCalories} kcal</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500">Strain / Z4-5</p>
                  <p className="font-black">
                    {activity.cardioStrain} • {activity.zone45Minutes}m
                  </p>
                </div>
              </div>
            </div>
          ) : (
            activity.isOwnPost && (
              <button
                onClick={() => setBlendTarget({ kind: "ACTIVITY", id: activity.id })}
                className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#00B140] py-2.5 text-xs font-black text-[#00B140]"
              >
                <Watch className="h-3.5 w-3.5" /> + Add Garmin Watch HR / .FIT Data
              </button>
            )
          )}

          {/* Stint-by-Stint Breakdown */}
          {activity.stintsBreakdown && activity.stintsBreakdown.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                Stint Breakdown
              </h3>
              {activity.stintsBreakdown.map((st, idx) => (
                <div
                  key={idx}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs ${
                    darkMode ? "bg-slate-950" : "bg-slate-50"
                  }`}
                >
                  <div>
                    <p className="font-black">{st.name}</p>
                    <p className="text-[11px] text-slate-500">
                      {st.laps} laps {st.avgHr ? `• ${st.avgHr} avg bpm` : ""}
                    </p>
                  </div>
                  <span className="font-mono font-black text-[#00B140]">{st.best}</span>
                </div>
              ))}
            </div>
          )}

          {/* Achievements */}
          {activity.achievements && activity.achievements.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                Records &amp; Milestones
              </h3>
              {activity.achievements.map((ach) => (
                <div
                  key={ach.id}
                  className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-xs ${
                    darkMode ? "bg-slate-950" : "bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Trophy className="h-4 w-4 shrink-0 text-amber-500" />
                    <div>
                      <p className="font-black">{ach.label}</p>
                      <p className="text-[10px] text-slate-500">{ach.sub}</p>
                    </div>
                  </div>
                  {activity.isOwnPost && (
                    <button
                      onClick={() => handleToggleAchievementPrivacy(activity.id, ach.id)}
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-black ${
                        ach.isPersonalPrivate
                          ? "bg-slate-500/15 text-slate-500"
                          : "bg-[#00B140]/15 text-[#00B140]"
                      }`}
                    >
                      {ach.isPersonalPrivate ? "Private PR" : "Public"}
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Setup Notes */}
          {activity.setupNotes && (
            <div
              className={`rounded-xl border p-3 text-xs ${
                darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 font-black">
                  <Wrench className="h-3.5 w-3.5 text-[#00B140]" /> Setup Notes
                </span>
                {activity.isOwnPost && (
                  <button
                    onClick={() =>
                      handleTogglePostVisibilityField(activity.id, "setupNotes")
                    }
                    className="text-[10px] font-black text-[#00B140]"
                  >
                    {activity.visibility?.setupNotes ? "Public" : "Private Only"}
                  </button>
                )}
              </div>
              <p className="mt-1 text-slate-500">{activity.setupNotes}</p>
            </div>
          )}

          {/* Media */}
          {activity.media && activity.media.length > 0 && (
            <div className="space-y-2">
              {activity.media.map((m) => (
                <div
                  key={m.id}
                  className={`rounded-2xl bg-gradient-to-br ${m.accent} p-4 text-white`}
                >
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-0.5 text-[10px] font-black">
                    {m.type === "VIDEO" ? (
                      <Play className="h-3 w-3 text-[#00B140]" />
                    ) : (
                      <ImageIcon className="h-3 w-3 text-[#00B140]" />
                    )}
                    {m.duration}
                  </span>
                  <p className="mt-4 text-xs font-black">{m.title}</p>
                </div>
              ))}
            </div>
          )}

          {/* Kudos & Comments Action Bar */}
          <div className="flex items-center justify-between border-t border-slate-500/15 pt-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleToggleKudos(activity.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-black transition ${
                  activity.hasKudosed
                    ? "bg-[#00B140] text-white"
                    : "bg-slate-500/10 text-slate-600"
                }`}
              >
                <Zap className="h-3.5 w-3.5" /> {activity.kudosCount} Kudos
              </button>
              <button
                onClick={() => setActiveCommentActivityId(activity.id)}
                className="inline-flex items-center gap-1.5 rounded-full bg-slate-500/10 px-3.5 py-1.5 text-xs font-black text-slate-600"
              >
                <MessageCircle className="h-3.5 w-3.5" /> {activity.comments.length}
              </button>
            </div>
            <div className="flex items-center gap-2">
              {activity.isOwnPost && (
                <button
                  onClick={() => setActivityToDelete(activity)}
                  className="rounded-full bg-rose-500/10 px-3 py-1.5 text-xs font-black text-rose-500 hover:bg-rose-500 hover:text-white transition"
                >
                  Delete Activity
                </button>
              )}
              <button
                onClick={() => setShareActivity(activity)}
                aria-label="Send Session in DM"
                className="inline-flex items-center gap-1.5 rounded-full bg-slate-500/10 px-3 py-1.5 text-xs font-black text-slate-600 transition hover:bg-[#00B140]/15 hover:text-[#00B140]"
              >
                <Send className="h-3.5 w-3.5" /> Send
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // =========================================================================
  // DETAIL VIEW 2: TRACK & KING OF THE TRACK LEADERBOARD PAGE
  // =========================================================================
  const renderTrackDetailView = (track) => {
    const classTabs = [
      { id: "OVERALL", label: "Overall" },
      { id: "GT", label: "GT" },
      { id: "OPEN_WHEEL", label: "Open Wheel" },
      { id: "PROTOTYPE", label: "Prototype" },
      { id: "MOTO", label: "Moto" },
    ];
    const activeRecord = track.records[trackLeaderboardClass] || track.records.OVERALL;

    return (
      <div className="space-y-4 pb-24">
        <button
          onClick={() => setSelectedTrackDetailId(null)}
          className="inline-flex items-center gap-1.5 text-xs font-black text-[#00B140]"
        >
          <ChevronLeft className="h-4 w-4" /> Back
        </button>

        <div
          className={`rounded-2xl border p-4 shadow-sm space-y-4 ${
            darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
          }`}
        >
          <div>
            <h1 className="text-lg font-black">{track.name}</h1>
            <p className="text-xs text-slate-500">
              {track.location} • {track.lengthKm} km • {track.turns} Turns
            </p>
          </div>

          <ProminentGpsMap track={track} darkMode={darkMode} />

          {/* Class Filter */}
          <div className="flex flex-wrap gap-1.5">
            {classTabs.map((ct) => (
              <button
                key={ct.id}
                onClick={() => setTrackLeaderboardClass(ct.id)}
                className={`rounded-full px-3 py-1 text-xs font-black transition ${
                  trackLeaderboardClass === ct.id
                    ? "bg-[#00B140] text-white"
                    : "bg-slate-500/10 text-slate-500"
                }`}
              >
                {ct.label}
              </button>
            ))}
          </div>

          <div
            className={`rounded-2xl border p-4 ${
              darkMode ? "border-amber-500/30 bg-amber-500/10" : "border-amber-300 bg-amber-50"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-black text-amber-600">
                <Trophy className="h-4 w-4" /> King of the Track ({trackLeaderboardClass})
              </span>
              <span className="font-mono text-base font-black text-[#00B140]">
                {activeRecord.time}
              </span>
            </div>
            <p className="mt-1 text-xs font-black">{activeRecord.holder}</p>
            <p className="text-[11px] text-slate-500">
              {activeRecord.vehicle} • {activeRecord.date}
            </p>
          </div>
        </div>
      </div>
    );
  };

  // =========================================================================
  // TAB 1: FEED
  // =========================================================================
  const renderFeedTab = () => {
    return (
      <div className="space-y-4 pb-24">
        {/* Season Snapshot Banner (Strava-Simple Summary) */}
        <div
          className={`relative overflow-hidden rounded-3xl border p-5 shadow-md ${
            darkMode
              ? "border-slate-800/90 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,177,64,0.16),_rgba(15,23,42,0.96)_65%)]"
              : "border-slate-200/90 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,177,64,0.10),_rgba(255,255,255,0.98)_65%)]"
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#00B140]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00B140]" />
                Season Telemetry
              </span>
              <h2 className="mt-0.5 text-base font-black tracking-tight">Performance Snapshot</h2>
            </div>
            <div className={`flex rounded-full p-1 text-[11px] font-black ${darkMode ? "bg-slate-950/80 ring-1 ring-slate-800" : "bg-slate-100 ring-1 ring-slate-200/80"}`}>
              <button
                onClick={() => setSnapshotPeriod("MONTH")}
                className={`rounded-full px-3.5 py-1 transition ${
                  snapshotPeriod === "MONTH"
                    ? "bg-gradient-to-r from-[#00D24B] to-[#009937] text-white shadow-sm"
                    : "text-slate-500"
                }`}
              >
                Month
              </button>
              <button
                onClick={() => setSnapshotPeriod("YEAR")}
                className={`rounded-full px-3.5 py-1 transition ${
                  snapshotPeriod === "YEAR"
                    ? "bg-gradient-to-r from-[#00D24B] to-[#009937] text-white shadow-sm"
                    : "text-slate-500"
                }`}
              >
                2026
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-4 gap-2 text-center">
            <div className={`rounded-2xl border p-2.5 ${darkMode ? "border-slate-800/70 bg-slate-950/60" : "border-slate-200/60 bg-white/80"}`}>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Days</p>
              <p className="mt-0.5 text-base font-black tabular-nums">{seasonStats.trackDays}</p>
            </div>
            <div className={`rounded-2xl border p-2.5 ${darkMode ? "border-slate-800/70 bg-slate-950/60" : "border-slate-200/60 bg-white/80"}`}>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Laps</p>
              <p className="mt-0.5 text-base font-black tabular-nums">{seasonStats.totalLaps}</p>
            </div>
            <div className={`rounded-2xl border p-2.5 ${darkMode ? "border-slate-800/70 bg-slate-950/60" : "border-slate-200/60 bg-white/80"}`}>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Distance</p>
              <p className="mt-0.5 text-base font-black tabular-nums">{seasonStats.distanceKm} km</p>
            </div>
            <div className={`rounded-2xl border p-2.5 ${darkMode ? "border-slate-800/70 bg-slate-950/60" : "border-slate-200/60 bg-white/80"}`}>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Time</p>
              <p className="mt-0.5 text-base font-black tabular-nums">{seasonStats.seatHours}h</p>
            </div>
          </div>
        </div>

        {/* Clean Feed Cards (Tap any card for full session breakdown) */}
        {activities.map((activity) => {
          const trackObj = tracks.find((t) => t.id === activity.trackId) || tracks[0];
          const primaryAchievement = activity.achievements?.[0];

          return (
            <article
              key={activity.id}
              onClick={() => setSelectedActivityDetailId(activity.id)}
              className={`cursor-pointer rounded-3xl border p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 ${
                darkMode
                  ? "border-slate-800/90 bg-slate-900/95 hover:border-[#00B140]/50 hover:shadow-lg hover:shadow-black/30"
                  : "border-slate-200/90 bg-white hover:border-[#00B140] hover:shadow-md"
              }`}
            >
              {/* Driver Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-slate-800 to-slate-950 text-xs font-black text-white ring-2 ring-[#00B140] shadow-sm">
                    {activity.avatarInitials}
                  </div>
                  <div>
                    <p className="text-xs font-black tracking-tight">{activity.driverName}</p>
                    <p className="text-[11px] text-slate-500">{activity.dateLabel}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  {(activity.privacyLevel || (activity.isPrivate ? "ONLY_YOU" : "EVERYONE")) ===
                    "ONLY_YOU" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-500/10 px-2.5 py-0.5 text-[10px] font-black text-slate-500">
                      <Lock className="h-2.5 w-2.5" /> Only You
                    </span>
                  )}
                  {(activity.privacyLevel || "EVERYONE") === "FOLLOWERS" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-500/10 px-2.5 py-0.5 text-[10px] font-black text-slate-500">
                      <Users className="h-2.5 w-2.5" /> Followers
                    </span>
                  )}
                  <span className="rounded-full bg-[#00B140]/12 px-2.5 py-1 text-[10px] font-black text-[#00B140]">
                    {activity.disciplineLabel}
                  </span>
                </div>
              </div>

              {/* Title & Track */}
              <div className="mt-3.5">
                <h2 className="text-[15px] font-black tracking-tight leading-snug">{activity.title}</h2>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedTrackDetailId(trackObj.id);
                  }}
                  className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-[#00B140] hover:underline"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  {activity.trackName}
                </button>
              </div>

              {/* 4 Core General Stats */}
              {activity.isSim && activity.totalLaps === 0 ? (
                <div className={`mt-3.5 grid grid-cols-3 gap-2 rounded-2xl p-2.5 text-center ${darkMode ? "bg-slate-950/70" : "bg-slate-50"}`}>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Time</p>
                    <p className="mt-0.5 text-xs font-black text-[#00B140] tabular-nums">{activity.seatTime}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Avg HR</p>
                    <p className="mt-0.5 text-xs font-black tabular-nums">
                      {activity.avgHr ? `${activity.avgHr} bpm` : "—"}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Calories</p>
                    <p className="mt-0.5 text-xs font-black tabular-nums">
                      {activity.activeCalories ? `${activity.activeCalories} kcal` : "—"}
                    </p>
                  </div>
                </div>
              ) : (
                <div className={`mt-3.5 grid grid-cols-4 gap-2 rounded-2xl p-2.5 text-center ${darkMode ? "bg-slate-950/70" : "bg-slate-50"}`}>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Best Lap</p>
                    <p className="mt-0.5 font-mono text-xs font-black text-[#00B140]">
                      {activity.bestLap}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Laps</p>
                    <p className="mt-0.5 text-xs font-black tabular-nums">{activity.totalLaps}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Distance</p>
                    <p className="mt-0.5 text-xs font-black tabular-nums">{activity.distanceKm} km</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Time</p>
                    <p className="mt-0.5 text-xs font-black tabular-nums">{activity.seatTime}</p>
                  </div>
                </div>
              )}

              {/* Compact GPS Map */}
              {!activity.isSim && activity.visibility?.gpsMap && (
                <div className="mt-3" onClick={(e) => e.stopPropagation()}>
                  <ProminentGpsMap
                    track={trackObj}
                    darkMode={darkMode}
                    compact
                    onClickTrack={() => setSelectedTrackDetailId(trackObj.id)}
                  />
                </div>
              )}

              {/* Primary Achievement Pill */}
              {primaryAchievement && (
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedTrackDetailId(trackObj.id);
                  }}
                  className={`mt-3 flex items-center justify-between rounded-xl px-3 py-2 text-xs ${
                    darkMode ? "bg-slate-950" : "bg-slate-50"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 font-bold truncate">
                    <Trophy className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                    <span className="truncate">{primaryAchievement.label}</span>
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                </div>
              )}

              {/* Kudos & Comments Footer */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="mt-3 flex items-center justify-between pt-1"
              >
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleKudos(activity.id)}
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-black transition ${
                      activity.hasKudosed
                        ? "bg-[#00B140] text-white"
                        : "bg-slate-500/10 text-slate-500"
                    }`}
                  >
                    <Zap className="h-3.5 w-3.5" /> {activity.kudosCount}
                  </button>
                  <button
                    onClick={() => setActiveCommentActivityId(activity.id)}
                    className="inline-flex items-center gap-1 rounded-full bg-slate-500/10 px-3 py-1 text-xs font-black text-slate-500"
                  >
                    <MessageCircle className="h-3.5 w-3.5" /> {activity.comments.length}
                  </button>
                  <button
                    onClick={() => {
                      setShareDmNote("");
                      setShareActivity(activity);
                    }}
                    aria-label="Share Session to DM"
                    className="inline-flex items-center gap-1 rounded-full bg-slate-500/10 px-3 py-1 text-xs font-black text-slate-500 transition hover:bg-[#00B140]/15 hover:text-[#00B140]"
                  >
                    <Send className="h-3.5 w-3.5" /> Share
                  </button>
                </div>
                <span className="text-[11px] font-bold text-slate-400">
                  Tap for details
                </span>
              </div>
            </article>
          );
        })}
      </div>
    );
  };

  // =========================================================================
  // TAB 2: TRACKS (CIRCUITS, HILL CLIMBS & CUSTOM PRIVATE LOOPS)
  // =========================================================================
  const renderTracksTab = () => {
    return (
      <div className="space-y-4 pb-24">
        <div className="flex items-center justify-between">
          <h1 className="text-base font-black">Tracks &amp; Records</h1>
          <button
            onClick={() => {
              setPlusTab("CUSTOM_TRACK");
              setShowPlusSheet(true);
            }}
            className="inline-flex items-center gap-1 rounded-full bg-[#00B140] px-3 py-1.5 text-xs font-black text-white"
          >
            <Plus className="h-3.5 w-3.5" /> Name Track
          </button>
        </div>

        {tracks.map((track) => (
          <div
            key={track.id}
            onClick={() => setSelectedTrackDetailId(track.id)}
            className={`cursor-pointer rounded-2xl border p-4 shadow-sm space-y-3 transition ${
              darkMode
                ? "border-slate-800 bg-slate-900 hover:border-[#00B140]/60"
                : "border-slate-200 bg-white hover:border-[#00B140]"
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-black">{track.name}</h2>
                <p className="text-xs text-slate-500">
                  {track.location} • {track.lengthKm} km
                </p>
              </div>
              <span className="font-mono text-xs font-black text-[#00B140]">
                {track.records.OVERALL.time}
              </span>
            </div>

            <ProminentGpsMap track={track} darkMode={darkMode} compact />
          </div>
        ))}
      </div>
    );
  };

  // =========================================================================
  // TAB 3: DRIVE (STRAVA-SIMPLE RECORD + SIMULATOR TIME)
  // =========================================================================
  const renderDriveTab = () => {
    const isSessionActive = timerStatus !== "IDLE";

    return (
      <div className="space-y-4 pb-24">
        {/* Mode Switcher — Hidden once a session is started (Strava-style focus lock) */}
        {!isSessionActive && (
          <div
            className={`grid grid-cols-2 gap-1.5 rounded-2xl border p-1.5 ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <button
              onClick={() => setDriveMode("OUTDOOR_GPS")}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-black transition ${
                driveMode === "OUTDOOR_GPS"
                  ? "bg-[#00B140] text-white shadow"
                  : "text-slate-500"
              }`}
            >
              <Navigation className="h-4 w-4" /> Outdoor Track GPS
            </button>
            <button
              onClick={() => setDriveMode("SIM_RIG")}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-black transition ${
                driveMode === "SIM_RIG"
                  ? "bg-[#00B140] text-white shadow"
                  : "text-slate-500"
              }`}
            >
              <Cpu className="h-4 w-4" /> Sim Racing
            </button>
          </div>
        )}

        {/* Main Live Telemetry Timer Card */}
        <div
          className={`relative overflow-hidden rounded-3xl border p-6 shadow-lg transition-all ${
            darkMode
              ? "border-slate-800 bg-[radial-gradient(circle_at_top,_rgba(0,177,64,0.16),_rgba(15,23,42,0.98)_65%)]"
              : "border-slate-200/90 bg-[radial-gradient(circle_at_top,_rgba(0,177,64,0.10),_rgba(255,255,255,0.99)_65%)]"
          }`}
        >
          <div className="pointer-events-none absolute -top-24 left-1/2 h-52 w-80 -translate-x-1/2 rounded-full bg-[#00B140]/15 blur-3xl" />

          <div className="relative flex items-center justify-between">
            <button
              onClick={() => {
                setBleStatusNotice(null);
                setShowHrSensorModal(true);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-black transition ${
                hrmConnected
                  ? "bg-rose-500/15 text-rose-500 ring-1 ring-rose-500/30"
                  : darkMode
                  ? "bg-slate-950/80 text-slate-300 ring-1 ring-slate-800 hover:border-[#00B140]"
                  : "bg-slate-100 text-slate-600 ring-1 ring-slate-200 hover:bg-slate-200/70"
              }`}
            >
              <Heart className="h-3.5 w-3.5 fill-current" />
              {hrmConnected && connectedHrSource
                ? `${liveBpm} BPM • ${connectedHrSource.name}`
                : "Connect HR"}
            </button>

            {isSessionActive ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00B140]/15 px-3.5 py-1.5 text-xs font-black text-[#00B140] ring-1 ring-[#00B140]/30">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#00B140]" />
                {driveMode === "SIM_RIG" ? "Sim Racing" : "Outdoor Track GPS"}
              </span>
            ) : null}
          </div>

          <div className="relative my-8 flex flex-col items-center justify-center text-center">
            <div
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] ${
                darkMode
                  ? "bg-emerald-500/10 text-[#00E054] ring-1 ring-emerald-500/20"
                  : "bg-emerald-50 text-[#009937] ring-1 ring-emerald-200"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  timerStatus === "RECORDING" ? "animate-ping bg-[#00E054]" : "bg-[#00B140]"
                }`}
              />
              {driveMode === "SIM_RIG" ? "Sim Racing" : gpsStatusLabel}
            </div>
            <p className="mt-3 font-mono text-6xl font-black tracking-tight tabular-nums">
              {formatTimerClock(elapsedSec)}
            </p>
          </div>

          {/* Live Metrics Row */}
          {driveMode === "OUTDOOR_GPS" ? (
            <div className={`grid grid-cols-3 gap-2 rounded-2xl border p-3.5 text-center ${darkMode ? "border-slate-800/80 bg-slate-950/70" : "border-slate-200/70 bg-white/80"}`}>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Speed</p>
                <p className="mt-0.5 text-base font-black tabular-nums">{liveSpeedKmh} km/h</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Laps</p>
                <p className="mt-0.5 text-base font-black tabular-nums">{liveLaps.length}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Distance</p>
                <p className="mt-0.5 text-base font-black tabular-nums">{realGpsDistanceKm.toFixed(2)} km</p>
              </div>
            </div>
          ) : (
            <div className={`grid grid-cols-2 gap-2 rounded-2xl border p-3.5 text-center ${darkMode ? "border-slate-800/80 bg-slate-950/70" : "border-slate-200/70 bg-white/80"}`}>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Heart Rate</p>
                <p className="mt-0.5 text-base font-black text-rose-500 tabular-nums">
                  {hrmConnected ? `${liveBpm} bpm` : "Not Connected"}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Calories</p>
                <p className="mt-0.5 text-base font-black tabular-nums">
                  {hrmConnected ? `${Math.round(liveCalories)} kcal` : "—"}
                </p>
              </div>
            </div>
          )}

          {/* Strava-Style Big Record Controls */}
          <div className="mt-7 flex items-center justify-center gap-4">
            {timerStatus === "IDLE" && (
              <button
                onClick={handleStartOrResumeTimer}
                className="flex h-22 w-22 items-center justify-center rounded-full bg-gradient-to-br from-[#00D24B] to-[#009937] text-sm font-black uppercase tracking-widest text-white shadow-xl shadow-[#00B140]/35 ring-4 ring-[#00B140]/20 transition active:scale-95"
              >
                Start
              </button>
            )}

            {timerStatus === "RECORDING" && (
              <>
                {driveMode === "OUTDOOR_GPS" && (
                  <button
                    onClick={handleManualLapSplit}
                    className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-slate-500/30 text-xs font-black"
                  >
                    Lap
                  </button>
                )}
                <button
                  onClick={() => setTimerStatus("PAUSED")}
                  className="flex h-20 w-20 items-center justify-center rounded-full bg-amber-500 text-slate-950 shadow-lg transition active:scale-95"
                >
                  <Pause className="h-7 w-7 fill-current" />
                </button>
              </>
            )}

            {timerStatus === "PAUSED" && (
              <div className="flex flex-col items-center gap-4">
                <div className="flex items-center justify-center gap-4">
                  <button
                    onClick={handleStartOrResumeTimer}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-[#00B140] text-white shadow-md"
                  >
                    <Play className="h-6 w-6 fill-current" />
                  </button>
                  <button
                    onClick={handleOpenSaveStint}
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-950 text-xs font-black uppercase tracking-wider text-white ring-2 ring-[#00B140]"
                  >
                    Finish
                  </button>
                </div>
                <button
                  onClick={() => {
                    setTimerStatus("IDLE");
                    setElapsedSec(0);
                    setCurrentLapSec(0);
                    setLiveLaps([]);
                    setRealGpsDistanceKm(0);
                    setRealGpsPoints([]);
                    setPeakLiveSpeedKmh(0);
                    setLiveCalories(0);
                    showToast("Session discarded");
                  }}
                  className="text-xs font-bold text-slate-400 hover:text-rose-500"
                >
                  Discard Session
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Sim Rig Connections & Ready-to-Review Queue (Only when idle) */}
        {!isSessionActive && driveMode === "SIM_RIG" && (
          <div
            className={`rounded-2xl border p-4 space-y-3 ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                Sim Accounts &amp; Log Files
              </h3>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1 rounded-full bg-[#00B140]/15 px-2.5 py-1 text-[11px] font-black text-[#00B140]"
              >
                <Upload className="h-3 w-3" /> Upload File
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { key: "iracing", label: "iRacing" },
                { key: "assettoCorsa", label: "Assetto Corsa / EVO" },
                { key: "leMansUltimate", label: "Le Mans Ultimate" },
              ].map((sim) => {
                const connected = simConnections[sim.key];
                return (
                  <button
                    key={sim.key}
                    onClick={() => {
                      setSimConnections((prev) => ({
                        ...prev,
                        [sim.key]: !prev[sim.key],
                      }));
                      showToast(
                        !connected
                          ? `${sim.label} connected`
                          : `${sim.label} disconnected`
                      );
                    }}
                    className={`rounded-xl border p-2.5 text-center text-xs font-black transition ${
                      connected
                        ? "border-[#00B140] bg-[#00B140]/10 text-[#00B140]"
                        : darkMode
                        ? "border-slate-800 bg-slate-950 text-slate-500"
                        : "border-slate-200 bg-slate-50 text-slate-500"
                    }`}
                  >
                    <p>{sim.label}</p>
                    <p className="mt-0.5 text-[10px]">
                      {connected ? "Connected" : "Connect"}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Private-by-Default Sim Staging Queue */}
            {pendingSimQueue.map((item) => (
              <div
                key={item.id}
                className={`rounded-xl border p-3 space-y-2.5 ${
                  darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black">{item.platform}</span>
                  <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-black text-amber-600">
                    Private Draft
                  </span>
                </div>
                <p className="text-xs text-slate-500">{item.summary}</p>

                {!item.hrBlended ? (
                  <button
                    onClick={() => setBlendTarget({ kind: "QUEUE", id: item.id })}
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#00B140] py-2 text-xs font-black text-[#00B140]"
                  >
                    <Heart className="h-3.5 w-3.5" /> Add Watch Heart Rate &amp; Calories
                  </button>
                ) : (
                  <p className="text-[11px] font-black text-[#00B140]">
                    HR Blended ({item.avgBpm} avg / {item.maxBpm} max bpm)
                  </p>
                )}

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handlePublishSimQueueItem(item, false)}
                    className={`rounded-xl border py-2 text-xs font-black ${
                      darkMode ? "border-slate-700 text-slate-300" : "border-slate-300 text-slate-700"
                    }`}
                  >
                    Keep Private
                  </button>
                  <button
                    onClick={() => handlePublishSimQueueItem(item, true)}
                    className="rounded-xl bg-[#00B140] py-2 text-xs font-black text-white"
                  >
                    Post to Feed
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Today's Track Day Stints (Only when idle) */}
        {!isSessionActive && driveMode === "OUTDOOR_GPS" && todayStints.length > 0 && (
          <div
            className={`rounded-2xl border p-4 space-y-2.5 ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
              Today&apos;s Stints
            </h3>
            {todayStints.map((st) => (
              <div
                key={st.id}
                className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-xs ${
                  darkMode ? "bg-slate-950" : "bg-slate-50"
                }`}
              >
                <div>
                  <p className="font-black">{st.name}</p>
                  <p className="text-[11px] text-slate-500">
                    {st.laps} laps • Best {formatLapSeconds(st.bestLapSec)}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSplitTargetStint(st);
                    setSplitAfterLap(Math.max(1, Math.floor(st.laps / 2)));
                  }}
                  className="inline-flex items-center gap-1 rounded-full bg-slate-500/15 px-2.5 py-1 text-[10px] font-black"
                >
                  <Scissors className="h-3 w-3" /> Split
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  // =========================================================================
  // TAB 4: GROUPS
  // =========================================================================
  const renderGroupsTab = () => {
    return (
      <div className="space-y-4 pb-24">
        <div className="flex items-center justify-between">
          <h1 className="text-base font-black">Groups</h1>
          <span className="text-xs font-bold text-slate-500">
            {groups.filter((g) => g.joined).length} Joined
          </span>
        </div>

        {groups.map((grp) => (
          <div
            key={grp.id}
            className={`rounded-2xl border p-4 shadow-sm space-y-2.5 ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="rounded-full bg-[#00B140]/15 px-2 py-0.5 text-[10px] font-black text-[#00B140]">
                  {grp.tag}
                </span>
                <h2 className="mt-1 text-sm font-black">{grp.name}</h2>
                <p className="text-xs text-slate-500">
                  {grp.location} • {grp.members.toLocaleString()} drivers
                </p>
              </div>
              <button
                onClick={() => {
                  setGroups((prev) =>
                    prev.map((g) => (g.id === grp.id ? { ...g, joined: !g.joined } : g))
                  );
                  showToast(grp.joined ? `Left ${grp.name}` : `Joined ${grp.name}`);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-black transition ${
                  grp.joined
                    ? "bg-slate-500/15 text-slate-600"
                    : "bg-[#00B140] text-white"
                }`}
              >
                {grp.joined ? "Joined" : "Join"}
              </button>
            </div>
            <p className="text-[11px] font-bold text-slate-500">{grp.nextEvent}</p>
          </div>
        ))}
      </div>
    );
  };

  // =========================================================================
  // TAB 5: YOU (STRAVA-STYLE PROFILE: PROGRESS | STINTS | GALLERY | MORE)
  // =========================================================================
  const renderYouTab = () => {
    const ownStints = activities.filter((a) => a.isOwnPost);
    const allMedia = ownStints.flatMap((a) =>
      (a.media || []).map((m) => ({
        ...m,
        sessionTitle: a.title,
        trackName: a.trackName,
        activityId: a.id,
      }))
    );
    const allTrophies = ownStints.flatMap((a) => a.achievements || []);
    const weeklyBars = [
      { wk: "W1", hrs: 3.2 },
      { wk: "W2", hrs: 4.8 },
      { wk: "W3", hrs: 2.5 },
      { wk: "W4", hrs: 5.4 },
      { wk: "W5", hrs: 4.1 },
      { wk: "W6", hrs: 6.4 },
    ];
    const maxBarHrs = 7;

    const moreMenuItems = [
      {
        id: "garage",
        icon: Wrench,
        title: "Garage & Cars",
        sub: "2024 Porsche 911 GT3 (992) • Setup Log",
      },
      {
        id: "stats",
        icon: TrendingUp,
        title: "2026 Statistics",
        sub: `${seasonStats.totalLaps} laps • ${seasonStats.distanceKm} km`,
      },
      {
        id: "tracks_visited",
        icon: MapPin,
        title: "Tracks Visited",
        sub: `${tracks.length} circuits & custom routes`,
      },
      {
        id: "segments",
        icon: Flag,
        title: "Segments & Corner Crowns",
        sub: "Corkscrew Apex, Carousel & Speed Traps",
      },
      {
        id: "trophies",
        icon: Trophy,
        title: "Trophy Case",
        sub: `${allTrophies.length} earned milestones & records`,
      },
      {
        id: "coach",
        icon: Lock,
        title: "Private Coach",
        sub: "Sam Mercer • 1-on-1 telemetry debrief",
      },
      {
        id: "sync",
        icon: Settings,
        title: "Settings & Account",
        sub: "Profile, Privacy, Units, Night Mode, Apps & Lap Rules",
      },
    ];

    return (
      <div className="space-y-4 pb-24">
        {/* Strava-Style Profile Header */}
        <div
          className={`relative overflow-hidden rounded-3xl border p-5 shadow-md ${
            darkMode
              ? "border-slate-800/90 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,177,64,0.16),_rgba(15,23,42,0.97)_65%)]"
              : "border-slate-200/90 bg-[radial-gradient(ellipse_at_top_right,_rgba(0,177,64,0.10),_rgba(255,255,255,0.99)_65%)]"
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-4 min-w-0">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-800 to-slate-950 text-lg font-black text-white ring-2 ring-[#00B140] shadow-lg shadow-[#00B140]/20">
                {userAccount.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase() || "AR"}
              </div>
              <div className="min-w-0 flex-1">
                <h1 className="truncate text-lg font-black tracking-tight">{userAccount.name}</h1>
                <p className="text-xs font-medium text-slate-500">Penticton, BC • @arivera_gt3</p>
                <div className="mt-2 flex items-center gap-4 text-xs">
                  <span>
                    <strong className="font-black">{ownStints.length}</strong>{" "}
                    <span className="text-slate-500">Activities</span>
                  </span>
                  <span>
                    <strong className="font-black text-amber-500">6 Wks</strong>{" "}
                    <span className="text-slate-500">Streak</span>
                  </span>
                  <span>
                    <strong className="font-black">148</strong>{" "}
                    <span className="text-slate-500">Followers</span>
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setYouSubTab("more");
                setYouMoreSection("sync");
              }}
              aria-label="Open Settings"
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition ${
                darkMode
                  ? "border-slate-700 bg-slate-950 text-slate-200 hover:border-[#00B140] hover:text-[#00B140]"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-[#00B140] hover:text-[#00B140]"
              }`}
            >
              <Settings className="h-4.5 w-4.5" />
            </button>
          </div>

          {/* Primary Edit & Share Profile Actions */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              onClick={() => setShowAccountModal(true)}
              className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-black transition ${
                darkMode
                  ? "border-slate-700 bg-slate-950 text-white hover:border-[#00B140]"
                  : "border-slate-300 bg-slate-50 text-slate-900 hover:border-[#00B140]"
              }`}
            >
              <Edit3 className="h-3.5 w-3.5 text-[#00B140]" /> Edit Profile
            </button>
            <button
              onClick={() =>
                showToast(`Copied profile link for ${userAccount.name}`)
              }
              className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-black transition ${
                darkMode
                  ? "border-slate-700 bg-slate-950 text-white hover:border-[#00B140]"
                  : "border-slate-300 bg-slate-50 text-slate-900 hover:border-[#00B140]"
              }`}
            >
              <Share2 className="h-3.5 w-3.5 text-[#00B140]" /> Share Profile
            </button>
          </div>

          {/* Strava-Style 4-Tab Bar: Progress | Stints | Gallery | More */}
          <div className="mt-4 grid grid-cols-4 border-t border-slate-500/15 pt-1 text-xs font-black">
            {[
              { id: "progress", label: "Progress" },
              { id: "stints", label: "Stints" },
              { id: "gallery", label: "Gallery" },
              { id: "more", label: "More" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setYouSubTab(tab.id);
                  if (tab.id !== "more") setYouMoreSection(null);
                }}
                className={`border-b-2 py-2.5 text-center transition ${
                  youSubTab === tab.id
                    ? "border-[#00B140] text-[#00B140]"
                    : "border-transparent text-slate-500"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* SUB-TAB 1: PROGRESS (Weekly Seat Time, Distance, Streaks & Stint Log) */}
        {youSubTab === "progress" && (
          <div className="space-y-4">
            <div
              className={`rounded-2xl border p-4 shadow-sm space-y-3 ${
                darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                    This Week • All Motorsports
                  </p>
                  <h2 className="text-base font-black">6h 24m Seat Time</h2>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-1 text-[11px] font-black text-amber-600">
                  <Flame className="h-3.5 w-3.5 fill-current" /> 6-Week Streak
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className={`rounded-xl p-2.5 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                  <p className="text-[10px] font-bold uppercase text-slate-500">Time</p>
                  <p className="mt-0.5 text-sm font-black">6h 24m</p>
                </div>
                <div className={`rounded-xl p-2.5 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                  <p className="text-[10px] font-bold uppercase text-slate-500">Distance</p>
                  <p className="mt-0.5 text-sm font-black">332 km</p>
                </div>
                <div className={`rounded-xl p-2.5 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                  <p className="text-[10px] font-bold uppercase text-slate-500">Laps</p>
                  <p className="mt-0.5 text-sm font-black">84</p>
                </div>
              </div>

              {/* Weekly Stint Log Bar Chart */}
              <div className="pt-2">
                <p className="mb-2 text-[11px] font-bold text-slate-500">
                  6-Week Stint Log
                </p>
                <div className="grid grid-cols-6 items-end gap-2 h-24 pt-2">
                  {weeklyBars.map((b, idx) => {
                    const heightPct = Math.round((b.hrs / maxBarHrs) * 100);
                    const isCurrent = idx === weeklyBars.length - 1;
                    return (
                      <div key={b.wk} className="flex flex-col items-center gap-1">
                        <span className="text-[10px] font-bold text-slate-400">
                          {b.hrs}h
                        </span>
                        <div className="flex h-14 w-full items-end rounded-lg bg-slate-500/10 p-0.5">
                          <div
                            style={{ height: `${heightPct}%` }}
                            className={`w-full rounded-md ${
                              isCurrent ? "bg-[#00B140]" : "bg-[#00B140]/45"
                            }`}
                          />
                        </div>
                        <span className="text-[10px] font-black text-slate-500">
                          {b.wk}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Stint Log Calendar Dots */}
            <div
              className={`rounded-2xl border p-4 shadow-sm ${
                darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                  Stint Log • December
                </h3>
                <span className="text-xs font-bold text-[#00B140]">
                  {ownStints.length} Stints Logged
                </span>
              </div>
              <div className="grid grid-cols-7 gap-2 text-center text-[11px]">
                {["M", "T", "W", "T", "F", "S", "S"].map((day, idx) => (
                  <span key={idx} className="font-bold text-slate-400">
                    {day}
                  </span>
                ))}
                {Array.from({ length: 14 }, (_, i) => i + 1).map((dayNum) => {
                  const hasSession = [2, 5, 6, 9, 11, 12].includes(dayNum);
                  return (
                    <div
                      key={dayNum}
                      className={`flex h-8 items-center justify-center rounded-full font-black ${
                        hasSession
                          ? "bg-[#00B140] text-white"
                          : darkMode
                          ? "bg-slate-950 text-slate-500"
                          : "bg-slate-50 text-slate-500"
                      }`}
                    >
                      {dayNum}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* SUB-TAB 2: STINTS (Personal Chronological Logbook) */}
        {youSubTab === "stints" && (
          <div className="space-y-3">
            {ownStints.map((stint) => (
              <div
                key={stint.id}
                onClick={() => setSelectedActivityDetailId(stint.id)}
                className={`cursor-pointer rounded-2xl border p-4 shadow-sm transition ${
                  darkMode
                    ? "border-slate-800 bg-slate-900 hover:border-[#00B140]/60"
                    : "border-slate-200 bg-white hover:border-[#00B140]"
                }`}
              >
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span className="rounded bg-[#00B140]/15 px-2 py-0.5 font-black text-[#00B140]">
                    {stint.disciplineLabel}
                  </span>
                  <div className="flex items-center gap-2">
                    <span>{stint.dateLabel}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActivityToDelete(stint);
                      }}
                      className="rounded-full bg-rose-500/10 px-2 py-0.5 text-[10px] font-black text-rose-500 hover:bg-rose-500 hover:text-white transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <h3 className="mt-1.5 text-sm font-black">{stint.title}</h3>
                <p className="text-xs text-slate-500">{stint.trackName}</p>
                <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-slate-500/5 p-2.5 text-center">
                  <div>
                    <p className="text-[10px] text-slate-500">Best Lap</p>
                    <p className="font-mono text-xs font-black text-[#00B140]">
                      {stint.bestLap}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500">Laps</p>
                    <p className="text-xs font-black">{stint.totalLaps}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500">Distance</p>
                    <p className="text-xs font-black">{stint.distanceKm} km</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SUB-TAB 3: GALLERY (Onboard Videos & Paddock Photos) */}
        {youSubTab === "gallery" && (
          <div className="space-y-3">
            {allMedia.length === 0 ? (
              <div
                className={`rounded-2xl border p-6 text-center text-xs text-slate-500 ${
                  darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
                }`}
              >
                No onboard videos or paddock photos yet.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3">
                {allMedia.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setSelectedActivityDetailId(item.activityId)}
                    className={`cursor-pointer rounded-2xl bg-gradient-to-br ${item.accent} p-4 text-white shadow-sm`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-0.5 text-[10px] font-black">
                        {item.type === "VIDEO" ? (
                          <Play className="h-3 w-3 text-[#00B140]" />
                        ) : (
                          <ImageIcon className="h-3 w-3 text-[#00B140]" />
                        )}
                        {item.duration}
                      </span>
                      <span className="text-[11px] font-bold text-slate-300">
                        {item.trackName}
                      </span>
                    </div>
                    <p className="mt-6 text-xs font-black">{item.title}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SUB-TAB 4: MORE (Garage, 2026 Stats, Tracks Visited, Segments, Trophies, Coach, Sync) */}
        {youSubTab === "more" && !youMoreSection && (
          <div
            className={`divide-y overflow-hidden rounded-2xl border shadow-sm ${
              darkMode
                ? "divide-slate-800 border-slate-800 bg-slate-900"
                : "divide-slate-100 border-slate-200 bg-white"
            }`}
          >
            {moreMenuItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setYouMoreSection(item.id)}
                  className="flex w-full items-center justify-between px-4 py-3.5 text-left transition hover:bg-slate-500/5"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#00B140]/12 text-[#00B140]">
                      <IconComponent className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-black">{item.title}</p>
                      <p className="text-[11px] text-slate-500">{item.sub}</p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </button>
              );
            })}
          </div>
        )}

        {/* MORE -> DRILL-DOWN VIEWS */}
        {youSubTab === "more" && youMoreSection && (
          <div className="space-y-3">
            <button
              onClick={() => setYouMoreSection(null)}
              className="inline-flex items-center gap-1 text-xs font-black text-[#00B140]"
            >
              <ChevronLeft className="h-4 w-4" /> Back to More
            </button>

            {youMoreSection === "garage" && (
              <div
                className={`rounded-2xl border p-4 space-y-3 ${
                  darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-black">2024 Porsche 911 GT3 (992)</h2>
                  <span className="rounded-full bg-[#00B140]/15 px-2.5 py-0.5 text-[10px] font-black text-[#00B140]">
                    PRIMARY CAR
                  </span>
                </div>

                <div className="space-y-2">
                  {garageNotes.map((item) => (
                    <div
                      key={item.id}
                      className={`rounded-xl p-3 ${
                        darkMode ? "bg-slate-950" : "bg-slate-50"
                      }`}
                    >
                      <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold">{item.value}</p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-500/10 pt-3 space-y-2">
                  <p className="text-[11px] font-black text-slate-500">
                    + Add Custom Setup Field
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      value={newGarageFieldLabel}
                      onChange={(e) => setNewGarageFieldLabel(e.target.value)}
                      placeholder="Field (e.g., Dampers)"
                      className={`rounded-xl border px-3 py-2 text-xs outline-none ${
                        darkMode
                          ? "border-slate-700 bg-slate-950 text-white"
                          : "border-slate-200 bg-slate-50 text-slate-900"
                      }`}
                    />
                    <input
                      value={newGarageFieldValue}
                      onChange={(e) => setNewGarageFieldValue(e.target.value)}
                      placeholder="Value (e.g., +4 clicks)"
                      className={`rounded-xl border px-3 py-2 text-xs outline-none ${
                        darkMode
                          ? "border-slate-700 bg-slate-950 text-white"
                          : "border-slate-200 bg-slate-50 text-slate-900"
                      }`}
                    />
                  </div>
                  <button
                    onClick={() => {
                      if (!newGarageFieldLabel.trim() || !newGarageFieldValue.trim()) return;
                      setGarageNotes((prev) => [
                        ...prev,
                        {
                          id: `g-${Date.now()}`,
                          label: newGarageFieldLabel.trim(),
                          value: newGarageFieldValue.trim(),
                        },
                      ]);
                      setNewGarageFieldLabel("");
                      setNewGarageFieldValue("");
                      showToast("Added custom setup field to Garage");
                    }}
                    className="w-full rounded-xl bg-[#00B140] py-2 text-xs font-black text-white"
                  >
                    Save Setup Field
                  </button>
                </div>
              </div>
            )}

            {youMoreSection === "stats" && (
              <div
                className={`rounded-2xl border p-4 space-y-3 ${
                  darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
                }`}
              >
                <h2 className="text-sm font-black">2026 Season Statistics</h2>
                <div className="grid grid-cols-2 gap-2.5 text-center">
                  <div className={`rounded-xl p-3 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                    <p className="text-[10px] font-bold uppercase text-slate-500">Track &amp; Sim Days</p>
                    <p className="mt-1 text-lg font-black">26</p>
                  </div>
                  <div className={`rounded-xl p-3 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                    <p className="text-[10px] font-bold uppercase text-slate-500">Total Laps</p>
                    <p className="mt-1 text-lg font-black">842</p>
                  </div>
                  <div className={`rounded-xl p-3 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                    <p className="text-[10px] font-bold uppercase text-slate-500">Distance Driven</p>
                    <p className="mt-1 text-lg font-black">3,190 km</p>
                  </div>
                  <div className={`rounded-xl p-3 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                    <p className="text-[10px] font-bold uppercase text-slate-500">Total Seat Time</p>
                    <p className="mt-1 text-lg font-black">44.5 hrs</p>
                  </div>
                </div>
              </div>
            )}

            {youMoreSection === "tracks_visited" && (
              <div className="space-y-2.5">
                {tracks.map((t) => (
                  <div
                    key={t.id}
                    onClick={() => setSelectedTrackDetailId(t.id)}
                    className={`flex cursor-pointer items-center justify-between rounded-2xl border p-3.5 ${
                      darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
                    }`}
                  >
                    <div>
                      <p className="text-xs font-black">{t.name}</p>
                      <p className="text-[11px] text-slate-500">
                        {t.location} • {t.lengthKm} km
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-[#00B140]" />
                  </div>
                ))}
              </div>
            )}

            {youMoreSection === "segments" && (
              <div className="space-y-2.5">
                {tracks.flatMap((t) =>
                  (t.cornerCrowns || []).map((c, idx) => (
                    <div
                      key={`${t.id}-${idx}`}
                      onClick={() => setSelectedTrackDetailId(t.id)}
                      className={`flex cursor-pointer items-center justify-between rounded-2xl border p-3.5 ${
                        darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
                      }`}
                    >
                      <div>
                        <p className="text-xs font-black">{c.corner}</p>
                        <p className="text-[11px] text-slate-500">
                          {t.shortName} • {c.holder}
                        </p>
                      </div>
                      <span className="font-mono text-xs font-black text-[#00B140]">
                        {c.metric}
                      </span>
                    </div>
                  ))
                )}
              </div>
            )}

            {youMoreSection === "trophies" && (
              <div className="space-y-2.5">
                {allTrophies.map((ach) => (
                  <div
                    key={ach.id}
                    className={`flex items-center justify-between rounded-2xl border p-3.5 ${
                      darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Trophy className="h-4 w-4 text-amber-500" />
                      <div>
                        <p className="text-xs font-black">{ach.label}</p>
                        <p className="text-[11px] text-slate-500">{ach.sub}</p>
                      </div>
                    </div>
                    <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[10px] font-black text-amber-600">
                      {ach.medal}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {youMoreSection === "coach" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-[#00B140]/30 bg-[#00B140]/10 px-3.5 py-2.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-black text-[#00B140]">
                    <Lock className="h-3.5 w-3.5" /> Private 1-on-1 Coaching
                  </span>
                  <span className="text-[11px] font-bold text-slate-500">
                    Coach: Sam Mercer
                  </span>
                </div>

                {COACH_SESSIONS.map((cs) => (
                  <div
                    key={cs.id}
                    className={`rounded-2xl border p-4 space-y-2 ${
                      darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-500">{cs.date}</span>
                      <span className="rounded-full bg-[#00B140]/15 px-2 py-0.5 text-[10px] font-black text-[#00B140]">
                        {cs.status}
                      </span>
                    </div>
                    <h3 className="text-sm font-black">{cs.title}</h3>
                    <p className="text-xs italic text-slate-500">
                      &ldquo;{cs.coachNote}&rdquo;
                    </p>
                  </div>
                ))}

                <div className="flex gap-2">
                  <input
                    value={coachReplyText}
                    onChange={(e) => setCoachReplyText(e.target.value)}
                    placeholder="Send private note to Coach..."
                    className={`flex-1 rounded-xl border px-3 py-2 text-xs outline-none ${
                      darkMode
                        ? "border-slate-700 bg-slate-900 text-white"
                        : "border-slate-200 bg-white text-slate-900"
                    }`}
                  />
                  <button
                    onClick={() => {
                      setSentToCoachCount((c) => c + 1);
                      setCoachReplyText("");
                      showToast("Sent privately to Coach Sam Mercer");
                    }}
                    className="rounded-xl bg-[#00B140] px-4 py-2 text-xs font-black text-white"
                  >
                    Send ({sentToCoachCount})
                  </button>
                </div>
              </div>
            )}

            {youMoreSection === "sync" && (
              <div className="space-y-3">
                {/* 1. Account & Personal Details */}
                <div
                  className={`rounded-2xl border p-4 space-y-3 ${
                    darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-black uppercase tracking-wider text-[#00B140]">
                      Account &amp; Profile
                    </h3>
                    <button
                      onClick={() => setShowAccountModal(true)}
                      className="text-xs font-black text-[#00B140] hover:underline"
                    >
                      Edit
                    </button>
                  </div>

                  <div className="divide-y divide-slate-500/10 text-xs">
                    <div className="flex items-center justify-between py-2">
                      <span className="text-slate-500">Driver Name</span>
                      <span className="font-black">{userAccount.name}</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-slate-500">Email</span>
                      <span className="font-bold">{userAccount.email}</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-slate-500">Security</span>
                      <span className="font-bold text-[#00B140]">{userAccount.authMethod}</span>
                    </div>
                  </div>
                </div>

                {/* 2. Preferences & Display */}
                <div
                  className={`rounded-2xl border p-4 space-y-2.5 ${
                    darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
                  }`}
                >
                  <h3 className="text-xs font-black uppercase tracking-wider text-[#00B140]">
                    Preferences &amp; Display
                  </h3>

                  <div className="flex items-center justify-between rounded-xl bg-slate-500/5 px-3 py-2.5">
                    <div>
                      <p className="text-xs font-black">Night Mode</p>
                      <p className="text-[10px] text-slate-500">
                        {darkMode ? "Dark theme enabled" : "Light theme enabled"}
                      </p>
                    </div>
                    <button
                      onClick={() => setDarkMode((d) => !d)}
                      className={`rounded-full px-3 py-1 text-[10px] font-black ${
                        darkMode
                          ? "bg-[#00B140] text-white"
                          : "bg-slate-500/15 text-slate-600"
                      }`}
                    >
                      {darkMode ? "ON" : "OFF"}
                    </button>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-slate-500/5 px-3 py-2.5">
                    <div>
                      <p className="text-xs font-black">Units of Measurement</p>
                      <p className="text-[10px] text-slate-500">Speed &amp; track distance</p>
                    </div>
                    <div className="flex rounded-full bg-slate-500/15 p-0.5 text-[10px] font-black">
                      <button
                        onClick={() => {
                          setSpeedUnit("KMH");
                          showToast("Switched to Metric (km/h & km)");
                        }}
                        className={`rounded-full px-2.5 py-0.5 ${
                          speedUnit === "KMH" ? "bg-[#00B140] text-white" : "text-slate-500"
                        }`}
                      >
                        km/h
                      </button>
                      <button
                        onClick={() => {
                          setSpeedUnit("MPH");
                          showToast("Switched to Imperial (mph & mi)");
                        }}
                        className={`rounded-full px-2.5 py-0.5 ${
                          speedUnit === "MPH" ? "bg-[#00B140] text-white" : "text-slate-500"
                        }`}
                      >
                        mph
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-slate-500/5 px-3 py-2.5">
                    <div>
                      <p className="text-xs font-black">Default Motorsport</p>
                      <p className="text-[10px] text-slate-500">Pre-selected when saving</p>
                    </div>
                    <select
                      value={defaultSportOnRecord}
                      onChange={(e) => {
                        setDefaultSportOnRecord(e.target.value);
                        setSelectedDisciplineId(e.target.value);
                        showToast("Updated default sport");
                      }}
                      className="rounded-lg border border-slate-500/20 bg-transparent px-2 py-1 text-[11px] font-black text-[#00B140] outline-none"
                    >
                      {MOTORSPORT_DISCIPLINES.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* 3. Privacy & Recording Controls */}
                <div
                  className={`rounded-2xl border p-4 space-y-2.5 ${
                    darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
                  }`}
                >
                  <h3 className="text-xs font-black uppercase tracking-wider text-[#00B140]">
                    Privacy &amp; Recording
                  </h3>

                  <div className="flex items-center justify-between rounded-xl bg-slate-500/5 px-3 py-2.5">
                    <div>
                      <p className="text-xs font-black">Default Activity Privacy</p>
                      <p className="text-[10px] text-slate-500">
                        {savePrivacyLevel === "ONLY_YOU"
                          ? "Only You (Private)"
                          : savePrivacyLevel === "FOLLOWERS"
                          ? "Followers"
                          : "Everyone"}
                      </p>
                    </div>
                    <select
                      value={savePrivacyLevel}
                      onChange={(e) => {
                        setSavePrivacyLevel(e.target.value);
                        showToast("Updated default post privacy");
                      }}
                      className="rounded-lg border border-slate-500/20 bg-transparent px-2 py-1 text-[11px] font-black text-[#00B140] outline-none"
                    >
                      <option value="EVERYONE">Everyone</option>
                      <option value="FOLLOWERS">Followers</option>
                      <option value="ONLY_YOU">Only You</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-slate-500/5 px-3 py-2.5">
                    <div>
                      <p className="text-xs font-black">Telemetry Sharing Preset</p>
                      <p className="text-[10px] text-slate-500">
                        {privacyPreset === "SOCIAL_PADDOCK"
                          ? "Social Paddock"
                          : privacyPreset === "STEALTH"
                          ? "Stealth Mode"
                          : "Open Book"}
                      </p>
                    </div>
                    <button
                      onClick={() => setShowPrivacyModal(true)}
                      className="rounded-full bg-slate-500/15 px-3 py-1 text-[10px] font-black text-[#00B140]"
                    >
                      Change
                    </button>
                  </div>

                  <div className="flex items-center justify-between rounded-xl bg-slate-500/5 px-3 py-2.5">
                    <div>
                      <p className="text-xs font-black">Smart Lap Timer Rules</p>
                      <p className="text-[10px] text-slate-500">
                        Auto-start at {timerRules.autoStartSpeedKmh} km/h • Auto-save {timerRules.idleAutoSaveMinutes}m
                      </p>
                    </div>
                    <button
                      onClick={() => setShowRulesModal(true)}
                      className="rounded-full bg-slate-500/15 px-3 py-1 text-[10px] font-black text-[#00B140]"
                    >
                      Configure
                    </button>
                  </div>
                </div>

                {/* 4. Connected Apps & Wearables */}
                <div
                  className={`rounded-2xl border p-4 space-y-2.5 ${
                    darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
                  }`}
                >
                  <h3 className="text-xs font-black uppercase tracking-wider text-[#00B140]">
                    Connected Apps &amp; Wearables
                  </h3>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between rounded-xl bg-slate-500/5 px-3 py-2.5">
                      <div>
                        <p className="text-xs font-black">Garmin Connect</p>
                        <p className="text-[10px] text-slate-500">HR, Calories &amp; .FIT</p>
                      </div>
                      <button
                        onClick={() => {
                          setGarminConnectLinked((v) => !v);
                          showToast(
                            !garminConnectLinked
                              ? "Garmin Connect connected"
                              : "Garmin Connect disconnected"
                          );
                        }}
                        className={`rounded-full px-3 py-1 text-[10px] font-black ${
                          garminConnectLinked
                            ? "bg-[#00B140] text-white"
                            : "bg-slate-500/15 text-slate-500"
                        }`}
                      >
                        {garminConnectLinked ? "CONNECTED" : "CONNECT"}
                      </button>
                    </div>

                    <div className="flex items-center justify-between rounded-xl bg-slate-500/5 px-3 py-2.5">
                      <div>
                        <p className="text-xs font-black">Apple Health</p>
                        <p className="text-[10px] text-slate-500">Calories &amp; Heart Rate</p>
                      </div>
                      <button
                        onClick={() => {
                          setAppleHealthLinked((v) => !v);
                          showToast(
                            !appleHealthLinked
                              ? "Apple Health connected"
                              : "Apple Health disconnected"
                          );
                        }}
                        className={`rounded-full px-3 py-1 text-[10px] font-black ${
                          appleHealthLinked
                            ? "bg-[#00B140] text-white"
                            : "bg-slate-500/15 text-slate-500"
                        }`}
                      >
                        {appleHealthLinked ? "CONNECTED" : "CONNECT"}
                      </button>
                    </div>

                    <div className="flex items-center justify-between rounded-xl bg-slate-500/5 px-3 py-2.5">
                      <div>
                        <p className="text-xs font-black">WHOOP / Oura</p>
                        <p className="text-[10px] text-slate-500">Strain &amp; Calories</p>
                      </div>
                      <button
                        onClick={() => {
                          setWhoopLinked((v) => !v);
                          showToast(
                            !whoopLinked
                              ? "WHOOP / Oura connected"
                              : "WHOOP / Oura disconnected"
                          );
                        }}
                        className={`rounded-full px-3 py-1 text-[10px] font-black ${
                          whoopLinked
                            ? "bg-[#00B140] text-white"
                            : "bg-slate-500/15 text-slate-500"
                        }`}
                      >
                        {whoopLinked ? "CONNECTED" : "CONNECT"}
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowAccountModal(true)}
                    className="w-full rounded-xl bg-[#00B140] py-2.5 text-xs font-black text-white"
                  >
                    Edit Account &amp; iPhone Home Screen Setup
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  // =========================================================================
  // FULL-PAGE INSTAGRAM-STYLE MESSAGES VIEW
  // =========================================================================
  const renderMessagesPageView = () => {
    const friendsList = [
      { name: "Elena Vance", handle: "@evance_gt3", initials: "EV" },
      { name: "Devon Brooks", handle: "@dbrooks_moto", initials: "DB" },
      { name: "Marcus Chen", handle: "@mchen_gt4", initials: "MC" },
    ];

    if (activeDmRecipient) {
      const friendObj =
        friendsList.find((f) => f.name === activeDmRecipient) || {
          name: activeDmRecipient,
          handle: "@driver",
          initials: activeDmRecipient
            .split(" ")
            .map((w) => w[0])
            .join(""),
        };

      return (
        <div className="flex min-h-[calc(100vh-8.5rem)] flex-col justify-between pb-20">
          <div>
            {/* Thread Header */}
            <div className="flex items-center justify-between border-b border-slate-500/15 pb-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setActiveDmRecipient(null)}
                  aria-label="Back to Messages Inbox"
                  className="rounded-full p-1.5 text-slate-500 transition hover:bg-slate-500/10 hover:text-[#00B140]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-slate-800 to-slate-950 text-xs font-black text-white ring-2 ring-[#00B140]">
                  {friendObj.initials}
                </div>
                <div>
                  <h1 className="text-sm font-black leading-none">{friendObj.name}</h1>
                  <p className="mt-1 text-[11px] text-slate-500">{friendObj.handle}</p>
                </div>
              </div>
            </div>

            {/* Messages Stream */}
            <div className="mt-4 space-y-3">
              {dmMessages
                .filter((m) => (m.thread || "Elena Vance") === activeDmRecipient)
                .map((m) => (
                  <div
                    key={m.id}
                    className={`flex flex-col ${m.isMe ? "items-end" : "items-start"}`}
                  >
                    <div
                      className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs shadow-sm ${
                        m.isMe
                          ? "rounded-br-sm bg-[#00B140] text-white"
                          : darkMode
                          ? "rounded-bl-sm bg-slate-900 text-slate-100 ring-1 ring-slate-800"
                          : "rounded-bl-sm bg-white text-slate-900 ring-1 ring-slate-200"
                      }`}
                    >
                      {m.sharedActivity && (
                        <button
                          onClick={() => {
                            setShowDmModal(false);
                            setSelectedActivityDetailId(m.sharedActivity.id);
                          }}
                          className="mb-2 block w-full overflow-hidden rounded-2xl border border-white/15 bg-slate-950 text-left text-white shadow-md transition hover:border-[#00E054]"
                        >
                          {/* Instagram-style Post Header */}
                          <div className="flex items-center justify-between border-b border-slate-800/90 px-3 py-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-800 text-[10px] font-black text-white ring-1 ring-[#00E054]">
                                {m.sharedActivity.avatarInitials ||
                                  m.sharedActivity.driverName
                                    .split(" ")
                                    .map((w) => w[0])
                                    .join("")}
                              </span>
                              <span className="truncate text-[11px] font-black text-white">
                                {m.sharedActivity.driverName}
                              </span>
                            </div>
                            <span className="shrink-0 rounded-full bg-[#00B140]/20 px-2 py-0.5 text-[9px] font-black text-[#00E054]">
                              {m.sharedActivity.disciplineLabel || "Session"}
                            </span>
                          </div>

                          {/* Mini Circuit Telemetry Preview */}
                          {!m.sharedActivity.isSim && (
                            <div className="relative h-24 w-full bg-[radial-gradient(ellipse_at_top_right,_rgba(0,177,64,0.25),_rgba(7,11,18,1)_70%)] px-3 py-2">
                              <svg
                                viewBox="0 0 300 200"
                                className="h-full w-full"
                                preserveAspectRatio="xMidYMid meet"
                              >
                                <path
                                  d={
                                    (
                                      tracks.find((t) => t.id === m.sharedActivity.trackId) ||
                                      tracks[0]
                                    ).svgPath
                                  }
                                  fill="none"
                                  stroke="rgba(255,255,255,0.12)"
                                  strokeWidth="14"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <path
                                  d={
                                    (
                                      tracks.find((t) => t.id === m.sharedActivity.trackId) ||
                                      tracks[0]
                                    ).svgPath
                                  }
                                  fill="none"
                                  stroke="#00E054"
                                  strokeWidth="4.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              <span className="absolute bottom-1.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-black/75 px-2 py-0.5 text-[10px] font-bold text-slate-200 backdrop-blur-sm">
                                <MapPin className="h-2.5 w-2.5 text-[#00E054]" />
                                {m.sharedActivity.trackName}
                              </span>
                            </div>
                          )}

                          {/* Session Caption & Key Metrics */}
                          <div className="p-3">
                            <p className="line-clamp-2 text-xs font-black leading-snug text-white">
                              {m.sharedActivity.title}
                            </p>
                            <div className="mt-2 grid grid-cols-3 gap-1.5 rounded-xl bg-slate-900/90 px-2.5 py-1.5 text-center">
                              <div>
                                <p className="text-[9px] font-bold uppercase text-slate-400">Best</p>
                                <p className="font-mono text-[11px] font-black text-[#00E054]">
                                  {m.sharedActivity.bestLap}
                                </p>
                              </div>
                              <div>
                                <p className="text-[9px] font-bold uppercase text-slate-400">Laps</p>
                                <p className="text-[11px] font-black text-white">
                                  {m.sharedActivity.totalLaps}
                                </p>
                              </div>
                              <div>
                                <p className="text-[9px] font-bold uppercase text-slate-400">Dist</p>
                                <p className="text-[11px] font-black text-white">
                                  {m.sharedActivity.distanceKm} km
                                </p>
                              </div>
                            </div>
                          </div>
                        </button>
                      )}
                      <p className="leading-relaxed">{m.text}</p>
                    </div>
                    <span className="mt-1 px-1 text-[10px] text-slate-400">{m.time}</span>
                  </div>
                ))}
            </div>
          </div>

          {/* Bottom Message Composer */}
          <div className="mt-6 flex items-center gap-2 pt-2">
            <input
              value={dmInput}
              onChange={(e) => setDmInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && dmInput.trim()) {
                  setDmMessages((prev) => [
                    ...prev,
                    {
                      id: `dm-${Date.now()}`,
                      thread: activeDmRecipient,
                      sender: "You",
                      text: dmInput.trim(),
                      time: "Just now",
                      isMe: true,
                    },
                  ]);
                  setDmInput("");
                }
              }}
              placeholder="Message..."
              className={`flex-1 rounded-full border px-4 py-2.5 text-xs outline-none transition focus:border-[#00B140] ${
                darkMode
                  ? "border-slate-800 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-900"
              }`}
            />
            <button
              onClick={() => {
                if (!dmInput.trim()) return;
                setDmMessages((prev) => [
                  ...prev,
                  {
                    id: `dm-${Date.now()}`,
                    thread: activeDmRecipient,
                    sender: "You",
                    text: dmInput.trim(),
                    time: "Just now",
                    isMe: true,
                  },
                ]);
                setDmInput("");
              }}
              className="rounded-full bg-[#00B140] px-4 py-2.5 text-xs font-black text-white shadow-sm"
            >
              Send
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-4 pb-24">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowDmModal(false)}
              aria-label="Back"
              className="rounded-full p-1 text-slate-500 transition hover:text-[#00B140]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-base font-black leading-none">@arivera_gt3</h1>
              <p className="mt-0.5 text-[11px] font-bold text-slate-500">Messages</p>
            </div>
          </div>
        </div>

        {/* Instagram-style Inbox Search */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search messages"
            className={`w-full rounded-2xl border py-2.5 pl-10 pr-3.5 text-xs outline-none transition focus:border-[#00B140] ${
              darkMode
                ? "border-slate-800 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-900"
            }`}
          />
        </div>

        {/* Top-Down Conversation List */}
        <div
          className={`divide-y overflow-hidden rounded-3xl border ${
            darkMode
              ? "divide-slate-800/80 border-slate-800 bg-slate-900"
              : "divide-slate-100 border-slate-200 bg-white"
          }`}
        >
          {friendsList
            .filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
            .map((person) => {
              const threadMsgs = dmMessages.filter(
                (m) => (m.thread || "Elena Vance") === person.name
              );
              const lastMsg = threadMsgs[threadMsgs.length - 1];
              const lastIndex = dmMessages.findIndex((m) => m.id === lastMsg?.id);
              return { ...person, lastMsg, lastIndex };
            })
            .sort((a, b) => b.lastIndex - a.lastIndex)
            .map((convo) => {
              const previewText = convo.lastMsg
                ? convo.lastMsg.sharedActivity
                  ? `${convo.lastMsg.isMe ? "You sent" : "Sent"} a session: ${
                      convo.lastMsg.sharedActivity.title
                    }`
                  : `${convo.lastMsg.isMe ? "You: " : ""}${convo.lastMsg.text}`
                : "Tap to message";
              const isUnread = convo.lastMsg && !convo.lastMsg.isMe;

              return (
                <button
                  key={convo.name}
                  onClick={() => setActiveDmRecipient(convo.name)}
                  className="flex w-full items-center gap-3.5 px-4 py-3.5 text-left transition hover:bg-slate-500/5"
                >
                  <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-slate-800 to-slate-950 text-xs font-black text-white ring-2 ring-[#00B140]/60">
                    {convo.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-xs font-black">{convo.name}</p>
                      <span className="shrink-0 text-[11px] text-slate-400">
                        {convo.lastMsg?.time || ""}
                      </span>
                    </div>
                    <p
                      className={`mt-1 truncate text-xs ${
                        isUnread
                          ? darkMode
                            ? "font-black text-white"
                            : "font-black text-slate-950"
                          : "text-slate-500"
                      }`}
                    >
                      {previewText}
                    </p>
                  </div>
                  {isUnread && (
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#00B140]" />
                  )}
                </button>
              );
            })}
        </div>
      </div>
    );
  };

  // =========================================================================
  // MAIN SHELL
  // =========================================================================
  return (
    <div
      className={`min-h-screen transition-colors ${
        darkMode ? "bg-slate-950 text-slate-100" : "bg-slate-100 text-slate-900"
      }`}
    >
      {/* Hidden Real File Input for SimDriving / Garmin / Telemetry Uploads */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".fit,.csv,.gpx,.json,.txt,.vbo,.ibt,.ld"
        onChange={handleRealFileSelected}
        className="hidden"
      />

      {toastMessage && (
        <div className="fixed left-1/2 top-16 z-50 -translate-x-1/2 rounded-full bg-slate-950 px-4 py-2 text-xs font-bold text-white shadow-xl ring-1 ring-[#00B140]">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#00B140]" />
            {toastMessage}
          </span>
        </div>
      )}

      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-xl ${
          darkMode
            ? "border-slate-800/80 bg-slate-950/85"
            : "border-slate-200/80 bg-white/85"
        }`}
      >
        <div className="mx-auto flex max-w-xl items-center justify-between px-4 py-2.5">
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setPlusTab("IMPORT");
                setShowPlusSheet(true);
              }}
              aria-label="Add Activity or Upload File"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#00B140]/12 text-[#00B140] transition hover:bg-[#00B140] hover:text-white"
            >
              <Plus className="h-5 w-5" strokeWidth={2.6} />
            </button>
            <StintWordmark darkMode={darkMode} />
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setShowSearchModal(true)}
              aria-label="Search Drivers and Groups"
              className={`flex h-9 w-9 items-center justify-center rounded-full transition hover:text-[#00B140] ${
                darkMode ? "text-slate-300 hover:bg-slate-800" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Search className="h-5 w-5" />
            </button>
            <button
              onClick={() => {
                setSelectedActivityDetailId(null);
                setSelectedTrackDetailId(null);
                setActiveDmRecipient(null);
                setShowDmModal(true);
              }}
              aria-label="Direct Messages"
              className={`flex h-9 w-9 items-center justify-center rounded-full transition hover:text-[#00B140] ${
                showDmModal
                  ? "bg-[#00B140]/15 text-[#00B140]"
                  : darkMode
                  ? "text-slate-300 hover:bg-slate-800"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <MessageSquare className="h-5 w-5" />
            </button>
            <button
              onClick={() => {
                setUnreadNotifications(0);
                setShowNotificationsModal(true);
              }}
              aria-label="Notifications"
              className={`relative flex h-9 w-9 items-center justify-center rounded-full transition hover:text-[#00B140] ${
                darkMode ? "text-slate-300 hover:bg-slate-800" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              <Bell className="h-5 w-5" />
              {unreadNotifications > 0 && (
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#00B140] ring-2 ring-white dark:ring-slate-950" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-xl px-4 pt-4">
        {showDmModal
          ? renderMessagesPageView()
          : activeActivityDetail
          ? renderActivityDetailView(activeActivityDetail)
          : activeTrackDetail
          ? renderTrackDetailView(activeTrackDetail)
          : activeTab === "feed"
          ? renderFeedTab()
          : activeTab === "tracks"
          ? renderTracksTab()
          : activeTab === "drive"
          ? renderDriveTab()
          : activeTab === "groups"
          ? renderGroupsTab()
          : renderYouTab()}
      </main>

      <nav
        className={`fixed bottom-0 left-0 right-0 z-30 border-t backdrop-blur-xl ${
          darkMode
            ? "border-slate-800/80 bg-slate-950/90"
            : "border-slate-200/80 bg-white/90"
        }`}
      >
        <div className="mx-auto grid max-w-xl grid-cols-5 items-center px-2 py-1.5">
          <button
            onClick={() => {
              setShowDmModal(false);
              setSelectedActivityDetailId(null);
              setSelectedTrackDetailId(null);
              setActiveTab("feed");
            }}
            className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${
              !showDmModal && activeTab === "feed" && !activeTrackDetail && !activeActivityDetail
                ? "text-[#00B140]"
                : "text-slate-500"
            }`}
          >
            <Home className="h-5 w-5" />
            <span>Feed</span>
          </button>

          <button
            onClick={() => {
              setShowDmModal(false);
              setSelectedActivityDetailId(null);
              setSelectedTrackDetailId(null);
              setActiveTab("tracks");
            }}
            className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${
              !showDmModal && (activeTab === "tracks" || activeTrackDetail)
                ? "text-[#00B140]"
                : "text-slate-500"
            }`}
          >
            <MiniTrackIcon className="h-5 w-5" />
            <span>Tracks</span>
          </button>

          <button
            onClick={() => {
              setShowDmModal(false);
              setSelectedActivityDetailId(null);
              setSelectedTrackDetailId(null);
              setActiveTab("drive");
            }}
            className="flex flex-col items-center justify-center"
          >
            <span
              className={`flex h-11 w-11 items-center justify-center rounded-full shadow-md transition ${
                !showDmModal && activeTab === "drive"
                  ? "bg-[#00B140] text-white ring-4 ring-[#00B140]/25"
                  : "bg-slate-950 text-[#00B140] ring-2 ring-[#00B140]"
              }`}
            >
              <Gauge className="h-5 w-5" />
            </span>
            <span
              className={`mt-0.5 text-[10px] font-black ${
                !showDmModal && activeTab === "drive" ? "text-[#00B140]" : "text-slate-500"
              }`}
            >
              Record
            </span>
          </button>

          <button
            onClick={() => {
              setShowDmModal(false);
              setSelectedActivityDetailId(null);
              setSelectedTrackDetailId(null);
              setActiveTab("groups");
            }}
            className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${
              !showDmModal && activeTab === "groups" ? "text-[#00B140]" : "text-slate-500"
            }`}
          >
            <Users className="h-5 w-5" />
            <span>Groups</span>
          </button>

          <button
            onClick={() => {
              setShowDmModal(false);
              setSelectedActivityDetailId(null);
              setSelectedTrackDetailId(null);
              setActiveTab("you");
            }}
            className={`flex flex-col items-center gap-0.5 py-1 text-[10px] font-bold ${
              !showDmModal && activeTab === "you" ? "text-[#00B140]" : "text-slate-500"
            }`}
          >
            <User className="h-5 w-5" />
            <span>You</span>
          </button>
        </div>
      </nav>

      {/* =================================================================== */}
      {/* MODAL 1: SAVE STINT & PICK MOTORSPORT DISCIPLINE                    */}
      {/* =================================================================== */}
      {showSaveStintModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Save Session &amp; Pick Motorsport</h2>
              <button
                onClick={() => setShowSaveStintModal(false)}
                className="rounded-full p-1 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-3">
              <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                Sport
              </label>
              <div className="relative mt-1.5">
                <select
                  value={selectedDisciplineId}
                  onChange={(e) => setSelectedDisciplineId(e.target.value)}
                  className={`w-full appearance-none rounded-xl border px-3.5 py-2.5 pr-9 text-xs font-black outline-none transition focus:border-[#00B140] ${
                    darkMode
                      ? "border-slate-700 bg-slate-950 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-900"
                  }`}
                >
                  {["Auto", "Moto", "Snow & Marine", "Virtual"].map((groupName) => (
                    <optgroup key={groupName} label={groupName}>
                      {MOTORSPORT_DISCIPLINES.filter((d) => d.group === groupName).map((disc) => (
                        <option key={disc.id} value={disc.id}>
                          {disc.label}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
            </div>

            {driveMode === "OUTDOOR_GPS" && (
              <div className="mt-4 space-y-2">
                {realGpsDistanceKm < 0.02 && liveLaps.length === 0 ? (
                  <div
                    className={`rounded-xl border p-3 text-xs ${
                      darkMode ? "border-slate-800 bg-slate-950 text-slate-400" : "border-slate-200 bg-slate-50 text-slate-500"
                    }`}
                  >
                    <p className="font-black text-slate-700 dark:text-slate-200">No GPS movement detected</p>
                    <p className="mt-0.5 text-[11px]">
                      This session will save with your elapsed time only (0 km, 0 laps, no track map).
                    </p>
                  </div>
                ) : (
                  <>
                    <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                      Name Your Road Run or Select a Track
                    </label>
                    <input
                      value={customNewTrackName}
                      onChange={(e) => setCustomNewTrackName(e.target.value)}
                      placeholder="Name this road or track (e.g., My Road Test Run)..."
                      className={`w-full rounded-xl border px-3 py-2 text-xs font-bold outline-none ${
                        darkMode
                          ? "border-slate-700 bg-slate-950 text-white"
                          : "border-slate-200 bg-slate-50 text-slate-900"
                      }`}
                    />
                    {customNewTrackName.trim() && (
                      <div className="flex items-center justify-between text-xs">
                        <label className="inline-flex items-center gap-1.5 font-bold">
                          <input
                            type="checkbox"
                            checked={customNewTrackPrivate}
                            onChange={(e) => setCustomNewTrackPrivate(e.target.checked)}
                          />
                          Keep road/track private to me
                        </label>
                        <label className="inline-flex items-center gap-1.5 font-bold">
                          <input
                            type="checkbox"
                            checked={customNewTrackPointToPoint}
                            onChange={(e) =>
                              setCustomNewTrackPointToPoint(e.target.checked)
                            }
                          />
                          Point-to-Point Road
                        </label>
                      </div>
                    )}

                    <select
                      value={selectedTrackIdForSave}
                      onChange={(e) => setSelectedTrackIdForSave(e.target.value)}
                      className={`w-full rounded-xl border px-3 py-2 text-xs font-bold outline-none ${
                        darkMode
                          ? "border-slate-700 bg-slate-950 text-white"
                          : "border-slate-200 bg-slate-50 text-slate-900"
                      }`}
                    >
                      {tracks.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name} ({t.location})
                        </option>
                      ))}
                    </select>
                  </>
                )}
              </div>
            )}

            <div className="mt-4 space-y-2">
              <input
                value={saveNoteInput}
                onChange={(e) => setSaveNoteInput(e.target.value)}
                placeholder="Session title or notes..."
                className={`w-full rounded-xl border px-3 py-2.5 text-xs outline-none ${
                  darkMode
                    ? "border-slate-700 bg-slate-950 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-900"
                }`}
              />

              <button
                onClick={() => setShowOptionalSetupOnSave((v) => !v)}
                className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-[#00B140]"
              >
                <Wrench className="h-3.5 w-3.5 text-[#00B140]" />
                {showOptionalSetupOnSave
                  ? "Hide Tire Pressures & Setup Notes"
                  : "+ Add Tire Pressures & Setup Notes (Optional — Private by Default)"}
              </button>

              {showOptionalSetupOnSave && (
                <textarea
                  rows={2}
                  value={saveSetupInput}
                  onChange={(e) => setSaveSetupInput(e.target.value)}
                  placeholder="Hot tire pressures, camber, clickers..."
                  className={`w-full rounded-xl border p-2.5 text-xs outline-none ${
                    darkMode
                      ? "border-slate-700 bg-slate-950 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-900"
                  }`}
                />
              )}
            </div>

            <div className="mt-4 space-y-1.5">
              <label className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                Privacy Controls • Who Can See
              </label>
              <div className="relative">
                <select
                  value={savePrivacyLevel}
                  onChange={(e) => setSavePrivacyLevel(e.target.value)}
                  className={`w-full appearance-none rounded-xl border px-3.5 py-2.5 pr-9 text-xs font-black outline-none transition focus:border-[#00B140] ${
                    darkMode
                      ? "border-slate-700 bg-slate-950 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-900"
                  }`}
                >
                  <option value="EVERYONE">Everyone (Public)</option>
                  <option value="FOLLOWERS">Followers</option>
                  <option value="ONLY_YOU">Only You (Private)</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
            </div>

            <label
              className={`mt-2.5 flex cursor-pointer items-center justify-between rounded-xl border p-3 text-xs ${
                darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
              }`}
            >
              <span className="font-black">Export to Strava</span>
              <input
                type="checkbox"
                checked={exportToStravaOnSave}
                onChange={(e) => setExportToStravaOnSave(e.target.checked)}
                className="h-4 w-4 accent-[#00B140]"
              />
            </label>

            <button
              onClick={handleConfirmSaveStint}
              className="mt-4 w-full rounded-2xl bg-[#00B140] py-3 text-sm font-black text-white shadow-lg shadow-[#00B140]/25"
            >
              Save Activity
            </button>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 2: POST-SESSION TELEMETRY & HEART RATE STREAM BLENDER         */}
      {/* =================================================================== */}
      {blendTarget && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Add Watch or Telemetry Data</h2>
              <button
                onClick={() => setBlendTarget(null)}
                className="rounded-full p-1 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-3 space-y-2">
              {[
                {
                  id: "GARMIN_WATCH",
                  title: "Garmin / Apple Watch HR & Calories",
                  sub: "Match Heart Rate, Peak BPM & Calories",
                },
                {
                  id: "GARMIN_FIT",
                  title: "Garmin .FIT File",
                  sub: "GPS, G-force & Heart Rate",
                },
                {
                  id: "RACEBOX_25HZ",
                  title: "RaceBox / AiM 25Hz GPS",
                  sub: "High-precision corner apex trace",
                },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setBlendSourceType(opt.id)}
                  className={`w-full rounded-xl border p-3 text-left transition ${
                    blendSourceType === opt.id
                      ? "border-[#00B140] bg-[#00B140]/10"
                      : darkMode
                      ? "border-slate-800 bg-slate-950"
                      : "border-slate-200 bg-slate-50"
                  }`}
                >
                  <p className="text-xs font-black">{opt.title}</p>
                  <p className="text-[11px] text-slate-500">{opt.sub}</p>
                </button>
              ))}
            </div>

            <button
              onClick={handleConfirmTelemetryBlend}
              className="mt-4 w-full rounded-2xl bg-[#00B140] py-3 text-sm font-black text-white"
            >
              Merge Data
            </button>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 3: + TOP-LEFT SHEET (UPLOAD FILE / MANUAL / NEW ROAD)         */}
      {/* =================================================================== */}
      {showPlusSheet && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Upload Sim File or Log Run</h2>
              <button
                onClick={() => setShowPlusSheet(false)}
                className="rounded-full p-1 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-slate-500/10 p-1 text-xs font-bold">
              <button
                onClick={() => setPlusTab("IMPORT")}
                className={`rounded-lg py-1.5 ${
                  plusTab === "IMPORT" ? "bg-[#00B140] text-white" : "text-slate-500"
                }`}
              >
                Upload File
              </button>
              <button
                onClick={() => setPlusTab("MANUAL")}
                className={`rounded-lg py-1.5 ${
                  plusTab === "MANUAL" ? "bg-[#00B140] text-white" : "text-slate-500"
                }`}
              >
                Manual Entry
              </button>
              <button
                onClick={() => setPlusTab("CUSTOM_TRACK")}
                className={`rounded-lg py-1.5 ${
                  plusTab === "CUSTOM_TRACK" ? "bg-[#00B140] text-white" : "text-slate-500"
                }`}
              >
                Name Road
              </button>
            </div>

            {plusTab === "IMPORT" && (
              <div className="mt-4 space-y-2.5">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#00B140] py-3 text-xs font-black text-white shadow"
                >
                  <Upload className="h-4 w-4" /> Select File from iPhone / Computer (.CSV, .JSON, .FIT, .GPX)
                </button>
                <p className="text-[11px] text-slate-500">
                  Or test with a sample preset below:
                </p>
                {[
                  "iRacing Telemetry Export (.CSV / .IBT)",
                  "Assetto Corsa / ACC Session (.JSON)",
                  "Garmin Catalyst / Watch (.FIT)",
                ].map((logger) => (
                  <button
                    key={logger}
                    onClick={() => handleCreateManualOrImport(logger)}
                    className={`flex w-full items-center justify-between rounded-xl border p-3 text-left text-xs font-bold transition hover:border-[#00B140] ${
                      darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    <span>{logger}</span>
                    <Upload className="h-4 w-4 text-[#00B140]" />
                  </button>
                ))}
              </div>
            )}

            {plusTab === "MANUAL" && (
              <div className="mt-4 space-y-2.5">
                <select
                  value={manualTrackId}
                  onChange={(e) => setManualTrackId(e.target.value)}
                  className={`w-full rounded-xl border px-3 py-2 text-xs font-bold ${
                    darkMode
                      ? "border-slate-700 bg-slate-950 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-900"
                  }`}
                >
                  {tracks.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>

                <select
                  value={manualDisciplineId}
                  onChange={(e) => setManualDisciplineId(e.target.value)}
                  className={`w-full rounded-xl border px-3 py-2 text-xs font-bold ${
                    darkMode
                      ? "border-slate-700 bg-slate-950 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-900"
                  }`}
                >
                  {MOTORSPORT_DISCIPLINES.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.label}
                    </option>
                  ))}
                </select>

                <div className="grid grid-cols-2 gap-2">
                  <input
                    value={manualLaps}
                    onChange={(e) => setManualLaps(e.target.value)}
                    placeholder="Laps (e.g. 18)"
                    className={`rounded-xl border px-3 py-2 text-xs ${
                      darkMode
                        ? "border-slate-700 bg-slate-950 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-900"
                    }`}
                  />
                  <input
                    value={manualBestLap}
                    onChange={(e) => setManualBestLap(e.target.value)}
                    placeholder="Best Lap (e.g. 1:58.20)"
                    className={`rounded-xl border px-3 py-2 text-xs ${
                      darkMode
                        ? "border-slate-700 bg-slate-950 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-900"
                    }`}
                  />
                </div>

                <input
                  value={manualVehicle}
                  onChange={(e) => setManualVehicle(e.target.value)}
                  placeholder="Vehicle / Car / Bike"
                  className={`w-full rounded-xl border px-3 py-2 text-xs ${
                    darkMode
                      ? "border-slate-700 bg-slate-950 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-900"
                  }`}
                />

                <button
                  onClick={() => handleCreateManualOrImport("Manual Track Log")}
                  className="w-full rounded-2xl bg-[#00B140] py-2.5 text-xs font-black text-white"
                >
                  Save Manual Session
                </button>
              </div>
            )}

            {plusTab === "CUSTOM_TRACK" && (
              <div className="mt-4 space-y-2.5">
                <p className="text-xs text-slate-500">
                  Create a saved private backyard MX loop, kart track, or point-to-point hill climb:
                </p>
                <input
                  value={customNewTrackName}
                  onChange={(e) => setCustomNewTrackName(e.target.value)}
                  placeholder="Track Name (e.g. Backyard MX Loop)"
                  className={`w-full rounded-xl border px-3 py-2 text-xs font-bold ${
                    darkMode
                      ? "border-slate-700 bg-slate-950 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-900"
                  }`}
                />
                <div className="flex items-center justify-between text-xs">
                  <label className="inline-flex items-center gap-1.5 font-bold">
                    <input
                      type="checkbox"
                      checked={customNewTrackPrivate}
                      onChange={(e) => setCustomNewTrackPrivate(e.target.checked)}
                    />
                    Private (Only visible to me)
                  </label>
                  <label className="inline-flex items-center gap-1.5 font-bold">
                    <input
                      type="checkbox"
                      checked={customNewTrackPointToPoint}
                      onChange={(e) => setCustomNewTrackPointToPoint(e.target.checked)}
                    />
                    Point-to-Point Route
                  </label>
                </div>
                <button
                  onClick={() => {
                    if (!customNewTrackName.trim()) return;
                    const newTrack = {
                      id: `custom-${Date.now()}`,
                      name: customNewTrackName.trim(),
                      shortName: customNewTrackName.trim(),
                      location: customNewTrackPrivate ? "Saved Private Track" : "Community Custom Track",
                      distanceAwayKm: 0,
                      lengthKm: 1.4,
                      turns: 8,
                      elevationGainM: customNewTrackPointToPoint ? 140 : 12,
                      isPointToPoint: customNewTrackPointToPoint,
                      isCustomPrivate: customNewTrackPrivate,
                      svgPath: customNewTrackPointToPoint
                        ? "M 28 164 C 66 146, 88 112, 134 106 C 176 100, 194 64, 266 32"
                        : "M 54 136 C 34 104, 52 56, 98 52 C 144 48, 162 84, 198 78 C 234 72, 256 108, 232 142 C 204 172, 82 168, 54 136 Z",
                      startCoord: { x: 28, y: 164 },
                      endCoord: customNewTrackPointToPoint ? { x: 266, y: 32 } : undefined,
                      highlightCorner: { x: 168, y: 84, name: "Main Apex" },
                      records: {
                        OVERALL: { holder: userAccount.name, vehicle: "Personal Best", time: "—", date: "Dec 2026" },
                        GT: { holder: "—", vehicle: "—", time: "—", date: "—" },
                        OPEN_WHEEL: { holder: "—", vehicle: "—", time: "—", date: "—" },
                        PROTOTYPE: { holder: "—", vehicle: "—", time: "—", date: "—" },
                        MOTO: { holder: "—", vehicle: "—", time: "—", date: "—" },
                      },
                      cornerCrowns: [],
                    };
                    setTracks((prev) => [newTrack, ...prev]);
                    setCustomNewTrackName("");
                    setShowPlusSheet(false);
                    setActiveTab("tracks");
                    showToast("Saved custom track to your directory");
                  }}
                  className="w-full rounded-2xl bg-[#00B140] py-2.5 text-xs font-black text-white"
                >
                  Save Custom Track
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 4: SMART PRIVACY PROFILE                                      */}
      {/* =================================================================== */}
      {showPrivacyModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Privacy Defaults</h2>
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="rounded-full p-1 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-3 space-y-2">
              {[
                {
                  key: "SOCIAL_PADDOCK",
                  title: "Social Paddock",
                  sub: "Lap times & GPS public; setup notes & PRs private",
                },
                {
                  key: "STEALTH",
                  title: "Stealth",
                  sub: "Lap times & video private; GPS map & photos public",
                },
                {
                  key: "OPEN_BOOK",
                  title: "Open Book",
                  sub: "Share lap times, GPS, video & setup notes",
                },
              ].map((p) => (
                <button
                  key={p.key}
                  onClick={() => applyPrivacyPreset(p.key)}
                  className={`w-full rounded-xl border p-3 text-left transition ${
                    privacyPreset === p.key
                      ? "border-[#00B140] bg-[#00B140]/10"
                      : darkMode
                      ? "border-slate-800 bg-slate-950"
                      : "border-slate-200 bg-slate-50"
                  }`}
                >
                  <p className="text-xs font-black">{p.title}</p>
                  <p className="text-[11px] text-slate-500">{p.sub}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 5: MOTORSPORT TIMER RULES                                     */}
      {/* =================================================================== */}
      {showRulesModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Smart Lap Timer Rules</h2>
              <button
                onClick={() => setShowRulesModal(false)}
                className="rounded-full p-1 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-3 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold">Armed Auto-Start Speed</span>
                <select
                  value={timerRules.autoStartSpeedKmh}
                  onChange={(e) =>
                    setTimerRules((r) => ({
                      ...r,
                      autoStartSpeedKmh: Number(e.target.value),
                    }))
                  }
                  className="rounded-lg border border-slate-500/20 px-2 py-1 font-black text-[#00B140]"
                >
                  <option value={20}>20 km/h</option>
                  <option value={30}>30 km/h</option>
                  <option value={40}>40 km/h</option>
                </select>
              </div>

              <label className="flex items-center justify-between">
                <span className="font-bold">
                  Never stop on spin-out or red flag (0 km/h latch)
                </span>
                <input
                  type="checkbox"
                  checked={timerRules.keepRecordingOnSpinOrStop}
                  onChange={(e) =>
                    setTimerRules((r) => ({
                      ...r,
                      keepRecordingOnSpinOrStop: e.target.checked,
                    }))
                  }
                  className="h-4 w-4 accent-[#00B140]"
                />
              </label>

              <div className="flex items-center justify-between">
                <span className="font-bold">Paddock Stationary Auto-Save</span>
                <select
                  value={timerRules.idleAutoSaveMinutes}
                  onChange={(e) =>
                    setTimerRules((r) => ({
                      ...r,
                      idleAutoSaveMinutes: Number(e.target.value),
                    }))
                  }
                  className="rounded-lg border border-slate-500/20 px-2 py-1 font-black text-[#00B140]"
                >
                  <option value={5}>5 mins</option>
                  <option value={10}>10 mins</option>
                  <option value={15}>15 mins</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 6: SESSION SPLIT & IDLE-TRIM TOOL                             */}
      {/* =================================================================== */}
      {splitTargetStint && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Split Session &amp; Trim Idle</h2>
              <button
                onClick={() => setSplitTargetStint(null)}
                className="rounded-full p-1 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Forgot to pause between sessions? Split {splitTargetStint.name} ({splitTargetStint.laps} laps) into two clean stints:
            </p>
            <div className="mt-4 space-y-3 text-xs">
              <div>
                <div className="flex justify-between font-bold">
                  <span>Split after Lap #{splitAfterLap}</span>
                  <span className="text-[#00B140]">
                    {splitAfterLap} laps / {splitTargetStint.laps - splitAfterLap} laps
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={Math.max(1, splitTargetStint.laps - 1)}
                  value={splitAfterLap}
                  onChange={(e) => setSplitAfterLap(Number(e.target.value))}
                  className="mt-1 w-full accent-[#00B140]"
                />
              </div>

              <div>
                <div className="flex justify-between font-bold">
                  <span>Trim Stationary Paddock Gap</span>
                  <span className="text-[#00B140]">{trimIdleMinutes} mins removed</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={25}
                  value={trimIdleMinutes}
                  onChange={(e) => setTrimIdleMinutes(Number(e.target.value))}
                  className="mt-1 w-full accent-[#00B140]"
                />
              </div>

              <button
                onClick={handleApplyStintSplit}
                className="w-full rounded-2xl bg-[#00B140] py-2.5 text-xs font-black text-white"
              >
                Apply Split &amp; Trim
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 7: CREATE YOUR ACCOUNT & IPHONE HOME SCREEN INSTALL           */}
      {/* =================================================================== */}
      {showAccountModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Your Driver Account &amp; iPhone Setup</h2>
              <button
                onClick={() => setShowAccountModal(false)}
                className="rounded-full p-1 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              className={`mt-3 rounded-2xl border p-3.5 text-xs ${
                darkMode
                  ? "border-[#00B140]/40 bg-[#00B140]/10"
                  : "border-[#00B140]/30 bg-[#00B140]/5"
              }`}
            >
              <p className="inline-flex items-center gap-1.5 font-black text-[#00B140]">
                <Smartphone className="h-4 w-4" /> Step 1: Add Stint to Your iPhone Home Screen
              </p>
              <ol className="mt-1.5 list-decimal space-y-1 pl-4 text-[11px] text-slate-500">
                <li>Open your live Stint URL in <strong>Safari</strong> on your iPhone.</li>
                <li>Tap Safari&apos;s <strong>Share</strong> icon → <strong>Add to Home Screen</strong>.</li>
                <li>Launches full-screen like a native iOS app and saves all your road runs, sim logs, and account details on your phone.</li>
              </ol>
            </div>

            <div className="mt-4 space-y-2.5">
              <p className="text-xs font-black">Step 2: Set Up Your Personal Driver Profile</p>
              <input
                value={authNameInput}
                onChange={(e) => setAuthNameInput(e.target.value)}
                placeholder={`Driver Name (current: ${userAccount.name})`}
                className={`w-full rounded-xl border px-3 py-2 text-xs ${
                  darkMode
                    ? "border-slate-700 bg-slate-950 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-900"
                }`}
              />
              <input
                value={authEmailInput}
                onChange={(e) => setAuthEmailInput(e.target.value)}
                placeholder={`Email Address (current: ${userAccount.email})`}
                className={`w-full rounded-xl border px-3 py-2 text-xs ${
                  darkMode
                    ? "border-slate-700 bg-slate-950 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-900"
                }`}
              />
              <button
                onClick={() => {
                  const nextName = authNameInput.trim() || userAccount.name;
                  const nextEmail = authEmailInput.trim() || userAccount.email;
                  setUserAccount({
                    signedIn: true,
                    name: nextName,
                    email: nextEmail,
                    authMethod: "Passkey + 2FA Saved",
                  });
                  setAuthNameInput("");
                  setAuthEmailInput("");
                  setShowAccountModal(false);
                  showToast(`Saved account for ${nextName} (${nextEmail})`);
                }}
                className="w-full rounded-xl bg-[#00B140] py-2.5 text-xs font-black text-white"
              >
                Save My Driver Account
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 8: SEARCH, DIRECT MESSAGES, NOTIFICATIONS & COMMENTS          */}
      {/* =================================================================== */}
      {showSearchModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Search Drivers &amp; Groups</h2>
              <button onClick={() => setShowSearchModal(false)}>
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search drivers, Area 27, Porsche GT3, MX..."
              className={`mt-3 w-full rounded-xl border px-3 py-2 text-xs outline-none ${
                darkMode
                  ? "border-slate-700 bg-slate-950 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-900"
              }`}
            />
            <div className="mt-3 space-y-2 text-xs">
              {["Elena Vance (@evance_gt3)", "Devon Brooks (@dbrooks_moto)", "Marcus Chen (@mchen_gt4)"]
                .filter((d) => d.toLowerCase().includes(searchQuery.toLowerCase()))
                .map((driver) => (
                  <div
                    key={driver}
                    className={`flex items-center justify-between rounded-xl p-2.5 ${
                      darkMode ? "bg-slate-950" : "bg-slate-50"
                    }`}
                  >
                    <span className="font-bold">{driver}</span>
                    <button
                      onClick={() => showToast(`Following ${driver}`)}
                      className="rounded-full bg-[#00B140] px-3 py-1 text-[11px] font-black text-white"
                    >
                      Follow
                    </button>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {showNotificationsModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Paddock Notifications</h2>
              <button onClick={() => setShowNotificationsModal(false)}>
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>
            <div className="mt-3 space-y-2 text-xs">
              <div className={`rounded-xl p-3 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                <p className="font-bold">Elena Vance gave Kudos to your Laguna Seca Track Day</p>
                <p className="text-[11px] text-slate-500">14m ago</p>
              </div>
              <div className={`rounded-xl p-3 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                <p className="font-bold">6-Week Seat-Time Streak Unlocked!</p>
                <p className="text-[11px] text-slate-500">Today</p>
              </div>
              <div className={`rounded-xl p-3 ${darkMode ? "bg-slate-950" : "bg-slate-50"}`}>
                <p className="font-bold">Coach Sam Mercer posted your Area 27 Thursday focus plan</p>
                <p className="text-[11px] text-slate-500">Yesterday</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeCommentActivityId && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Session Comments</h2>
              <button onClick={() => setActiveCommentActivityId(null)}>
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>
            <div className="mt-3 max-h-56 space-y-2 overflow-y-auto">
              {(
                activities.find((a) => a.id === activeCommentActivityId)?.comments ||
                []
              ).map((c) => (
                <div
                  key={c.id}
                  className={`rounded-xl p-2.5 text-xs ${
                    darkMode ? "bg-slate-950" : "bg-slate-50"
                  }`}
                >
                  <div className="flex justify-between">
                    <span className="font-black">{c.author}</span>
                    <span className="text-[10px] text-slate-400">{c.time}</span>
                  </div>
                  <p className="mt-0.5">{c.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <input
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                placeholder="Add a paddock comment..."
                className={`flex-1 rounded-xl border px-3 py-2 text-xs outline-none ${
                  darkMode
                    ? "border-slate-700 bg-slate-950 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-900"
                }`}
              />
              <button
                onClick={handleAddComment}
                className="rounded-xl bg-[#00B140] px-4 py-2 text-xs font-black text-white"
              >
                Post
              </button>
            </div>
          </div>
        </div>
      )}

      {shareActivity && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`w-full max-w-sm rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Send Session in DM</h2>
              <button onClick={() => setShareActivity(null)}>
                <X className="h-5 w-5 text-slate-500" />
              </button>
            </div>

            {/* Session Preview Card */}
            <div className="mt-3 rounded-2xl bg-slate-950 p-3.5 text-white">
              <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-wider text-[#00E054]">
                <span>{shareActivity.driverName}</span>
                <span>{shareActivity.disciplineLabel}</span>
              </div>
              <p className="mt-1 text-xs font-black">{shareActivity.title}</p>
              <div className="mt-2.5 grid grid-cols-3 gap-2 border-t border-slate-800 pt-2.5">
                <div>
                  <p className="text-[10px] text-slate-400">BEST</p>
                  <p className="font-mono text-xs font-black text-[#00B140]">
                    {shareActivity.bestLap}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400">LAPS</p>
                  <p className="text-xs font-black">{shareActivity.totalLaps}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-400">DISTANCE</p>
                  <p className="text-xs font-black">{shareActivity.distanceKm} km</p>
                </div>
              </div>
            </div>

            {/* Pick Paddock Friend */}
            <div className="mt-3.5">
              <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                Send To
              </p>
              <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                {[
                  { name: "Elena Vance", initials: "EV" },
                  { name: "Marcus Chen", initials: "MC" },
                  { name: "Devon Brooks", initials: "DB" },
                ].map((friend) => {
                  const selected = shareDmRecipient === friend.name;
                  return (
                    <button
                      key={friend.name}
                      onClick={() => setShareDmRecipient(friend.name)}
                      className={`flex flex-col items-center gap-1 rounded-xl border p-2 text-center transition ${
                        selected
                          ? "border-[#00B140] bg-[#00B140]/12 text-[#00B140]"
                          : darkMode
                          ? "border-slate-800 bg-slate-950 text-slate-300"
                          : "border-slate-200 bg-slate-50 text-slate-700"
                      }`}
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-[11px] font-black text-white">
                        {friend.initials}
                      </span>
                      <span className="truncate text-[10px] font-black">
                        {friend.name.split(" ")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <input
              value={shareDmNote}
              onChange={(e) => setShareDmNote(e.target.value)}
              placeholder="Write a message (e.g. Look at Turn 8 speed)..."
              className={`mt-3 w-full rounded-xl border px-3 py-2 text-xs outline-none ${
                darkMode
                  ? "border-slate-700 bg-slate-950 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-900"
              }`}
            />

            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setShareActivity(null);
                  showToast("Copied session link to clipboard");
                }}
                className={`rounded-2xl border py-2.5 text-xs font-black ${
                  darkMode ? "border-slate-700 text-slate-300" : "border-slate-300 text-slate-700"
                }`}
              >
                Copy Link
              </button>
              <button
                onClick={handleSendActivityViaDm}
                className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-[#00B140] py-2.5 text-xs font-black text-white shadow-md shadow-[#00B140]/25"
              >
                <Send className="h-3.5 w-3.5" /> Send DM
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 9: BLUETOOTH HEART RATE MONITOR PAIRING                       */}
      {/* =================================================================== */}
      {showHrSensorModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl p-5 shadow-2xl ${
              darkMode ? "bg-slate-900 text-white" : "bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black">Pair Heart Rate Monitor</h2>
              <button
                onClick={() => setShowHrSensorModal(false)}
                className="rounded-full p-1 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Turn on <strong>Broadcast Heart Rate</strong> on your Garmin watch or wear your chest strap, then tap Connect:
            </p>

            {bleStatusNotice && (
              <div className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-600 dark:text-amber-300">
                {bleStatusNotice}
              </div>
            )}

            <div className="mt-3 space-y-2">
              {[
                { id: "garmin-watch", name: "Garmin Watch (Broadcast HR)" },
                { id: "garmin-hrm", name: "Garmin HRM-Pro / Dual" },
                { id: "polar-h10", name: "Polar H10 / Wahoo TICKR" },
              ].map((sensor) => (
                <button
                  key={sensor.id}
                  disabled={isScanningBle}
                  onClick={() => handlePairHrDevice(sensor)}
                  className={`flex w-full items-center justify-between rounded-xl border p-3 text-left text-xs transition hover:border-[#00B140] ${
                    darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                  }`}
                >
                  <span className="font-black">{sensor.name}</span>
                  <span className="rounded-full bg-[#00B140] px-3 py-1 text-[11px] font-black text-white">
                    {isScanningBle ? "Scanning..." : "Connect"}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}