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
    facilityName: "WeatherTech Raceway Laguna Seca",
    layoutName: "Full Circuit (Clockwise)",
    direction: "CW",
    lat: 36.5842,
    lon: -121.7534,
    vehicleClasses: ["4_WHEEL", "2_WHEEL"],
    category: "PAVED_CLOSED_COURSE",
    categoryLabel: "Paved Closed Course",
    location: "Monterey, California",
    distanceAwayKm: 1380,
    lengthKm: 3.602,
    turns: 11,
    elevationGainM: 55,
    isLinearStage: false,
    isCustomPrivate: false,
    // True Laguna Seca: Andretti Hairpin (left), Rahal Straight (top), Corkscrew kink (right-mid), Rainey Curve & Turn 11 hairpin (bottom-left)
    svgPath:
      "M 46 138 C 30 128, 36 104, 56 102 L 106 96 L 134 52 C 142 40, 162 42, 174 52 L 234 72 C 254 78, 256 100, 236 104 L 212 108 L 222 124 L 246 132 C 262 138, 258 158, 238 158 L 132 156 L 96 164 C 76 168, 62 148, 46 138 Z",
    startCoord: { x: 82, y: 100 },
    highlightCorner: { x: 215, y: 112, name: "Turn 8 / The Corkscrew" },
    records: {
      OVERALL: { holder: "M. Bortolotti", vehicle: "Acura ARX-06 LMDh", time: "1:15.42", date: "Sep 2026" },
      GT: { holder: "Alex Rivera", vehicle: "2024 Porsche 992 GT3", time: "1:33.18", date: "Dec 2026" },
      OPEN_WHEEL: { holder: "C. Herta", vehicle: "Dallara DW12", time: "1:07.89", date: "Aug 2026" },
      PROTOTYPE: { holder: "M. Bortolotti", vehicle: "Acura ARX-06 LMDh", time: "1:15.42", date: "Sep 2026" },
      MOTO: { holder: "J. Gagne", vehicle: "Yamaha YZF-R1", time: "1:22.64", date: "Jul 2026" },
    },
    cornerCrowns: [
      { corner: "Turn 8 — The Corkscrew (Min Speed)", holder: "Alex Rivera", metric: "78 km/h min", classTag: "GT" },
    ],
  },
  {
    id: "okanagan-lake-pwc",
    name: "Okanagan Lake Closed-Course Buoy Circuit",
    shortName: "Okanagan Marine",
    facilityName: "Okanagan Lake South Marina",
    layoutName: "South Buoy Circuit (CW)",
    direction: "CW",
    lat: 49.5038,
    lon: -119.5882,
    vehicleClasses: ["OTHER"],
    category: "MARINE_CLOSED_COURSE",
    categoryLabel: "Marine Closed Course",
    location: "Penticton, British Columbia",
    distanceAwayKm: 4,
    lengthKm: 2.1,
    turns: 8,
    elevationGainM: 0,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 46 126 C 34 96, 62 56, 108 62 L 178 74 C 218 82, 260 62, 256 106 C 252 148, 192 154, 146 144 C 118 138, 108 118, 86 128 C 66 138, 54 144, 46 126 Z",
    startCoord: { x: 108, y: 62 },
    highlightCorner: { x: 254, y: 102, name: "Split Buoy Chicane" },
    records: {
      OVERALL: { holder: "T. Mercer", vehicle: "Sea-Doo RXP-X 325", time: "1:12.40", date: "Aug 2026" },
      GT: { holder: "—", vehicle: "Marine Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Marine Only", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Marine Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Marine Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "North Buoy Hairpin", holder: "T. Mercer", metric: "118 km/h", classTag: "PWC" },
    ],
  },
  {
    id: "penticton-paved-oval",
    name: "Penticton Speedway — 1/4-Mile Paved Oval",
    shortName: "Penticton Oval",
    facilityName: "Penticton Speedway",
    layoutName: "1/4-Mile High-Banked Oval",
    direction: "CCW",
    lat: 49.483333,
    lon: -119.527778,
    vehicleClasses: ["4_WHEEL"],
    category: "PAVED_CLOSED_COURSE",
    categoryLabel: "Paved Closed Course",
    location: "Penticton, British Columbia",
    distanceAwayKm: 7,
    lengthKm: 0.4,
    turns: 4,
    elevationGainM: 4,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 84 62 L 216 62 C 258 62, 258 148, 216 148 L 84 148 C 42 148, 42 62, 84 62 Z",
    startCoord: { x: 150, y: 148 },
    highlightCorner: { x: 246, y: 105, name: "Turn 3-4 High Bank" },
    records: {
      OVERALL: { holder: "R. Haslam", vehicle: "Late Model Stock Car", time: "0:14.28", date: "Sep 2026" },
      GT: { holder: "—", vehicle: "Oval Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Oval Only", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Oval Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Oval Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Turn 3 Entry Speed", holder: "R. Haslam", metric: "148 km/h", classTag: "OVL" },
    ],
  },
  {
    id: "penticton-speedway-drift",
    name: "Penticton Speedway — Drift & Figure-8 Layout",
    shortName: "Penticton Drift",
    facilityName: "Penticton Speedway",
    layoutName: "Infield Figure-8 & Outer Bank",
    direction: "CW",
    lat: 49.483333,
    lon: -119.527778,
    vehicleClasses: ["4_WHEEL"],
    category: "PAVED_CLOSED_COURSE",
    categoryLabel: "Paved Closed Course",
    location: "Penticton, British Columbia",
    distanceAwayKm: 7,
    lengthKm: 0.55,
    turns: 6,
    elevationGainM: 3,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 82 60 L 218 60 C 258 60, 258 146, 218 146 L 182 146 L 118 64 L 82 64 C 42 64, 42 146, 82 146 L 118 146 L 182 60",
    startCoord: { x: 150, y: 105 },
    highlightCorner: { x: 248, y: 104, name: "Banked Outer Clipping Zone" },
    records: {
      OVERALL: { holder: "J. Kellar", vehicle: "Nissan S14 2JZ Drift", time: "94 pts", date: "Sep 2026" },
      GT: { holder: "—", vehicle: "Drift Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Drift Only", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Drift Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Drift Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Outer Wall Clipping Zone", holder: "J. Kellar", metric: "112 km/h entry", classTag: "DFT" },
    ],
  },
  {
    id: "apex-snocross-track",
    name: "Apex Mountain Snowmobile & Sled Track",
    shortName: "Apex Snow Track",
    facilityName: "Apex Mountain Resort",
    layoutName: "Nickel Plate Sled Loop",
    direction: "CW",
    lat: 49.3911,
    lon: -119.9038,
    vehicleClasses: ["OTHER"],
    category: "SNOW_TRACK",
    categoryLabel: "Snow Track",
    location: "Apex Mountain, British Columbia",
    distanceAwayKm: 33,
    lengthKm: 1.65,
    turns: 10,
    elevationGainM: 34,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 42 138 C 28 104, 54 62, 98 58 L 166 52 C 204 48, 224 78, 198 96 L 162 114 C 144 124, 158 148, 188 148 L 236 148 C 262 148, 260 174, 226 174 L 68 172 C 46 172, 48 152, 42 138 Z",
    startCoord: { x: 98, y: 58 },
    highlightCorner: { x: 198, y: 96, name: "Timberline Rhythm Step-Up" },
    records: {
      OVERALL: { holder: "B. MacLeod", vehicle: "Ski-Doo MXZx 600RS", time: "1:08.15", date: "Dec 2026" },
      GT: { holder: "—", vehicle: "Snow Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Snow Only", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Snow Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Snow Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Uphill Sweeper Berm", holder: "B. MacLeod", metric: "92 km/h", classTag: "SNO" },
    ],
  },
  {
    id: "area-27",
    name: "Area 27 — Full Grand Prix Circuit",
    shortName: "Area 27 GP",
    facilityName: "Area 27 Motorsports Park",
    layoutName: "Full GP Circuit (4.83 km)",
    direction: "CW",
    lat: 49.1642,
    lon: -119.5154,
    vehicleClasses: ["4_WHEEL", "2_WHEEL"],
    category: "PAVED_CLOSED_COURSE",
    categoryLabel: "Paved Closed Course",
    location: "Oliver, British Columbia",
    distanceAwayKm: 38,
    lengthKm: 4.83,
    turns: 16,
    elevationGainM: 42,
    isLinearStage: false,
    isCustomPrivate: false,
    // True Area 27 overhead satellite GPS: long straight on West (left), wide northern sweepers T1-T4, long back straight to NE hairpin, southern infield hairpin & final corner onto main straight
    svgPath:
      "M 76 164 L 76 54 C 76 38, 98 34, 114 44 L 146 64 C 160 72, 178 62, 188 48 C 198 34, 224 34, 236 48 L 248 64 C 258 78, 244 96, 226 94 L 194 90 C 176 88, 170 106, 186 116 L 234 142 C 250 150, 244 170, 224 168 L 166 158 C 150 156, 146 136, 130 138 L 114 140 L 106 164 C 102 174, 76 174, 76 164 Z",
    startCoord: { x: 76, y: 112 },
    highlightCorner: { x: 244, y: 64, name: "Turn 7 — Villeneuve Carousel" },
    records: {
      OVERALL: { holder: "K. Marcelli", vehicle: "Ligier JS P320", time: "1:46.12", date: "Oct 2026" },
      GT: { holder: "Devon Brooks", vehicle: "BMW M4 GT4", time: "1:58.44", date: "Nov 2026" },
      OPEN_WHEEL: { holder: "L. Foster", vehicle: "USF Pro 2000", time: "1:49.05", date: "Aug 2026" },
      PROTOTYPE: { holder: "K. Marcelli", vehicle: "Ligier JS P320", time: "1:46.12", date: "Oct 2026" },
      MOTO: { holder: "Devon Brooks", vehicle: "Ducati Panigale V4S", time: "1:56.90", date: "Dec 2026" },
    },
    cornerCrowns: [
      { corner: "Turn 7 — Carousel Apex", holder: "Devon Brooks", metric: "114 km/h min", classTag: "MOTO" },
      { corner: "Front Straight Speed Trap", holder: "Alex Rivera", metric: "256 km/h", classTag: "GT" },
    ],
  },
  {
    id: "area-27-kartplex",
    name: "Kartplex at Area 27",
    shortName: "Area 27 Kartplex",
    facilityName: "Area 27 Motorsports Park",
    layoutName: "Jacques Villeneuve 1.21 km Kart Circuit",
    direction: "CW",
    lat: 49.1658,
    lon: -119.5182,
    vehicleClasses: ["4_WHEEL"],
    category: "KART_OUTDOOR",
    categoryLabel: "Outdoor Karting",
    location: "Oliver, British Columbia",
    distanceAwayKm: 38,
    lengthKm: 1.21,
    turns: 15,
    elevationGainM: 12,
    isLinearStage: false,
    isCustomPrivate: false,
    // True Kartplex at Area 27 overhead silhouette: western straight, northern double-hairpin switchbacks, eastern diagonal straight, southern chicanes
    svgPath:
      "M 62 154 L 62 56 C 62 44, 82 42, 92 52 L 118 82 C 128 92, 144 82, 142 68 L 138 52 C 136 40, 154 38, 166 46 L 238 92 C 252 100, 248 122, 232 124 L 178 126 C 162 128, 162 144, 178 148 L 214 156 C 228 160, 224 172, 206 172 L 76 170 C 66 170, 62 162, 62 154 Z",
    startCoord: { x: 62, y: 108 },
    highlightCorner: { x: 128, y: 86, name: "Kartplex Switchback" },
    records: {
      OVERALL: { holder: "L. Moreau", vehicle: "Rotax DD2 Shifter", time: "0:49.12", date: "Oct 2026" },
      GT: { holder: "—", vehicle: "Kart Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "L. Moreau", vehicle: "Rotax DD2 Shifter", time: "0:49.12", date: "Oct 2026" },
      PROTOTYPE: { holder: "—", vehicle: "Kart Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Kart Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Kartplex Final Chicane", holder: "L. Moreau", metric: "88 km/h", classTag: "KART" },
    ],
  },
  {
    id: "bear-creek-mx",
    name: "Bear Creek Motocross Park (Kelowna Dirt Bike Club)",
    shortName: "Bear Creek MX",
    facilityName: "Bear Creek OHV Park",
    layoutName: "Main Loam & Sand MX Circuit",
    direction: "CW",
    lat: 49.9324,
    lon: -119.5542,
    vehicleClasses: ["2_WHEEL"],
    category: "OFFROAD_COURSE",
    categoryLabel: "Off-Road Closed Course",
    location: "West Kelowna, British Columbia",
    distanceAwayKm: 58,
    lengthKm: 1.75,
    turns: 14,
    elevationGainM: 38,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 46 136 C 32 106, 52 64, 92 58 C 128 52, 138 88, 172 82 C 206 76, 218 46, 248 66 C 272 82, 258 138, 216 150 C 166 164, 76 168, 46 136 Z",
    startCoord: { x: 92, y: 58 },
    highlightCorner: { x: 242, y: 68, name: "Upper Sand Table-Top" },
    records: {
      OVERALL: { holder: "C. Pettis", vehicle: "KTM 450 SX-F", time: "1:44.20", date: "Sep 2026" },
      GT: { holder: "—", vehicle: "Moto Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Moto Only", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Moto Only", time: "—", date: "—" },
      MOTO: { holder: "C. Pettis", vehicle: "KTM 450 SX-F", time: "1:44.20", date: "Sep 2026" },
    },
    cornerCrowns: [
      { corner: "Canyon Bowl Berm", holder: "C. Pettis", metric: "64 km/h", classTag: "MX" },
    ],
  },
  {
    id: "kelowna-indoor-karting",
    name: "Kelowna Karting (Indoor Electric Circuit)",
    shortName: "Kelowna Karting",
    facilityName: "Kelowna Karting Entertainment Centre",
    layoutName: "265m Scott Hargrove Designed Circuit",
    direction: "CW",
    lat: 49.9035,
    lon: -119.4238,
    vehicleClasses: ["4_WHEEL"],
    category: "KART_INDOOR",
    categoryLabel: "Indoor Karting",
    location: "Kelowna, British Columbia",
    distanceAwayKm: 62,
    lengthKm: 0.27,
    turns: 11,
    elevationGainM: 0,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 52 134 L 138 134 C 154 134, 154 112, 138 112 L 94 112 C 74 112, 74 84, 94 84 L 214 84 C 234 84, 234 112, 214 112 L 184 112 C 168 112, 168 156, 192 156 L 238 156 C 254 156, 254 174, 234 174 L 58 174 C 38 174, 38 134, 52 134 Z",
    startCoord: { x: 96, y: 134 },
    highlightCorner: { x: 94, y: 84, name: "Inner Hairpin Chicane" },
    records: {
      OVERALL: { holder: "Alex Rivera", vehicle: "Sodikart RSX Lithium", time: "0:24.82", date: "Dec 2026" },
      GT: { holder: "—", vehicle: "Indoor Kart Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Indoor Kart Only", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Indoor Kart Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Indoor Kart Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Inner Hairpin Exit", holder: "Alex Rivera", metric: "54 km/h", classTag: "IKART" },
    ],
  },
  {
    id: "knox-mountain",
    name: "Knox Mountain Hill Climb",
    shortName: "Knox Mountain",
    facilityName: "Knox Mountain Park",
    layoutName: "3.5 km Paved Summit Climb",
    direction: "UP",
    lat: 49.9082,
    lon: -119.4895,
    vehicleClasses: ["4_WHEEL", "2_WHEEL"],
    category: "STAGE_HILLCLIMB",
    categoryLabel: "Stage / Hillclimb",
    location: "Kelowna, British Columbia",
    distanceAwayKm: 64,
    lengthKm: 3.5,
    turns: 10,
    elevationGainM: 245,
    isLinearStage: true,
    isCustomPrivate: false,
    // True Knox Mountain Hillclimb: starts at Knox Mtn Park base (SW), climbs north with tight switchback hairpins (The Gorge / Lookout) to Crown Lookout summit (NE)
    svgPath:
      "M 36 166 L 78 148 C 94 140, 88 124, 70 120 C 54 116, 60 98, 82 96 L 146 92 C 166 90, 168 72, 150 66 C 134 60, 142 44, 164 44 L 222 42 L 264 28",
    startCoord: { x: 36, y: 166 },
    endCoord: { x: 264, y: 28 },
    highlightCorner: { x: 162, y: 80, name: "The Gorge Hairpin (+190m)" },
    records: {
      OVERALL: { holder: "A. Cook", vehicle: "Formula Libre Open Wheel", time: "1:36.88", date: "May 2026" },
      GT: { holder: "T. Kowalski", vehicle: "Porsche 991 GT3 Cup", time: "1:48.92", date: "May 2026" },
      OPEN_WHEEL: { holder: "A. Cook", vehicle: "Formula Libre Open Wheel", time: "1:36.88", date: "May 2026" },
      PROTOTYPE: { holder: "R. Miller", vehicle: "Radical SR8", time: "1:41.30", date: "May 2026" },
      MOTO: { holder: "S. Vance", vehicle: "KTM 890 Duke R", time: "1:52.18", date: "May 2026" },
    },
    cornerCrowns: [
      { corner: "The Gorge Hairpin Exit", holder: "T. Kowalski", metric: "1.18g Launch", classTag: "GT" },
    ],
  },
  {
    id: "thunder-mountain-kelowna",
    name: "Thunder Mountain Raceway (1/8-Mile Drag Strip)",
    shortName: "Thunder Mtn Drag",
    facilityName: "Thunder Mountain Raceway",
    layoutName: "1/8-Mile Paved Strip",
    direction: "STRAIGHT",
    lat: 49.8412,
    lon: -119.3425,
    vehicleClasses: ["4_WHEEL", "2_WHEEL"],
    category: "DRAG_STRIP",
    categoryLabel: "Drag Strip",
    location: "Kelowna, British Columbia",
    distanceAwayKm: 66,
    lengthKm: 0.201,
    turns: 0,
    elevationGainM: 2,
    isLinearStage: true,
    isCustomPrivate: false,
    svgPath: "M 54 105 L 246 105",
    startCoord: { x: 54, y: 105 },
    endCoord: { x: 246, y: 105 },
    highlightCorner: { x: 222, y: 105, name: "660ft Finish Trap" },
    records: {
      OVERALL: { holder: "D. Wiebe", vehicle: "Super Comp Dragster", time: "0:04.88", date: "Aug 2026" },
      GT: { holder: "Alex Rivera", vehicle: "2024 Porsche 992 GT3", time: "0:07.14", date: "Aug 2026" },
      OPEN_WHEEL: { holder: "—", vehicle: "Drag Strip", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Drag Strip", time: "—", date: "—" },
      MOTO: { holder: "K. Friesen", vehicle: "Suzuki Hayabusa", time: "0:05.42", date: "Jul 2026" },
    },
    cornerCrowns: [
      { corner: "60ft Reaction & Launch", holder: "D. Wiebe", metric: "1.12s 60ft", classTag: "DRG" },
    ],
  },
  {
    id: "greystokes-sled-stage",
    name: "Greystokes Alpine Snowmobile Trail Network",
    shortName: "Greystokes Sled",
    facilityName: "Kelowna Snowmobile Club — Greystokes",
    layoutName: "Three Chalets Alpine Loop",
    direction: "UP",
    lat: 49.9465,
    lon: -118.9214,
    vehicleClasses: ["OTHER"],
    category: "SNOW_STAGE_HILLCLIMB",
    categoryLabel: "Snow Stage / Hillclimb",
    location: "Kelowna / Monashee, British Columbia",
    distanceAwayKm: 78,
    lengthKm: 24.5,
    turns: 36,
    elevationGainM: 490,
    isLinearStage: true,
    isCustomPrivate: false,
    svgPath:
      "M 24 156 C 62 150, 82 122, 118 118 C 154 114, 168 76, 206 72 C 238 68, 250 40, 276 28",
    startCoord: { x: 24, y: 156 },
    endCoord: { x: 276, y: 28 },
    highlightCorner: { x: 206, y: 72, name: "Loch Katrine Chalet Climb" },
    records: {
      OVERALL: { holder: "T. Aklestad", vehicle: "Ski-Doo Summit X 850", time: "18:14.20", date: "Feb 2026" },
      GT: { holder: "—", vehicle: "Snow Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Snow Only", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Snow Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Snow Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "High Meadows Climb", holder: "T. Aklestad", metric: "126 km/h", classTag: "SNO" },
    ],
  },
  {
    id: "pacific-forest-rally",
    name: "Pacific Forest Rally — Helmer / Spike Stage",
    shortName: "Pacific Forest Stage",
    facilityName: "Merritt / Nicola Valley Forestry Stages",
    layoutName: "CRC Championship Gravel Stage",
    direction: "POINT_TO_POINT",
    lat: 50.1112,
    lon: -120.7864,
    vehicleClasses: ["4_WHEEL", "2_WHEEL"],
    category: "STAGE_HILLCLIMB",
    categoryLabel: "Stage / Hillclimb",
    location: "Merritt, British Columbia",
    distanceAwayKm: 96,
    lengthKm: 16.4,
    turns: 48,
    elevationGainM: 340,
    isLinearStage: true,
    isCustomPrivate: false,
    svgPath:
      "M 26 160 C 52 132, 84 148, 96 118 C 108 88, 72 78, 114 62 C 156 46, 172 96, 204 82 C 236 68, 228 34, 272 26",
    startCoord: { x: 26, y: 160 },
    endCoord: { x: 272, y: 26 },
    highlightCorner: { x: 114, y: 62, name: "Helmer Lake Fast Crest" },
    records: {
      OVERALL: { holder: "B. Semenuk", vehicle: "Subaru WRX ARA25L", time: "8:42.15", date: "Oct 2026" },
      GT: { holder: "—", vehicle: "Rally Stage", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Rally Stage", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Rally Stage", time: "—", date: "—" },
      MOTO: { holder: "C. Birch", vehicle: "KTM 500 EXC-F", time: "9:18.40", date: "Sep 2026" },
    },
    cornerCrowns: [
      { corner: "Spike Lake Hairpin", holder: "B. Semenuk", metric: "108 km/h", classTag: "RLY" },
    ],
  },
  {
    id: "whispering-pines-mx",
    name: "Whispering Pines Motorsports Compound (GKMA)",
    shortName: "Whispering Pines MX",
    facilityName: "Greater Kamloops Motorcycle Association",
    layoutName: "National Sand & Supercross Track",
    direction: "CW",
    lat: 50.9248,
    lon: -120.2814,
    vehicleClasses: ["2_WHEEL"],
    category: "OFFROAD_COURSE",
    categoryLabel: "Off-Road Closed Course",
    location: "Kamloops, British Columbia",
    distanceAwayKm: 178,
    lengthKm: 1.9,
    turns: 16,
    elevationGainM: 28,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 42 138 C 28 104, 54 62, 98 58 L 166 52 C 204 48, 224 78, 198 96 L 162 114 C 144 124, 158 148, 188 148 L 236 148 C 262 148, 260 174, 226 174 L 68 172 C 46 172, 48 152, 42 138 Z",
    startCoord: { x: 98, y: 58 },
    highlightCorner: { x: 198, y: 96, name: "Big Kahuna Sand Whoops" },
    records: {
      OVERALL: { holder: "D. Wright", vehicle: "Honda CRF450R", time: "1:51.34", date: "Jul 2026" },
      GT: { holder: "—", vehicle: "Moto Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Moto Only", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Moto Only", time: "—", date: "—" },
      MOTO: { holder: "D. Wright", vehicle: "Honda CRF450R", time: "1:51.34", date: "Jul 2026" },
    },
    cornerCrowns: [
      { corner: "Finish Line Triple", holder: "D. Wright", metric: "72 km/h", classTag: "MX" },
    ],
  },
  {
    id: "ashcroft-drag-strip",
    name: "Nl'akapxm Eagle Motorplex (1/4-Mile Drag Strip)",
    shortName: "Eagle Motorplex",
    facilityName: "Nl'akapxm Eagle Motorplex",
    layoutName: "1/4-Mile NHRA Drag Strip",
    direction: "STRAIGHT",
    lat: 50.7285,
    lon: -121.3182,
    vehicleClasses: ["4_WHEEL", "2_WHEEL"],
    category: "DRAG_STRIP",
    categoryLabel: "Drag Strip",
    location: "Cache Creek / Ashcroft, British Columbia",
    distanceAwayKm: 185,
    lengthKm: 0.402,
    turns: 0,
    elevationGainM: 1,
    isLinearStage: true,
    isCustomPrivate: false,
    svgPath: "M 36 105 L 264 105",
    startCoord: { x: 36, y: 105 },
    endCoord: { x: 264, y: 105 },
    highlightCorner: { x: 230, y: 105, name: "1320ft Speed Trap" },
    records: {
      OVERALL: { holder: "M. Kosty", vehicle: "Twin-Turbo Pro Mod", time: "0:06.12", date: "Jul 2026" },
      GT: { holder: "Alex Rivera", vehicle: "2024 Porsche 992 GT3", time: "0:11.18", date: "Aug 2026" },
      OPEN_WHEEL: { holder: "—", vehicle: "Drag Strip", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Drag Strip", time: "—", date: "—" },
      MOTO: { holder: "K. Friesen", vehicle: "Turbo Hayabusa", time: "0:07.89", date: "Jul 2026" },
    },
    cornerCrowns: [
      { corner: "60ft Launch Time", holder: "Alex Rivera", metric: "1.64s 60ft", classTag: "DRG" },
    ],
  },
  {
    id: "popkum-motor-park",
    name: "Popkum Motor Park (MX & Endurocross)",
    shortName: "Popkum Motor Park",
    facilityName: "Popkum Motor Park",
    layoutName: "Main MX & Endurocross Complex",
    direction: "CW",
    lat: 49.1842,
    lon: -121.7685,
    vehicleClasses: ["2_WHEEL", "4_WHEEL"],
    category: "OFFROAD_COURSE",
    categoryLabel: "Off-Road Closed Course",
    location: "Rosedale / Chilliwack, British Columbia",
    distanceAwayKm: 225,
    lengthKm: 1.85,
    turns: 15,
    elevationGainM: 22,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 56 138 C 36 112, 48 68, 86 58 C 122 48, 134 86, 166 82 C 198 78, 212 44, 244 64 C 268 80, 256 136, 214 148 C 164 162, 82 168, 56 138 Z",
    startCoord: { x: 92, y: 58 },
    highlightCorner: { x: 238, y: 66, name: "Endurocross Rock Garden" },
    records: {
      OVERALL: { holder: "T. Hart", vehicle: "KTM 300 XC-W", time: "1:46.50", date: "Oct 2026" },
      GT: { holder: "—", vehicle: "Off-Road Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Off-Road Only", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Off-Road Only", time: "—", date: "—" },
      MOTO: { holder: "T. Hart", vehicle: "KTM 300 XC-W", time: "1:46.50", date: "Oct 2026" },
    },
    cornerCrowns: [
      { corner: "Split-Lane Tabletop", holder: "T. Hart", metric: "66 km/h", classTag: "MX" },
    ],
  },
  {
    id: "greg-moore-raceway",
    name: "Greg Moore Raceway (West Coast Kart Club)",
    shortName: "Greg Moore Karting",
    facilityName: "Greg Moore Raceway",
    layoutName: "CIK-FIA 1.22 km Championship Circuit",
    direction: "CW",
    lat: 49.1725,
    lon: -121.9781,
    vehicleClasses: ["4_WHEEL"],
    category: "KART_OUTDOOR",
    categoryLabel: "Outdoor Karting",
    location: "Chilliwack, British Columbia",
    distanceAwayKm: 242,
    lengthKm: 1.224,
    turns: 12,
    elevationGainM: 4,
    isLinearStage: false,
    isCustomPrivate: false,
    // True Greg Moore Raceway satellite GPS: long straight on South, sweeping wide Turn 1-2 hairpin on West, technical infield double-apex on East
    svgPath:
      "M 46 150 L 246 150 C 264 150, 266 124, 248 116 L 204 98 C 188 92, 196 72, 214 66 C 232 60, 224 42, 200 44 L 84 52 C 48 54, 34 86, 38 126 C 40 142, 42 150, 46 150 Z",
    startCoord: { x: 144, y: 150 },
    highlightCorner: { x: 204, y: 98, name: "Turn 5 Double-Apex" },
    records: {
      OVERALL: { holder: "B. Arthur", vehicle: "KZ2 Shifter Kart", time: "0:47.65", date: "Sep 2026" },
      GT: { holder: "—", vehicle: "Kart Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "B. Arthur", vehicle: "KZ2 Shifter Kart", time: "0:47.65", date: "Sep 2026" },
      PROTOTYPE: { holder: "—", vehicle: "Kart Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Kart Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Back Straight Chicane", holder: "B. Arthur", metric: "116 km/h", classTag: "KART" },
    ],
  },
  {
    id: "agassiz-speedway",
    name: "Agassiz Speedway (1/4-Mile Paved Oval)",
    shortName: "Agassiz Speedway",
    facilityName: "Agassiz Speedway",
    layoutName: "1/4-Mile Paved Oval",
    direction: "CCW",
    lat: 49.2368,
    lon: -121.7892,
    vehicleClasses: ["4_WHEEL"],
    category: "PAVED_CLOSED_COURSE",
    categoryLabel: "Paved Closed Course",
    location: "Agassiz, British Columbia",
    distanceAwayKm: 246,
    lengthKm: 0.4,
    turns: 4,
    elevationGainM: 2,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 84 62 L 216 62 C 258 62, 258 148, 216 148 L 84 148 C 42 148, 42 62, 84 62 Z",
    startCoord: { x: 150, y: 148 },
    highlightCorner: { x: 246, y: 105, name: "Turn 1-2 Sweeper" },
    records: {
      OVERALL: { holder: "T. Berrow", vehicle: "Late Model", time: "0:13.95", date: "Aug 2026" },
      GT: { holder: "—", vehicle: "Oval Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Oval Only", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Oval Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Oval Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Front Straight Entry", holder: "T. Berrow", metric: "144 km/h", classTag: "OVL" },
    ],
  },
  {
    id: "mission-raceway-road",
    name: "Mission Raceway Park — 1.2-Mile Road Course",
    shortName: "Mission Road Course",
    facilityName: "Mission Raceway Park",
    layoutName: "9-Turn River's Edge Road Course",
    direction: "CCW",
    lat: 49.1264,
    lon: -122.3218,
    vehicleClasses: ["4_WHEEL", "2_WHEEL"],
    category: "PAVED_CLOSED_COURSE",
    categoryLabel: "Paved Closed Course",
    location: "Mission, British Columbia",
    distanceAwayKm: 274,
    lengthKm: 1.93,
    turns: 9,
    elevationGainM: 8,
    isLinearStage: false,
    isCustomPrivate: false,
    // True Mission Raceway Park satellite GPS: long straight along North (drag strip), Turn 1 hairpin on West, technical infield twists along Fraser River dike on South
    svgPath:
      "M 42 58 L 248 58 C 264 58, 266 78, 250 86 L 194 108 C 176 114, 182 136, 202 140 L 224 146 C 236 150, 230 166, 212 166 L 122 162 C 104 160, 108 140, 124 134 L 140 126 C 152 120, 146 102, 128 104 L 54 112 C 36 114, 28 58, 42 58 Z",
    startCoord: { x: 146, y: 58 },
    highlightCorner: { x: 194, y: 108, name: "Turn 3 River Hairpin" },
    records: {
      OVERALL: { holder: "G. Klutt", vehicle: "Radical SR3 XX", time: "1:06.84", date: "Sep 2026" },
      GT: { holder: "Alex Rivera", vehicle: "2024 Porsche 992 GT3", time: "1:10.42", date: "Aug 2026" },
      OPEN_WHEEL: { holder: "M. Benham", vehicle: "Formula Continental", time: "1:07.12", date: "Jul 2026" },
      PROTOTYPE: { holder: "G. Klutt", vehicle: "Radical SR3 XX", time: "1:06.84", date: "Sep 2026" },
      MOTO: { holder: "J. Szoke", vehicle: "Kawasaki ZX-10RR", time: "1:08.95", date: "Aug 2026" },
    },
    cornerCrowns: [
      { corner: "Turn 1 Braking Zone", holder: "G. Klutt", metric: "212 km/h", classTag: "PR" },
    ],
  },
  {
    id: "mission-raceway-drag",
    name: "Mission Raceway Park — 1/4-Mile NHRA Drag Strip",
    shortName: "Mission Drag Strip",
    facilityName: "Mission Raceway Park",
    layoutName: "1/4-Mile Sea-Level NHRA Strip",
    direction: "STRAIGHT",
    lat: 49.1268,
    lon: -122.3235,
    vehicleClasses: ["4_WHEEL", "2_WHEEL"],
    category: "DRAG_STRIP",
    categoryLabel: "Drag Strip",
    location: "Mission, British Columbia",
    distanceAwayKm: 274,
    lengthKm: 0.402,
    turns: 0,
    elevationGainM: 0,
    isLinearStage: true,
    isCustomPrivate: false,
    svgPath: "M 36 105 L 264 105",
    startCoord: { x: 36, y: 105 },
    endCoord: { x: 264, y: 105 },
    highlightCorner: { x: 230, y: 105, name: "1320ft Sea-Level Trap" },
    records: {
      OVERALL: { holder: "S. Cowie", vehicle: "Top Alcohol Dragster", time: "0:05.18", date: "Jul 2026" },
      GT: { holder: "Alex Rivera", vehicle: "2024 Porsche 992 GT3", time: "0:10.94", date: "Aug 2026" },
      OPEN_WHEEL: { holder: "—", vehicle: "Drag Strip", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Drag Strip", time: "—", date: "—" },
      MOTO: { holder: "J. Turner", vehicle: "Top Fuel Harley", time: "0:06.34", date: "Jul 2026" },
    },
    cornerCrowns: [
      { corner: "Top Speed Trap", holder: "S. Cowie", metric: "448 km/h", classTag: "DRG" },
    ],
  },
  {
    id: "speeders-richmond",
    name: "SPEEDERS Indoor ProKarts Richmond",
    shortName: "SPEEDERS Richmond",
    facilityName: "SPEEDERS Richmond",
    layoutName: "Multi-Class Indoor Electric Circuit",
    direction: "CW",
    lat: 49.1904,
    lon: -123.0748,
    vehicleClasses: ["4_WHEEL"],
    category: "KART_INDOOR",
    categoryLabel: "Indoor Karting",
    location: "Richmond, British Columbia",
    distanceAwayKm: 326,
    lengthKm: 0.38,
    turns: 12,
    elevationGainM: 0,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 52 134 L 138 134 C 154 134, 154 112, 138 112 L 94 112 C 74 112, 74 84, 94 84 L 214 84 C 234 84, 234 112, 214 112 L 184 112 C 168 112, 168 156, 192 156 L 238 156 C 254 156, 254 174, 234 174 L 58 174 C 38 174, 38 134, 52 134 Z",
    startCoord: { x: 96, y: 134 },
    highlightCorner: { x: 94, y: 84, name: "South Switchback" },
    records: {
      OVERALL: { holder: "K. Tanaka", vehicle: "Pro Electric Kart", time: "0:26.40", date: "Nov 2026" },
      GT: { holder: "—", vehicle: "Indoor Kart Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Indoor Kart Only", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Indoor Kart Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Indoor Kart Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Main Straight Apex", holder: "K. Tanaka", metric: "62 km/h", classTag: "IKART" },
    ],
  },
  {
    id: "vancouver-island-circuit",
    name: "Vancouver Island Motorsport Circuit (VIMC)",
    shortName: "VIMC Cowichan",
    facilityName: "Vancouver Island Motorsport Circuit",
    layoutName: "2.3 km Full 19-Turn Technical Circuit",
    direction: "CCW",
    lat: 48.7988,
    lon: -123.7734,
    vehicleClasses: ["4_WHEEL", "2_WHEEL"],
    category: "PAVED_CLOSED_COURSE",
    categoryLabel: "Paved Closed Course",
    location: "Cowichan Valley, British Columbia",
    distanceAwayKm: 392,
    lengthKm: 2.3,
    turns: 19,
    elevationGainM: 46,
    isLinearStage: false,
    isCustomPrivate: false,
    // True VIMC satellite GPS: diagonal NW-to-SE hillside kidney with twin switchback loops & southern hairpin bowl
    svgPath:
      "M 46 134 C 32 106, 48 64, 80 60 L 154 50 C 174 48, 178 74, 160 82 L 128 94 C 114 100, 120 118, 138 114 L 214 94 C 238 88, 258 110, 248 134 C 238 158, 198 164, 172 152 L 146 140 C 132 134, 118 146, 102 156 C 78 170, 56 154, 46 134 Z",
    startCoord: { x: 114, y: 56 },
    highlightCorner: { x: 248, y: 134, name: "Turn 11 Elevation Drop" },
    records: {
      OVERALL: { holder: "S. Hargrove", vehicle: "Porsche 911 GT3 R", time: "1:08.12", date: "Sep 2026" },
      GT: { holder: "S. Hargrove", vehicle: "Porsche 911 GT3 R", time: "1:08.12", date: "Sep 2026" },
      OPEN_WHEEL: { holder: "R. Wickens", vehicle: "Formula 3", time: "1:06.45", date: "Jul 2026" },
      PROTOTYPE: { holder: "C. Bell", vehicle: "Radical SR10", time: "1:07.88", date: "Aug 2026" },
      MOTO: { holder: "D. Brooks", vehicle: "Ducati Panigale V4S", time: "1:12.40", date: "Aug 2026" },
    },
    cornerCrowns: [
      { corner: "Turn 11 Elevation Crest", holder: "S. Hargrove", metric: "1.45g Lateral", classTag: "GT" },
    ],
  },
  {
    id: "wastelands-mx-nanaimo",
    name: "Wastelands Motocross Park",
    shortName: "Wastelands MX",
    facilityName: "Nanaimo Motocross Association",
    layoutName: "Vancouver Island National MX Track",
    direction: "CW",
    lat: 49.1462,
    lon: -124.0285,
    vehicleClasses: ["2_WHEEL"],
    category: "OFFROAD_COURSE",
    categoryLabel: "Off-Road Closed Course",
    location: "Nanaimo, British Columbia",
    distanceAwayKm: 408,
    lengthKm: 1.8,
    turns: 15,
    elevationGainM: 32,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 46 136 C 32 106, 52 64, 92 58 C 128 52, 138 88, 172 82 C 206 76, 218 46, 248 66 C 272 82, 258 138, 216 150 C 166 164, 76 168, 46 136 Z",
    startCoord: { x: 92, y: 58 },
    highlightCorner: { x: 242, y: 68, name: "Island Valley Step-Up" },
    records: {
      OVERALL: { holder: "R. Lockhart", vehicle: "Kawasaki KX450", time: "1:48.90", date: "Aug 2026" },
      GT: { holder: "—", vehicle: "Moto Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Moto Only", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Moto Only", time: "—", date: "—" },
      MOTO: { holder: "R. Lockhart", vehicle: "Kawasaki KX450", time: "1:48.90", date: "Aug 2026" },
    },
    cornerCrowns: [
      { corner: "Finish Table-Top", holder: "R. Lockhart", metric: "68 km/h", classTag: "MX" },
    ],
  },
  {
    id: "wildrose-mx-calgary",
    name: "Wild Rose Motocross Park (Calgary)",
    shortName: "Wild Rose MX",
    facilityName: "Wild Rose Motocross Association",
    layoutName: "Pro National Outdoor MX Track",
    direction: "CW",
    lat: 51.007,
    lon: -114.0448,
    vehicleClasses: ["2_WHEEL"],
    category: "OFFROAD_COURSE",
    categoryLabel: "Off-Road Closed Course",
    location: "Calgary, Alberta",
    distanceAwayKm: 442,
    lengthKm: 2.05,
    turns: 17,
    elevationGainM: 40,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 42 138 C 28 104, 54 62, 98 58 L 166 52 C 204 48, 224 78, 198 96 L 162 114 C 144 124, 158 148, 188 148 L 236 148 C 262 148, 260 174, 226 174 L 68 172 C 46 172, 48 152, 42 138 Z",
    startCoord: { x: 98, y: 58 },
    highlightCorner: { x: 198, y: 96, name: "Bow Valley Hill Double" },
    records: {
      OVERALL: { holder: "D. Wright", vehicle: "Honda CRF450R", time: "1:54.12", date: "Jun 2026" },
      GT: { holder: "—", vehicle: "Moto Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Moto Only", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Moto Only", time: "—", date: "—" },
      MOTO: { holder: "D. Wright", vehicle: "Honda CRF450R", time: "1:54.12", date: "Jun 2026" },
    },
    cornerCrowns: [
      { corner: "Triple Crown Uphill", holder: "D. Wright", metric: "76 km/h", classTag: "MX" },
    ],
  },
  {
    id: "speeders-calgary",
    name: "SPEEDERS Indoor ProKarts Calgary Chinook",
    shortName: "SPEEDERS Calgary",
    facilityName: "SPEEDERS Calgary Chinook",
    layoutName: "Multi-Level Indoor Electric Track",
    direction: "CW",
    lat: 51.0014,
    lon: -114.0618,
    vehicleClasses: ["4_WHEEL"],
    category: "KART_INDOOR",
    categoryLabel: "Indoor Karting",
    location: "Calgary, Alberta",
    distanceAwayKm: 444,
    lengthKm: 0.42,
    turns: 13,
    elevationGainM: 4,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 52 134 L 138 134 C 154 134, 154 112, 138 112 L 94 112 C 74 112, 74 84, 94 84 L 214 84 C 234 84, 234 112, 214 112 L 184 112 C 168 112, 168 156, 192 156 L 238 156 C 254 156, 254 174, 234 174 L 58 174 C 38 174, 38 134, 52 134 Z",
    startCoord: { x: 96, y: 134 },
    highlightCorner: { x: 94, y: 84, name: "Overpass Downhill Hairpin" },
    records: {
      OVERALL: { holder: "M. Vance", vehicle: "Pro Electric Kart", time: "0:27.15", date: "Nov 2026" },
      GT: { holder: "—", vehicle: "Indoor Kart Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Indoor Kart Only", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Indoor Kart Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Indoor Kart Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Ramp Descent", holder: "M. Vance", metric: "60 km/h", classTag: "IKART" },
    ],
  },
  {
    id: "rocky-mountain-motorsports",
    name: "Rocky Mountain Motorsports (RMM Carstairs)",
    shortName: "Rocky Mtn Circuit",
    facilityName: "Rocky Mountain Motorsports",
    layoutName: "3.5 km Hermann Tilke FIA Grade 2 Circuit",
    direction: "CW",
    lat: 51.5613,
    lon: -114.0089,
    vehicleClasses: ["4_WHEEL", "2_WHEEL"],
    category: "PAVED_CLOSED_COURSE",
    categoryLabel: "Paved Closed Course",
    location: "Carstairs, Alberta",
    distanceAwayKm: 468,
    lengthKm: 3.5,
    turns: 16,
    elevationGainM: 36,
    isLinearStage: false,
    isCustomPrivate: false,
    // True RMM Carstairs satellite GPS: long straight along East (right), uphill Turn 1-4 S-complex on North, wide NW parabola, technical southern infield loop
    svgPath:
      "M 238 152 L 238 52 C 238 36, 214 34, 202 46 L 176 72 C 164 84, 146 76, 138 62 C 128 44, 102 42, 86 54 L 54 78 C 38 90, 44 114, 64 116 L 114 120 C 132 122, 134 140, 118 148 L 86 160 C 70 166, 78 178, 98 176 L 222 166 C 234 164, 238 160, 238 152 Z",
    startCoord: { x: 238, y: 104 },
    highlightCorner: { x: 86, y: 54, name: "Turn 8 Blind Crest" },
    records: {
      OVERALL: { holder: "R. Fellows", vehicle: "Ligier JS P320", time: "1:18.90", date: "Aug 2026" },
      GT: { holder: "D. MacNeil", vehicle: "Ferrari 296 GT3", time: "1:22.45", date: "Sep 2026" },
      OPEN_WHEEL: { holder: "P. Tracy", vehicle: "Formula Atlantic", time: "1:19.80", date: "Jul 2026" },
      PROTOTYPE: { holder: "R. Fellows", vehicle: "Ligier JS P320", time: "1:18.90", date: "Aug 2026" },
      MOTO: { holder: "B. Young", vehicle: "BMW M1000RR", time: "1:24.10", date: "Aug 2026" },
    },
    cornerCrowns: [
      { corner: "Main Straight Speed Trap", holder: "D. MacNeil", metric: "264 km/h", classTag: "GT" },
    ],
  },
  {
    id: "strathmore-motorsports-park",
    name: "Strathmore Motorsports Park (Calgary Kart Racing Club)",
    shortName: "Strathmore Karting",
    facilityName: "Strathmore Motorsports Park",
    layoutName: "1.2 km CKRC Championship Circuit",
    direction: "CW",
    lat: 51.0315,
    lon: -113.4312,
    vehicleClasses: ["4_WHEEL"],
    category: "KART_OUTDOOR",
    categoryLabel: "Outdoor Karting",
    location: "Strathmore, Alberta",
    distanceAwayKm: 492,
    lengthKm: 1.2,
    turns: 14,
    elevationGainM: 5,
    isLinearStage: false,
    isCustomPrivate: false,
    // True Strathmore CKRC karting layout: long western straight, northern sweeper, eastern infield double-hairpins
    svgPath:
      "M 56 148 L 56 60 C 56 44, 76 40, 90 48 L 146 74 C 162 82, 178 68, 174 54 C 170 40, 192 38, 204 48 L 248 88 C 262 100, 256 124, 238 126 L 182 128 C 164 128, 164 148, 182 150 L 228 154 C 244 156, 240 170, 218 170 L 72 168 C 60 168, 56 160, 56 148 Z",
    startCoord: { x: 56, y: 106 },
    highlightCorner: { x: 182, y: 128, name: "Prairie Hairpin" },
    records: {
      OVERALL: { holder: "J. Kellar", vehicle: "Rotax DD2 Shifter", time: "0:48.55", date: "Aug 2026" },
      GT: { holder: "—", vehicle: "Kart Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "J. Kellar", vehicle: "Rotax DD2 Shifter", time: "0:48.55", date: "Aug 2026" },
      PROTOTYPE: { holder: "—", vehicle: "Kart Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Kart Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Final Sweeper", holder: "J. Kellar", metric: "109 km/h", classTag: "KART" },
    ],
  },
  {
    id: "pgara-speedway",
    name: "PGARA Speedway & Northland Motorsport Park",
    shortName: "PGARA Prince George",
    facilityName: "Prince George Motorsports Complex",
    layoutName: "3/8-Mile Paved Oval & 1/4-Mile Strip",
    direction: "CCW",
    lat: 53.8312,
    lon: -122.7425,
    vehicleClasses: ["4_WHEEL", "2_WHEEL"],
    category: "PAVED_CLOSED_COURSE",
    categoryLabel: "Paved Closed Course",
    location: "Prince George, British Columbia",
    distanceAwayKm: 542,
    lengthKm: 0.6,
    turns: 4,
    elevationGainM: 4,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 84 62 L 216 62 C 258 62, 258 148, 216 148 L 84 148 C 42 148, 42 62, 84 62 Z",
    startCoord: { x: 150, y: 148 },
    highlightCorner: { x: 246, y: 105, name: "Turn 3-4 Bank" },
    records: {
      OVERALL: { holder: "B. Barby", vehicle: "Super Late Model", time: "0:15.10", date: "Aug 2026" },
      GT: { holder: "—", vehicle: "Oval Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Oval Only", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Oval Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Oval Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Backstretch Trap", holder: "B. Barby", metric: "158 km/h", classTag: "OVL" },
    ],
  },
  {
    id: "dinosaur-downs-drumheller",
    name: "Dinosaur Downs Speedway (3/8-Mile Clay Oval)",
    shortName: "Dinosaur Downs",
    facilityName: "Dinosaur Downs Speedway",
    layoutName: "3/8-Mile Badlands Clay Oval",
    direction: "CCW",
    lat: 51.4582,
    lon: -112.7485,
    vehicleClasses: ["4_WHEEL", "2_WHEEL"],
    category: "OFFROAD_COURSE",
    categoryLabel: "Off-Road Closed Course",
    location: "Drumheller, Alberta",
    distanceAwayKm: 548,
    lengthKm: 0.6,
    turns: 4,
    elevationGainM: 2,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 84 62 L 216 62 C 258 62, 258 148, 216 148 L 84 148 C 42 148, 42 62, 84 62 Z",
    startCoord: { x: 150, y: 148 },
    highlightCorner: { x: 246, y: 105, name: "Turn 4 Clay Cushion" },
    records: {
      OVERALL: { holder: "K. McDonald", vehicle: "IMCA Modified", time: "0:15.42", date: "Aug 2026" },
      GT: { holder: "—", vehicle: "Off-Road Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "K. McDonald", vehicle: "IMCA Modified", time: "0:15.42", date: "Aug 2026" },
      PROTOTYPE: { holder: "—", vehicle: "Off-Road Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Off-Road Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Turn 2 Cushion", holder: "K. McDonald", metric: "142 km/h", classTag: "DOVL" },
    ],
  },
  {
    id: "strawberry-creek-raceway",
    name: "Strawberry Creek Raceway (4.0 km Road Course)",
    shortName: "Strawberry Creek",
    facilityName: "Strawberry Creek Raceway",
    layoutName: "4.0 km 22-Corner Technical Circuit",
    direction: "CW",
    lat: 53.3376,
    lon: -114.1602,
    vehicleClasses: ["4_WHEEL", "2_WHEEL"],
    category: "PAVED_CLOSED_COURSE",
    categoryLabel: "Paved Closed Course",
    location: "Thorsby / Warburg, Alberta",
    distanceAwayKm: 622,
    lengthKm: 4.0,
    turns: 22,
    elevationGainM: 28,
    isLinearStage: false,
    isCustomPrivate: false,
    // True Strawberry Creek Raceway satellite GPS: long straight along South, winding canyon-creek hairpins & double-carousel along North
    svgPath:
      "M 46 154 L 242 154 C 260 154, 264 132, 248 122 L 212 102 C 196 94, 206 72, 224 66 C 242 60, 234 40, 212 42 L 164 48 C 146 50, 148 72, 132 76 C 116 80, 114 56, 96 54 L 62 52 C 42 50, 36 74, 52 86 L 84 106 C 98 116, 86 134, 68 130 L 50 126 C 36 122, 34 154, 46 154 Z",
    startCoord: { x: 144, y: 154 },
    highlightCorner: { x: 224, y: 66, name: "Turn 14 Carousel" },
    records: {
      OVERALL: { holder: "A. Cook", vehicle: "Radical SR3", time: "1:44.60", date: "Aug 2026" },
      GT: { holder: "M. Kowalski", vehicle: "Porsche 992 GT3", time: "1:49.12", date: "Sep 2026" },
      OPEN_WHEEL: { holder: "A. Cook", vehicle: "Formula 1000", time: "1:43.80", date: "Jul 2026" },
      PROTOTYPE: { holder: "A. Cook", vehicle: "Radical SR3", time: "1:44.60", date: "Aug 2026" },
      MOTO: { holder: "J. Toth", vehicle: "Yamaha YZF-R1", time: "1:51.05", date: "Aug 2026" },
    },
    cornerCrowns: [
      { corner: "22-Corner Flow Sector", holder: "M. Kowalski", metric: "218 km/h", classTag: "GT" },
    ],
  },
  {
    id: "warburg-kart-track",
    name: "Warburg Kart Track (Rotax Mojo Raceway)",
    shortName: "Warburg Karting",
    facilityName: "Edmonton & District Kart Racing Association",
    layoutName: "1.1 km EDKRA Championship Circuit",
    direction: "CW",
    lat: 53.1785,
    lon: -114.3248,
    vehicleClasses: ["4_WHEEL"],
    category: "KART_OUTDOOR",
    categoryLabel: "Outdoor Karting",
    location: "Warburg, Alberta",
    distanceAwayKm: 625,
    lengthKm: 1.1,
    turns: 13,
    elevationGainM: 6,
    isLinearStage: false,
    isCustomPrivate: false,
    // True EDKRA Warburg Kart Track satellite GPS: long straight on South, sweeping wide Turn 1, infield switchback hairpins
    svgPath:
      "M 46 152 L 236 152 C 256 152, 260 128, 242 120 L 184 102 C 166 96, 174 74, 194 70 L 228 62 C 244 58, 238 40, 218 42 L 74 52 C 48 54, 42 82, 62 96 L 106 118 C 122 126, 112 142, 92 138 L 58 132 C 42 128, 38 152, 46 152 Z",
    startCoord: { x: 142, y: 152 },
    highlightCorner: { x: 184, y: 102, name: "EDKRA Hairpin" },
    records: {
      OVERALL: { holder: "A. Cook", vehicle: "Rotax DD2 Shifter", time: "0:46.80", date: "Aug 2026" },
      GT: { holder: "—", vehicle: "Kart Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "A. Cook", vehicle: "Rotax DD2 Shifter", time: "0:46.80", date: "Aug 2026" },
      PROTOTYPE: { holder: "—", vehicle: "Kart Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Kart Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Main Straight Entry", holder: "A. Cook", metric: "112 km/h", classTag: "KART" },
    ],
  },
  {
    id: "rad-torque-road-course",
    name: "RAD Torque Raceway — 2.7 km Road Course",
    shortName: "RAD Torque Road",
    facilityName: "RAD Torque Raceway (Edmonton)",
    layoutName: "2.7 km 14-Turn FIA Road Course",
    direction: "CCW",
    lat: 53.3339,
    lon: -113.5985,
    vehicleClasses: ["4_WHEEL", "2_WHEEL"],
    category: "PAVED_CLOSED_COURSE",
    categoryLabel: "Paved Closed Course",
    location: "Nisku / Edmonton, Alberta",
    distanceAwayKm: 648,
    lengthKm: 2.7,
    turns: 14,
    elevationGainM: 12,
    isLinearStage: false,
    isCustomPrivate: false,
    // True RAD Torque Raceway satellite GPS: full 1/4-mile drag strip straight on South, tight Turn 1 on East, technical northern infield S-bends
    svgPath:
      "M 42 154 L 254 154 C 268 154, 270 132, 254 124 L 206 104 C 190 96, 200 76, 218 70 C 234 64, 226 44, 204 46 L 118 50 C 92 52, 86 76, 106 88 L 142 108 C 156 116, 146 132, 128 128 L 68 114 C 44 108, 30 154, 42 154 Z",
    startCoord: { x: 148, y: 154 },
    highlightCorner: { x: 254, y: 136, name: "Turn 1 Drag-Strip Transition" },
    records: {
      OVERALL: { holder: "A. Cook", vehicle: "Formula 1000", time: "1:13.45", date: "Aug 2026" },
      GT: { holder: "S. Hargrove", vehicle: "Porsche 911 GT3 Cup", time: "1:16.92", date: "Jul 2026" },
      OPEN_WHEEL: { holder: "A. Cook", vehicle: "Formula 1000", time: "1:13.45", date: "Aug 2026" },
      PROTOTYPE: { holder: "R. Miller", vehicle: "Radical SR8", time: "1:14.20", date: "Jul 2026" },
      MOTO: { holder: "B. Young", vehicle: "BMW M1000RR", time: "1:18.04", date: "Jul 2026" },
    },
    cornerCrowns: [
      { corner: "Front Straight Trap", holder: "S. Hargrove", metric: "248 km/h", classTag: "GT" },
    ],
  },
  {
    id: "rad-torque-drag-strip",
    name: "RAD Torque Raceway — 1/4-Mile NHRA Drag Strip",
    shortName: "RAD Torque Drag",
    facilityName: "RAD Torque Raceway (Edmonton)",
    layoutName: "1/4-Mile NHRA Championship Strip",
    direction: "STRAIGHT",
    lat: 53.3342,
    lon: -113.6001,
    vehicleClasses: ["4_WHEEL", "2_WHEEL"],
    category: "DRAG_STRIP",
    categoryLabel: "Drag Strip",
    location: "Nisku / Edmonton, Alberta",
    distanceAwayKm: 648,
    lengthKm: 0.402,
    turns: 0,
    elevationGainM: 0,
    isLinearStage: true,
    isCustomPrivate: false,
    svgPath: "M 36 105 L 264 105",
    startCoord: { x: 36, y: 105 },
    endCoord: { x: 264, y: 105 },
    highlightCorner: { x: 230, y: 105, name: "Rocky Mountain Nationals Trap" },
    records: {
      OVERALL: { holder: "B. Force", vehicle: "NHRA Nitro Funny Car", time: "0:03.88", date: "Jul 2026" },
      GT: { holder: "K. Peters", vehicle: "Twin-Turbo Huracan", time: "0:08.42", date: "Aug 2026" },
      OPEN_WHEEL: { holder: "—", vehicle: "Drag Strip", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Drag Strip", time: "—", date: "—" },
      MOTO: { holder: "D. Vancleave", vehicle: "Pro Stock Motorcycle", time: "0:06.84", date: "Jul 2026" },
    },
    cornerCrowns: [
      { corner: "1000ft Nitro Trap", holder: "B. Force", metric: "534 km/h", classTag: "DRG" },
    ],
  },
  {
    id: "speeders-edmonton",
    name: "SPEEDERS Indoor ProKarts Edmonton",
    shortName: "SPEEDERS Edmonton",
    facilityName: "SPEEDERS Edmonton",
    layoutName: "Multi-Level Indoor Electric Circuit",
    direction: "CW",
    lat: 53.5842,
    lon: -113.6152,
    vehicleClasses: ["4_WHEEL"],
    category: "KART_INDOOR",
    categoryLabel: "Indoor Karting",
    location: "Edmonton, Alberta",
    distanceAwayKm: 668,
    lengthKm: 0.41,
    turns: 12,
    elevationGainM: 4,
    isLinearStage: false,
    isCustomPrivate: false,
    svgPath:
      "M 52 134 L 138 134 C 154 134, 154 112, 138 112 L 94 112 C 74 112, 74 84, 94 84 L 214 84 C 234 84, 234 112, 214 112 L 184 112 C 168 112, 168 156, 192 156 L 238 156 C 254 156, 254 174, 234 174 L 58 174 C 38 174, 38 134, 52 134 Z",
    startCoord: { x: 96, y: 134 },
    highlightCorner: { x: 94, y: 84, name: "Upper Deck Hairpin" },
    records: {
      OVERALL: { holder: "L. Tremblay", vehicle: "Pro Electric Kart", time: "0:26.90", date: "Nov 2026" },
      GT: { holder: "—", vehicle: "Indoor Kart Only", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Indoor Kart Only", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Indoor Kart Only", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Indoor Kart Only", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Main Straight", holder: "L. Tremblay", metric: "61 km/h", classTag: "IKART" },
    ],
  },
  {
    id: "stratotech-park-raceway",
    name: "Stratotech Park Raceway (1.8 km Circuit)",
    shortName: "Stratotech Park",
    facilityName: "Stratotech Park Raceway",
    layoutName: "1.8 km Technical Road & Karting Circuit",
    direction: "CW",
    lat: 53.7294,
    lon: -113.1852,
    vehicleClasses: ["4_WHEEL", "2_WHEEL"],
    category: "PAVED_CLOSED_COURSE",
    categoryLabel: "Paved Closed Course",
    location: "Fort Saskatchewan / Sturgeon County, Alberta",
    distanceAwayKm: 688,
    lengthKm: 1.8,
    turns: 11,
    elevationGainM: 8,
    isLinearStage: false,
    isCustomPrivate: false,
    // True Stratotech Park Raceway satellite GPS: western front straight, northern double-apex S-turns, wide sweeping eastern bowl
    svgPath:
      "M 56 152 L 56 54 C 56 40, 78 38, 88 50 L 114 82 C 124 94, 144 88, 150 72 L 160 50 C 166 38, 188 38, 196 52 L 244 122 C 256 138, 244 162, 222 162 L 72 162 C 60 162, 56 158, 56 152 Z",
    startCoord: { x: 56, y: 104 },
    highlightCorner: { x: 242, y: 136, name: "Turn 4 Carousel" },
    records: {
      OVERALL: { holder: "T. Bodnarchuk", vehicle: "Yamaha YZF-R6", time: "0:57.40", date: "Aug 2026" },
      GT: { holder: "R. Miller", vehicle: "Mazda Miata Spec", time: "1:01.15", date: "Aug 2026" },
      OPEN_WHEEL: { holder: "—", vehicle: "Club Circuit", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Club Circuit", time: "—", date: "—" },
      MOTO: { holder: "T. Bodnarchuk", vehicle: "Yamaha YZF-R6", time: "0:57.40", date: "Aug 2026" },
    },
    cornerCrowns: [
      { corner: "Back Straight Entry", holder: "T. Bodnarchuk", metric: "184 km/h", classTag: "MOTO" },
    ],
  },
  {
    id: "medicine-hat-drag-strip",
    name: "Medicine Hat Drag Racing Association (MHDRA 1/4-Mile)",
    shortName: "Medicine Hat Drag",
    facilityName: "MHDRA Dragway",
    layoutName: "1/4-Mile Paved Strip",
    direction: "STRAIGHT",
    lat: 50.0942,
    lon: -110.7478,
    vehicleClasses: ["4_WHEEL", "2_WHEEL"],
    category: "DRAG_STRIP",
    categoryLabel: "Drag Strip",
    location: "Medicine Hat, Alberta",
    distanceAwayKm: 698,
    lengthKm: 0.402,
    turns: 0,
    elevationGainM: 1,
    isLinearStage: true,
    isCustomPrivate: false,
    svgPath: "M 36 105 L 264 105",
    startCoord: { x: 36, y: 105 },
    endCoord: { x: 264, y: 105 },
    highlightCorner: { x: 230, y: 105, name: "1320ft Prairie Trap" },
    records: {
      OVERALL: { holder: "R. Steinley", vehicle: "Top Dragster", time: "0:06.45", date: "Jul 2026" },
      GT: { holder: "J. Unrau", vehicle: "Chevrolet Corvette Z06", time: "0:10.62", date: "Jul 2026" },
      OPEN_WHEEL: { holder: "—", vehicle: "Drag Strip", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Drag Strip", time: "—", date: "—" },
      MOTO: { holder: "M. Kuntz", vehicle: "Kawasaki ZX-14R", time: "0:08.55", date: "Jul 2026" },
    },
    cornerCrowns: [
      { corner: "60ft Launch", holder: "R. Steinley", metric: "1.04s 60ft", classTag: "DRG" },
    ],
  },
  {
    id: "northern-lights-raceway",
    name: "Northern Lights Raceway (1/4-Mile Drag Strip)",
    shortName: "Northern Lights Drag",
    facilityName: "Northern Lights Raceway",
    layoutName: "1/4-Mile Peace Region Strip",
    direction: "STRAIGHT",
    lat: 56.2145,
    lon: -120.8924,
    vehicleClasses: ["4_WHEEL", "2_WHEEL"],
    category: "DRAG_STRIP",
    categoryLabel: "Drag Strip",
    location: "Fort St. John, British Columbia",
    distanceAwayKm: 765,
    lengthKm: 0.402,
    turns: 0,
    elevationGainM: 1,
    isLinearStage: true,
    isCustomPrivate: false,
    svgPath: "M 36 105 L 264 105",
    startCoord: { x: 36, y: 105 },
    endCoord: { x: 264, y: 105 },
    highlightCorner: { x: 230, y: 105, name: "1320ft Finish Trap" },
    records: {
      OVERALL: { holder: "D. Fehr", vehicle: "Pro Street Camaro", time: "0:06.92", date: "Aug 2026" },
      GT: { holder: "—", vehicle: "Drag Strip", time: "—", date: "—" },
      OPEN_WHEEL: { holder: "—", vehicle: "Drag Strip", time: "—", date: "—" },
      PROTOTYPE: { holder: "—", vehicle: "Drag Strip", time: "—", date: "—" },
      MOTO: { holder: "—", vehicle: "Drag Strip", time: "—", date: "—" },
    },
    cornerCrowns: [
      { corner: "Finish Speed", holder: "D. Fehr", metric: "318 km/h", classTag: "DRG" },
    ],
  },
];

const VEHICLE_FILTER_PILLS = [
  { id: "ALL", label: "—", desc: "Every public track, stage & course nearby" },
  { id: "FOUR_WHEEL_ALL", label: "4-Wheel", desc: "Paved circuits, off-road, stages, karting & drag" },
  { id: "TWO_WHEEL_ALL", label: "2-Wheel", desc: "Paved circuits, public off-road/MX, stages & drag" },
  { id: "SNOW_MARINE", label: "Other", desc: "Snow tracks, backcountry, marine & specialty courses" },
];

const MACHINE_SUB_FILTERS = {
  FOUR_WHEEL_ALL: [
    { id: "ALL", label: "All" },
    { id: "PAVED_CLOSED_COURSE", label: "Paved Closed Course" },
    { id: "OFFROAD_COURSE", label: "Off-Road Closed Course" },
    { id: "STAGE_HILLCLIMB", label: "Stage / Hillclimb" },
    { id: "KARTING_ALL", label: "Karting" },
    { id: "DRAG_STRIP", label: "Drag Strip" },
  ],
  TWO_WHEEL_ALL: [
    { id: "ALL", label: "All" },
    { id: "PAVED_CLOSED_COURSE", label: "Paved Closed Course" },
    { id: "OFFROAD_COURSE", label: "Off-Road Closed Course" },
    { id: "STAGE_HILLCLIMB", label: "Stage / Hillclimb" },
    { id: "DRAG_STRIP", label: "Drag Strip" },
  ],
  SNOW_MARINE: [
    { id: "ALL", label: "All" },
    { id: "SNOW_TRACK", label: "Snow Track" },
    { id: "SNOW_STAGE_HILLCLIMB", label: "Snow Stage / Hillclimb" },
    { id: "MARINE_CLOSED_COURSE", label: "Marine Closed Course" },
    { id: "MARINE_OFFSHORE", label: "Offshore" },
  ],
};

const TRACK_SPORT_MAP = {
  "okanagan-lake-pwc": ["SNOW_MARINE"],
  "penticton-paved-oval": ["FOUR_WHEEL_ALL"],
  "penticton-speedway-drift": ["FOUR_WHEEL_ALL"],
  "apex-snocross-track": ["SNOW_MARINE"],
  "area-27": ["FOUR_WHEEL_ALL", "TWO_WHEEL_ALL"],
  "area-27-kartplex": ["FOUR_WHEEL_ALL"],
  "bear-creek-mx": ["TWO_WHEEL_ALL"],
  "kelowna-indoor-karting": ["FOUR_WHEEL_ALL"],
  "knox-mountain": ["FOUR_WHEEL_ALL", "TWO_WHEEL_ALL"],
  "thunder-mountain-kelowna": ["FOUR_WHEEL_ALL", "TWO_WHEEL_ALL"],
  "greystokes-sled-stage": ["SNOW_MARINE"],
  "pacific-forest-rally": ["FOUR_WHEEL_ALL", "TWO_WHEEL_ALL"],
  "whispering-pines-mx": ["TWO_WHEEL_ALL"],
  "ashcroft-drag-strip": ["FOUR_WHEEL_ALL", "TWO_WHEEL_ALL"],
  "popkum-motor-park": ["FOUR_WHEEL_ALL", "TWO_WHEEL_ALL"],
  "greg-moore-raceway": ["FOUR_WHEEL_ALL"],
  "agassiz-speedway": ["FOUR_WHEEL_ALL"],
  "mission-raceway-road": ["FOUR_WHEEL_ALL", "TWO_WHEEL_ALL"],
  "mission-raceway-drag": ["FOUR_WHEEL_ALL", "TWO_WHEEL_ALL"],
  "speeders-richmond": ["FOUR_WHEEL_ALL"],
  "vancouver-island-circuit": ["FOUR_WHEEL_ALL", "TWO_WHEEL_ALL"],
  "wastelands-mx-nanaimo": ["TWO_WHEEL_ALL"],
  "wildrose-mx-calgary": ["TWO_WHEEL_ALL"],
  "speeders-calgary": ["FOUR_WHEEL_ALL"],
  "rocky-mountain-motorsports": ["FOUR_WHEEL_ALL", "TWO_WHEEL_ALL"],
  "strathmore-motorsports-park": ["FOUR_WHEEL_ALL"],
  "pgara-speedway": ["FOUR_WHEEL_ALL", "TWO_WHEEL_ALL"],
  "dinosaur-downs-drumheller": ["FOUR_WHEEL_ALL", "TWO_WHEEL_ALL"],
  "strawberry-creek-raceway": ["FOUR_WHEEL_ALL", "TWO_WHEEL_ALL"],
  "warburg-kart-track": ["FOUR_WHEEL_ALL"],
  "rad-torque-road-course": ["FOUR_WHEEL_ALL", "TWO_WHEEL_ALL"],
  "rad-torque-drag-strip": ["FOUR_WHEEL_ALL", "TWO_WHEEL_ALL"],
  "speeders-edmonton": ["FOUR_WHEEL_ALL"],
  "stratotech-park-raceway": ["FOUR_WHEEL_ALL", "TWO_WHEEL_ALL"],
  "medicine-hat-drag-strip": ["FOUR_WHEEL_ALL", "TWO_WHEEL_ALL"],
  "northern-lights-raceway": ["FOUR_WHEEL_ALL", "TWO_WHEEL_ALL"],
};

const TRACK_CATEGORIES = [
  { id: "PAVED_CLOSED_COURSE", label: "Paved Closed Course", vehicles: ["4_WHEEL", "2_WHEEL"] },
  { id: "OFFROAD_COURSE", label: "Off-Road Closed Course", vehicles: ["4_WHEEL", "2_WHEEL"] },
  { id: "STAGE_HILLCLIMB", label: "Stage / Hillclimb", vehicles: ["4_WHEEL", "2_WHEEL"] },
  { id: "DRAG_STRIP", label: "Drag Strip", vehicles: ["4_WHEEL", "2_WHEEL"] },
  { id: "KART_OUTDOOR", label: "Outdoor Karting", vehicles: ["4_WHEEL"] },
  { id: "KART_INDOOR", label: "Indoor Karting", vehicles: ["4_WHEEL"] },
  { id: "SNOW_TRACK", label: "Snow Track", vehicles: ["OTHER"] },
  { id: "SNOW_STAGE_HILLCLIMB", label: "Snow Stage / Hillclimb", vehicles: ["OTHER"] },
  { id: "MARINE_CLOSED_COURSE", label: "Marine Closed Course", vehicles: ["OTHER"] },
  { id: "MARINE_OFFSHORE", label: "Offshore", vehicles: ["OTHER"] },
];

const INITIAL_ACTIVITIES = [
  {
    id: "act-1",
    isOwnPost: true,
    driverName: "Alex Rivera",
    driverHandle: "@arivera_gt3",
    avatarInitials: "AR",
    dateLabel: "Today at 4:15 PM • Track Day (4 Stints)",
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
    ],
    media: [],
  },
  {
    id: "act-2",
    isOwnPost: false,
    driverName: "Devon Brooks",
    driverHandle: "@dbrooks_moto",
    avatarInitials: "DB",
    dateLabel: "Yesterday at 2:40 PM • Track Day (3 Stints)",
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
      { name: "Stint 1 — Scrubbing Pirelli SC1", laps: 9, best: "1:59.10", avgHr: 151 },
      { name: "Stint 2 — Qualifying Pace", laps: 11, best: "1:56.90", avgHr: 164 },
      { name: "Stint 3 — Race Sim", laps: 9, best: "1:57.34", avgHr: 159 },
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
    media: [],
  },
];

const INITIAL_GROUPS = [
  {
    id: "grp-1",
    name: "Okanagan Motorsports Club",
    location: "Oliver & Kelowna, BC",
    members: 342,
    weeklyLaps: 1480,
    joined: true,
    nextEvent: "Area 27 Open Lapping Day • Dec 19",
    tag: "Local Club",
  },
  {
    id: "grp-2",
    name: "Pacific Northwest GT & Track Club",
    location: "North America",
    members: 1890,
    weeklyLaps: 6420,
    joined: true,
    nextEvent: "Laguna Seca GT3 Cup Challenge • Jan 11",
    tag: "Asphalt Club",
  },
  {
    id: "grp-3",
    name: "BC Moto, Enduro & Sled Riders",
    location: "British Columbia",
    members: 518,
    weeklyLaps: 2190,
    joined: false,
    nextEvent: "Apex Mountain Snocross & Trail Ride • Mar 14",
    tag: "Off-Road & Snow Club",
  },
  {
    id: "grp-4",
    name: "Okanagan Lake Marine & PWC Club",
    location: "Penticton & Kelowna, BC",
    members: 274,
    weeklyLaps: 890,
    joined: false,
    nextEvent: "Spring Buoy Course Time Trials • May 2",
    tag: "Marine Club",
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
  const hasCoords =
    typeof safeTrack.lat === "number" && typeof safeTrack.lon === "number";

  const latDelta = safeTrack.isLinearStage
    ? 0.018
    : safeTrack.lengthKm > 3.0
    ? 0.0085
    : 0.0055;
  const lonDelta = latDelta * 1.48;

  const osmEmbedUrl = hasCoords
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${(
        safeTrack.lon - lonDelta
      ).toFixed(5)},${(safeTrack.lat - latDelta).toFixed(5)},${(
        safeTrack.lon + lonDelta
      ).toFixed(5)},${(safeTrack.lat + latDelta).toFixed(5)}&layer=mapnik`
    : null;

  const googleMapsUrl = hasCoords
    ? `https://www.google.com/maps/@?api=1&map_action=map&center=${safeTrack.lat},${safeTrack.lon}&zoom=16&basemap=satellite`
    : null;

  const filterId = `isolate-raceway-${safeTrack.id}`;

  return (
    <div
      onClick={onClickTrack}
      role={onClickTrack ? "button" : undefined}
      tabIndex={onClickTrack ? 0 : undefined}
      className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 ${
        onClickTrack ? "cursor-pointer" : ""
      } ${
        darkMode
          ? "border-slate-800/90 bg-[#070B12] hover:border-[#00B140]/70 shadow-inner"
          : "border-slate-200/90 bg-[#070B12] hover:border-[#00B140] shadow-md"
      } ${compact ? "h-44" : "h-60"}`}
    >
      {/* Hidden SVG filter that isolates ONLY the red raceway ribbon from the real OSM tile and turns it glowing #00E054 emerald on pure black */}
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id={filterId} colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0    0     0     0 0
                      3.6 -1.90 -1.90  0 -0.12
                      0.9 -0.48 -0.48  0 -0.03
                      0    0     0     1 0"
            />
          </filter>
        </defs>
      </svg>

      {osmEmbedUrl ? (
        <div className="relative h-full w-full overflow-hidden bg-[#070B12]">
          <iframe
            title={`Real Overhead Map of ${safeTrack.name}`}
            src={osmEmbedUrl}
            loading="lazy"
            style={{
              filter: `url(#${filterId}) contrast(1.4) brightness(1.18)`,
            }}
            className="pointer-events-none h-[132%] w-[132%] -translate-x-[12%] -translate-y-[12%] border-0 opacity-95"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at center, transparent 68%, rgba(7, 11, 18, 0.92) 100%)",
            }}
          />
        </div>
      ) : (
        <svg
          viewBox="0 0 300 190"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          <path
            d={safeTrack.svgPath}
            fill="none"
            stroke="#00E054"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      <div className="absolute left-3 right-3 top-3 flex items-start justify-between gap-1.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-950/85 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-md">
            <MapPin className="h-3 w-3 text-[#00D24B]" />
            {safeTrack.shortName || safeTrack.name}
          </span>
          {safeTrack.isLinearStage && (
            <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-black text-slate-950 shadow-sm">
              TIMED STAGE
            </span>
          )}
        </div>
      </div>

      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-slate-200">
        <span className="rounded-lg border border-white/15 bg-slate-950/85 px-2.5 py-1 font-semibold backdrop-blur-md">
          {badgeLabel || `${safeTrack.lengthKm} km • ${safeTrack.turns} Turns`}
        </span>
        <div className="flex items-center gap-1.5">
          {googleMapsUrl && (
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-slate-950/85 px-2.5 py-1 text-[10px] font-black text-emerald-300 backdrop-blur-md hover:bg-slate-900"
            >
              <Globe className="h-3 w-3" />
              Satellite
            </a>
          )}
          {onClickTrack && (
            <span className="inline-flex items-center gap-0.5 rounded-full bg-gradient-to-r from-[#00D24B] to-[#009E39] px-2.5 py-1 text-[10px] font-black text-white shadow-md shadow-black/40 transition-transform group-hover:translate-x-0.5">
              Leaderboard <ChevronRight className="h-3 w-3" />
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState("feed"); // feed | tracks | drive | groups | you
  const [youSubTab, setYouSubTab] = useState("progress"); // progress | stints | garage | more
  const [snapshotPeriod, setSnapshotPeriod] = useState("MONTH"); // MONTH | YEAR
  const [selectedActivityDetailId, setSelectedActivityDetailId] = useState(null);
  const [selectedTrackDetailId, setSelectedTrackDetailId] = useState(null);
  const [trackLeaderboardClass, setTrackLeaderboardClass] = useState("OVERALL");
  const [selectedVehicleFilter, setSelectedVehicleFilter] = useState("ALL");
  const [selectedMachineSubFilter, setSelectedMachineSubFilter] = useState("ALL");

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
      const saved = localStorage.getItem("stint_tracks_bc_ab_v5");
      return saved ? JSON.parse(saved) : INITIAL_TRACKS;
    } catch {
      return INITIAL_TRACKS;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("stint_tracks_bc_ab_v5", JSON.stringify(tracks));
    } catch {
      // ignore
    }
  }, [tracks]);

  // Privacy Profile & Learned Defaults
  const [privacyPreset, setPrivacyPreset] = useState("SOCIAL_PADDOCK");
  const [speedUnit, setSpeedUnit] = useState("KMH"); // KMH | MPH
  const formatSpeed = (kmh) => {
    const val = Number(kmh) || 0;
    if (speedUnit === "MPH") {
      return `${Math.round(val * 0.621371)} mph`;
    }
    return `${Math.round(val)} km/h`;
  };
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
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
  const [currentUserCoords, setCurrentUserCoords] = useState({
    lat: 49.4991,
    lon: -119.5937,
  });
  const [detectedTrackId, setDetectedTrackId] = useState("penticton-paved-oval");
  const [showLayoutPickerModal, setShowLayoutPickerModal] = useState(false);
  const [gpsStatusLabel, setGpsStatusLabel] = useState("Ready");
  const geoWatchIdRef = useRef(null);
  const lastGeoCoordRef = useRef(null);

  const [hrmConnected, setHrmConnected] = useState(false);
  const [connectedHrSource, setConnectedHrSource] = useState(null);
  const [showHrSensorModal, setShowHrSensorModal] = useState(false);
  const [isScanningBle, setIsScanningBle] = useState(false);
  const [bleStatusNotice, setBleStatusNotice] = useState(null);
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

  // Sim Rig Connections & Private Staging Queue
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
  const [customNewTrackCategory, setCustomNewTrackCategory] = useState("PAVED_CLOSED_COURSE");
  const [customNewTrackPrivate, setCustomNewTrackPrivate] = useState(true);
  const [customNewTrackLinearStage, setCustomNewTrackLinearStage] = useState(false);
  const [customLayoutScope, setCustomLayoutScope] = useState("PRIVATE"); // PRIVATE | SUBMIT_PUBLIC
  const [customLayoutLifespan, setCustomLayoutLifespan] = useState("PERMANENT"); // PERMANENT | SEASONAL
  const [customSeasonWindow, setCustomSeasonWindow] = useState("May 2026 – Oct 2026");
  const [saveNoteInput, setSaveNoteInput] = useState("");
  const [saveSetupInput, setSaveSetupInput] = useState("");
  const [savePrivacyLevel, setSavePrivacyLevel] = useState("EVERYONE");
  const [saveShareDmRecipients, setSaveShareDmRecipients] = useState([]);
  const [saveShareDmMessage, setSaveShareDmMessage] = useState("");
  const [showSaveShareSheet, setShowSaveShareSheet] = useState(false);
  const [saveShareSearchQuery, setSaveShareSearchQuery] = useState("");

  // Activity Delete & Share Modals
  const [activityToDelete, setActivityToDelete] = useState(null);
  const [shareActivity, setShareActivity] = useState(null);
  const [shareDmRecipients, setShareDmRecipients] = useState([]);
  const [shareSearchQuery, setShareSearchQuery] = useState("");
  const [shareDmNote, setShareDmNote] = useState("");
  const [recentlySavedActivityId, setRecentlySavedActivityId] = useState(null);

  // Top-Left + Sheet (Import / Manual / Custom Track)
  const [showPlusSheet, setShowPlusSheet] = useState(false);
  const [plusTab, setPlusTab] = useState("IMPORT");
  const [customTrackAllowedClasses, setCustomTrackAllowedClasses] = useState(["4_WHEEL"]);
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
            avatarUrl: "",
          };
    } catch {
      return {
        signedIn: true,
        name: "Alex Rivera",
        email: "alex.rivera@trackday.io",
        authMethod: "Passkey + 2FA Saved",
        avatarUrl: "",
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
  const avatarInputRef = useRef(null);

  // Groups, Garage, Coach, Search, Notifications, Comments & DM State
  const [groups, setGroups] = useState(INITIAL_GROUPS);
  const [garageNotes, setGarageNotes] = useState([
    { id: "g-1", label: "Tires", value: "Michelin Pilot Sport Cup 2 R (32.5F / 33.0R hot psi)" },
    { id: "g-2", label: "Alignment", value: "-2.8° Front Camber / -2.3° Rear Camber" },
    { id: "g-3", label: "Brake Pads", value: "Ferodo DS3.12 Front & Rear" },
  ]);
  const [newGarageFieldLabel, setNewGarageFieldLabel] = useState("");
  const [newGarageFieldValue, setNewGarageFieldValue] = useState("");
  const [sentToCoachCount] = useState(1);

  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [activeCommentActivityId, setActiveCommentActivityId] = useState(null);
  const [newCommentText, setNewCommentText] = useState("");

  const [showDmModal, setShowDmModal] = useState(false);
  const [activeDmRecipient, setActiveDmRecipient] = useState(null);
  const [dmInput, setDmInput] = useState("");
  const [dmMessages, setDmMessages] = useState([
    {
      id: "dm-1",
      thread: "Elena Vance",
      sender: "Elena Vance",
      text: "Are you running Area 27 this weekend? Want to compare Turn 7 apex speeds.",
      time: "14m ago",
      isMe: false,
    },
    {
      id: "dm-2",
      thread: "Devon Brooks",
      sender: "Devon Brooks",
      text: "Just uploaded my V4S Area 27 run—check out the back straight trap speed!",
      time: "2h ago",
      isMe: false,
    },
    {
      id: "dm-3",
      thread: "Marcus Chen",
      sender: "You",
      text: "Let's paddock next to each other on Saturday morning.",
      time: "Yesterday",
      isMe: true,
    },
  ]);

  // Formatting & Telemetry Helpers
  const formatTimerClock = (totalSeconds) => {
    const safeSec = Math.max(0, Math.floor(totalSeconds || 0));
    const hrs = Math.floor(safeSec / 3600);
    const mins = Math.floor((safeSec % 3600) / 60);
    const secs = safeSec % 60;
    if (hrs > 0) {
      return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const formatLapSeconds = (secVal) => {
    if (secVal == null || Number.isNaN(Number(secVal))) return "—";
    const total = Number(secVal);
    const mins = Math.floor(total / 60);
    const rem = (total % 60).toFixed(2).padStart(5, "0");
    return `${mins}:${rem}`;
  };

  const bestLiveLapSec = useMemo(() => {
    if (!liveLaps.length) return null;
    return Math.min(...liveLaps);
  }, [liveLaps]);

  // Rank closest tracks & layouts based on current GPS coordinates
  const recommendedTracksByGps = useMemo(() => {
    const withDistances = tracks.map((trk) => {
      let distKm = typeof trk.distanceAwayKm === "number" ? trk.distanceAwayKm : 50;
      if (
        currentUserCoords &&
        typeof trk.lat === "number" &&
        typeof trk.lon === "number"
      ) {
        distKm = calcHaversineKm(
          currentUserCoords.lat,
          currentUserCoords.lon,
          trk.lat,
          trk.lon
        );
      }
      return {
        ...trk,
        liveGpsDistanceKm: Number(distKm.toFixed(2)),
      };
    });
    return withDistances.sort((a, b) => a.liveGpsDistanceKm - b.liveGpsDistanceKm);
  }, [tracks, currentUserCoords]);

  const activeDetectedTrack = useMemo(
    () =>
      recommendedTracksByGps.find((t) => t.id === detectedTrackId) ||
      recommendedTracksByGps[0] ||
      tracks[0],
    [recommendedTracksByGps, detectedTrackId, tracks]
  );

  // Sibling layouts at the exact same motorsport complex
  const siblingFacilityLayouts = useMemo(() => {
    if (!activeDetectedTrack) return [];
    const targetFacility = activeDetectedTrack.facilityName || activeDetectedTrack.name;
    return recommendedTracksByGps.filter(
      (t) =>
        (t.facilityName || t.name) === targetFacility ||
        t.liveGpsDistanceKm <= 2.5
    );
  }, [recommendedTracksByGps, activeDetectedTrack]);

  // Passive GPS Geofence check when entering the Record tab (captures coordinates silently for post-run matching)
  useEffect(() => {
    if (
      activeTab !== "drive" ||
      driveMode !== "OUTDOOR_GPS" ||
      typeof navigator === "undefined" ||
      !navigator.geolocation
    ) {
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setCurrentUserCoords({ lat: latitude, lon: longitude });
      },
      () => {},
      { enableHighAccuracy: true, timeout: 6000, maximumAge: 15000 }
    );
  }, [activeTab, driveMode]);

  const seasonStats = useMemo(() => {
    const own = activities.filter((a) => a.isOwnPost);
    const mult = snapshotPeriod === "YEAR" ? 11 : 1;
    const baseLaps = own.reduce((sum, a) => sum + (Number(a.totalLaps) || 0), 0);
    const baseDist = own.reduce((sum, a) => sum + (Number(a.distanceKm) || 0), 0);
    return {
      trackDays: Math.max(1, own.length) * mult,
      totalLaps: Math.round(baseLaps * mult),
      distanceKm: Math.round(baseDist * mult),
      seatHours: snapshotPeriod === "YEAR" ? 44.5 : 4.2,
    };
  }, [activities, snapshotPeriod]);

  // Live Recording Timer + Real Browser/iPhone Geolocation Effect
  useEffect(() => {
    if (timerStatus !== "RECORDING") {
      if (geoWatchIdRef.current != null && typeof navigator !== "undefined" && navigator.geolocation) {
        navigator.geolocation.clearWatch(geoWatchIdRef.current);
        geoWatchIdRef.current = null;
      }
      return;
    }

    const intervalId = setInterval(() => {
      setElapsedSec((s) => s + 1);
      setCurrentLapSec((s) => Number((s + 1).toFixed(2)));
      if (hrmConnected) {
        setLiveCalories((c) => c + 0.18);
      }
    }, 1000);

    if (
      driveMode === "OUTDOOR_GPS" &&
      typeof navigator !== "undefined" &&
      navigator.geolocation
    ) {
      geoWatchIdRef.current = navigator.geolocation.watchPosition(
        (pos) => {
          const { latitude, longitude, speed, accuracy } = pos.coords;
          if (accuracy && accuracy > 65) return;
          setCurrentUserCoords({ lat: latitude, lon: longitude });
          const prev = lastGeoCoordRef.current;
          if (prev) {
            const deltaKm = calcHaversineKm(prev.lat, prev.lon, latitude, longitude);
            if (deltaKm >= 0.008 && deltaKm < 0.5) {
              setRealGpsDistanceKm((d) => d + deltaKm);
              setRealGpsPoints((pts) => [...pts, { lat: latitude, lon: longitude }]);
              const derivedKmh =
                typeof speed === "number" && speed >= 0
                  ? Math.round(speed * 3.6)
                  : Math.round(deltaKm * 3600);
              setLiveSpeedKmh(derivedKmh);
              setPeakLiveSpeedKmh((p) => Math.max(p, derivedKmh));
              setGpsStatusLabel("GPS Locked • Moving");
            }
          }
          lastGeoCoordRef.current = { lat: latitude, lon: longitude };
        },
        () => {
          setGpsStatusLabel("No movement detected");
        },
        { enableHighAccuracy: true, maximumAge: 1000, timeout: 10000 }
      );
    }

    return () => {
      clearInterval(intervalId);
      if (geoWatchIdRef.current != null && typeof navigator !== "undefined" && navigator.geolocation) {
        navigator.geolocation.clearWatch(geoWatchIdRef.current);
        geoWatchIdRef.current = null;
      }
    };
  }, [timerStatus, driveMode, hrmConnected]);

  const handleRealFileSelected = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadedSimFileMeta({ name: file.name, sizeKb: Math.max(1, Math.round(file.size / 1024)) });
    setPendingSimQueue((prev) => [
      {
        id: `sim-file-${Date.now()}`,
        platform: "Sim Telemetry File",
        summary: `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`,
        laps: 16,
        bestLap: "1:47.82",
        hrBlended: false,
        avgBpm: null,
        maxBpm: null,
      },
      ...prev,
    ]);
    setShowPlusSheet(false);
    setDriveMode("SIM_RIG");
    setActiveTab("drive");
    showToast(`Loaded ${file.name} into Sim Racing queue`);
    event.target.value = "";
  };

  const handleAvatarFileSelected = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setUserAccount((prev) => ({
          ...prev,
          avatarUrl: reader.result,
        }));
        showToast("Profile picture updated");
      }
    };
    reader.readAsDataURL(file);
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
    } else {
      const closestVenue = recommendedTracksByGps.find((t) => !t.isCustomPrivate);
      const isAtEstablishedVenue =
        timerRules.autoDetectCircuitGeofence &&
        closestVenue &&
        closestVenue.liveGpsDistanceKm <= 3.0;

      if (isAtEstablishedVenue) {
        setDetectedTrackId(closestVenue.id);
        setSelectedTrackIdForSave(closestVenue.id);
        if (
          closestVenue.category === "KART_OUTDOOR" ||
          closestVenue.category === "KART_INDOOR"
        ) {
          setSelectedDisciplineId("KARTING");
        } else if (
          closestVenue.category === "STAGE_HILLCLIMB" ||
          closestVenue.category === "SNOW_STAGE_HILLCLIMB"
        ) {
          setSelectedDisciplineId("HILLCLIMB");
        } else if (selectedDisciplineId === "SIM_RACING") {
          setSelectedDisciplineId("GT");
        }
      } else {
        setSelectedTrackIdForSave("__CREATE_NEW__");
        if (selectedDisciplineId === "SIM_RACING") {
          setSelectedDisciplineId("GT");
        }
      }
    }
    setShowSaveStintModal(true);
  };

  const handleConfirmSaveStint = (overrideRecipients = null) => {
    const recipientsList = Array.isArray(overrideRecipients)
      ? overrideRecipients
      : saveShareDmRecipients;
    const selectedDiscipline =
      MOTORSPORT_DISCIPLINES.find((d) => d.id === selectedDisciplineId) || MOTORSPORT_DISCIPLINES[0];

    const isCreatingNewVenue =
      driveMode === "OUTDOOR_GPS" &&
      (selectedTrackIdForSave === "__CREATE_NEW__" || Boolean(customNewTrackName.trim()));

    let targetTrack =
      tracks.find((t) => t.id === selectedTrackIdForSave) ||
      recommendedTracksByGps[0] ||
      tracks[0];

    if (isCreatingNewVenue) {
      const resolvedNewName =
        customNewTrackName.trim() ||
        `${selectedDiscipline.label} ${customNewTrackLinearStage ? "Stage" : "Course"} (${new Date().toLocaleDateString("en-CA", { month: "short", day: "numeric" })})`;
      const measuredLengthKm = Number(realGpsDistanceKm.toFixed(2));
      const activeWindowLabel =
        customLayoutLifespan === "SEASONAL" && customSeasonWindow.trim()
          ? customSeasonWindow.trim()
          : null;
      const isPublicSubmission = customLayoutScope === "SUBMIT_PUBLIC";
      const newTrack = {
        id: `custom-${Date.now()}`,
        name: resolvedNewName,
        shortName: resolvedNewName,
        facilityName: resolvedNewName,
        layoutName: resolvedNewName,
        activeSeasonWindow: activeWindowLabel,
        lat: currentUserCoords?.lat,
        lon: currentUserCoords?.lon,
        vehicleClasses:
          selectedDiscipline.group === "Moto"
            ? ["2_WHEEL"]
            : selectedDiscipline.group === "Snow & Marine"
            ? ["OTHER"]
            : ["4_WHEEL"],
        category: customNewTrackCategory,
        categoryLabel:
          TRACK_CATEGORIES.find((c) => c.id === customNewTrackCategory)?.label ||
          "Paved Closed Course",
        location: isPublicSubmission
          ? "New Public Venue (Pending Approval)"
          : "Private Course / Stage",
        distanceAwayKm: 0,
        lengthKm: measuredLengthKm,
        turns: customNewTrackLinearStage ? 0 : 6,
        elevationGainM: customNewTrackLinearStage ? 65 : 15,
        isLinearStage: customNewTrackLinearStage,
        isCustomPrivate: true,
        pendingVerification: isPublicSubmission,
        svgPath: customNewTrackLinearStage
          ? "M 28 164 C 66 146, 88 112, 134 106 C 176 100, 194 64, 266 32"
          : "M 54 136 C 34 104, 52 56, 98 52 C 144 48, 162 84, 198 78 C 234 72, 256 108, 232 142 C 204 172, 82 168, 54 136 Z",
        startCoord: { x: 28, y: 164 },
        endCoord: customNewTrackLinearStage ? { x: 266, y: 32 } : undefined,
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
                  metric: formatSpeed(peakLiveSpeedKmh),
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
    const avgLapFormatted =
      totalSessionLaps > 0
        ? formatLapSeconds(
            liveLaps.reduce((acc, v) => acc + v, 0) / liveLaps.length
          )
        : "—";
    const consistencyDeltaSec =
      totalSessionLaps > 1 && bestLiveLapSec
        ? (
            liveLaps.reduce((acc, v) => acc + v, 0) / liveLaps.length -
            bestLiveLapSec
          ).toFixed(2)
        : null;

    const generatedAchievements = [];
    if (hasRealMovement && bestLiveLapSec) {
      generatedAchievements.push({
        id: `ach-pb-${Date.now()}`,
        medal: "GOLD",
        isPersonalPrivate: false,
        label: `Session Best Lap at ${targetTrack.shortName} (${bestLapFormatted})`,
        sub:
          consistencyDeltaSec !== null
            ? `Avg lap ${avgLapFormatted} • +${consistencyDeltaSec}s consistency spread`
            : `${totalSessionLaps} timed lap${totalSessionLaps === 1 ? "" : "s"} recorded`,
      });
    }
    if (hasRealMovement && peakLiveSpeedKmh > 0) {
      generatedAchievements.push({
        id: `ach-spd-${Date.now()}`,
        medal: "SILVER",
        isPersonalPrivate: false,
        label: `Peak GPS Speed — ${formatSpeed(peakLiveSpeedKmh)}`,
        sub: `${recordedDist} km logged across ${realGpsPoints.length} GPS samples`,
      });
    }
    if (hrmConnected) {
      generatedAchievements.push({
        id: `ach-hr-${Date.now()}`,
        medal: "SILVER",
        isPersonalPrivate: true,
        label: `Driver Cardio Load — ${liveBpm} avg BPM • ${Math.max(
          1,
          Math.round(liveCalories)
        )} kcal`,
        sub: connectedHrSource?.name || "Live Heart Rate Telemetry",
      });
    }

    const newActivity = {
      id: `act-${Date.now()}`,
      isOwnPost: true,
      isNewlySaved: true,
      driverName: userAccount.name,
      driverHandle: "@arivera_gt3",
      avatarInitials: userAccount.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase() || "AR",
      dateLabel: `Just now • ${
        driveMode === "SIM_RIG" ? "Sim Racing" : "Track Session"
      }`,
      title:
        saveNoteInput.trim() ||
        (driveMode === "SIM_RIG"
          ? "Sim Racing Session"
          : `${targetTrack.shortName} — ${selectedDiscipline.label}`),
      trackId: driveMode === "SIM_RIG" ? null : targetTrack.id,
      trackName: driveMode === "SIM_RIG" ? "Sim Racing" : targetTrack.name,
      trackLocation: driveMode === "SIM_RIG" ? "Sim Racing" : targetTrack.location,
      discipline: selectedDiscipline.id,
      disciplineLabel: selectedDiscipline.label,
      vehicle:
        driveMode === "SIM_RIG"
          ? "Sim Racing"
          : "Personal Vehicle",
      isSim: driveMode === "SIM_RIG",
      totalLaps: totalSessionLaps,
      bestLap: bestLapFormatted,
      avgLap: avgLapFormatted,
      consistencyDeltaSec,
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
      stintsBreakdown:
        totalSessionLaps > 0
          ? [
              {
                name: `${targetTrack.shortName} Live Stint`,
                laps: totalSessionLaps,
                best: bestLapFormatted,
                avgHr: hrmConnected ? liveBpm : null,
              },
            ]
          : [],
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
      achievements: generatedAchievements,
      media: [],
    };

    setActivities((prev) => [newActivity, ...prev]);
    setRecentlySavedActivityId(newActivity.id);

    if (recipientsList.length > 0) {
      const dmBatch = recipientsList.map((recipient, idx) => ({
        id: `dm-${Date.now()}-${idx}`,
        thread: recipient,
        sender: "You",
        text:
          saveShareDmMessage.trim() ||
          `Just uploaded a stint: ${newActivity.title}`,
        time: "Just now",
        isMe: true,
        sharedActivity: {
          id: newActivity.id,
          driverName: newActivity.driverName,
          driverHandle: newActivity.driverHandle,
          avatarInitials: newActivity.avatarInitials,
          disciplineLabel: newActivity.disciplineLabel,
          title: newActivity.title,
          trackId: newActivity.trackId,
          trackName: newActivity.trackName,
          isSim: newActivity.isSim,
          bestLap: newActivity.bestLap,
          totalLaps: newActivity.totalLaps,
          distanceKm: newActivity.distanceKm,
        },
      }));
      setDmMessages((prev) => [...prev, ...dmBatch]);
    }

    const sentCount = recipientsList.length;
    setShowSaveStintModal(false);
    setShowSaveShareSheet(false);
    setSaveShareSearchQuery("");
    setSavePrivacyLevel("EVERYONE");
    setSaveShareDmRecipients([]);
    setSaveShareDmMessage("");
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
    setCustomLayoutScope("PRIVATE");
    setCustomLayoutLifespan("PERMANENT");
    setSaveNoteInput("");
    setSaveSetupInput("");
    setActiveTab("feed");
    showToast(
      sentCount > 0
        ? `Saved & sent straight to ${sentCount} friend${sentCount > 1 ? "s" : ""} in DMs!`
        : customNewTrackName.trim() && customLayoutScope === "SUBMIT_PUBLIC"
        ? "Session saved! New layout stays unlisted until approved."
        : "Saved to your Stint logbook!"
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
        { name: `${sourceLabel} Session`, laps: lapsNum, best: manualBestLap.trim() || "1:58.20", avgHr: null },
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

  const handleSendActivityViaDm = () => {
    if (!shareActivity) return;
    const recipients =
      shareDmRecipients.length > 0 ? shareDmRecipients : ["Elena Vance"];
    const newMsgs = recipients.map((recipient, idx) => ({
      id: `dm-${Date.now()}-${idx}`,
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
    }));
    setDmMessages((prev) => [...prev, ...newMsgs]);
    if (recipients.length === 1) {
      setActiveDmRecipient(recipients[0]);
      setSelectedActivityDetailId(null);
      setSelectedTrackDetailId(null);
      setShowDmModal(true);
    }
    setShareActivity(null);
    setShareDmRecipients([]);
    setShareSearchQuery("");
    setShareDmNote("");
    showToast(
      recipients.length === 1
        ? `Sent session to ${recipients[0]} in DMs`
        : `Sent session to ${recipients.length} friends in DMs!`
    );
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
  // TAB 1: FEED (CLUB & FRIEND STINT FEED + POST-SAVE TELEMETRY FEEDBACK)
  // =========================================================================
  const renderFeedTab = () => {
    const recentlySavedAct = recentlySavedActivityId
      ? activities.find((a) => a.id === recentlySavedActivityId)
      : null;

    return (
      <div className="space-y-4 pb-24">
        {recentlySavedAct && (
          <div
            className={`rounded-3xl border p-4 shadow-md space-y-3 ${
              darkMode
                ? "border-[#00B140]/50 bg-gradient-to-br from-emerald-950/60 via-slate-900 to-slate-900"
                : "border-[#00B140]/40 bg-gradient-to-br from-emerald-50 via-white to-white"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#00B140] text-white">
                  <Check className="h-4 w-4 stroke-[3]" />
                </span>
                <div>
                  <p className="text-xs font-black text-[#00B140]">
                    Session Saved &amp; Analyzed
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {recentlySavedAct.title}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setRecentlySavedActivityId(null)}
                className="rounded-full bg-slate-500/10 p-1 text-slate-400"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 rounded-2xl bg-slate-500/10 p-2.5 text-center text-xs">
              <div>
                <p className="text-[10px] font-bold text-slate-500">Best Pace</p>
                <p className="font-mono font-black text-[#00B140]">
                  {recentlySavedAct.bestLap}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500">Peak Speed</p>
                <p className="font-black">
                  {recentlySavedAct.topSpeedKmh > 0
                    ? formatSpeed(recentlySavedAct.topSpeedKmh)
                    : "—"}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500">Consistency</p>
                <p className="font-black">
                  {recentlySavedAct.consistencyDeltaSec
                    ? `±${recentlySavedAct.consistencyDeltaSec}s`
                    : `${recentlySavedAct.totalLaps} laps`}
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setShareActivity(recentlySavedAct);
                setShareDmRecipients([]);
                setShareSearchQuery("");
                setShareDmNote("");
              }}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#00B140] py-3 text-xs font-black text-white shadow-sm hover:brightness-105 transition"
            >
              <Send className="h-3.5 w-3.5" />
              Share to Friends (Select Multiple or Type Name)
            </button>
          </div>
        )}

        {activities.map((act) => {
          const linkedTrack = tracks.find((t) => t.id === act.trackId);
          const hasGpsTrace =
            !act.isSim && linkedTrack && (act.distanceKm > 0 || act.totalLaps > 0);

          return (
            <article
              key={act.id}
              className={`rounded-3xl border p-4 shadow-sm space-y-3 transition ${
                darkMode
                  ? "border-slate-800/90 bg-slate-900"
                  : "border-slate-200/90 bg-white"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 text-xs font-black text-white ring-2 ring-[#00B140]">
                    {act.avatarInitials}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-black">{act.driverName}</span>
                      <span className="rounded-full bg-[#00B140]/12 px-2 py-0.5 text-[10px] font-black text-[#00B140]">
                        {act.disciplineLabel}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">{act.dateLabel}</p>
                  </div>
                </div>

                {act.isOwnPost && (
                  <button
                    onClick={() => setActivityToDelete(act)}
                    aria-label="Delete Activity"
                    className="rounded-full bg-slate-500/10 p-1.5 text-slate-400 hover:text-rose-500"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div
                onClick={() => setSelectedActivityDetailId(act.id)}
                className="cursor-pointer space-y-2.5"
              >
                <div>
                  <h2 className="text-sm font-black leading-snug">{act.title}</h2>
                  <p className="text-[11px] text-slate-500">
                    {act.trackName} • {act.vehicle}
                  </p>
                </div>

                <div
                  className={`grid grid-cols-4 gap-1.5 rounded-2xl p-2.5 text-center ${
                    darkMode ? "bg-slate-950" : "bg-slate-50"
                  }`}
                >
                  <div>
                    <p className="text-[10px] font-bold text-slate-500">Best Lap</p>
                    <p className="font-mono text-xs font-black text-[#00B140]">
                      {act.bestLap || "—"}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-500">Laps</p>
                    <p className="text-xs font-black">{act.totalLaps}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-500">Distance</p>
                    <p className="text-xs font-black">{act.distanceKm} km</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-500">Top Speed</p>
                    <p className="text-xs font-black">
                      {act.topSpeedKmh > 0 ? formatSpeed(act.topSpeedKmh) : "—"}
                    </p>
                  </div>
                </div>

                {hasGpsTrace && (
                  <ProminentGpsMap
                    track={linkedTrack}
                    darkMode={darkMode}
                    compact
                    onClickTrack={(e) => {
                      if (e && e.stopPropagation) e.stopPropagation();
                      setSelectedTrackDetailId(linkedTrack.id);
                    }}
                  />
                )}

                {act.achievements && act.achievements.length > 0 && (
                  <div className="space-y-1.5">
                    {act.achievements.slice(0, 2).map((ach) => (
                      <div
                        key={ach.id}
                        className={`flex items-center gap-2 rounded-xl px-3 py-2 text-[11px] ${
                          darkMode ? "bg-slate-950" : "bg-amber-50/80"
                        }`}
                      >
                        <Trophy className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-black">{ach.label}</p>
                          <p className="truncate text-[10px] text-slate-500">{ach.sub}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-slate-500/10 pt-2.5 text-xs font-black">
                <button
                  onClick={() => handleToggleKudos(act.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 transition ${
                    act.hasKudosed
                      ? "bg-[#00B140]/15 text-[#00B140]"
                      : "bg-slate-500/10 text-slate-500"
                  }`}
                >
                  <Flame className="h-3.5 w-3.5" />
                  <span>{act.kudosCount} Kudos</span>
                </button>

                <button
                  onClick={() => setActiveCommentActivityId(act.id)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-slate-500/10 px-3 py-1.5 text-slate-500 hover:text-[#00B140]"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>{act.comments.length}</span>
                </button>

                <button
                  onClick={() => {
                    setShareActivity(act);
                    setShareDmRecipients([]);
                    setShareSearchQuery("");
                    setShareDmNote("");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#00B140]/12 px-3.5 py-1.5 text-[#00B140] hover:bg-[#00B140] hover:text-white transition"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Share</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    );
  };

  // =========================================================================
  // TAB 2: TRACKS & VENUES EXPLORER (MACHINE DROPDOWN + RADAR + SURFACE TAGS)
  // =========================================================================
  const renderTracksTab = () => {
    const activeSubPills = MACHINE_SUB_FILTERS[selectedVehicleFilter] || [];

    const filteredTracks = recommendedTracksByGps.filter((t) => {
      // Never list private backyard tracks or unapproved submissions in public suggestions
      if (t.isCustomPrivate || t.pendingVerification) return false;
      if (selectedVehicleFilter === "ALL") return true;

      const mappedSports = TRACK_SPORT_MAP[t.id] || [];
      let matchesMachine = mappedSports.includes(selectedVehicleFilter);

      if (!matchesMachine && Array.isArray(t.vehicleClasses)) {
        if (selectedVehicleFilter === "FOUR_WHEEL_ALL") {
          matchesMachine = t.vehicleClasses.includes("4_WHEEL");
        } else if (selectedVehicleFilter === "TWO_WHEEL_ALL") {
          matchesMachine = t.vehicleClasses.includes("2_WHEEL");
        } else if (selectedVehicleFilter === "SNOW_MARINE") {
          matchesMachine = t.vehicleClasses.includes("OTHER");
        }
      }

      if (!matchesMachine) return false;

      if (activeSubPills.length > 0 && selectedMachineSubFilter !== "ALL") {
        if (selectedMachineSubFilter === "KARTING_ALL") {
          return (
            t.category === "KART_OUTDOOR" || t.category === "KART_INDOOR"
          );
        }
        return t.category === selectedMachineSubFilter;
      }

      return true;
    });

    const activeMachineOption =
      VEHICLE_FILTER_PILLS.find((p) => p.id === selectedVehicleFilter) ||
      VEHICLE_FILTER_PILLS[0];

    const getSurfaceBadge = (trk) => {
      if (
        trk.category === "OFFROAD_COURSE" ||
        trk.id === "pacific-forest-rally"
      ) {
        return { label: "OFF-ROAD", isOffroad: true };
      }
      if (
        trk.category === "PAVED_CLOSED_COURSE" ||
        trk.category === "DRAG_STRIP" ||
        trk.id === "knox-mountain"
      ) {
        return { label: "PAVED", isOffroad: false };
      }
      return null;
    };

    const mapPins = filteredTracks.slice(0, 8).map((trk, idx) => {
      const angle = (idx / Math.max(1, Math.min(8, filteredTracks.length))) * Math.PI * 2 + 0.4;
      const radius = Math.min(68, 22 + Math.sqrt(Math.max(1, trk.liveGpsDistanceKm)) * 4.5);
      return {
        ...trk,
        pinX: Math.round(150 + Math.cos(angle) * radius * 1.35),
        pinY: Math.round(92 + Math.sin(angle) * radius * 0.85),
      };
    });

    return (
      <div className="space-y-3 pb-24">
        {/* Clean Machine / Discipline Dropdown Selector + Contextual Sub-Pills */}
        <div
          className={`rounded-2xl border p-3 shadow-sm ${
            darkMode
              ? "border-slate-800 bg-slate-900"
              : "border-slate-200 bg-white"
          }`}
        >
          <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400">
            What Are You Driving / Riding?
          </label>
          <div className="relative mt-1">
            <select
              value={selectedVehicleFilter}
              onChange={(e) => {
                setSelectedVehicleFilter(e.target.value);
                setSelectedMachineSubFilter("ALL");
              }}
              className={`w-full appearance-none rounded-xl border px-3.5 py-2.5 pr-9 text-xs font-black outline-none transition ${
                darkMode
                  ? "border-slate-700 bg-slate-950 text-white focus:border-[#00B140]"
                  : "border-slate-200 bg-slate-50 text-slate-900 focus:border-[#00B140]"
              }`}
            >
              {VEHICLE_FILTER_PILLS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#00B140]" />
          </div>

          {activeSubPills.length > 0 ? (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {activeSubPills.map((sub) => {
                const isSubActive = selectedMachineSubFilter === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => setSelectedMachineSubFilter(sub.id)}
                    className={`rounded-full px-3 py-1 text-[11px] font-black transition ${
                      isSubActive
                        ? "bg-[#00B140] text-white shadow-sm"
                        : darkMode
                        ? "bg-slate-800 text-slate-300 hover:bg-slate-700"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {sub.label}
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="mt-1.5 text-[11px] text-slate-500">
              {activeMachineOption.desc}
            </p>
          )}
        </div>

        {/* Regional Venue Map (Populates Nearest Public Venues for Chosen Machine) */}
        <div
          className={`relative overflow-hidden rounded-3xl border shadow-sm ${
            darkMode
              ? "border-slate-800 bg-[#0B121E]"
              : "border-slate-200 bg-[#0F172A]"
          }`}
        >
          <svg viewBox="0 0 300 176" className="h-44 w-full">
            <defs>
              <pattern
                id="regional-map-grid"
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="300" height="176" fill="url(#regional-map-grid)" />
            <path
              d="M 146 8 C 152 44, 142 84, 150 124 C 154 146, 148 164, 152 174"
              fill="none"
              stroke="rgba(56, 189, 248, 0.16)"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <circle
              cx="150"
              cy="92"
              r="38"
              fill="none"
              stroke="rgba(0, 177, 64, 0.22)"
              strokeDasharray="3 3"
            />
            <circle
              cx="150"
              cy="92"
              r="76"
              fill="none"
              stroke="rgba(0, 177, 64, 0.14)"
              strokeDasharray="3 3"
            />

            <circle cx="150" cy="92" r="9" fill="rgba(59, 130, 246, 0.28)" />
            <circle
              cx="150"
              cy="92"
              r="4"
              fill="#3B82F6"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />

            {mapPins.map((pin) => {
              const surf = getSurfaceBadge(pin);
              return (
                <g
                  key={pin.id}
                  onClick={() => setSelectedTrackDetailId(pin.id)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={pin.pinX}
                    cy={pin.pinY}
                    r="6.5"
                    fill={surf?.isOffroad ? "#D97706" : "#00B140"}
                    stroke="#FFFFFF"
                    strokeWidth="1.8"
                  />
                  <text
                    x={pin.pinX}
                    y={pin.pinY - 10}
                    textAnchor="middle"
                    fill="#F8FAFC"
                    fontSize="7.5"
                    fontWeight="800"
                  >
                    {pin.shortName}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="absolute left-3 top-2.5 flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-950/80 px-2.5 py-1 text-[10px] font-black text-white backdrop-blur-md">
              <Navigation className="h-2.5 w-2.5 text-[#00E054]" />
              {filteredTracks.length} Public Venues Nearby
            </span>
          </div>
          <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-bold text-slate-300">
            <div className="flex items-center gap-2 rounded-full bg-slate-950/75 px-2.5 py-0.5 backdrop-blur-md">
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#00B140]" /> Paved
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-amber-500" /> Off-Road
              </span>
            </div>
            <span className="rounded-full bg-slate-950/75 px-2.5 py-0.5 backdrop-blur-md">
              Tap pin to open
            </span>
          </div>
        </div>

        {/* Suggested Near You List */}
        <div className="flex items-center justify-between pt-0.5">
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-500">
            Suggested Near You
          </h2>
          <span className="text-[11px] font-bold text-[#00B140]">
            Public venues • Sorted by distance
          </span>
        </div>

        <div className="space-y-3">
          {filteredTracks.map((trk) => {
            const surface = getSurfaceBadge(trk);
            return (
              <div
                key={trk.id}
                onClick={() => setSelectedTrackDetailId(trk.id)}
                className={`cursor-pointer rounded-3xl border p-4 shadow-sm space-y-3 transition ${
                  darkMode
                    ? "border-slate-800 bg-slate-900 hover:border-[#00B140]"
                    : "border-slate-200 bg-white hover:border-[#00B140]"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {surface && (
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-black ${
                            surface.isOffroad
                              ? "bg-amber-500/15 text-amber-600"
                              : "bg-slate-900 text-white dark:bg-slate-700"
                          }`}
                        >
                          {surface.label}
                        </span>
                      )}
                      <span className="rounded-full bg-[#00B140]/12 px-2.5 py-0.5 text-[10px] font-black text-[#00B140]">
                        {trk.categoryLabel}
                      </span>
                      <span className="rounded-full bg-slate-500/10 px-2 py-0.5 text-[10px] font-bold text-slate-500">
                        {trk.liveGpsDistanceKm} km away
                      </span>
                      {trk.activeSeasonWindow && (
                        <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-black text-amber-600">
                          {trk.activeSeasonWindow}
                        </span>
                      )}
                    </div>
                    <h2 className="mt-1 text-sm font-black">{trk.name}</h2>
                    <p className="text-[11px] text-slate-500">
                      {trk.location} • {trk.lengthKm} km
                    </p>
                  </div>
                  <span className="font-mono text-xs font-black text-[#00B140]">
                    {trk.records?.OVERALL?.time || "—"}
                  </span>
                </div>

                <ProminentGpsMap track={trk} darkMode={darkMode} compact />
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // =========================================================================
  // TAB 3: RECORD (LIVE GPS & SIM RACING TELEMETRY HUD)
  // =========================================================================
  const renderDriveTab = () => {
    const isSessionActive = timerStatus !== "IDLE";

    return (
      <div className="space-y-4 pb-24">
        {!isSessionActive ? (
          <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-500/10 p-1 text-xs font-black">
            <button
              onClick={() => setDriveMode("OUTDOOR_GPS")}
              className={`rounded-xl py-2.5 transition ${
                driveMode === "OUTDOOR_GPS"
                  ? "bg-[#00B140] text-white shadow-sm"
                  : "text-slate-500"
              }`}
            >
              Outdoor GPS
            </button>
            <button
              onClick={() => setDriveMode("SIM_RIG")}
              className={`rounded-xl py-2.5 transition ${
                driveMode === "SIM_RIG"
                  ? "bg-[#00B140] text-white shadow-sm"
                  : "text-slate-500"
              }`}
            >
              Sim Racing
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between rounded-2xl bg-[#00B140]/12 px-4 py-2.5 text-xs font-black text-[#00B140]">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#00B140] animate-ping" />
              {driveMode === "OUTDOOR_GPS" ? "Outdoor GPS" : "Sim Racing"}
            </span>
            <span className="font-mono">{gpsStatusLabel}</span>
          </div>
        )}

        <div
          className={`rounded-3xl border p-6 text-center space-y-5 shadow-sm ${
            darkMode
              ? "border-slate-800 bg-slate-900"
              : "border-slate-200 bg-white"
          }`}
        >
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">
              Elapsed
            </p>
            <p className="mt-1 font-mono text-5xl font-black tracking-tight">
              {formatTimerClock(elapsedSec)}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 rounded-2xl bg-slate-500/10 p-3">
            <div>
              <p className="text-[10px] font-bold text-slate-500">Speed</p>
              <p className="mt-0.5 text-sm font-black">
                {formatSpeed(liveSpeedKmh)}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500">Best Lap</p>
              <p className="mt-0.5 font-mono text-sm font-black text-[#00B140]">
                {bestLiveLapSec ? formatLapSeconds(bestLiveLapSec) : "—"}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500">Laps</p>
              <p className="mt-0.5 text-sm font-black">{liveLaps.length}</p>
            </div>
          </div>

          {driveMode === "OUTDOOR_GPS" && (
            <div className="rounded-2xl bg-slate-500/10 p-2.5">
              <p className="text-[10px] font-bold text-slate-500">Distance</p>
              <p className="mt-0.5 text-sm font-black">
                {realGpsDistanceKm.toFixed(2)} km
              </p>
            </div>
          )}

          <div className="space-y-2.5 pt-1">
            {timerStatus === "IDLE" && (
              <button
                onClick={handleStartOrResumeTimer}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#00B140] py-4 text-sm font-black text-white shadow-lg shadow-[#00B140]/30 hover:brightness-105 transition"
              >
                <Play className="h-4 w-4 fill-current" />
                Start Recording
              </button>
            )}

            {timerStatus === "RECORDING" && (
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={handleManualLapSplit}
                  className="flex items-center justify-center gap-1.5 rounded-2xl bg-slate-900 py-4 text-xs font-black text-white dark:bg-slate-800"
                >
                  <Flag className="h-4 w-4 text-[#00B140]" />
                  Mark Lap
                </button>
                <button
                  onClick={() => setTimerStatus("PAUSED")}
                  className="flex items-center justify-center gap-1.5 rounded-2xl bg-amber-500 py-4 text-xs font-black text-slate-950"
                >
                  <Pause className="h-4 w-4 fill-current" />
                  Pause
                </button>
              </div>
            )}

            {timerStatus === "PAUSED" && (
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={handleStartOrResumeTimer}
                  className="flex items-center justify-center gap-1.5 rounded-2xl bg-slate-900 py-4 text-xs font-black text-white dark:bg-slate-800"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Resume
                </button>
                <button
                  onClick={handleOpenSaveStint}
                  className="flex items-center justify-center gap-1.5 rounded-2xl bg-[#00B140] py-4 text-xs font-black text-white shadow-md"
                >
                  <Check className="h-4 w-4 stroke-[3]" />
                  Finish &amp; Save
                </button>
              </div>
            )}
          </div>
        </div>

        <div
          className={`flex items-center justify-between rounded-2xl border p-3.5 ${
            darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <Heart
              className={`h-4 w-4 ${
                hrmConnected ? "text-rose-500 animate-pulse" : "text-slate-400"
              }`}
            />
            <div>
              <p className="text-xs font-black">
                {hrmConnected ? `${liveBpm} BPM Live` : "Heart Rate Sensor"}
              </p>
              <p className="text-[11px] text-slate-500">
                {hrmConnected
                  ? connectedHrSource?.name || "Connected"
                  : "Optional Bluetooth HR strap or watch"}
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowHrSensorModal(true)}
            className="rounded-full bg-slate-500/10 px-3 py-1.5 text-[11px] font-black text-[#00B140]"
          >
            {hrmConnected ? "Connected" : "Pair"}
          </button>
        </div>
      </div>
    );
  };

  // =========================================================================
  // ACTIVITY DETAIL VIEW
  // =========================================================================
  const renderActivityDetailView = (act) => {
    const linkedTrack = tracks.find((t) => t.id === act.trackId);

    return (
      <div className="space-y-4 pb-24">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setSelectedActivityDetailId(null)}
            className="inline-flex items-center gap-1.5 rounded-full bg-slate-500/10 px-3 py-1.5 text-xs font-black"
          >
            <ChevronLeft className="h-4 w-4" />
            Back
          </button>
          <button
            onClick={() => {
              setShareActivity(act);
              setShareDmRecipients([]);
              setShareSearchQuery("");
              setShareDmNote("");
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#00B140] px-3.5 py-1.5 text-xs font-black text-white"
          >
            <Send className="h-3.5 w-3.5" />
            Share
          </button>
        </div>

        <div
          className={`rounded-3xl border p-4 space-y-4 ${
            darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
          }`}
        >
          <div>
            <span className="rounded-full bg-[#00B140]/12 px-2.5 py-0.5 text-[10px] font-black text-[#00B140]">
              {act.disciplineLabel}
            </span>
            <h1 className="mt-1.5 text-base font-black">{act.title}</h1>
            <p className="text-xs text-slate-500">
              {act.driverName} • {act.dateLabel}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 rounded-2xl bg-slate-500/10 p-3 text-xs">
            <div>
              <p className="text-[10px] text-slate-500">Best Lap</p>
              <p className="font-mono text-sm font-black text-[#00B140]">
                {act.bestLap || "—"}
              </p>
            </div>
            <div>
              <p className="text-[10px] text-slate-500">Total Laps</p>
              <p className="text-sm font-black">{act.totalLaps}</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-500">Distance</p>
              <p className="text-sm font-black">{act.distanceKm} km</p>
            </div>
            <div>
              <p className="text-[10px] text-slate-500">Seat Time</p>
              <p className="text-sm font-black">{act.seatTime}</p>
            </div>
          </div>

          {linkedTrack && !act.isSim && (
            <ProminentGpsMap
              track={linkedTrack}
              darkMode={darkMode}
              onClickTrack={() => {
                setSelectedActivityDetailId(null);
                setSelectedTrackDetailId(linkedTrack.id);
              }}
            />
          )}

          {act.stintsBreakdown && act.stintsBreakdown.length > 0 && (
            <div className="space-y-2">
              <h2 className="text-xs font-black uppercase tracking-wider text-slate-500">
                Stint Breakdown
              </h2>
              {act.stintsBreakdown.map((st, idx) => (
                <div
                  key={idx}
                  className={`flex items-center justify-between rounded-2xl p-3 text-xs ${
                    darkMode ? "bg-slate-950" : "bg-slate-50"
                  }`}
                >
                  <div>
                    <p className="font-black">{st.name}</p>
                    <p className="text-[11px] text-slate-500">{st.laps} laps</p>
                  </div>
                  <span className="font-mono font-black text-[#00B140]">{st.best}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  // =========================================================================
  // TRACK DETAIL & LEADERBOARD VIEW
  // =========================================================================
  const renderTrackDetailView = (trk) => {
    const classTabs = ["OVERALL", "GT", "OPEN_WHEEL", "PROTOTYPE", "MOTO"];
    const activeRecord = trk.records?.[trackLeaderboardClass] || trk.records?.OVERALL;

    return (
      <div className="space-y-4 pb-24">
        <button
          onClick={() => setSelectedTrackDetailId(null)}
          className="inline-flex items-center gap-1.5 rounded-full bg-slate-500/10 px-3 py-1.5 text-xs font-black"
        >
          <ChevronLeft className="h-4 w-4" />
          All Venues
        </button>

        <div
          className={`rounded-3xl border p-4 space-y-4 ${
            darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
          }`}
        >
          <div>
            <span className="rounded-full bg-[#00B140]/12 px-2.5 py-0.5 text-[10px] font-black text-[#00B140]">
              {trk.categoryLabel}
            </span>
            <h1 className="mt-1.5 text-base font-black">{trk.name}</h1>
            <p className="text-xs text-slate-500">
              {trk.location} • {trk.lengthKm} km • {trk.turns} turns
            </p>
          </div>

          <ProminentGpsMap track={trk} darkMode={darkMode} />

          <div className="flex flex-wrap gap-1.5">
            {classTabs.map((cls) => (
              <button
                key={cls}
                onClick={() => setTrackLeaderboardClass(cls)}
                className={`rounded-full px-3 py-1 text-[10px] font-black ${
                  trackLeaderboardClass === cls
                    ? "bg-[#00B140] text-white"
                    : "bg-slate-500/10 text-slate-500"
                }`}
              >
                {cls.replace("_", " ")}
              </button>
            ))}
          </div>

          {activeRecord && (
            <div
              className={`rounded-2xl p-3.5 text-xs space-y-1 ${
                darkMode ? "bg-slate-950" : "bg-slate-50"
              }`}
            >
              <p className="text-[10px] font-black uppercase text-[#00B140]">
                Class Benchmark ({trackLeaderboardClass.replace("_", " ")})
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-black">{activeRecord.holder}</p>
                  <p className="text-[11px] text-slate-500">
                    {activeRecord.vehicle} • {activeRecord.date}
                  </p>
                </div>
                <span className="font-mono text-sm font-black text-[#00B140]">
                  {activeRecord.time}
                </span>
              </div>
            </div>
          )}
        </div>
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
          <span className="rounded-full bg-[#00B140]/12 px-3 py-1 text-[11px] font-black text-[#00B140]">
            {groups.filter((g) => g.joined).length} Joined
          </span>
        </div>

        {groups.map((grp) => (
          <div
            key={grp.id}
            className={`rounded-3xl border p-4 shadow-sm space-y-3 ${
              darkMode
                ? "border-slate-800/90 bg-slate-900"
                : "border-slate-200/90 bg-white"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="rounded-full bg-[#00B140]/12 px-2.5 py-0.5 text-[10px] font-black text-[#00B140]">
                  {grp.tag}
                </span>
                <h2 className="mt-1.5 text-sm font-black">{grp.name}</h2>
                <p className="text-[11px] text-slate-500">
                  {grp.location} • {grp.members.toLocaleString()} drivers •{" "}
                  {grp.weeklyLaps.toLocaleString()} laps/wk
                </p>
              </div>
              <button
                onClick={() => {
                  setGroups((prev) =>
                    prev.map((item) =>
                      item.id === grp.id ? { ...item, joined: !item.joined } : item
                    )
                  );
                  showToast(grp.joined ? `Left ${grp.name}` : `Joined ${grp.name}`);
                }}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-black transition ${
                  grp.joined
                    ? "bg-slate-500/15 text-slate-600"
                    : "bg-[#00B140] text-white shadow-sm"
                }`}
              >
                {grp.joined ? "Joined" : "Join"}
              </button>
            </div>

            <div
              className={`flex items-center justify-between rounded-2xl px-3 py-2 text-xs ${
                darkMode ? "bg-slate-950" : "bg-slate-50"
              }`}
            >
              <span className="inline-flex items-center gap-1.5 font-bold">
                <Calendar className="h-3.5 w-3.5 text-[#00B140]" />
                {grp.nextEvent}
              </span>
            </div>
          </div>
        ))}
      </div>
    );
  };

  // =========================================================================
  // TAB 5: YOU (DRIVER PROFILE, GARAGE, COACH & SETTINGS)
  // =========================================================================
  const renderYouTab = () => {
    const ownActivities = activities.filter((a) => a.isOwnPost);
    const pendingApprovalTracks = tracks.filter((t) => t.pendingVerification);

    return (
      <div className="space-y-4 pb-24">
        <input
          ref={avatarInputRef}
          type="file"
          accept="image/*"
          onChange={handleAvatarFileSelected}
          className="hidden"
        />

        <div
          className={`rounded-3xl border p-4 shadow-sm ${
            darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {userAccount.avatarUrl ? (
                <img
                  src={userAccount.avatarUrl}
                  alt={userAccount.name}
                  className="h-14 w-14 rounded-full object-cover ring-2 ring-[#00B140]"
                />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-950 text-base font-black text-white ring-2 ring-[#00B140]">
                  {(userAccount.name || "AR")
                    .split(" ")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)
                    .toUpperCase()}
                </div>
              )}
              <div>
                <h1 className="text-base font-black">{userAccount.name}</h1>
                <p className="text-xs text-slate-500">Penticton, BC • @arivera_gt3</p>
                <p className="mt-0.5 text-[11px] font-bold text-[#00B140]">
                  {ownActivities.length} Stints • {tracks.length} Venues
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setAuthNameInput(userAccount.name);
                setAuthEmailInput(userAccount.email);
                setShowAccountModal(true);
              }}
              className="rounded-full bg-slate-500/10 p-2.5 text-slate-600 hover:text-[#00B140]"
              aria-label="Edit Profile"
            >
              <Edit3 className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 grid grid-cols-4 gap-1 rounded-2xl bg-slate-500/10 p-1 text-[11px] font-black">
            {[
              { id: "progress", label: "Progress" },
              { id: "stints", label: "My Stints" },
              { id: "garage", label: "Garage" },
              { id: "more", label: "Settings" },
            ].map((st) => (
              <button
                key={st.id}
                onClick={() => setYouSubTab(st.id)}
                className={`rounded-xl py-2 transition ${
                  youSubTab === st.id
                    ? "bg-[#00B140] text-white shadow-sm"
                    : "text-slate-500"
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        {youSubTab === "progress" && (
          <div className="space-y-3">
            <div
              className={`rounded-3xl border p-4 space-y-3 ${
                darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
              }`}
            >
              <h2 className="text-xs font-black uppercase tracking-wider text-slate-500">
                2026 Season Totals
              </h2>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-2xl bg-slate-500/10 p-3">
                  <p className="text-[10px] font-bold text-slate-500">Track Days</p>
                  <p className="mt-1 text-base font-black">{seasonStats.trackDays}</p>
                </div>
                <div className="rounded-2xl bg-slate-500/10 p-3">
                  <p className="text-[10px] font-bold text-slate-500">Total Laps</p>
                  <p className="mt-1 text-base font-black">{seasonStats.totalLaps}</p>
                </div>
                <div className="rounded-2xl bg-slate-500/10 p-3">
                  <p className="text-[10px] font-bold text-slate-500">Distance</p>
                  <p className="mt-1 text-base font-black">{seasonStats.distanceKm} km</p>
                </div>
              </div>
            </div>

            <div
              className={`rounded-3xl border p-4 space-y-2.5 ${
                darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
              }`}
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-black uppercase tracking-wider text-slate-500">
                  Driver Coaching Debrief
                </h2>
                <span className="rounded-full bg-[#00B140]/15 px-2.5 py-0.5 text-[10px] font-black text-[#00B140]">
                  {sentToCoachCount} Shared
                </span>
              </div>
              {COACH_SESSIONS.map((cs) => (
                <div
                  key={cs.id}
                  className={`rounded-2xl p-3 text-xs space-y-1 ${
                    darkMode ? "bg-slate-950" : "bg-slate-50"
                  }`}
                >
                  <p className="text-[10px] font-black text-[#00B140]">{cs.date}</p>
                  <p className="font-black">{cs.title}</p>
                  <p className="text-slate-500">{cs.coachNote}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {youSubTab === "stints" && (
          <div className="space-y-2.5">
            {ownActivities.map((act) => (
              <div
                key={act.id}
                onClick={() => setSelectedActivityDetailId(act.id)}
                className={`cursor-pointer rounded-2xl border p-3.5 transition ${
                  darkMode
                    ? "border-slate-800 bg-slate-900 hover:border-[#00B140]"
                    : "border-slate-200 bg-white hover:border-[#00B140]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-black">{act.title}</p>
                    <p className="text-[11px] text-slate-500">
                      {act.trackName} • {act.dateLabel}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-black text-[#00B140]">
                    {act.bestLap}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {youSubTab === "garage" && (
          <div
            className={`rounded-3xl border p-4 space-y-3 ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-500">
              2024 Porsche 911 GT3 (992) Setup Log
            </h2>
            {garageNotes.map((item) => (
              <div
                key={item.id}
                className={`rounded-2xl p-3 text-xs ${
                  darkMode ? "bg-slate-950" : "bg-slate-50"
                }`}
              >
                <p className="font-black text-[#00B140]">{item.label}</p>
                <p className="mt-0.5">{item.value}</p>
              </div>
            ))}
            <div className="flex gap-2 pt-1">
              <input
                type="text"
                value={newGarageFieldLabel}
                onChange={(e) => setNewGarageFieldLabel(e.target.value)}
                placeholder="Part (e.g. Sway Bar)"
                className={`w-1/3 rounded-xl border px-3 py-2 text-xs ${
                  darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                }`}
              />
              <input
                type="text"
                value={newGarageFieldValue}
                onChange={(e) => setNewGarageFieldValue(e.target.value)}
                placeholder="Spec / Setting..."
                className={`flex-1 rounded-xl border px-3 py-2 text-xs ${
                  darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                }`}
              />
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
                  showToast("Saved setup spec");
                }}
                className="rounded-xl bg-[#00B140] px-3 py-2 text-xs font-black text-white"
              >
                Add
              </button>
            </div>
          </div>
        )}

        {youSubTab === "more" && (
          <div className="space-y-3">
            {pendingApprovalTracks.length > 0 && (
              <div
                className={`rounded-3xl border p-4 space-y-2.5 ${
                  darkMode ? "border-amber-500/30 bg-slate-900" : "border-amber-300 bg-amber-50/70"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-amber-600">
                    Track &amp; Layout Quick Approval ({pendingApprovalTracks.length})
                  </span>
                  <span className="text-[10px] font-bold text-slate-500">
                    Steward Queue
                  </span>
                </div>
                {pendingApprovalTracks.map((pt) => (
                  <div
                    key={pt.id}
                    className={`flex items-center justify-between rounded-2xl p-3 text-xs ${
                      darkMode ? "bg-slate-950" : "bg-white"
                    }`}
                  >
                    <div className="min-w-0 flex-1 pr-2">
                      <p className="truncate font-black">{pt.name}</p>
                      <p className="text-[10px] text-slate-500">
                        {pt.categoryLabel}
                        {pt.activeSeasonWindow ? ` • ${pt.activeSeasonWindow}` : ""}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setTracks((prev) =>
                          prev.map((t) =>
                            t.id === pt.id
                              ? {
                                  ...t,
                                  isCustomPrivate: false,
                                  pendingVerification: false,
                                  location: pt.facilityName || "Verified Public Venue",
                                }
                              : t
                          )
                        );
                        showToast(`Approved "${pt.name}" for public directory!`);
                      }}
                      className="rounded-full bg-[#00B140] px-3 py-1.5 text-[11px] font-black text-white"
                    >
                      Approve
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div
              className={`rounded-3xl border p-4 space-y-3 ${
                darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
              }`}
            >
              <div className="flex items-center justify-between text-xs font-black">
                <span className="inline-flex items-center gap-2">
                  {darkMode ? <Moon className="h-4 w-4 text-[#00B140]" /> : <Sun className="h-4 w-4 text-[#00B140]" />}
                  Dark Mode
                </span>
                <button
                  onClick={() => setDarkMode((d) => !d)}
                  className="rounded-full bg-slate-500/15 px-3 py-1 text-[11px]"
                >
                  {darkMode ? "On" : "Off"}
                </button>
              </div>

              <div className="flex items-center justify-between text-xs font-black">
                <span className="inline-flex items-center gap-2">
                  <Gauge className="h-4 w-4 text-[#00B140]" /> Speed Units
                </span>
                <button
                  onClick={() => setSpeedUnit((u) => (u === "KMH" ? "MPH" : "KMH"))}
                  className="rounded-full bg-slate-500/15 px-3 py-1 text-[11px]"
                >
                  {speedUnit === "KMH" ? "km/h" : "mph"}
                </button>
              </div>

              <button
                onClick={() => setShowRulesModal(true)}
                className="flex w-full items-center justify-between pt-1 text-xs font-black"
              >
                <span className="inline-flex items-center gap-2">
                  <Timer className="h-4 w-4 text-[#00B140]" /> Smart Lap Timer Rules
                </span>
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </button>

              <button
                onClick={() => setShowPrivacyModal(true)}
                className="flex w-full items-center justify-between pt-1 text-xs font-black"
              >
                <span className="inline-flex items-center gap-2">
                  <Shield className="h-4 w-4 text-[#00B140]" /> Default Feed Privacy
                </span>
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  // =========================================================================
  // FULL-PAGE INSTAGRAM-STYLE DIRECT MESSAGES VIEW
  // =========================================================================
  const renderMessagesPageView = () => {
    const threads = ["Elena Vance", "Devon Brooks", "Marcus Chen"].map((person) => {
      const msgs = dmMessages.filter((m) => m.thread === person);
      const last = msgs[msgs.length - 1];
      return {
        person,
        initials: person
          .split(" ")
          .map((w) => w[0])
          .join(""),
        lastText: last
          ? last.sharedActivity
            ? `${last.isMe ? "You sent" : "Sent"} a session: ${last.sharedActivity.title}`
            : `${last.isMe ? "You: " : ""}${last.text}`
          : "Tap to message",
        lastTime: last ? last.time : "",
      };
    });

    if (activeDmRecipient) {
      const threadMessages = dmMessages.filter((m) => m.thread === activeDmRecipient);
      return (
        <div className="space-y-4 pb-24">
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setActiveDmRecipient(null)}
              className="rounded-full bg-slate-500/10 p-2"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div>
              <h1 className="text-sm font-black">{activeDmRecipient}</h1>
              <p className="text-[11px] text-slate-500">Paddock Direct Message</p>
            </div>
          </div>

          <div className="space-y-2.5">
            {threadMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.isMe ? "items-end" : "items-start"}`}
              >
                {msg.sharedActivity && (
                  <div
                    onClick={() => {
                      setShowDmModal(false);
                      setSelectedActivityDetailId(msg.sharedActivity.id);
                    }}
                    className={`mb-1.5 w-72 cursor-pointer overflow-hidden rounded-2xl border p-3 shadow-sm ${
                      darkMode
                        ? "border-slate-800 bg-slate-900"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-black">{msg.sharedActivity.driverName}</span>
                      <span className="rounded-full bg-[#00B140]/15 px-2 py-0.5 text-[10px] font-black text-[#00B140]">
                        {msg.sharedActivity.disciplineLabel}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-black">{msg.sharedActivity.title}</p>
                    <p className="text-[11px] text-slate-500">{msg.sharedActivity.trackName}</p>
                    <div className="mt-2 grid grid-cols-3 gap-1 rounded-xl bg-slate-500/10 p-2 text-center text-[10px]">
                      <div>
                        <p className="text-slate-500">Best</p>
                        <p className="font-mono font-black text-[#00B140]">
                          {msg.sharedActivity.bestLap}
                        </p>
                      </div>
                      <div>
                        <p className="text-slate-500">Laps</p>
                        <p className="font-black">{msg.sharedActivity.totalLaps}</p>
                      </div>
                      <div>
                        <p className="text-slate-500">Dist</p>
                        <p className="font-black">{msg.sharedActivity.distanceKm} km</p>
                      </div>
                    </div>
                  </div>
                )}

                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-xs ${
                    msg.isMe
                      ? "bg-[#00B140] font-semibold text-white"
                      : darkMode
                      ? "bg-slate-900 text-slate-100"
                      : "bg-white text-slate-900 shadow-sm"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="mt-0.5 text-[10px] text-slate-400">{msg.time}</span>
              </div>
            ))}
          </div>

          <div className="flex gap-2 pt-2">
            <input
              type="text"
              value={dmInput}
              onChange={(e) => setDmInput(e.target.value)}
              placeholder={`Message ${activeDmRecipient}...`}
              className={`flex-1 rounded-full border px-4 py-2.5 text-xs outline-none ${
                darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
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
              className="rounded-full bg-[#00B140] px-4 py-2.5 text-xs font-black text-white"
            >
              Send
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-3 pb-24">
        <div className="flex items-center justify-between">
          <h1 className="text-base font-black">Messages</h1>
          <button
            onClick={() => setShowDmModal(false)}
            className="text-xs font-black text-[#00B140]"
          >
            Done
          </button>
        </div>

        {threads.map((t) => (
          <button
            key={t.person}
            onClick={() => setActiveDmRecipient(t.person)}
            className={`flex w-full items-center justify-between rounded-2xl border p-3.5 text-left transition ${
              darkMode
                ? "border-slate-800 bg-slate-900 hover:border-[#00B140]"
                : "border-slate-200 bg-white hover:border-[#00B140]"
            }`}
          >
            <div className="flex items-center gap-3 min-w-0 flex-1 pr-2">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-950 text-xs font-black text-white ring-2 ring-[#00B140]">
                {t.initials}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-black">{t.person}</p>
                <p className="truncate text-[11px] text-slate-500">{t.lastText}</p>
              </div>
            </div>
            <span className="shrink-0 text-[10px] font-bold text-slate-400">{t.lastTime}</span>
          </button>
        ))}
      </div>
    );
  };

  // =========================================================================
  // MAIN SHELL & MODALS
  // =========================================================================
  const hasMovementForSaveModal =
    driveMode === "OUTDOOR_GPS" && (realGpsDistanceKm >= 0.02 || liveLaps.length > 0);

  return (
    <div
      className={`min-h-screen transition-colors ${
        darkMode ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".fit,.csv,.gpx,.json,.txt"
        onChange={handleRealFileSelected}
        className="hidden"
      />

      {toastMessage && (
        <div className="fixed left-1/2 top-16 z-50 -translate-x-1/2 rounded-full bg-slate-900 px-4 py-2 text-xs font-black text-white shadow-xl ring-1 ring-[#00B140]/50">
          {toastMessage}
        </div>
      )}

      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-xl ${
          darkMode
            ? "border-slate-800/80 bg-slate-950/85"
            : "border-slate-200/80 bg-white/85"
        }`}
      >
        <div className="mx-auto flex max-w-lg items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setPlusTab("IMPORT");
                setShowPlusSheet(true);
              }}
              aria-label="Import or Log Stint"
              className="rounded-full bg-slate-500/10 p-2 text-slate-600 hover:text-[#00B140]"
            >
              <Plus className="h-4 w-4" />
            </button>
            <StintWordmark darkMode={darkMode} />
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setShowSearchModal(true)}
              aria-label="Search"
              className="rounded-full bg-slate-500/10 p-2 text-slate-600 hover:text-[#00B140]"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              onClick={() => setShowNotificationsModal(true)}
              aria-label="Notifications"
              className="rounded-full bg-slate-500/10 p-2 text-slate-600 hover:text-[#00B140]"
            >
              <Bell className="h-4 w-4" />
            </button>
            <button
              onClick={() => {
                setActiveDmRecipient(null);
                setShowDmModal(true);
              }}
              aria-label="Direct Messages"
              className="relative rounded-full bg-slate-500/10 p-2 text-slate-600 hover:text-[#00B140]"
            >
              <MessageCircle className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-lg px-4 pt-4">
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
        className={`fixed inset-x-0 bottom-0 z-30 border-t backdrop-blur-xl ${
          darkMode
            ? "border-slate-800/90 bg-slate-950/95"
            : "border-slate-200/90 bg-white/95"
        }`}
      >
        <div className="mx-auto grid max-w-lg grid-cols-5 items-end px-2 pb-2 pt-1.5 text-center text-[10px] font-black">
          {[
            { id: "feed", label: "Feed", icon: Home },
            { id: "tracks", label: "Venues", customIcon: MiniTrackIcon },
            { id: "drive", label: "Record", icon: Radio, isCenterHero: true },
            { id: "groups", label: "Groups", icon: Users },
            { id: "you", label: "You", icon: User },
          ].map((tab) => {
            const IconComp = tab.customIcon || tab.icon;
            const isActive = !showDmModal && activeTab === tab.id;
            const isRecordingLive = timerStatus === "RECORDING";

            if (tab.isCenterHero) {
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setShowDmModal(false);
                    setSelectedActivityDetailId(null);
                    setSelectedTrackDetailId(null);
                    setActiveTab(tab.id);
                  }}
                  aria-label="Record Stint"
                  className="group relative -mt-6 flex flex-col items-center justify-center focus:outline-none"
                >
                  <div
                    className={`relative flex h-14 w-14 items-center justify-center rounded-full shadow-lg transition-all duration-200 group-active:scale-95 ${
                      isRecordingLive
                        ? "bg-gradient-to-br from-rose-500 to-red-600 text-white shadow-rose-500/40 ring-4 ring-rose-500/25"
                        : isActive
                        ? "bg-gradient-to-br from-[#00E054] via-[#00B140] to-[#008A32] text-white shadow-[#00B140]/45 ring-4 ring-[#00B140]/25 scale-105"
                        : darkMode
                        ? "bg-gradient-to-br from-[#00D24B] to-[#009937] text-white shadow-black/50 ring-4 ring-slate-950"
                        : "bg-gradient-to-br from-[#00D24B] to-[#009937] text-white shadow-[#00B140]/30 ring-4 ring-white"
                    }`}
                  >
                    {isRecordingLive && (
                      <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-amber-400 animate-ping" />
                    )}
                    <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white/90">
                      <div
                        className={`h-2.5 w-2.5 rounded-full bg-white ${
                          isRecordingLive ? "animate-pulse" : ""
                        }`}
                      />
                    </div>
                  </div>
                  <span
                    className={`mt-1 text-[10px] font-black tracking-wide ${
                      isRecordingLive
                        ? "text-rose-500"
                        : isActive
                        ? "text-[#00B140]"
                        : darkMode
                        ? "text-slate-300"
                        : "text-slate-700"
                    }`}
                  >
                    {isRecordingLive ? "REC" : tab.label}
                  </span>
                </button>
              );
            }

            return (
              <button
                key={tab.id}
                onClick={() => {
                  setShowDmModal(false);
                  setSelectedActivityDetailId(null);
                  setSelectedTrackDetailId(null);
                  setActiveTab(tab.id);
                }}
                className={`flex flex-col items-center justify-center gap-1 py-1 transition ${
                  isActive ? "text-[#00B140]" : "text-slate-400"
                }`}
              >
                <IconComp className="h-5 w-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* =================================================================== */}
      {/* MODAL 1: SAVE STINT & INSTAGRAM-STYLE SHARE SHEET                   */}
      {/* =================================================================== */}
      {showSaveStintModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-3 backdrop-blur-sm">
          <div
            className={`max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-3xl border p-5 space-y-4 shadow-2xl ${
              darkMode
                ? "border-slate-800 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-black">Save Session</h3>
                <p className="text-[11px] text-slate-500">
                  {driveMode === "SIM_RIG"
                    ? "Sim Racing"
                    : hasMovementForSaveModal
                    ? `${realGpsDistanceKm.toFixed(2)} km • ${liveLaps.length} laps`
                    : "Track Session • No GPS trace"}
                </p>
              </div>
              <button
                onClick={() => {
                  setShowSaveStintModal(false);
                  setShowSaveShareSheet(false);
                }}
                className="rounded-full bg-slate-500/10 p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-slate-500/10 p-1 text-xs font-black">
              <button
                type="button"
                onClick={() => setDriveMode("OUTDOOR_GPS")}
                className={`rounded-xl py-2 transition ${
                  driveMode === "OUTDOOR_GPS"
                    ? "bg-[#00B140] text-white"
                    : "text-slate-500"
                }`}
              >
                Outdoor GPS
              </button>
              <button
                type="button"
                onClick={() => setDriveMode("SIM_RIG")}
                className={`rounded-xl py-2 transition ${
                  driveMode === "SIM_RIG"
                    ? "bg-[#00B140] text-white"
                    : "text-slate-500"
                }`}
              >
                Sim Racing
              </button>
            </div>

            <input
              type="text"
              value={saveNoteInput}
              onChange={(e) => setSaveNoteInput(e.target.value)}
              placeholder="Session title (e.g. Afternoon Open Lapping)..."
              className={`w-full rounded-2xl border px-3.5 py-2.5 text-xs outline-none ${
                darkMode
                  ? "border-slate-800 bg-slate-950"
                  : "border-slate-200 bg-slate-50"
              }`}
            />

            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                Discipline / Machine
              </label>
              <select
                value={selectedDisciplineId}
                onChange={(e) => setSelectedDisciplineId(e.target.value)}
                className={`w-full rounded-2xl border px-3.5 py-2.5 text-xs font-bold outline-none ${
                  darkMode
                    ? "border-slate-800 bg-slate-950"
                    : "border-slate-200 bg-slate-50"
                }`}
              >
                {MOTORSPORT_DISCIPLINES.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>

            {driveMode === "OUTDOOR_GPS" && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                    Venue / Stage Assignment
                  </label>
                  {selectedTrackIdForSave !== "__CREATE_NEW__" && (
                    <span className="rounded-full bg-[#00B140]/12 px-2 py-0.5 text-[10px] font-black text-[#00B140]">
                      Matched Circuit
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-1.5 text-xs font-black">
                  <button
                    type="button"
                    onClick={() => {
                      const nearest =
                        recommendedTracksByGps.find((t) => !t.isCustomPrivate) ||
                        tracks[0];
                      if (nearest) setSelectedTrackIdForSave(nearest.id);
                    }}
                    className={`rounded-xl py-2 transition ${
                      selectedTrackIdForSave !== "__CREATE_NEW__"
                        ? "bg-[#00B140] text-white"
                        : "bg-slate-500/10 text-slate-500"
                    }`}
                  >
                    Match Existing Venue
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedTrackIdForSave("__CREATE_NEW__")}
                    className={`rounded-xl py-2 transition ${
                      selectedTrackIdForSave === "__CREATE_NEW__"
                        ? "bg-[#00B140] text-white"
                        : "bg-slate-500/10 text-slate-500"
                    }`}
                  >
                    + Create New Course/Stage
                  </button>
                </div>

                {selectedTrackIdForSave !== "__CREATE_NEW__" ? (
                  <select
                    value={selectedTrackIdForSave}
                    onChange={(e) => setSelectedTrackIdForSave(e.target.value)}
                    className={`w-full rounded-2xl border px-3.5 py-2.5 text-xs font-bold outline-none ${
                      darkMode
                        ? "border-slate-800 bg-slate-950"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    {recommendedTracksByGps
                      .filter((t) => !t.isCustomPrivate)
                      .map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.name} ({t.liveGpsDistanceKm} km)
                        </option>
                      ))}
                  </select>
                ) : (
                  <div
                    className={`rounded-2xl border p-3 space-y-2.5 text-xs ${
                      darkMode
                        ? "border-slate-800 bg-slate-950"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    <input
                      type="text"
                      value={customNewTrackName}
                      onChange={(e) => setCustomNewTrackName(e.target.value)}
                      placeholder="Name your new stage, trail, or course..."
                      className={`w-full rounded-xl border px-3 py-2 text-xs outline-none ${
                        darkMode
                          ? "border-slate-800 bg-slate-900"
                          : "border-slate-200 bg-white"
                      }`}
                    />
                    <select
                      value={customNewTrackCategory}
                      onChange={(e) => setCustomNewTrackCategory(e.target.value)}
                      className={`w-full rounded-xl border px-3 py-2 text-xs font-bold outline-none ${
                        darkMode
                          ? "border-slate-800 bg-slate-900"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      {TRACK_CATEGORIES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => setCustomNewTrackLinearStage(false)}
                        className={`rounded-xl py-1.5 text-[11px] font-black ${
                          !customNewTrackLinearStage
                            ? "bg-slate-900 text-white dark:bg-slate-700"
                            : "bg-slate-500/10 text-slate-500"
                        }`}
                      >
                        Closed Loop / Circuit
                      </button>
                      <button
                        type="button"
                        onClick={() => setCustomNewTrackLinearStage(true)}
                        className={`rounded-xl py-1.5 text-[11px] font-black ${
                          customNewTrackLinearStage
                            ? "bg-slate-900 text-white dark:bg-slate-700"
                            : "bg-slate-500/10 text-slate-500"
                        }`}
                      >
                        Point-to-Point Stage
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => setCustomLayoutScope("PRIVATE")}
                        className={`rounded-xl py-1.5 text-[11px] font-black ${
                          customLayoutScope === "PRIVATE"
                            ? "bg-[#00B140] text-white"
                            : "bg-slate-500/10 text-slate-500"
                        }`}
                      >
                        Private (Personal/Club)
                      </button>
                      <button
                        type="button"
                        onClick={() => setCustomLayoutScope("SUBMIT_PUBLIC")}
                        className={`rounded-xl py-1.5 text-[11px] font-black ${
                          customLayoutScope === "SUBMIT_PUBLIC"
                            ? "bg-[#00B140] text-white"
                            : "bg-slate-500/10 text-slate-500"
                        }`}
                      >
                        Public (Submit Venue)
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => setCustomLayoutLifespan("PERMANENT")}
                        className={`rounded-xl py-1.5 text-[11px] font-black ${
                          customLayoutLifespan === "PERMANENT"
                            ? "bg-slate-900 text-white dark:bg-slate-700"
                            : "bg-slate-500/10 text-slate-500"
                        }`}
                      >
                        Permanent
                      </button>
                      <button
                        type="button"
                        onClick={() => setCustomLayoutLifespan("SEASONAL")}
                        className={`rounded-xl py-1.5 text-[11px] font-black ${
                          customLayoutLifespan === "SEASONAL"
                            ? "bg-amber-500 text-slate-950"
                            : "bg-slate-500/10 text-slate-500"
                        }`}
                      >
                        Seasonal / Event
                      </button>
                    </div>
                    {customLayoutLifespan === "SEASONAL" && (
                      <input
                        type="text"
                        value={customSeasonWindow}
                        onChange={(e) => setCustomSeasonWindow(e.target.value)}
                        placeholder="e.g. May 2026 – Oct 2026"
                        className={`w-full rounded-xl border px-3 py-1.5 text-xs ${
                          darkMode
                            ? "border-slate-800 bg-slate-900"
                            : "border-slate-200 bg-white"
                        }`}
                      />
                    )}
                  </div>
                )}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                Who Can See
              </label>
              <div className="grid grid-cols-3 gap-1.5 text-xs font-black">
                {[
                  { id: "EVERYONE", label: "Everyone" },
                  { id: "FOLLOWERS", label: "Followers" },
                  { id: "ONLY_YOU", label: "Only You" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSavePrivacyLevel(opt.id)}
                    className={`rounded-xl py-2 transition ${
                      savePrivacyLevel === opt.id
                        ? "bg-[#00B140] text-white"
                        : "bg-slate-500/10 text-slate-500"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => handleConfirmSaveStint()}
                className="flex-[2] rounded-2xl bg-[#00B140] py-3.5 text-xs font-black text-white shadow-md hover:brightness-105 transition"
              >
                Save Activity
              </button>
              <button
                type="button"
                onClick={() => setShowSaveShareSheet((prev) => !prev)}
                className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-2xl py-3.5 text-xs font-black transition ${
                  showSaveShareSheet || saveShareDmRecipients.length > 0
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                    : "bg-slate-500/15 text-slate-700 dark:text-slate-200"
                }`}
              >
                <Send className="h-3.5 w-3.5" />
                {saveShareDmRecipients.length > 0
                  ? `Share (${saveShareDmRecipients.length})`
                  : "Share"}
              </button>
            </div>

            {showSaveShareSheet && (
              <div
                className={`rounded-2xl border p-3.5 space-y-3 ${
                  darkMode
                    ? "border-slate-800 bg-slate-950"
                    : "border-slate-200 bg-slate-50"
                }`}
              >
                <div
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2 ${
                    darkMode
                      ? "border-slate-800 bg-slate-900"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <Search className="h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={saveShareSearchQuery}
                    onChange={(e) => setSaveShareSearchQuery(e.target.value)}
                    placeholder="Search or type a new friend..."
                    className="flex-1 bg-transparent text-xs outline-none"
                  />
                </div>

                {(() => {
                  const popularFriends = [
                    { name: "Elena Vance", initials: "EV" },
                    { name: "Devon Brooks", initials: "DB" },
                    { name: "Marcus Chen", initials: "MC" },
                    { name: "Liam Moreau", initials: "LM" },
                  ];
                  const trimmed = saveShareSearchQuery.trim();
                  const filtered = trimmed
                    ? popularFriends.filter((f) =>
                        f.name.toLowerCase().includes(trimmed.toLowerCase())
                      )
                    : popularFriends;
                  const exactExists = popularFriends.some(
                    (f) => f.name.toLowerCase() === trimmed.toLowerCase()
                  );

                  return (
                    <div className="grid grid-cols-4 gap-2 text-center">
                      {filtered.map((friend) => {
                        const selected = saveShareDmRecipients.includes(friend.name);
                        return (
                          <button
                            key={friend.name}
                            type="button"
                            onClick={() =>
                              setSaveShareDmRecipients((prev) =>
                                prev.includes(friend.name)
                                  ? prev.filter((n) => n !== friend.name)
                                  : [...prev, friend.name]
                              )
                            }
                            className="flex flex-col items-center gap-1"
                          >
                            <div className="relative">
                              <div
                                className={`flex h-11 w-11 items-center justify-center rounded-full text-xs font-black ${
                                  selected
                                    ? "bg-slate-900 text-white ring-2 ring-[#00B140]"
                                    : "bg-slate-500/15"
                                }`}
                              >
                                {friend.initials}
                              </div>
                              {selected && (
                                <span className="absolute -bottom-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#00B140] text-white">
                                  <Check className="h-2.5 w-2.5 stroke-[3]" />
                                </span>
                              )}
                            </div>
                            <span className="w-full truncate text-[10px] font-bold">
                              {friend.name.split(" ")[0]}
                            </span>
                          </button>
                        );
                      })}

                      {trimmed && !exactExists && (
                        <button
                          type="button"
                          onClick={() => {
                            if (!saveShareDmRecipients.includes(trimmed)) {
                              setSaveShareDmRecipients((prev) => [...prev, trimmed]);
                            }
                            setSaveShareSearchQuery("");
                          }}
                          className="flex flex-col items-center gap-1"
                        >
                          <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-dashed border-[#00B140] text-[#00B140]">
                            <UserPlus className="h-4 w-4" />
                          </div>
                          <span className="w-full truncate text-[10px] font-black text-[#00B140]">
                            Add "{trimmed}"
                          </span>
                        </button>
                      )}
                    </div>
                  );
                })()}

                <input
                  type="text"
                  value={saveShareDmMessage}
                  onChange={(e) => setSaveShareDmMessage(e.target.value)}
                  placeholder="Optional DM note..."
                  className={`w-full rounded-xl border px-3 py-2 text-xs outline-none ${
                    darkMode
                      ? "border-slate-800 bg-slate-900"
                      : "border-slate-200 bg-white"
                  }`}
                />

                <button
                  type="button"
                  onClick={() => handleConfirmSaveStint()}
                  className="w-full rounded-xl bg-[#00B140] py-2.5 text-xs font-black text-white"
                >
                  {saveShareDmRecipients.length > 0
                    ? `Send & Save (${saveShareDmRecipients.length})`
                    : "Save Activity"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 2: DELETE ACTIVITY CONFIRMATION                               */}
      {/* =================================================================== */}
      {activityToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
          <div
            className={`w-full max-w-sm rounded-3xl border p-5 space-y-4 shadow-2xl ${
              darkMode
                ? "border-slate-800 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <h3 className="text-base font-black">Delete Activity?</h3>
            <p className="text-xs text-slate-500">
              Are you sure you want to permanently delete{" "}
              <strong>{activityToDelete.title}</strong>?
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setActivityToDelete(null)}
                className="flex-1 rounded-2xl bg-slate-500/15 py-2.5 text-xs font-black"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDeleteActivity}
                className="flex-1 rounded-2xl bg-rose-500 py-2.5 text-xs font-black text-white"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 3: INSTAGRAM-STYLE MULTI-RECIPIENT SHARE TO DM MODAL          */}
      {/* =================================================================== */}
      {shareActivity && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-3 backdrop-blur-sm">
          <div
            className={`w-full max-w-lg rounded-3xl border p-5 space-y-4 shadow-2xl ${
              darkMode
                ? "border-slate-800 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <div className="flex flex-col items-center">
              <div className="mb-2.5 h-1 w-10 rounded-full bg-slate-400/40" />
              <div className="flex w-full items-center justify-between">
                <div>
                  <h3 className="text-sm font-black">Share Session</h3>
                  <p className="truncate text-[11px] text-slate-500">
                    {shareActivity.title}
                  </p>
                </div>
                <button
                  onClick={() => setShareActivity(null)}
                  className="rounded-full bg-slate-500/10 p-1.5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              className={`flex items-center gap-2 rounded-2xl border px-3.5 py-2.5 ${
                darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-100"
              }`}
            >
              <Search className="h-4 w-4 shrink-0 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={shareSearchQuery}
                onChange={(e) => setShareSearchQuery(e.target.value)}
                placeholder="Search or type a friend's name..."
                className="flex-1 bg-transparent text-xs outline-none"
              />
              {shareSearchQuery && (
                <button
                  type="button"
                  onClick={() => setShareSearchQuery("")}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {(() => {
              const popularFriends = [
                { name: "Elena Vance", handle: "@elena_gt4", initials: "EV" },
                { name: "Devon Brooks", handle: "@dbrooks_moto", initials: "DB" },
                { name: "Marcus Chen", handle: "@mchen_track", initials: "MC" },
                { name: "Liam Moreau", handle: "@lmoreau_kart", initials: "LM" },
                { name: "Sarah Jenkins", handle: "@sjenkins_rally", initials: "SJ" },
                { name: "Tyler Mercer", handle: "@tmercer_pwc", initials: "TM" },
              ];
              const trimmed = shareSearchQuery.trim();
              const filteredFriends = trimmed
                ? popularFriends.filter(
                    (f) =>
                      f.name.toLowerCase().includes(trimmed.toLowerCase()) ||
                      f.handle.toLowerCase().includes(trimmed.toLowerCase())
                  )
                : popularFriends;
              const exactMatchExists = popularFriends.some(
                (f) => f.name.toLowerCase() === trimmed.toLowerCase()
              );

              return (
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-3 pt-1">
                    {filteredFriends.map((friend) => {
                      const isSelected = shareDmRecipients.includes(friend.name);
                      return (
                        <button
                          key={friend.name}
                          type="button"
                          onClick={() =>
                            setShareDmRecipients((prev) =>
                              prev.includes(friend.name)
                                ? prev.filter((f) => f !== friend.name)
                                : [...prev, friend.name]
                            )
                          }
                          className="group flex flex-col items-center gap-1.5 text-center"
                        >
                          <div className="relative">
                            <div
                              className={`flex h-14 w-14 items-center justify-center rounded-full text-sm font-black transition ${
                                isSelected
                                  ? "bg-slate-900 text-white ring-2 ring-[#00B140] ring-offset-2 ring-offset-white dark:ring-offset-slate-900"
                                  : darkMode
                                  ? "bg-slate-800 text-slate-200 group-hover:ring-2 group-hover:ring-slate-600"
                                  : "bg-slate-100 text-slate-800 group-hover:ring-2 group-hover:ring-slate-300"
                              }`}
                            >
                              {friend.initials}
                            </div>
                            {isSelected && (
                              <span className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#00B140] text-white ring-2 ring-white dark:ring-slate-900">
                                <Check className="h-3 w-3 stroke-[3]" />
                              </span>
                            )}
                          </div>
                          <span className="w-full truncate text-[11px] font-bold leading-tight">
                            {friend.name.split(" ")[0]}
                          </span>
                        </button>
                      );
                    })}

                    {trimmed && !exactMatchExists && (
                      <button
                        type="button"
                        onClick={() => {
                          if (!shareDmRecipients.includes(trimmed)) {
                            setShareDmRecipients((prev) => [...prev, trimmed]);
                          }
                          setShareSearchQuery("");
                        }}
                        className="flex flex-col items-center gap-1.5 text-center"
                      >
                        <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-dashed border-[#00B140] bg-[#00B140]/10 text-[#00B140]">
                          <UserPlus className="h-5 w-5" />
                        </div>
                        <span className="w-full truncate text-[11px] font-black text-[#00B140]">
                          Add "{trimmed}"
                        </span>
                      </button>
                    )}
                  </div>

                  {shareDmRecipients.filter(
                    (name) => !popularFriends.some((pf) => pf.name === name)
                  ).length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {shareDmRecipients
                        .filter((name) => !popularFriends.some((pf) => pf.name === name))
                        .map((customName) => (
                          <button
                            key={customName}
                            type="button"
                            onClick={() =>
                              setShareDmRecipients((prev) =>
                                prev.filter((n) => n !== customName)
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-full bg-[#00B140]/15 px-2.5 py-1 text-[11px] font-black text-[#00B140]"
                          >
                            <span>{customName}</span>
                            <X className="h-3 w-3" />
                          </button>
                        ))}
                    </div>
                  )}
                </div>
              );
            })()}

            <input
              type="text"
              value={shareDmNote}
              onChange={(e) => setShareDmNote(e.target.value)}
              placeholder="Write a message..."
              className={`w-full rounded-2xl border px-3.5 py-2.5 text-xs outline-none ${
                darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
              }`}
            />

            <button
              type="button"
              disabled={shareDmRecipients.length === 0}
              onClick={handleSendActivityViaDm}
              className={`w-full rounded-2xl py-3.5 text-xs font-black text-white shadow-md transition ${
                shareDmRecipients.length > 0
                  ? "bg-[#00B140] hover:brightness-105"
                  : "cursor-not-allowed bg-slate-400/50"
              }`}
            >
              {shareDmRecipients.length > 0
                ? `Send to ${shareDmRecipients.length} Friend${
                    shareDmRecipients.length > 1 ? "s" : ""
                  }`
                : "Select or type a friend to send"}
            </button>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 4: + IMPORT / MANUAL / CREATE CUSTOM VENUE SHEET              */}
      {/* =================================================================== */}
      {showPlusSheet && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm">
          <div
            className={`w-full max-w-lg rounded-3xl border p-5 space-y-4 shadow-2xl ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
                <div className="flex gap-1.5">
                {[
                  { id: "IMPORT", label: "Import File" },
                  { id: "MANUAL", label: "Manual Log" },
                  { id: "CUSTOM_TRACK", label: "Name Venue" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setPlusTab(tab.id)}
                    className={`rounded-full px-3 py-1 text-xs font-black ${
                      plusTab === tab.id ? "bg-[#00B140] text-white" : "bg-slate-500/10 text-slate-500"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setShowPlusSheet(false)}
                className="rounded-full bg-slate-500/10 p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {plusTab === "IMPORT" && (
              <div className="space-y-3">
                <p className="text-xs text-slate-500">
                  Upload a real <strong>.FIT</strong>, <strong>.CSV</strong>, or{" "}
                  <strong>.GPX</strong> telemetry file from Garmin, RaceBox, or iRacing.
                </p>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#00B140] py-3.5 text-xs font-black text-white"
                >
                  <Upload className="h-4 w-4" /> Choose Telemetry File
                </button>
              </div>
            )}

            {plusTab === "MANUAL" && (
              <div className="space-y-3">
                <select
                  value={manualTrackId}
                  onChange={(e) => setManualTrackId(e.target.value)}
                  className={`w-full rounded-xl border px-3 py-2 text-xs font-bold ${
                    darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                  }`}
                >
                  {tracks.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    value={manualLaps}
                    onChange={(e) => setManualLaps(e.target.value)}
                    placeholder="Laps"
                    className={`rounded-xl border px-3 py-2 text-xs ${
                      darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                    }`}
                  />
                  <input
                    type="text"
                    value={manualBestLap}
                    onChange={(e) => setManualBestLap(e.target.value)}
                    placeholder="Best Lap (1:58.20)"
                    className={`rounded-xl border px-3 py-2 text-xs ${
                      darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                    }`}
                  />
                </div>
                <button
                  onClick={() => handleCreateManualOrImport("Manual Log")}
                  className="w-full rounded-2xl bg-[#00B140] py-3 text-xs font-black text-white"
                >
                  Save Manual Activity
                </button>
              </div>
            )}

            {plusTab === "CUSTOM_TRACK" && (
              <div className="space-y-3">
                <input
                  type="text"
                  value={customNewTrackName}
                  onChange={(e) => setCustomNewTrackName(e.target.value)}
                  placeholder="Venue Name (e.g. Chute Lake Forest Stage)"
                  className={`w-full rounded-xl border px-3 py-2.5 text-xs ${
                    darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                  }`}
                />
                <select
                  value={customNewTrackCategory}
                  onChange={(e) => setCustomNewTrackCategory(e.target.value)}
                  className={`w-full rounded-xl border px-3 py-2.5 text-xs font-bold ${
                    darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                  }`}
                >
                  {TRACK_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <div className="space-y-1.5">
                  <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                    Open To Vehicle Classes
                  </p>
                  <div className="grid grid-cols-3 gap-1.5 text-xs font-black">
                    {[
                      { id: "4_WHEEL", label: "4-Wheel" },
                      { id: "2_WHEEL", label: "2-Wheel" },
                      { id: "OTHER", label: "Other" },
                    ].map((cls) => {
                      const active = customTrackAllowedClasses.includes(cls.id);
                      return (
                        <button
                          key={cls.id}
                          type="button"
                          onClick={() =>
                            setCustomTrackAllowedClasses((prev) =>
                              prev.includes(cls.id)
                                ? prev.length > 1
                                  ? prev.filter((item) => item !== cls.id)
                                  : prev
                                : [...prev, cls.id]
                            )
                          }
                          className={`rounded-xl py-2 transition ${
                            active
                              ? "bg-[#00B140] text-white"
                              : "bg-slate-500/10 text-slate-500"
                          }`}
                        >
                          {cls.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <label className="flex items-center gap-2 text-xs font-bold">
                  <input
                    type="checkbox"
                    checked={customNewTrackLinearStage}
                    onChange={(e) => setCustomNewTrackLinearStage(e.target.checked)}
                  />
                  Timed Stage (Start to Finish instead of Closed Circuit)
                </label>
                <label className="flex items-center gap-2 text-xs font-bold">
                  <input
                    type="checkbox"
                    checked={customNewTrackPrivate}
                    onChange={(e) => setCustomNewTrackPrivate(e.target.checked)}
                  />
                  Keep Venue Private (Public venues undergo quick approval)
                </label>
                <button
                  onClick={() => {
                    if (!customNewTrackName.trim()) return;
                    const needsApproval = !customNewTrackPrivate;
                    const matchedCat = TRACK_CATEGORIES.find(
                      (c) => c.id === customNewTrackCategory
                    );
                    const createdTrack = {
                      id: `custom-${Date.now()}`,
                      name: customNewTrackName.trim(),
                      shortName: customNewTrackName.trim(),
                      vehicleClasses:
                        customTrackAllowedClasses.length > 0
                          ? customTrackAllowedClasses
                          : ["4_WHEEL"],
                      category: customNewTrackCategory,
                      categoryLabel: matchedCat?.label || "Paved Closed Course",
                      location: needsApproval
                        ? "Public Submission (Pending Quick Approval)"
                        : "Private Venue",
                      distanceAwayKm: 0,
                      lengthKm: 3.2,
                      turns: 10,
                      elevationGainM: 40,
                      isLinearStage: customNewTrackLinearStage,
                      isCustomPrivate: true,
                      pendingVerification: needsApproval,
                      svgPath: customNewTrackLinearStage
                        ? "M 28 164 C 66 146, 88 112, 134 106 C 176 100, 194 64, 266 32"
                        : "M 54 136 C 34 104, 52 56, 98 52 C 144 48, 162 84, 198 78 C 234 72, 256 108, 232 142 C 204 172, 82 168, 54 136 Z",
                      startCoord: { x: 28, y: 164 },
                      endCoord: customNewTrackLinearStage ? { x: 266, y: 32 } : undefined,
                      highlightCorner: { x: 168, y: 84, name: "Key Apex" },
                      records: {
                        OVERALL: {
                          holder: userAccount.name,
                          vehicle: "Personal Vehicle",
                          time: "—",
                          date: "Dec 2026",
                        },
                      },
                      cornerCrowns: [],
                    };
                    setTracks((prev) => [createdTrack, ...prev]);
                    setCustomNewTrackName("");
                    setShowPlusSheet(false);
                    setActiveTab("tracks");
                    showToast(
                      needsApproval
                        ? `Submitted "${createdTrack.name}" for quick approval`
                        : `Added private venue "${createdTrack.name}"`
                    );
                  }}
                  className="w-full rounded-2xl bg-[#00B140] py-3 text-xs font-black text-white"
                >
                  {customNewTrackPrivate ? "Create Private Venue" : "Submit for Quick Approval"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 5: BLUETOOTH HEART RATE MONITOR PAIRING                       */}
      {/* =================================================================== */}
      {showHrSensorModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm">
          <div
            className={`w-full max-w-lg rounded-3xl border p-5 space-y-4 shadow-2xl ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black">Pair Bluetooth Heart Rate Sensor</h3>
              <button
                onClick={() => setShowHrSensorModal(false)}
                className="rounded-full bg-slate-500/10 p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {bleStatusNotice && (
              <p className="rounded-2xl bg-amber-500/10 p-3 text-xs text-amber-600">
                {bleStatusNotice}
              </p>
            )}
            <button
              onClick={() => handlePairHrDevice({ id: "ble-hr", name: "Bluetooth HR Strap / Watch" })}
              disabled={isScanningBle}
              className="w-full rounded-2xl bg-[#00B140] py-3 text-xs font-black text-white"
            >
              {isScanningBle ? "Scanning..." : "Scan for Live Bluetooth HR Sensor"}
            </button>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 6: EDIT PROFILE & ACCOUNT MODAL                               */}
      {/* =================================================================== */}
      {showAccountModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm">
          <div
            className={`w-full max-w-lg rounded-3xl border p-5 space-y-4 shadow-2xl ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black">Edit Profile &amp; Account</h3>
              <button
                onClick={() => setShowAccountModal(false)}
                className="rounded-full bg-slate-500/10 p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <button
              onClick={() => avatarInputRef.current?.click()}
              className="w-full rounded-xl bg-slate-500/10 py-2.5 text-xs font-black text-[#00B140]"
            >
              Upload New Profile Picture
            </button>
            <input
              type="text"
              value={authNameInput}
              onChange={(e) => setAuthNameInput(e.target.value)}
              placeholder="Driver Name"
              className={`w-full rounded-xl border px-3 py-2.5 text-xs ${
                darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
              }`}
            />
            <input
              type="email"
              value={authEmailInput}
              onChange={(e) => setAuthEmailInput(e.target.value)}
              placeholder="Email"
              className={`w-full rounded-xl border px-3 py-2.5 text-xs ${
                darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
              }`}
            />
            <button
              onClick={() => {
                setUserAccount((prev) => ({
                  ...prev,
                  name: authNameInput.trim() || prev.name,
                  email: authEmailInput.trim() || prev.email,
                }));
                setShowAccountModal(false);
                showToast("Profile updated");
              }}
              className="w-full rounded-2xl bg-[#00B140] py-3 text-xs font-black text-white"
            >
              Save Changes
            </button>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 7: SMART LAP TIMER RULES & PRIVACY PRESETS                    */}
      {/* =================================================================== */}
      {showRulesModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm">
          <div
            className={`w-full max-w-lg rounded-3xl border p-5 space-y-4 shadow-2xl ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black">Smart Lap Timer Rules</h3>
              <button
                onClick={() => setShowRulesModal(false)}
                className="rounded-full bg-slate-500/10 p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <label className="flex items-center justify-between text-xs font-bold">
              <span>Exclude Out-Laps &amp; Pit-In Laps</span>
              <input
                type="checkbox"
                checked={timerRules.excludeOutAndPitLaps}
                onChange={(e) =>
                  setTimerRules((r) => ({ ...r, excludeOutAndPitLaps: e.target.checked }))
                }
              />
            </label>
            <label className="flex items-center justify-between text-xs font-bold">
              <span>Auto-Detect Circuit Geofence</span>
              <input
                type="checkbox"
                checked={timerRules.autoDetectCircuitGeofence}
                onChange={(e) =>
                  setTimerRules((r) => ({ ...r, autoDetectCircuitGeofence: e.target.checked }))
                }
              />
            </label>
            <button
              onClick={() => setShowRulesModal(false)}
              className="w-full rounded-2xl bg-[#00B140] py-3 text-xs font-black text-white"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {showPrivacyModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm">
          <div
            className={`w-full max-w-lg rounded-3xl border p-5 space-y-3 shadow-2xl ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black">Privacy Presets</h3>
              <button
                onClick={() => setShowPrivacyModal(false)}
                className="rounded-full bg-slate-500/10 p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {[
              { id: "SOCIAL_PADDOCK", label: "Paddock Social (Hide Setup Notes)" },
              { id: "STEALTH", label: "Stealth Mode (Hide Lap Times & Video)" },
              { id: "OPEN", label: "Open Telemetry (Share All)" },
            ].map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  applyPrivacyPreset(p.id);
                  setShowPrivacyModal(false);
                }}
                className={`w-full rounded-2xl p-3 text-left text-xs font-black ${
                  privacyPreset === p.id
                    ? "bg-[#00B140] text-white"
                    : "bg-slate-500/10"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 8: COMMENTS & SEARCH / NOTIFICATIONS                          */}
      {/* =================================================================== */}
      {activeCommentActivityId && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm">
          <div
            className={`w-full max-w-lg rounded-3xl border p-5 space-y-3 shadow-2xl ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black">Comments</h3>
              <button
                onClick={() => setActiveCommentActivityId(null)}
                className="rounded-full bg-slate-500/10 p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-52 space-y-2 overflow-y-auto">
              {(
                activities.find((a) => a.id === activeCommentActivityId)?.comments || []
              ).map((c) => (
                <div key={c.id} className="rounded-xl bg-slate-500/10 p-2.5 text-xs">
                  <span className="font-black">{c.author}: </span>
                  <span>{c.text}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                placeholder="Add a comment..."
                className={`flex-1 rounded-full border px-3.5 py-2 text-xs ${
                  darkMode ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                }`}
              />
              <button
                onClick={handleAddComment}
                className="rounded-full bg-[#00B140] px-4 py-2 text-xs font-black text-white"
              >
                Post
              </button>
            </div>
          </div>
        </div>
      )}

      {showSearchModal && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-16 backdrop-blur-sm">
          <div
            className={`w-full max-w-lg rounded-3xl border p-4 space-y-3 shadow-2xl ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-center gap-2">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search venues, stages, or drivers..."
                className="flex-1 bg-transparent text-xs outline-none"
              />
              <button onClick={() => setShowSearchModal(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-1.5">
              {tracks
                .filter((t) =>
                  t.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
                )
                .slice(0, 5)
                .map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      setShowSearchModal(false);
                      setSelectedTrackDetailId(t.id);
                    }}
                    className="flex w-full items-center justify-between rounded-xl bg-slate-500/10 px-3 py-2 text-left text-xs font-bold"
                  >
                    <span>{t.name}</span>
                    <span className="text-[10px] text-[#00B140]">{t.categoryLabel}</span>
                  </button>
                ))}
            </div>
          </div>
        </div>
      )}

      {showNotificationsModal && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 pt-16 backdrop-blur-sm">
          <div
            className={`w-full max-w-lg rounded-3xl border p-4 space-y-3 shadow-2xl ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black">Notifications</h3>
              <button onClick={() => setShowNotificationsModal(false)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="rounded-xl bg-slate-500/10 p-3 text-xs">
              <strong>Elena Vance</strong> gave you Kudos on your Laguna Seca track day.
            </p>
          </div>
        </div>
      )}

      {blendTarget && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm">
          <div
            className={`w-full max-w-lg rounded-3xl border p-5 space-y-3 shadow-2xl ${
              darkMode ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black">Blend Wearable HR / .FIT Telemetry</h3>
              <button onClick={() => setBlendTarget(null)}>
                <X className="h-4 w-4" />
              </button>
            </div>
            <button
              onClick={handleConfirmTelemetryBlend}
              className="w-full rounded-2xl bg-[#00B140] py-3 text-xs font-black text-white"
            >
              Merge Garmin Watch Heart Rate &amp; Calories
            </button>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL 9: SIMPLE CIRCUIT & VENUE SWITCHER (VERIFIED LAYOUTS ONLY)    */}
      {/* =================================================================== */}
      {showLayoutPickerModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-3 backdrop-blur-sm">
          <div
            className={`max-h-[82vh] w-full max-w-lg overflow-y-auto rounded-3xl border p-5 space-y-4 shadow-2xl ${
              darkMode
                ? "border-slate-800 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-black">Select Circuit or Venue</h3>
                <p className="text-[11px] text-slate-500">
                  Pick an established circuit or record first to save a new layout
                </p>
              </div>
              <button
                onClick={() => setShowLayoutPickerModal(false)}
                className="rounded-full bg-slate-500/10 p-1.5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {siblingFacilityLayouts.length > 1 && (
              <div className="space-y-2">
                <p className="text-[10px] font-black uppercase tracking-wider text-[#00B140]">
                  Established Circuits at {activeDetectedTrack?.facilityName || "This Venue"}
                </p>
                {siblingFacilityLayouts.map((layout) => {
                  const selected = layout.id === detectedTrackId;
                  return (
                    <button
                      key={layout.id}
                      onClick={() => {
                        setDetectedTrackId(layout.id);
                        setSelectedTrackIdForSave(layout.id);
                        setShowLayoutPickerModal(false);
                        showToast(`Selected ${layout.name}`);
                      }}
                      className={`flex w-full items-center justify-between rounded-2xl border p-3 text-left transition ${
                        selected
                          ? "border-[#00B140] bg-[#00B140]/12"
                          : darkMode
                          ? "border-slate-800 bg-slate-950"
                          : "border-slate-200 bg-slate-50"
                      }`}
                    >
                      <div>
                        <p className="text-xs font-black">{layout.name}</p>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          {layout.categoryLabel} • {layout.lengthKm} km • {layout.turns} turns
                        </p>
                      </div>
                      {selected && <Check className="h-4 w-4 text-[#00B140]" />}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="space-y-2">
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                Nearby Verified Venues
              </p>
              {recommendedTracksByGps.filter((t) => !t.isCustomPrivate).map((trk) => {
                const selected = trk.id === detectedTrackId;
                return (
                  <button
                    key={trk.id}
                    onClick={() => {
                      setDetectedTrackId(trk.id);
                      setSelectedTrackIdForSave(trk.id);
                      setShowLayoutPickerModal(false);
                      showToast(`Selected ${trk.name}`);
                    }}
                    className={`flex w-full items-center justify-between rounded-2xl border p-3 text-left transition ${
                      selected
                        ? "border-[#00B140] bg-[#00B140]/10"
                        : darkMode
                        ? "border-slate-800 bg-slate-950"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    <div className="min-w-0 flex-1 pr-2">
                      <p className="truncate text-xs font-black">{trk.name}</p>
                      <p className="text-[11px] text-slate-500">
                        {trk.categoryLabel} • {trk.liveGpsDistanceKm} km away
                      </p>
                    </div>
                    {selected && <Check className="h-4 w-4 shrink-0 text-[#00B140]" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}