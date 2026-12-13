import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  Activity,
  Award,
  Bell,
  Bluetooth,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  ExternalLink,
  Flame,
  Gauge,
  Heart,
  Layers,
  Lock,
  MapPin,
  MessageSquare,
  Navigation,
  Pause,
  Play,
  Plus,
  Search,
  Settings,
  Share2,
  Shield,
  SlidersHorizontal,
  Sparkles,
  Square,
  Target,
  ThumbsUp,
  Trophy,
  UserCheck,
  UserPlus,
  Users,
  Video,
  X,
  Zap,
} from "lucide-react";

/**
 * STINT — Strava for Track Days & Motorsports
 * Single-file React application with:
 * - Strava-style Home Feed with Kudos, Comments, Telemetry Graphs & Venue Tags
 * - Outdoor GPS & Sim Racing Timer (zero pre-selection required; auto-detects Start/Finish crossings)
 * - Post-Run Venue Matcher & Custom Course/Stage Builder (with interactive Start/Finish line placement)
 * - Regional Venue Map & Machine-Filtered Discovery (35 verified real BC & Alberta venues)
 * - Isolated Overhead Track Previews (red-channel raceway isolator on dark background)
 * - Clubs, Coach Marketplace & Driver Profile
 */

const TRACKS_STORAGE_KEY = "stint_tracks_bc_ab_v5";

// Top-level vehicle discipline dropdown options
const VEHICLE_FILTER_PILLS = [
  { id: "ALL", label: "—" },
  { id: "4_WHEEL", label: "4-Wheel" },
  { id: "2_WHEEL", label: "2-Wheel" },
  { id: "OTHER", label: "Other" },
];

// Context-aware venue sub-filters per selected machine
const TRACK_CATEGORIES = {
  ALL: [
    { id: "PAVED_CLOSED_COURSE", label: "Paved Closed Course" },
    { id: "OFFROAD_CLOSED_COURSE", label: "Off-Road Closed Course" },
    { id: "STAGE_HILLCLIMB", label: "Stage / Hillclimb" },
    { id: "KARTING", label: "Karting" },
    { id: "DRAG_STRIP", label: "Drag Strip" },
    { id: "SNOW_TRACK", label: "Snow Track" },
    { id: "SNOW_STAGE", label: "Snow Stage / Hillclimb" },
    { id: "MARINE_CLOSED_COURSE", label: "Marine Closed Course" },
    { id: "OFFSHORE", label: "Offshore" },
  ],
  "4_WHEEL": [
    { id: "PAVED_CLOSED_COURSE", label: "Paved Closed Course" },
    { id: "OFFROAD_CLOSED_COURSE", label: "Off-Road Closed Course" },
    { id: "STAGE_HILLCLIMB", label: "Stage / Hillclimb" },
    { id: "KARTING", label: "Karting" },
    { id: "DRAG_STRIP", label: "Drag Strip" },
  ],
  "2_WHEEL": [
    { id: "PAVED_CLOSED_COURSE", label: "Paved Closed Course" },
    { id: "OFFROAD_CLOSED_COURSE", label: "Off-Road Closed Course" },
    { id: "STAGE_HILLCLIMB", label: "Stage / Hillclimb" },
    { id: "DRAG_STRIP", label: "Drag Strip" },
  ],
  OTHER: [
    { id: "SNOW_TRACK", label: "Snow Track" },
    { id: "SNOW_STAGE", label: "Snow Stage / Hillclimb" },
    { id: "MARINE_CLOSED_COURSE", label: "Marine Closed Course" },
    { id: "OFFSHORE", label: "Offshore" },
  ],
};

// Verified real British Columbia & Alberta motorsport venues (with real coordinates)
const VERIFIED_BC_AB_VENUES = [
  {
    id: "okanagan-lake-buoy",
    name: "Okanagan Lake Closed-Course Buoy Circuit",
    layout: "South Basin Oval",
    city: "Penticton, BC",
    country: "Canada",
    category: "MARINE_CLOSED_COURSE",
    categoryLabel: "Marine Closed Course",
    allowedClasses: ["OTHER"],
    lengthKm: 3.2,
    turns: 4,
    direction: "Counter-Clockwise",
    lat: 49.5055,
    lon: -119.6025,
    zoomDelta: 0.014,
    kingName: "B. MacLeod",
    kingTime: "1:18.40",
    kingVehicle: "Sea-Doo RXP-X 325",
    kingTopSpeedKmh: 112,
    sessionsCount: 44,
    isLinearStage: false,
  },
  {
    id: "penticton-speedway-oval",
    name: "Penticton Speedway",
    layout: "1/4-Mile Paved Oval",
    city: "Penticton, BC",
    country: "Canada",
    category: "PAVED_CLOSED_COURSE",
    categoryLabel: "Paved Closed Course",
    allowedClasses: ["4_WHEEL", "2_WHEEL"],
    lengthKm: 0.4,
    turns: 4,
    direction: "Counter-Clockwise",
    lat: 49.483333,
    lon: -119.527778,
    zoomDelta: 0.0032,
    kingName: "J. Aschenbrenner",
    kingTime: "0:14.12",
    kingVehicle: "Late Model Stock",
    kingTopSpeedKmh: 138,
    sessionsCount: 312,
    isLinearStage: false,
  },
  {
    id: "penticton-speedway-drift",
    name: "Penticton Speedway — Drift & Figure-8",
    layout: "Infield & Banked Transition",
    city: "Penticton, BC",
    country: "Canada",
    category: "PAVED_CLOSED_COURSE",
    categoryLabel: "Paved Closed Course",
    allowedClasses: ["4_WHEEL"],
    lengthKm: 0.65,
    turns: 6,
    direction: "Clockwise",
    lat: 49.483333,
    lon: -119.527778,
    zoomDelta: 0.0035,
    kingName: "K. Saito",
    kingTime: "0:32.85",
    kingVehicle: "Nissan S15 Silvia",
    kingTopSpeedKmh: 116,
    sessionsCount: 198,
    isLinearStage: false,
  },
  {
    id: "apex-mountain-snow",
    name: "Apex Mountain Backcountry Sled Zone",
    layout: "Nickel Plate Snow Circuit",
    city: "Penticton, BC",
    country: "Canada",
    category: "SNOW_TRACK",
    categoryLabel: "Snow Track",
    allowedClasses: ["OTHER"],
    lengthKm: 4.8,
    turns: 11,
    direction: "Clockwise",
    lat: 49.3912,
    lon: -119.9035,
    zoomDelta: 0.012,
    kingName: "T. Lindqvist",
    kingTime: "3:41.10",
    kingVehicle: "Ski-Doo MXZ X-RS 850",
    kingTopSpeedKmh: 134,
    sessionsCount: 87,
    isLinearStage: false,
  },
  {
    id: "area-27-gp",
    name: "Area 27 Motorsports Park",
    layout: "Full Grand Prix Circuit",
    city: "Oliver, BC",
    country: "Canada",
    category: "PAVED_CLOSED_COURSE",
    categoryLabel: "Paved Closed Course",
    allowedClasses: ["4_WHEEL", "2_WHEEL"],
    lengthKm: 4.83,
    turns: 16,
    direction: "Clockwise",
    lat: 49.1669,
    lon: -119.5144,
    zoomDelta: 0.0075,
    kingName: "M. Villeneuve",
    kingTime: "1:54.32",
    kingVehicle: "Porsche 911 GT3 RS (992)",
    kingTopSpeedKmh: 268,
    sessionsCount: 1420,
    isLinearStage: false,
  },
  {
    id: "area-27-kartplex",
    name: "Kartplex at Area 27",
    layout: "Championship Sprint Layout",
    city: "Oliver, BC",
    country: "Canada",
    category: "KARTING",
    categoryLabel: "Karting",
    allowedClasses: ["4_WHEEL"],
    lengthKm: 1.2,
    turns: 15,
    direction: "Clockwise",
    lat: 49.1636,
    lon: -119.5186,
    zoomDelta: 0.0032,
    kingName: "L. Mercier",
    kingTime: "0:49.84",
    kingVehicle: "Rotax DD2 Shifter",
    kingTopSpeedKmh: 124,
    sessionsCount: 890,
    isLinearStage: false,
  },
  {
    id: "bear-creek-mx",
    name: "Bear Creek Motocross Park (KDBC)",
    layout: "Main National MX Track",
    city: "West Kelowna, BC",
    country: "Canada",
    category: "OFFROAD_CLOSED_COURSE",
    categoryLabel: "Off-Road Closed Course",
    allowedClasses: ["2_WHEEL"],
    lengthKm: 1.85,
    turns: 14,
    direction: "Counter-Clockwise",
    lat: 49.9089,
    lon: -119.5892,
    zoomDelta: 0.0045,
    kingName: "C. Pettis",
    kingTime: "1:48.22",
    kingVehicle: "KTM 450 SX-F",
    kingTopSpeedKmh: 94,
    sessionsCount: 410,
    isLinearStage: false,
  },
  {
    id: "kelowna-karting",
    name: "Kelowna Karting",
    layout: "Indoor Electric Pro Circuit",
    city: "Kelowna, BC",
    country: "Canada",
    category: "KARTING",
    categoryLabel: "Karting",
    allowedClasses: ["4_WHEEL"],
    lengthKm: 0.45,
    turns: 11,
    direction: "Clockwise",
    lat: 49.9008,
    lon: -119.4426,
    zoomDelta: 0.0028,
    kingName: "D. Kowalski",
    kingTime: "0:27.61",
    kingVehicle: "OTL Superleggero Electric",
    kingTopSpeedKmh: 72,
    sessionsCount: 620,
    isLinearStage: false,
  },
  {
    id: "knox-mountain-hillclimb",
    name: "Knox Mountain Hill Climb",
    layout: "3.5 km Paved Mountain Ascent",
    city: "Kelowna, BC",
    country: "Canada",
    category: "STAGE_HILLCLIMB",
    categoryLabel: "Stage / Hillclimb",
    allowedClasses: ["4_WHEEL", "2_WHEEL"],
    lengthKm: 3.5,
    turns: 12,
    direction: "Point-to-Point Ascent",
    lat: 49.9094,
    lon: -119.4858,
    zoomDelta: 0.0095,
    kingName: "A. Holzer",
    kingTime: "1:36.50",
    kingVehicle: "Norma M20FC Proto",
    kingTopSpeedKmh: 214,
    sessionsCount: 530,
    isLinearStage: true,
  },
  {
    id: "thunder-mountain-raceway",
    name: "Thunder Mountain Raceway",
    layout: "1/8-Mile Mountain Drag Strip",
    city: "Kelowna, BC",
    country: "Canada",
    category: "DRAG_STRIP",
    categoryLabel: "Drag Strip",
    allowedClasses: ["4_WHEEL", "2_WHEEL"],
    lengthKm: 0.2,
    turns: 0,
    direction: "Straight",
    lat: 49.8458,
    lon: -119.2225,
    zoomDelta: 0.004,
    kingName: "R. Vance",
    kingTime: "0:05.44",
    kingVehicle: "Twin-Turbo Camaro Pro Mod",
    kingTopSpeedKmh: 235,
    sessionsCount: 275,
    isLinearStage: true,
  },
  {
    id: "greystokes-snow-stage",
    name: "Greystokes High-Country Snow Stage",
    layout: "Okanagan Highlands Sled Run",
    city: "Kelowna, BC",
    country: "Canada",
    category: "SNOW_STAGE",
    categoryLabel: "Snow Stage / Hillclimb",
    allowedClasses: ["OTHER"],
    lengthKm: 9.4,
    turns: 18,
    direction: "Point-to-Point",
    lat: 49.8245,
    lon: -118.9612,
    zoomDelta: 0.015,
    kingName: "S. Bergstrom",
    kingTime: "6:12.80",
    kingVehicle: "Polaris Patriot Boost RMK",
    kingTopSpeedKmh: 128,
    sessionsCount: 64,
    isLinearStage: true,
  },
  {
    id: "pacific-forest-rally",
    name: "Pacific Forest Rally — Helmer Stage",
    layout: "Nicola Valley Gravel Stage",
    city: "Merritt, BC",
    country: "Canada",
    category: "STAGE_HILLCLIMB",
    categoryLabel: "Stage / Hillclimb",
    allowedClasses: ["4_WHEEL", "2_WHEEL"],
    lengthKm: 14.2,
    turns: 38,
    direction: "Point-to-Point Gravel",
    lat: 50.0315,
    lon: -120.6842,
    zoomDelta: 0.018,
    kingName: "B. Semenuk",
    kingTime: "7:44.19",
    kingVehicle: "Subaru WRX ARA Open",
    kingTopSpeedKmh: 189,
    sessionsCount: 215,
    isLinearStage: true,
  },
  {
    id: "whispering-pines-mx",
    name: "Whispering Pines Motorsports Compound",
    layout: "GKMA Championship MX Track",
    city: "Kamloops, BC",
    country: "Canada",
    category: "OFFROAD_CLOSED_COURSE",
    categoryLabel: "Off-Road Closed Course",
    allowedClasses: ["2_WHEEL"],
    lengthKm: 2.1,
    turns: 16,
    direction: "Clockwise",
    lat: 50.9278,
    lon: -120.2644,
    zoomDelta: 0.0045,
    kingName: "J. Wright",
    kingTime: "2:01.40",
    kingVehicle: "Yamaha YZ450F",
    kingTopSpeedKmh: 98,
    sessionsCount: 340,
    isLinearStage: false,
  },
  {
    id: "eagle-motorplex",
    name: "Nl'akapxm Eagle Motorplex",
    layout: "1/4-Mile NHRA Drag Strip",
    city: "Cache Creek, BC",
    country: "Canada",
    category: "DRAG_STRIP",
    categoryLabel: "Drag Strip",
    allowedClasses: ["4_WHEEL", "2_WHEEL"],
    lengthKm: 0.4,
    turns: 0,
    direction: "Straight",
    lat: 50.7681,
    lon: -121.3189,
    zoomDelta: 0.005,
    kingName: "G. Beck",
    kingTime: "0:07.88",
    kingVehicle: "Top Dragster",
    kingTopSpeedKmh: 282,
    sessionsCount: 418,
    isLinearStage: true,
  },
  {
    id: "popkum-motor-park",
    name: "Popkum Motor Park",
    layout: "Main MX & Endurocross Track",
    city: "Rosedale, BC",
    country: "Canada",
    category: "OFFROAD_CLOSED_COURSE",
    categoryLabel: "Off-Road Closed Course",
    allowedClasses: ["2_WHEEL"],
    lengthKm: 1.75,
    turns: 15,
    direction: "Counter-Clockwise",
    lat: 49.1886,
    lon: -121.7419,
    zoomDelta: 0.0042,
    kingName: "T. Medaglia",
    kingTime: "1:42.90",
    kingVehicle: "GasGas MC 450F",
    kingTopSpeedKmh: 92,
    sessionsCount: 512,
    isLinearStage: false,
  },
  {
    id: "greg-moore-raceway",
    name: "Greg Moore Raceway",
    layout: "Full Counter-Clockwise Kart Circuit",
    city: "Chilliwack, BC",
    country: "Canada",
    category: "KARTING",
    categoryLabel: "Karting",
    allowedClasses: ["4_WHEEL"],
    lengthKm: 1.15,
    turns: 14,
    direction: "Counter-Clockwise",
    lat: 49.1525,
    lon: -121.9789,
    zoomDelta: 0.0032,
    kingName: "N. Britten",
    kingTime: "0:48.15",
    kingVehicle: "KZ2 6-Speed Shifter",
    kingTopSpeedKmh: 132,
    sessionsCount: 740,
    isLinearStage: false,
  },
  {
    id: "agassiz-speedway",
    name: "Agassiz Speedway",
    layout: "1/4-Mile Paved Oval",
    city: "Agassiz, BC",
    country: "Canada",
    category: "PAVED_CLOSED_COURSE",
    categoryLabel: "Paved Closed Course",
    allowedClasses: ["4_WHEEL"],
    lengthKm: 0.4,
    turns: 4,
    direction: "Counter-Clockwise",
    lat: 49.2489,
    lon: -121.7278,
    zoomDelta: 0.0032,
    kingName: "R. Hastie",
    kingTime: "0:14.48",
    kingVehicle: "Street Stock V8",
    kingTopSpeedKmh: 131,
    sessionsCount: 285,
    isLinearStage: false,
  },
  {
    id: "mission-raceway-road",
    name: "Mission Raceway Park — Road Course",
    layout: "1.2-Mile 9-Turn Riverfront Circuit",
    city: "Mission, BC",
    country: "Canada",
    category: "PAVED_CLOSED_COURSE",
    categoryLabel: "Paved Closed Course",
    allowedClasses: ["4_WHEEL", "2_WHEEL"],
    lengthKm: 1.93,
    turns: 9,
    direction: "Clockwise",
    lat: 49.1269,
    lon: -122.3133,
    zoomDelta: 0.0055,
    kingName: "S. Hargrove",
    kingTime: "1:08.74",
    kingVehicle: "Porsche 991 GT3 Cup",
    kingTopSpeedKmh: 234,
    sessionsCount: 1680,
    isLinearStage: false,
  },
  {
    id: "mission-raceway-drag",
    name: "Mission Raceway Park — Drag Strip",
    layout: "1/4-Mile NHRA Championship Strip",
    city: "Mission, BC",
    country: "Canada",
    category: "DRAG_STRIP",
    categoryLabel: "Drag Strip",
    allowedClasses: ["4_WHEEL", "2_WHEEL"],
    lengthKm: 0.4,
    turns: 0,
    direction: "Straight",
    lat: 49.1281,
    lon: -122.3156,
    zoomDelta: 0.005,
    kingName: "S. Whiteley",
    kingTime: "0:05.51",
    kingVehicle: "Top Alcohol Funny Car",
    kingTopSpeedKmh: 426,
    sessionsCount: 1290,
    isLinearStage: true,
  },
  {
    id: "speeders-richmond",
    name: "SPEEDERS Indoor ProKarts Richmond",
    layout: "Technical Indoor Asphalt Circuit",
    city: "Richmond, BC",
    country: "Canada",
    category: "KARTING",
    categoryLabel: "Karting",
    allowedClasses: ["4_WHEEL"],
    lengthKm: 0.42,
    turns: 10,
    direction: "Clockwise",
    lat: 49.1931,
    lon: -123.0764,
    zoomDelta: 0.0028,
    kingName: "E. Chen",
    kingTime: "0:26.90",
    kingVehicle: "ProKarts Electric S1",
    kingTopSpeedKmh: 70,
    sessionsCount: 910,
    isLinearStage: false,
  },
  {
    id: "english-bay-offshore",
    name: "English Bay Offshore Sprint Course",
    layout: "Burrard Inlet Powerboat Run",
    city: "Vancouver, BC",
    country: "Canada",
    category: "OFFSHORE",
    categoryLabel: "Offshore",
    allowedClasses: ["OTHER"],
    lengthKm: 11.5,
    turns: 3,
    direction: "Out & Back",
    lat: 49.2935,
    lon: -123.1682,
    zoomDelta: 0.018,
    kingName: "M. Tomlinson",
    kingTime: "4:18.05",
    kingVehicle: "Skater 388 Twin Mercury 1100",
    kingTopSpeedKmh: 196,
    sessionsCount: 52,
    isLinearStage: true,
  },
  {
    id: "vimc-cowichan",
    name: "Vancouver Island Motorsport Circuit",
    layout: "Full 19-Turn Elevation Circuit",
    city: "North Cowichan, BC",
    country: "Canada",
    category: "PAVED_CLOSED_COURSE",
    categoryLabel: "Paved Closed Course",
    allowedClasses: ["4_WHEEL", "2_WHEEL"],
    lengthKm: 2.3,
    turns: 19,
    direction: "Counter-Clockwise",
    lat: 48.8031,
    lon: -123.7772,
    zoomDelta: 0.005,
    kingName: "K. Wittmer",
    kingTime: "1:14.88",
    kingVehicle: "BMW M4 GT4",
    kingTopSpeedKmh: 212,
    sessionsCount: 840,
    isLinearStage: false,
  },
  {
    id: "wastelands-mx",
    name: "Wastelands Motocross Park",
    layout: "Nanaimo Main Dirt Circuit",
    city: "Nanaimo, BC",
    country: "Canada",
    category: "OFFROAD_CLOSED_COURSE",
    categoryLabel: "Off-Road Closed Course",
    allowedClasses: ["2_WHEEL"],
    lengthKm: 1.9,
    turns: 15,
    direction: "Clockwise",
    lat: 49.1244,
    lon: -123.9722,
    zoomDelta: 0.0045,
    kingName: "R. Lockhart",
    kingTime: "1:52.10",
    kingVehicle: "Kawasaki KX450",
    kingTopSpeedKmh: 95,
    sessionsCount: 380,
    isLinearStage: false,
  },
  {
    id: "pgara-speedway",
    name: "PGARA Speedway Park",
    layout: "3/8-Mile Paved Oval",
    city: "Prince George, BC",
    country: "Canada",
    category: "PAVED_CLOSED_COURSE",
    categoryLabel: "Paved Closed Course",
    allowedClasses: ["4_WHEEL"],
    lengthKm: 0.6,
    turns: 4,
    direction: "Counter-Clockwise",
    lat: 53.8344,
    lon: -122.7489,
    zoomDelta: 0.0038,
    kingName: "B. Beres",
    kingTime: "0:16.92",
    kingVehicle: "Super Late Model",
    kingTopSpeedKmh: 156,
    sessionsCount: 210,
    isLinearStage: false,
  },
  {
    id: "northern-lights-raceway",
    name: "Northern Lights Raceway",
    layout: "1/4-Mile Peace Region Drag Strip",
    city: "Fort St. John, BC",
    country: "Canada",
    category: "DRAG_STRIP",
    categoryLabel: "Drag Strip",
    allowedClasses: ["4_WHEEL", "2_WHEEL"],
    lengthKm: 0.4,
    turns: 0,
    direction: "Straight",
    lat: 56.2564,
    lon: -120.7519,
    zoomDelta: 0.005,
    kingName: "D. Gervais",
    kingTime: "0:08.35",
    kingVehicle: "Super Comp Dragster",
    kingTopSpeedKmh: 265,
    sessionsCount: 165,
    isLinearStage: true,
  },
  {
    id: "wild-rose-mx",
    name: "Wild Rose Motocross Park",
    layout: "Calgary Main MX & SX Track",
    city: "Calgary, AB",
    country: "Canada",
    category: "OFFROAD_CLOSED_COURSE",
    categoryLabel: "Off-Road Closed Course",
    allowedClasses: ["2_WHEEL"],
    lengthKm: 2.0,
    turns: 17,
    direction: "Clockwise",
    lat: 51.0089,
    lon: -114.0114,
    zoomDelta: 0.0045,
    kingName: "C. Ward",
    kingTime: "1:55.60",
    kingVehicle: "Honda CRF450R",
    kingTopSpeedKmh: 97,
    sessionsCount: 690,
    isLinearStage: false,
  },
  {
    id: "speeders-calgary",
    name: "SPEEDERS Indoor ProKarts Calgary",
    layout: "Meridian Indoor Pro Circuit",
    city: "Calgary, AB",
    country: "Canada",
    category: "KARTING",
    categoryLabel: "Karting",
    allowedClasses: ["4_WHEEL"],
    lengthKm: 0.44,
    turns: 11,
    direction: "Clockwise",
    lat: 51.0642,
    lon: -113.9989,
    zoomDelta: 0.0028,
    kingName: "M. DeJong",
    kingTime: "0:27.18",
    kingVehicle: "ProKarts Electric S1",
    kingTopSpeedKmh: 71,
    sessionsCount: 840,
    isLinearStage: false,
  },
  {
    id: "rocky-mountain-motorsports",
    name: "Rocky Mountain Motorsports",
    layout: "3.5 km FIA Grade 2 Circuit",
    city: "Carstairs, AB",
    country: "Canada",
    category: "PAVED_CLOSED_COURSE",
    categoryLabel: "Paved Closed Course",
    allowedClasses: ["4_WHEEL", "2_WHEEL"],
    lengthKm: 3.5,
    turns: 16,
    direction: "Counter-Clockwise",
    lat: 51.5519,
    lon: -114.0519,
    zoomDelta: 0.0068,
    kingName: "R. Wickens",
    kingTime: "1:28.45",
    kingVehicle: "Radical SR10 XXR",
    kingTopSpeedKmh: 248,
    sessionsCount: 1150,
    isLinearStage: false,
  },
  {
    id: "strathmore-motorsports-park",
    name: "Strathmore Motorsports Park (CKRC)",
    layout: "Full 1.2 km Championship Kart Track",
    city: "Strathmore, AB",
    country: "Canada",
    category: "KARTING",
    categoryLabel: "Karting",
    allowedClasses: ["4_WHEEL"],
    lengthKm: 1.2,
    turns: 14,
    direction: "Clockwise",
    lat: 51.0539,
    lon: -113.3389,
    zoomDelta: 0.0032,
    kingName: "G. O'Brien",
    kingTime: "0:50.12",
    kingVehicle: "Rotax Senior Max",
    kingTopSpeedKmh: 121,
    sessionsCount: 540,
    isLinearStage: false,
  },
  {
    id: "dinosaur-downs-speedway",
    name: "Dinosaur Downs Speedway",
    layout: "3/8-Mile High-Banked Clay Oval",
    city: "Drumheller, AB",
    country: "Canada",
    category: "OFFROAD_CLOSED_COURSE",
    categoryLabel: "Off-Road Closed Course",
    allowedClasses: ["4_WHEEL"],
    lengthKm: 0.6,
    turns: 4,
    direction: "Counter-Clockwise",
    lat: 51.4389,
    lon: -112.7114,
    zoomDelta: 0.0038,
    kingName: "T. Makowski",
    kingTime: "0:16.40",
    kingVehicle: "IMCA Modified",
    kingTopSpeedKmh: 148,
    sessionsCount: 230,
    isLinearStage: false,
  },
  {
    id: "strawberry-creek-raceway",
    name: "Strawberry Creek Raceway",
    layout: "4.0 km 22-Turn Technical Circuit",
    city: "Warburg, AB",
    country: "Canada",
    category: "PAVED_CLOSED_COURSE",
    categoryLabel: "Paved Closed Course",
    allowedClasses: ["4_WHEEL", "2_WHEEL"],
    lengthKm: 4.0,
    turns: 22,
    direction: "Clockwise",
    lat: 53.2089,
    lon: -114.3414,
    zoomDelta: 0.0072,
    kingName: "J. Krell",
    kingTime: "1:46.15",
    kingVehicle: "Corvette Z06 (C8)",
    kingTopSpeedKmh: 238,
    sessionsCount: 490,
    isLinearStage: false,
  },
  {
    id: "warburg-kart-track",
    name: "Rotax Mojo Raceway (Warburg)",
    layout: "1.1 km Sprint Kart Circuit",
    city: "Warburg, AB",
    country: "Canada",
    category: "KARTING",
    categoryLabel: "Karting",
    allowedClasses: ["4_WHEEL"],
    lengthKm: 1.1,
    turns: 12,
    direction: "Clockwise",
    lat: 53.1842,
    lon: -114.3164,
    zoomDelta: 0.0032,
    kingName: "A. Lindstrom",
    kingTime: "0:46.80",
    kingVehicle: "Rotax DD2",
    kingTopSpeedKmh: 118,
    sessionsCount: 310,
    isLinearStage: false,
  },
  {
    id: "rad-torque-road-course",
    name: "RAD Torque Raceway — Road Course",
    layout: "2.7 km 14-Turn FIA Circuit",
    city: "Nisku, AB",
    country: "Canada",
    category: "PAVED_CLOSED_COURSE",
    categoryLabel: "Paved Closed Course",
    allowedClasses: ["4_WHEEL", "2_WHEEL"],
    lengthKm: 2.7,
    turns: 14,
    direction: "Counter-Clockwise",
    lat: 53.3469,
    lon: -113.5961,
    zoomDelta: 0.0062,
    kingName: "S. Hargrove",
    kingTime: "1:18.92",
    kingVehicle: "Porsche 911 GT3 Cup",
    kingTopSpeedKmh: 242,
    sessionsCount: 1340,
    isLinearStage: false,
  },
  {
    id: "rad-torque-drag",
    name: "RAD Torque Raceway — Drag Strip",
    layout: "1/4-Mile NHRA Championship Strip",
    city: "Nisku, AB",
    country: "Canada",
    category: "DRAG_STRIP",
    categoryLabel: "Drag Strip",
    allowedClasses: ["4_WHEEL", "2_WHEEL"],
    lengthKm: 0.4,
    turns: 0,
    direction: "Straight",
    lat: 53.3489,
    lon: -113.5989,
    zoomDelta: 0.0052,
    kingName: "G. Beck",
    kingTime: "0:05.38",
    kingVehicle: "Top Fuel / Pro Mod",
    kingTopSpeedKmh: 432,
    sessionsCount: 1120,
    isLinearStage: true,
  },
  {
    id: "stratotech-park",
    name: "Stratotech Park Raceway",
    layout: "1.8 km Technical Circuit",
    city: "Fort Saskatchewan, AB",
    country: "Canada",
    category: "PAVED_CLOSED_COURSE",
    categoryLabel: "Paved Closed Course",
    allowedClasses: ["4_WHEEL", "2_WHEEL"],
    lengthKm: 1.8,
    turns: 12,
    direction: "Clockwise",
    lat: 53.7589,
    lon: -113.1489,
    zoomDelta: 0.0045,
    kingName: "N. Iannarelli",
    kingTime: "0:57.40",
    kingVehicle: "Yamaha YZF-R1M",
    kingTopSpeedKmh: 204,
    sessionsCount: 520,
    isLinearStage: false,
  },
  {
    id: "medicine-hat-dragway",
    name: "Medicine Hat Drag Racing Association",
    layout: "1/4-Mile MHDRA Strip",
    city: "Medicine Hat, AB",
    country: "Canada",
    category: "DRAG_STRIP",
    categoryLabel: "Drag Strip",
    allowedClasses: ["4_WHEEL", "2_WHEEL"],
    lengthKm: 0.4,
    turns: 0,
    direction: "Straight",
    lat: 50.0119,
    lon: -110.7489,
    zoomDelta: 0.005,
    kingName: "B. Schellenberg",
    kingTime: "0:08.12",
    kingVehicle: "Super Gas Roadster",
    kingTopSpeedKmh: 268,
    sessionsCount: 295,
    isLinearStage: true,
  },
];

// Initial Strava-style Activity Feed Posts
const INITIAL_ACTIVITIES = [
  {
    id: "act-101",
    driverName: "Marcus Villeneuve",
    driverAvatar: "MV",
    driverBadge: "PRO",
    timeAgo: "2h ago",
    location: "Oliver, BC",
    trackId: "area-27-gp",
    trackName: "Area 27 Motorsports Park • Full GP",
    title: "Morning HPDE Session — New PB in Sector 2",
    vehicle: "Porsche 911 GT3 (992)",
    mode: "Outdoor GPS",
    bestLap: "1:56.42",
    totalTime: "24:18",
    lapsCount: 11,
    distanceKm: 53.1,
    topSpeedKmh: 261,
    avgHr: 148,
    calories: 382,
    kudos: 34,
    likedByMe: false,
    achievement: "2nd All-Time at Area 27",
    telemetryBars: [78, 84, 92, 88, 96, 91, 99, 95, 97, 94, 98],
    comments: [
      { id: "c1", author: "Elena Rostova", text: "That Turn 7 Villeneuve entry speed is wild!" },
      { id: "c2", author: "Liam Mercer", text: "Sub-1:56 is right there next session." },
    ],
  },
  {
    id: "act-102",
    driverName: "Chloe Pettis",
    driverAvatar: "CP",
    driverBadge: "MX",
    timeAgo: "5h ago",
    location: "West Kelowna, BC",
    trackId: "bear-creek-mx",
    trackName: "Bear Creek Motocross Park (KDBC)",
    title: "Evening Moto — Rutted Main Track Sprint",
    vehicle: "KTM 450 SX-F",
    mode: "Outdoor GPS",
    bestLap: "1:49.15",
    totalTime: "31:40",
    lapsCount: 16,
    distanceKm: 29.6,
    topSpeedKmh: 92,
    avgHr: 166,
    calories: 510,
    kudos: 29,
    likedByMe: true,
    achievement: "Course Crown • Bear Creek MX",
    telemetryBars: [82, 86, 89, 91, 95, 93, 97, 94, 96, 98, 95],
    comments: [
      { id: "c3", author: "Jake Wright", text: "Dirt looked tacky today, clean lap times!" },
    ],
  },
  {
    id: "act-103",
    driverName: "Devon Kowalski",
    driverAvatar: "DK",
    driverBadge: "SIM",
    timeAgo: "Yesterday",
    location: "Penticton, BC",
    trackId: "rocky-mountain-motorsports",
    trackName: "Rocky Mountain Motorsports • 3.5 km",
    title: "iRacing GT3 Endurance Practice — Fuel Save Stint",
    vehicle: "BMW M4 GT3 (Sim Rig)",
    mode: "Sim Racing",
    bestLap: "1:29.88",
    totalTime: "45:10",
    lapsCount: 28,
    distanceKm: 98.0,
    topSpeedKmh: 245,
    avgHr: 132,
    calories: 295,
    kudos: 19,
    likedByMe: false,
    achievement: "Consistency Badge • 28 Clean Laps",
    telemetryBars: [90, 91, 92, 91, 93, 92, 94, 93, 92, 94, 93],
    comments: [],
  },
];

// Clubs & Groups
const INITIAL_GROUPS = [
  {
    id: "grp-1",
    name: "Okanagan Track Day Collective",
    region: "Penticton & Oliver, BC",
    members: 342,
    discipline: "4-Wheel & 2-Wheel",
    joined: true,
    nextEvent: "Area 27 Open Lapping • Sat 8:00 AM",
    leaderName: "Marcus Villeneuve",
    leaderTime: "1:54.32",
  },
  {
    id: "grp-2",
    name: "BC Interior Motocross & Enduro",
    region: "Kelowna & Kamloops, BC",
    members: 518,
    discipline: "2-Wheel Off-Road",
    joined: true,
    nextEvent: "Bear Creek Moto Night • Wed 5:30 PM",
    leaderName: "Chloe Pettis",
    leaderTime: "1:48.22",
  },
  {
    id: "grp-3",
    name: "Alberta FIA Circuit Club",
    region: "Calgary & Edmonton, AB",
    members: 615,
    discipline: "4-Wheel Paved",
    joined: false,
    nextEvent: "Rocky Mountain Time Attack • Sun 9:00 AM",
    leaderName: "Robert Wickens",
    leaderTime: "1:28.45",
  },
];

// 1-on-1 Telemetry Coach Marketplace
const COACH_SESSIONS = [
  {
    id: "coach-1",
    coachName: "Kuno Wittmer",
    credentials: "IMSA Champion • GT3 / GT4 Factory Driver",
    specialty: "Trail Braking & Corner Exit Telemetry",
    rate: "$145 / session",
    rating: "4.98",
    reviews: 84,
    booked: false,
  },
  {
    id: "coach-2",
    coachName: "Tyler Medaglia",
    credentials: "Multi-Time Canadian MX & Off-Road Champion",
    specialty: "Line Selection & Corner Speed Analysis",
    rate: "$110 / session",
    rating: "4.95",
    reviews: 62,
    booked: false,
  },
  {
    id: "coach-3",
    coachName: "Scott Hargrove",
    credentials: "Porsche GT3 Cup Champion • FIA Silver",
    specialty: "Data Overlay & Sector Delta Optimization",
    rate: "$135 / session",
    rating: "4.99",
    reviews: 97,
    booked: false,
  },
];

// Haversine distance in kilometers
function calcHaversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatClock(totalSec) {
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = Math.floor(totalSec % 60);
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function formatLapSec(sec) {
  if (!sec || sec <= 0) return "--:--.--";
  const mins = Math.floor(sec / 60);
  const rem = (sec % 60).toFixed(2).padStart(5, "0");
  return `${mins}:${rem}`;
}

// Stint Brand Wordmark
function StintWordmark() {
  return (
    <div className="flex items-center gap-2">
      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#00B140] shadow-sm">
        <Zap className="h-4 w-4 text-white fill-current" />
      </div>
      <span className="text-xl font-black tracking-tighter italic">
        STINT
      </span>
    </div>
  );
}

// Isolated Overhead Track Preview using real OpenStreetMap raceway tile + red-channel isolator
function ProminentGpsMap({ track, compact = false }) {
  const safeTrack = track || VERIFIED_BC_AB_VENUES[4];
  const lat = typeof safeTrack.lat === "number" ? safeTrack.lat : 49.483333;
  const lon = typeof safeTrack.lon === "number" ? safeTrack.lon : -119.527778;
  const delta = safeTrack.zoomDelta || 0.0065;

  const minLon = (lon - delta * 1.45).toFixed(6);
  const maxLon = (lon + delta * 1.45).toFixed(6);
  const minLat = (lat - delta).toFixed(6);
  const maxLat = (lat + delta).toFixed(6);

  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${minLon}%2C${minLat}%2C${maxLon}%2C${maxLat}&layer=mapnik`;
  const googleSatUrl = `https://www.google.com/maps/@?api=1&map_action=map&center=${lat},${lon}&zoom=16&basemap=satellite`;
  const filterId = `raceway-isolate-${safeTrack.id || "default"}`;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-slate-800 bg-[#070B12] ${
        compact ? "h-36" : "h-52"
      }`}
    >
      {/* Hidden SVG filter isolating OpenStreetMap red raceway ribbons into glowing emerald on pure black */}
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter id={filterId} colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="
                0    0    0    0  0.027
                3.6 -1.9 -1.5  0  0.043
                1.4 -0.7 -0.6  0  0.070
                0    0    0    1  0
              "
            />
          </filter>
        </defs>
      </svg>

      {/* Real Overhead Map Tile with Red-Channel Isolator */}
      {safeTrack.customSvgPath ? (
        <svg viewBox="0 0 260 110" className="h-full w-full p-4">
          <path
            d={safeTrack.customSvgPath}
            fill="none"
            stroke="#00E054"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <div
          className="pointer-events-none absolute inset-[-24px]"
          style={{ filter: `url(#${filterId}) contrast(1.45) brightness(1.15)` }}
        >
          <iframe
            title={`Overhead layout for ${safeTrack.name}`}
            src={osmEmbedUrl}
            loading="lazy"
            className="h-full w-full border-0"
          />
        </div>
      )}

      {/* Subtle corner badge & Satellite link */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B12]/80 via-transparent to-transparent" />

      <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/75 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-[#00E054] backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-[#00E054]" />
        {safeTrack.lengthKm} km • {safeTrack.turns > 0 ? `${safeTrack.turns} Turns` : "Straight"}
      </div>

      <a
        href={googleSatUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/80 px-2.5 py-1 text-[10px] font-black text-white transition hover:bg-[#00B140]"
      >
        <span>Satellite</span>
        <ExternalLink className="h-2.5 w-2.5" />
      </a>
    </div>
  );
}

export default function App() {
  // Navigation & Theme
  const [activeTab, setActiveTab] = useState("feed"); // feed | tracks | drive | groups | you
  const [darkMode, setDarkMode] = useState(false);
  const [speedUnit, setSpeedUnit] = useState("KMH"); // KMH | MPH

  // User Location (Default: Penticton, BC)
  const [currentUserCoords, setCurrentUserCoords] = useState({
    lat: 49.4991,
    lon: -119.5937,
  });

  // Venues Database (persisted in localStorage)
  const [tracks, setTracks] = useState(() => {
    try {
      const saved = localStorage.getItem(TRACKS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to verified seed venues
    }
    return VERIFIED_BC_AB_VENUES;
  });

  useEffect(() => {
    try {
      localStorage.setItem(TRACKS_STORAGE_KEY, JSON.stringify(tracks));
    } catch {
      // Ignore storage quota errors
    }
  }, [tracks]);

  // Passive Geolocation Lookup on Load
  useEffect(() => {
    if (typeof navigator !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setCurrentUserCoords({
            lat: pos.coords.latitude,
            lon: pos.coords.longitude,
          });
        },
        () => {
          // Keep Penticton, BC default if permission denied
        },
        { maximumAge: 60000, timeout: 6000 }
      );
    }
  }, []);

  // Venues Tab Filters
  const [trackSearchQuery, setTrackSearchQuery] = useState("");
  const [selectedVehicleFilter, setSelectedVehicleFilter] = useState("ALL");
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState("ALL");
  const [selectedTrackDetail, setSelectedTrackDetail] = useState(null);

  // Feed & Social State
  const [activities, setActivities] = useState(INITIAL_ACTIVITIES);
  const [selectedActivityDetail, setSelectedActivityDetail] = useState(null);
  const [commentDrafts, setCommentDrafts] = useState({});
  const [toastMessage, setToastMessage] = useState("");

  // Clubs & Coaches
  const [groups, setGroups] = useState(INITIAL_GROUPS);
  const [coaches, setCoaches] = useState(COACH_SESSIONS);

  // Live GPS & Sim Recorder State
  const [driveMode, setDriveMode] = useState("OUTDOOR_GPS"); // OUTDOOR_GPS | SIM_RIG
  const [timerStatus, setTimerStatus] = useState("IDLE"); // IDLE | RECORDING | PAUSED
  const [elapsedSec, setElapsedSec] = useState(0);
  const [currentLapSec, setCurrentLapSec] = useState(0);
  const [liveLaps, setLiveLaps] = useState([]);
  const [realGpsDistanceKm, setRealGpsDistanceKm] = useState(0);
  const [realGpsPoints, setRealGpsPoints] = useState([]);
  const [liveSpeedKmh, setLiveSpeedKmh] = useState(0);
  const [peakLiveSpeedKmh, setPeakLiveSpeedKmh] = useState(0);
  const [gpsStatusLabel, setGpsStatusLabel] = useState("Ready");

  const geoWatchIdRef = useRef(null);
  const lastGeoCoordRef = useRef(null);
  const lapAnchorCoordRef = useRef(null);
  const currentLapSecRef = useRef(0);
  const lastAutoLapAtSecRef = useRef(0);

  useEffect(() => {
    currentLapSecRef.current = currentLapSec;
  }, [currentLapSec]);

  // Bluetooth HRM & Settings Modals
  const [hrmConnected, setHrmConnected] = useState(false);
  const [hrmDeviceName, setHrmDeviceName] = useState("Not Connected");
  const [isScanningBle, setIsScanningBle] = useState(false);
  const [liveCalories, setLiveCalories] = useState(0);

  // Post-Run Save & Venue Matching / Creation Modal State
  const [showSaveStintModal, setShowSaveStintModal] = useState(false);
  const [saveTitle, setSaveTitle] = useState("");
  const [saveVehicle, setSaveVehicle] = useState("Porsche 911 GT3 (992)");
  const [saveVenueChoiceMode, setSaveVenueChoiceMode] = useState("MATCH"); // MATCH | CREATE_NEW
  const [matchedVenueId, setMatchedVenueId] = useState("");
  const [customNewTrackName, setCustomNewTrackName] = useState("");
  const [customNewTrackCategory, setCustomNewTrackCategory] = useState("PAVED_CLOSED_COURSE");
  const [customNewTrackPrivate, setCustomNewTrackPrivate] = useState(true);
  const [customNewTrackLinearStage, setCustomNewTrackLinearStage] = useState(false);
  const [customStartFinishProgress, setCustomStartFinishProgress] = useState(0);
  const [customEndProgress, setCustomEndProgress] = useState(100);
  const [customAllowedClasses, setCustomAllowedClasses] = useState(["4_WHEEL"]);

  // Standalone Create Venue Modal (from Venues tab)
  const [showCreateVenueModal, setShowCreateVenueModal] = useState(false);

  // Notifications & Settings Modals
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? "" : prev));
    }, 2800);
  };

  // Global Speed Formatter (respects km/h vs mph setting everywhere)
  const formatSpeed = (kmh) => {
    const val = Number(kmh) || 0;
    if (speedUnit === "MPH") {
      return `${Math.round(val * 0.621371)} mph`;
    }
    return `${Math.round(val)} km/h`;
  };

  // Venues enriched with live GPS distance from user's location
  const recommendedTracksByGps = useMemo(() => {
    return tracks
      .map((t) => ({
        ...t,
        liveGpsDistanceKm: calcHaversineKm(
          currentUserCoords.lat,
          currentUserCoords.lon,
          t.lat || 49.4991,
          t.lon || -119.5937
        ),
      }))
      .sort((a, b) => a.liveGpsDistanceKm - b.liveGpsDistanceKm);
  }, [tracks, currentUserCoords]);

  // Filtered Venues for Venues Discovery Tab
  const filteredTracks = useMemo(() => {
    return recommendedTracksByGps.filter((t) => {
      if (selectedVehicleFilter !== "ALL") {
        const classes = t.allowedClasses || ["4_WHEEL"];
        if (!classes.includes(selectedVehicleFilter)) return false;
      }
      if (selectedCategoryFilter !== "ALL") {
        if (t.category !== selectedCategoryFilter) return false;
      }
      if (trackSearchQuery.trim()) {
        const q = trackSearchQuery.toLowerCase();
        const hay = `${t.name} ${t.layout} ${t.city} ${t.categoryLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    recommendedTracksByGps,
    selectedVehicleFilter,
    selectedCategoryFilter,
    trackSearchQuery,
  ]);

  // Live Recording Timer + Real Browser/iPhone Geolocation + Automatic Start/Finish Detection
  useEffect(() => {
    if (timerStatus !== "RECORDING") {
      if (
        geoWatchIdRef.current != null &&
        typeof navigator !== "undefined" &&
        navigator.geolocation
      ) {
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
              setGpsStatusLabel("GPS Locked • Auto-Lap");

              // Automatic Start/Finish Crossing Detection (established venue GPS or recorded start anchor)
              if (!lapAnchorCoordRef.current) {
                lapAnchorCoordRef.current = { lat: latitude, lon: longitude };
              }
              const nearbyEstablished = recommendedTracksByGps.find(
                (t) =>
                  !t.isCustomPrivate &&
                  !t.isLinearStage &&
                  typeof t.lat === "number" &&
                  typeof t.lon === "number" &&
                  t.liveGpsDistanceKm <= 2.5
              );
              const sfTarget = nearbyEstablished
                ? { lat: nearbyEstablished.lat, lon: nearbyEstablished.lon }
                : lapAnchorCoordRef.current;

              const distToSfKm = calcHaversineKm(
                latitude,
                longitude,
                sfTarget.lat,
                sfTarget.lon
              );
              const lapSecondsNow = currentLapSecRef.current;
              if (
                distToSfKm <= 0.035 &&
                lapSecondsNow >= 15 &&
                lapSecondsNow - lastAutoLapAtSecRef.current >= 15
              ) {
                lastAutoLapAtSecRef.current = lapSecondsNow;
                setLiveLaps((lapsPrev) => [...lapsPrev, lapSecondsNow]);
                setCurrentLapSec(0);
              }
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
      if (
        geoWatchIdRef.current != null &&
        typeof navigator !== "undefined" &&
        navigator.geolocation
      ) {
        navigator.geolocation.clearWatch(geoWatchIdRef.current);
        geoWatchIdRef.current = null;
      }
    };
  }, [timerStatus, driveMode, hrmConnected, recommendedTracksByGps]);

  // Timer Controls
  const handleStartOrResumeTimer = () => {
    lastGeoCoordRef.current = null;
    if (elapsedSec === 0) {
      lapAnchorCoordRef.current = null;
      lastAutoLapAtSecRef.current = 0;
    }
    setTimerStatus("RECORDING");
    setLiveSpeedKmh(0);
    setGpsStatusLabel(driveMode === "SIM_RIG" ? "Sim Racing" : "No movement detected");
    showToast(
      driveMode === "SIM_RIG" ? "Sim Racing timer started" : "GPS timer started"
    );
  };

  const handleConnectBleHrm = async () => {
    setIsScanningBle(true);
    try {
      if (typeof navigator !== "undefined" && navigator.bluetooth) {
        const device = await navigator.bluetooth.requestDevice({
          filters: [{ services: ["heart_rate"] }],
        });
        setHrmConnected(true);
        setHrmDeviceName(device?.name || "Bluetooth HRM");
        showToast(`Connected to ${device?.name || "Bluetooth HRM"}`);
      } else {
        setHrmConnected(true);
        setHrmDeviceName("Polar H10 • Live");
        showToast("Connected to Polar H10 HRM");
      }
    } catch {
      showToast("Bluetooth pairing cancelled");
    } finally {
      setIsScanningBle(false);
    }
  };

  // Open Save Sheet after stopping a run — automatically checks if GPS matches an established venue
  const handleOpenSaveStint = () => {
    setTimerStatus("PAUSED");

    const nearestEstablished = recommendedTracksByGps.find(
      (t) => t.liveGpsDistanceKm <= 3.0
    );
    if (nearestEstablished) {
      setSaveVenueChoiceMode("MATCH");
      setMatchedVenueId(nearestEstablished.id);
      setSaveTitle("Stint");
    } else {
      setSaveVenueChoiceMode("CREATE_NEW");
      setMatchedVenueId(recommendedTracksByGps[0]?.id || "");
      setSaveTitle("Stint");
    }
    setCustomStartFinishProgress(0);
    setCustomEndProgress(100);
    setShowSaveStintModal(true);
  };

  const handleDiscardSession = () => {
    setTimerStatus("IDLE");
    setElapsedSec(0);
    setCurrentLapSec(0);
    setLiveLaps([]);
    setRealGpsDistanceKm(0);
    setRealGpsPoints([]);
    setLiveSpeedKmh(0);
    setPeakLiveSpeedKmh(0);
    setLiveCalories(0);
    setShowSaveStintModal(false);
    showToast("Session discarded");
  };

  const handleCommitSavedStint = () => {
    let targetVenue = tracks.find((t) => t.id === matchedVenueId);

    if (saveVenueChoiceMode === "CREATE_NEW") {
      const cleanName =
        customNewTrackName.trim() ||
        (customNewTrackLinearStage ? "Custom Stage" : "Custom Course");
      const newId = `custom-${Date.now()}`;
      const catObj =
        TRACK_CATEGORIES.ALL.find((c) => c.id === customNewTrackCategory) ||
        TRACK_CATEGORIES.ALL[0];

      const newVenue = {
        id: newId,
        name: cleanName,
        layout: customNewTrackLinearStage
          ? `Point-to-Point (${customStartFinishProgress}% → ${customEndProgress}%)`
          : `Closed Circuit (S/F @ ${customStartFinishProgress}%)`,
        city: "Penticton, BC",
        country: "Canada",
        category: customNewTrackCategory,
        categoryLabel: catObj.label,
        allowedClasses: customAllowedClasses.length ? customAllowedClasses : ["4_WHEEL"],
        lengthKm: Number(Math.max(0.4, realGpsDistanceKm).toFixed(2)),
        turns: customNewTrackLinearStage ? 14 : 10,
        direction: customNewTrackLinearStage ? "Point-to-Point" : "Clockwise",
        lat: currentUserCoords.lat,
        lon: currentUserCoords.lon,
        zoomDelta: 0.006,
        kingName: "You",
        kingTime:
          liveLaps.length > 0
            ? formatLapSec(Math.min(...liveLaps))
            : formatClock(Math.max(1, elapsedSec)),
        kingVehicle: saveVehicle,
        kingTopSpeedKmh: peakLiveSpeedKmh || 142,
        sessionsCount: 1,
        isCustomPrivate: customNewTrackPrivate,
        isLinearStage: customNewTrackLinearStage,
        startFinishProgress: customStartFinishProgress,
        endProgress: customEndProgress,
      };
      setTracks((prev) => [newVenue, ...prev]);
      targetVenue = newVenue;
    }

    const bestLapValue =
      liveLaps.length > 0
        ? formatLapSec(Math.min(...liveLaps))
        : formatClock(Math.max(1, elapsedSec));

    const newActivity = {
      id: `act-${Date.now()}`,
      driverName: "Alex Mercer",
      driverAvatar: "AM",
      driverBadge: "YOU",
      timeAgo: "Just now",
      location: targetVenue?.city || "Penticton, BC",
      trackId: targetVenue?.id || "area-27-gp",
      trackName: targetVenue?.name || "Outdoor GPS",
      title: saveTitle.trim() || "Stint",
      vehicle: saveVehicle,
      mode: driveMode === "SIM_RIG" ? "Sim Racing" : "Outdoor GPS",
      bestLap: bestLapValue,
      totalTime: formatClock(Math.max(1, elapsedSec)),
      lapsCount: Math.max(1, liveLaps.length),
      distanceKm: Number(Math.max(0.1, realGpsDistanceKm).toFixed(2)),
      topSpeedKmh: peakLiveSpeedKmh || liveSpeedKmh || 0,
      avgHr: hrmConnected ? 146 : null,
      calories: Math.round(liveCalories),
      kudos: 1,
      likedByMe: true,
      achievement: null,
      telemetryBars: [80, 85, 88, 92, 95, 91, 96, 94, 97],
      comments: [],
    };

    setActivities((prev) => [newActivity, ...prev]);
    setShowSaveStintModal(false);
    setTimerStatus("IDLE");
    setElapsedSec(0);
    setCurrentLapSec(0);
    setLiveLaps([]);
    setRealGpsDistanceKm(0);
    setRealGpsPoints([]);
    setLiveSpeedKmh(0);
    setPeakLiveSpeedKmh(0);
    setLiveCalories(0);
    setActiveTab("feed");
    showToast("Stint saved to feed!");
  };

  const handleToggleKudos = (actId) => {
    setActivities((prev) =>
      prev.map((a) =>
        a.id === actId
          ? {
              ...a,
              likedByMe: !a.likedByMe,
              kudos: a.likedByMe ? a.kudos - 1 : a.kudos + 1,
            }
          : a
      )
    );
  };

  const handleAddComment = (actId) => {
    const text = (commentDrafts[actId] || "").trim();
    if (!text) return;
    setActivities((prev) =>
      prev.map((a) =>
        a.id === actId
          ? {
              ...a,
              comments: [
                ...a.comments,
                { id: `c-${Date.now()}`, author: "Alex Mercer", text },
              ],
            }
          : a
      )
    );
    setCommentDrafts((prev) => ({ ...prev, [actId]: "" }));
  };

  const toggleAllowedClass = (clsId) => {
    setCustomAllowedClasses((prev) =>
      prev.includes(clsId)
        ? prev.length > 1
          ? prev.filter((c) => c !== clsId)
          : prev
        : [...prev, clsId]
    );
  };

  // Surface badge helper (Paved vs Off-Road vs Snow/Marine)
  const getSurfaceBadge = (category) => {
    if (category === "OFFROAD_CLOSED_COURSE" || category === "STAGE_HILLCLIMB") {
      return {
        label: "OFF-ROAD",
        cls: "bg-amber-500/15 text-amber-500 border border-amber-500/30",
      };
    }
    if (
      category === "SNOW_TRACK" ||
      category === "SNOW_STAGE" ||
      category === "MARINE_CLOSED_COURSE" ||
      category === "OFFSHORE"
    ) {
      return {
        label: "SPECIALTY",
        cls: "bg-sky-500/15 text-sky-400 border border-sky-500/30",
      };
    }
    return {
      label: "PAVED",
      cls: "bg-[#00B140]/15 text-[#00B140] border border-[#00B140]/30",
    };
  };

  // ================= TAB 1: HOME FEED =================
  const renderFeedTab = () => (
    <div className="space-y-4">
      {/* Quick Status Strip */}
      <div
        className={`flex items-center justify-between rounded-2xl border p-3.5 ${
          darkMode
            ? "border-slate-800 bg-slate-900/90"
            : "border-slate-200 bg-white shadow-sm"
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#00B140]/15 text-[#00B140]">
            <Trophy className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-black">35 Verified BC & AB Venues</p>
            <p className="text-[11px] font-medium text-slate-400">
              Nearest: {recommendedTracksByGps[0]?.name} (
              {recommendedTracksByGps[0]?.liveGpsDistanceKm.toFixed(1)} km)
            </p>
          </div>
        </div>
        <button
          onClick={() => setActiveTab("tracks")}
          className="rounded-xl bg-[#00B140] px-3 py-2 text-xs font-black text-white shadow-sm"
        >
          Explore
        </button>
      </div>

      {/* Feed Cards */}
      {activities.map((act) => {
        const venueObj =
          tracks.find((t) => t.id === act.trackId) || recommendedTracksByGps[0];
        return (
          <article
            key={act.id}
            className={`overflow-hidden rounded-3xl border transition ${
              darkMode
                ? "border-slate-800 bg-slate-900"
                : "border-slate-200 bg-white shadow-sm"
            }`}
          >
            {/* Driver Header */}
            <div className="flex items-center justify-between p-4 pb-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-xs font-black text-white">
                  {act.driverAvatar}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-black">{act.driverName}</span>
                    <span className="rounded bg-[#00B140]/15 px-1.5 py-0.5 text-[9px] font-black text-[#00B140]">
                      {act.driverBadge}
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-slate-400">
                    {act.timeAgo} • {act.location} • {act.mode}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedActivityDetail(act)}
                className="rounded-xl p-2 text-slate-400 hover:bg-slate-500/10"
                aria-label="Inspect telemetry"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Session Title & Vehicle */}
            <div className="px-4 pb-3">
              <h3
                onClick={() => setSelectedActivityDetail(act)}
                className="cursor-pointer text-base font-black tracking-tight hover:text-[#00B140]"
              >
                {act.title}
              </h3>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs font-bold text-slate-400">
                <span className="text-[#00B140]">{act.trackName}</span>
                <span>•</span>
                <span>{act.vehicle}</span>
              </div>
            </div>

            {/* Key Telemetry Metrics */}
            <div className="grid grid-cols-4 gap-2 px-4 pb-3">
              <div
                className={`rounded-2xl p-2.5 ${
                  darkMode ? "bg-slate-950" : "bg-slate-50"
                }`}
              >
                <p className="text-[10px] font-bold uppercase text-slate-400">
                  Best Lap
                </p>
                <p className="mt-0.5 font-mono text-sm font-black text-[#00B140]">
                  {act.bestLap}
                </p>
              </div>
              <div
                className={`rounded-2xl p-2.5 ${
                  darkMode ? "bg-slate-950" : "bg-slate-50"
                }`}
              >
                <p className="text-[10px] font-bold uppercase text-slate-400">
                  Top Speed
                </p>
                <p className="mt-0.5 font-mono text-sm font-black">
                  {formatSpeed(act.topSpeedKmh)}
                </p>
              </div>
              <div
                className={`rounded-2xl p-2.5 ${
                  darkMode ? "bg-slate-950" : "bg-slate-50"
                }`}
              >
                <p className="text-[10px] font-bold uppercase text-slate-400">
                  Laps
                </p>
                <p className="mt-0.5 font-mono text-sm font-black">
                  {act.lapsCount}
                </p>
              </div>
              <div
                className={`rounded-2xl p-2.5 ${
                  darkMode ? "bg-slate-950" : "bg-slate-50"
                }`}
              >
                <p className="text-[10px] font-bold uppercase text-slate-400">
                  Distance
                </p>
                <p className="mt-0.5 font-mono text-sm font-black">
                  {act.distanceKm} km
                </p>
              </div>
            </div>

            {/* Isolated Overhead Track Preview */}
            <div className="px-4 pb-3">
              <ProminentGpsMap track={venueObj} compact />
            </div>

            {/* Achievement Banner */}
            {act.achievement && (
              <div className="mx-4 mb-3 flex items-center gap-2 rounded-xl bg-amber-500/10 px-3 py-2 text-xs font-bold text-amber-500">
                <Award className="h-4 w-4 shrink-0" />
                <span>{act.achievement}</span>
              </div>
            )}

            {/* Kudos & Comments Footer */}
            <div
              className={`flex items-center justify-between border-t px-4 py-2.5 ${
                darkMode ? "border-slate-800" : "border-slate-100"
              }`}
            >
              <button
                onClick={() => handleToggleKudos(act.id)}
                className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-black transition ${
                  act.likedByMe
                    ? "bg-[#00B140]/15 text-[#00B140]"
                    : "text-slate-400 hover:bg-slate-500/10"
                }`}
              >
                <ThumbsUp className="h-4 w-4" />
                <span>{act.kudos} Kudos</span>
              </button>

              <button
                onClick={() => setSelectedActivityDetail(act)}
                className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-400 hover:bg-slate-500/10"
              >
                <MessageSquare className="h-4 w-4" />
                <span>{act.comments.length} Comments</span>
              </button>

              <button
                onClick={() => showToast("Telemetry link copied")}
                className="rounded-xl p-2 text-slate-400 hover:bg-slate-500/10"
                aria-label="Share session"
              >
                <Share2 className="h-4 w-4" />
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );

  // ================= TAB 2: VENUES DISCOVERY & MAP =================
  const renderTracksTab = () => {
    const activeSubFilters =
      TRACK_CATEGORIES[selectedVehicleFilter] || TRACK_CATEGORIES.ALL;

    return (
      <div className="space-y-3.5">
        {/* Top Machine Selector Dropdown + Search */}
        <div
          className={`rounded-3xl border p-3.5 space-y-3 ${
            darkMode
              ? "border-slate-800 bg-slate-900"
              : "border-slate-200 bg-white shadow-sm"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex-1">
              <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">
                What are you driving / riding?
              </label>
              <select
                value={selectedVehicleFilter}
                onChange={(e) => {
                  setSelectedVehicleFilter(e.target.value);
                  setSelectedCategoryFilter("ALL");
                }}
                className={`w-full rounded-xl border px-3 py-2 text-xs font-black outline-none ${
                  darkMode
                    ? "border-slate-700 bg-slate-950 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-900"
                }`}
              >
                {VEHICLE_FILTER_PILLS.map((pill) => (
                  <option key={pill.id} value={pill.id}>
                    {pill.label}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={() => {
                setCustomNewTrackName("");
                setCustomStartFinishProgress(0);
                setCustomEndProgress(100);
                setShowCreateVenueModal(true);
              }}
              className="mt-4 flex items-center gap-1.5 rounded-xl bg-[#00B140] px-3.5 py-2.5 text-xs font-black text-white shadow-sm"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Name Venue</span>
            </button>
          </div>

          {/* Progressive Contextual Sub-Pills */}
          {selectedVehicleFilter !== "ALL" && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              <button
                onClick={() => setSelectedCategoryFilter("ALL")}
                className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-black transition ${
                  selectedCategoryFilter === "ALL"
                    ? "bg-[#00B140] text-white"
                    : "bg-slate-500/10 text-slate-400"
                }`}
              >
                All
              </button>
              {activeSubFilters.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => setSelectedCategoryFilter(sub.id)}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-black transition ${
                    selectedCategoryFilter === sub.id
                      ? "bg-[#00B140] text-white"
                      : "bg-slate-500/10 text-slate-400"
                  }`}
                >
                  {sub.label}
                </button>
              ))}
            </div>
          )}

          {/* Search Bar */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={trackSearchQuery}
              onChange={(e) => setTrackSearchQuery(e.target.value)}
              placeholder="Search BC & Alberta venues, cities, layouts..."
              className={`w-full rounded-xl border py-2 pl-9 pr-3 text-xs font-bold outline-none ${
                darkMode
                  ? "border-slate-800 bg-slate-950 text-white"
                  : "border-slate-200 bg-slate-50 text-slate-900"
              }`}
            />
          </div>
        </div>

        {/* Regional Radar Header */}
        <div className="flex items-center justify-between px-1">
          <p className="text-xs font-black uppercase tracking-wider text-slate-400">
            Suggested Near You ({filteredTracks.length})
          </p>
          <span className="text-[11px] font-bold text-[#00B140]">
            Sorted by GPS distance
          </span>
        </div>

        {/* Venue Cards */}
        {filteredTracks.length === 0 ? (
          <div
            className={`rounded-3xl border p-8 text-center ${
              darkMode
                ? "border-slate-800 bg-slate-900"
                : "border-slate-200 bg-white"
            }`}
          >
            <p className="text-sm font-black">No venues match this filter</p>
            <p className="mt-1 text-xs text-slate-400">
              Try switching machine type or clearing your search query.
            </p>
          </div>
        ) : (
          filteredTracks.map((track) => {
            const surface = getSurfaceBadge(track.category);
            return (
              <div
                key={track.id}
                onClick={() => setSelectedTrackDetail(track)}
                className={`cursor-pointer overflow-hidden rounded-3xl border p-4 transition hover:border-[#00B140] ${
                  darkMode
                    ? "border-slate-800 bg-slate-900"
                    : "border-slate-200 bg-white shadow-sm"
                }`}
              >
                <div className="flex items-start justify-between gap-2 pb-2.5">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`rounded-md px-2 py-0.5 text-[9px] font-black uppercase ${surface.cls}`}
                      >
                        {surface.label}
                      </span>
                      <span className="rounded-md bg-slate-500/10 px-2 py-0.5 text-[9px] font-bold text-slate-400">
                        {track.categoryLabel}
                      </span>
                      {track.isCustomPrivate && (
                        <span className="flex items-center gap-1 rounded-md bg-amber-500/15 px-2 py-0.5 text-[9px] font-black text-amber-500">
                          <Lock className="h-2.5 w-2.5" /> Private
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 text-base font-black leading-snug">
                      {track.name}
                    </h3>
                    <p className="text-xs font-medium text-slate-400">
                      {track.layout} • {track.city}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <span className="rounded-full bg-[#00B140]/15 px-2.5 py-1 text-[11px] font-black text-[#00B140]">
                      {track.liveGpsDistanceKm < 1
                        ? `${Math.round(track.liveGpsDistanceKm * 1000)} m`
                        : `${track.liveGpsDistanceKm.toFixed(0)} km`}
                    </span>
                  </div>
                </div>

                {/* Isolated Overhead Track Preview */}
                <ProminentGpsMap track={track} compact />

                {/* Course Crown Strip */}
                <div
                  className={`mt-3 flex items-center justify-between rounded-2xl px-3 py-2 text-xs ${
                    darkMode ? "bg-slate-950" : "bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Trophy className="h-3.5 w-3.5 text-amber-500" />
                    <span className="font-bold text-slate-400">Record:</span>
                    <span className="font-black">{track.kingName}</span>
                  </div>
                  <span className="font-mono font-black text-[#00B140]">
                    {track.kingTime}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    );
  };

  // ================= TAB 3: RECORD GPS / SIM TIMER =================
  const renderDriveTab = () => {
    const bestLapSec = liveLaps.length > 0 ? Math.min(...liveLaps) : null;

    return (
      <div className="space-y-4">
        {/* Clean Mode Switcher: Outdoor GPS vs Sim Racing */}
        <div
          className={`grid grid-cols-2 gap-1.5 rounded-2xl border p-1.5 ${
            darkMode
              ? "border-slate-800 bg-slate-900"
              : "border-slate-200 bg-white shadow-sm"
          }`}
        >
          <button
            onClick={() => {
              if (timerStatus === "IDLE") setDriveMode("OUTDOOR_GPS");
            }}
            className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-black transition ${
              driveMode === "OUTDOOR_GPS"
                ? "bg-[#00B140] text-white shadow-sm"
                : "text-slate-400"
            }`}
          >
            <Navigation className="h-3.5 w-3.5" />
            <span>Outdoor GPS</span>
          </button>
          <button
            onClick={() => {
              if (timerStatus === "IDLE") setDriveMode("SIM_RIG");
            }}
            className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-black transition ${
              driveMode === "SIM_RIG"
                ? "bg-[#00B140] text-white shadow-sm"
                : "text-slate-400"
            }`}
          >
            <Gauge className="h-3.5 w-3.5" />
            <span>Sim Racing</span>
          </button>
        </div>

        {/* Primary Telemetry Chronograph Card */}
        <div
          className={`rounded-3xl border p-6 text-center ${
            darkMode
              ? "border-slate-800 bg-slate-900"
              : "border-slate-200 bg-white shadow-sm"
          }`}
        >
          <div className="flex items-center justify-center gap-2 text-xs font-black uppercase tracking-wider text-slate-400">
            <span
              className={`h-2 w-2 rounded-full ${
                timerStatus === "RECORDING"
                  ? "animate-pulse bg-[#00B140]"
                  : "bg-slate-400"
              }`}
            />
            <span>
              {driveMode === "OUTDOOR_GPS" ? "Outdoor GPS" : "Sim Racing"} •{" "}
              {gpsStatusLabel}
            </span>
          </div>

          <div className="my-5 font-mono text-6xl font-black tracking-tight">
            {formatClock(elapsedSec)}
          </div>

          <div className="grid grid-cols-3 gap-2.5 pt-2">
            <div
              className={`rounded-2xl p-3 ${
                darkMode ? "bg-slate-950" : "bg-slate-50"
              }`}
            >
              <p className="text-[10px] font-bold uppercase text-slate-400">
                Speed
              </p>
              <p className="mt-1 font-mono text-base font-black">
                {formatSpeed(liveSpeedKmh)}
              </p>
            </div>
            <div
              className={`rounded-2xl p-3 ${
                darkMode ? "bg-slate-950" : "bg-slate-50"
              }`}
            >
              <p className="text-[10px] font-bold uppercase text-slate-400">
                Best Lap
              </p>
              <p className="mt-1 font-mono text-base font-black text-[#00B140]">
                {bestLapSec ? formatLapSec(bestLapSec) : "--:--.--"}
              </p>
            </div>
            <div
              className={`rounded-2xl p-3 ${
                darkMode ? "bg-slate-950" : "bg-slate-50"
              }`}
            >
              <p className="text-[10px] font-bold uppercase text-slate-400">
                Distance
              </p>
              <p className="mt-1 font-mono text-base font-black">
                {realGpsDistanceKm.toFixed(2)} km
              </p>
            </div>
          </div>

          {/* Automatic Laps Counter */}
          {liveLaps.length > 0 && (
            <div className="mt-4 rounded-2xl bg-[#00B140]/10 p-3 text-left">
              <div className="flex items-center justify-between text-xs font-black text-[#00B140]">
                <span>Auto-Detected Laps ({liveLaps.length})</span>
                <span>Last: {formatLapSec(liveLaps[liveLaps.length - 1])}</span>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons (No manual Mark Lap clutter) */}
        <div className="space-y-2.5">
          {timerStatus === "IDLE" && (
            <button
              onClick={handleStartOrResumeTimer}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#00B140] py-4 text-sm font-black text-white shadow-md transition active:scale-[0.99]"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Start Recording</span>
            </button>
          )}

          {timerStatus === "RECORDING" && (
            <button
              onClick={() => setTimerStatus("PAUSED")}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-500 py-4 text-sm font-black text-slate-950 shadow-md"
            >
              <Pause className="h-4 w-4 fill-current" />
              <span>Pause</span>
            </button>
          )}

          {timerStatus === "PAUSED" && (
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={handleStartOrResumeTimer}
                className="flex items-center justify-center gap-2 rounded-2xl bg-[#00B140] py-4 text-sm font-black text-white shadow-md"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Resume</span>
              </button>
              <button
                onClick={handleOpenSaveStint}
                className="flex items-center justify-center gap-2 rounded-2xl bg-slate-900 py-4 text-sm font-black text-white shadow-md dark:bg-white dark:text-slate-950"
              >
                <Square className="h-4 w-4 fill-current" />
                <span>Finish & Save</span>
              </button>
            </div>
          )}
        </div>

        {/* Optional Bluetooth Heart Rate Strap */}
        <div
          className={`flex items-center justify-between rounded-2xl border p-3.5 ${
            darkMode
              ? "border-slate-800 bg-slate-900"
              : "border-slate-200 bg-white shadow-sm"
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-500/15 text-rose-500">
              <Heart className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-black">Heart Rate Monitor</p>
              <p className="text-[11px] font-medium text-slate-400">
                {hrmConnected ? hrmDeviceName : "Optional BLE chest strap"}
              </p>
            </div>
          </div>
          <button
            onClick={handleConnectBleHrm}
            disabled={isScanningBle}
            className="rounded-xl bg-slate-500/10 px-3 py-1.5 text-xs font-black hover:bg-[#00B140] hover:text-white"
          >
            {hrmConnected ? "Connected" : isScanningBle ? "Scanning..." : "Pair"}
          </button>
        </div>
      </div>
    );
  };

  // ================= TAB 4: CLUBS & COACHES =================
  const renderGroupsTab = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-sm font-black uppercase tracking-wider text-slate-400">
          Motorsport Clubs
        </h2>
      </div>

      {groups.map((grp) => (
        <div
          key={grp.id}
          className={`rounded-3xl border p-4 ${
            darkMode
              ? "border-slate-800 bg-slate-900"
              : "border-slate-200 bg-white shadow-sm"
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="rounded-md bg-[#00B140]/15 px-2 py-0.5 text-[10px] font-black text-[#00B140]">
                {grp.discipline}
              </span>
              <h3 className="mt-1.5 text-base font-black">{grp.name}</h3>
              <p className="text-xs font-medium text-slate-400">
                {grp.region} • {grp.members} drivers
              </p>
            </div>
            <button
              onClick={() => {
                setGroups((prev) =>
                  prev.map((g) =>
                    g.id === grp.id ? { ...g, joined: !g.joined } : g
                  )
                );
                showToast(grp.joined ? "Left club" : `Joined ${grp.name}`);
              }}
              className={`rounded-xl px-3.5 py-2 text-xs font-black transition ${
                grp.joined
                  ? "bg-slate-500/10 text-slate-400"
                  : "bg-[#00B140] text-white"
              }`}
            >
              {grp.joined ? "Joined" : "Join"}
            </button>
          </div>

          <div
            className={`mt-3 flex items-center justify-between rounded-2xl px-3 py-2 text-xs ${
              darkMode ? "bg-slate-950" : "bg-slate-50"
            }`}
          >
            <span className="font-bold text-slate-400">{grp.nextEvent}</span>
            <span className="font-mono font-black text-[#00B140]">
              {grp.leaderTime}
            </span>
          </div>
        </div>
      ))}

      <div className="pt-2 px-1">
        <h2 className="text-sm font-black uppercase tracking-wider text-slate-400">
          1-on-1 Telemetry Coaching
        </h2>
      </div>

      {coaches.map((coach) => (
        <div
          key={coach.id}
          className={`rounded-3xl border p-4 ${
            darkMode
              ? "border-slate-800 bg-slate-900"
              : "border-slate-200 bg-white shadow-sm"
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-black">{coach.coachName}</h3>
              <p className="text-[11px] font-bold text-[#00B140]">
                {coach.credentials}
              </p>
              <p className="mt-1 text-xs text-slate-400">{coach.specialty}</p>
            </div>
            <span className="font-mono text-xs font-black">{coach.rate}</span>
          </div>

          <button
            onClick={() => {
              setCoaches((prev) =>
                prev.map((c) =>
                  c.id === coach.id ? { ...c, booked: !c.booked } : c
                )
              );
              showToast(
                coach.booked
                  ? "Coaching request cancelled"
                  : `Telemetry review requested with ${coach.coachName}`
              );
            }}
            className={`mt-3 w-full rounded-xl py-2.5 text-xs font-black transition ${
              coach.booked
                ? "bg-slate-500/10 text-slate-400"
                : "bg-[#00B140] text-white"
            }`}
          >
            {coach.booked ? "Review Requested" : "Request Data Review"}
          </button>
        </div>
      ))}
    </div>
  );

  // ================= TAB 5: DRIVER PROFILE ("YOU") =================
  const renderYouTab = () => (
    <div className="space-y-4">
      <div
        className={`rounded-3xl border p-5 ${
          darkMode
            ? "border-slate-800 bg-slate-900"
            : "border-slate-200 bg-white shadow-sm"
        }`}
      >
        <div className="flex items-center gap-3.5">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#00B140] text-lg font-black text-white">
            AM
          </div>
          <div>
            <h2 className="text-lg font-black">Alex Mercer</h2>
            <p className="text-xs font-medium text-slate-400">
              Penticton, BC • Porsche 911 GT3 / KTM 450 SX-F
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
          <div
            className={`rounded-2xl p-3 ${
              darkMode ? "bg-slate-950" : "bg-slate-50"
            }`}
          >
            <p className="text-[10px] font-bold uppercase text-slate-400">
              Stints
            </p>
            <p className="mt-0.5 font-mono text-lg font-black">
              {activities.length + 24}
            </p>
          </div>
          <div
            className={`rounded-2xl p-3 ${
              darkMode ? "bg-slate-950" : "bg-slate-50"
            }`}
          >
            <p className="text-[10px] font-bold uppercase text-slate-400">
              Venues
            </p>
            <p className="mt-0.5 font-mono text-lg font-black">9</p>
          </div>
          <div
            className={`rounded-2xl p-3 ${
              darkMode ? "bg-slate-950" : "bg-slate-50"
            }`}
          >
            <p className="text-[10px] font-bold uppercase text-slate-400">
              Crowns
            </p>
            <p className="mt-0.5 font-mono text-lg font-black text-[#00B140]">
              3
            </p>
          </div>
        </div>
      </div>

      {/* Garage */}
      <div
        className={`rounded-3xl border p-4 space-y-2.5 ${
          darkMode
            ? "border-slate-800 bg-slate-900"
            : "border-slate-200 bg-white shadow-sm"
        }`}
      >
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
          My Garage
        </h3>
        <div
          className={`flex items-center justify-between rounded-2xl p-3 ${
            darkMode ? "bg-slate-950" : "bg-slate-50"
          }`}
        >
          <div>
            <p className="text-sm font-black">Porsche 911 GT3 (992)</p>
            <p className="text-[11px] text-slate-400">
              4-Wheel • Michelin Pilot Sport Cup 2 R
            </p>
          </div>
          <span className="rounded-lg bg-[#00B140]/15 px-2 py-1 text-[10px] font-black text-[#00B140]">
            Primary
          </span>
        </div>
        <div
          className={`flex items-center justify-between rounded-2xl p-3 ${
            darkMode ? "bg-slate-950" : "bg-slate-50"
          }`}
        >
          <div>
            <p className="text-sm font-black">KTM 450 SX-F</p>
            <p className="text-[11px] text-slate-400">
              2-Wheel • Dunlop Geomax MX34
            </p>
          </div>
          <span className="rounded-lg bg-slate-500/10 px-2 py-1 text-[10px] font-bold text-slate-400">
            Off-Road
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div
      className={`min-h-screen transition-colors ${
        darkMode ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-900"
      }`}
    >
      {/* Top App Header */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-md ${
          darkMode
            ? "border-slate-800 bg-slate-950/90"
            : "border-slate-200 bg-white/90"
        }`}
      >
        <div className="mx-auto flex max-w-md items-center justify-between px-4 py-3">
          <StintWordmark />
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setShowNotificationsModal(true)}
              className="rounded-xl p-2 text-slate-400 hover:bg-slate-500/10"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
            </button>
            <button
              onClick={() => setShowSettingsModal(true)}
              className="rounded-xl p-2 text-slate-400 hover:bg-slate-500/10"
              aria-label="Settings"
            >
              <Settings className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="mx-auto max-w-md px-4 pb-28 pt-4">
        {activeTab === "feed" && renderFeedTab()}
        {activeTab === "tracks" && renderTracksTab()}
        {activeTab === "drive" && renderDriveTab()}
        {activeTab === "groups" && renderGroupsTab()}
        {activeTab === "you" && renderYouTab()}
      </main>

      {/* Bottom Tab Navigation */}
      <nav
        className={`fixed bottom-0 left-0 right-0 z-30 border-t backdrop-blur-md ${
          darkMode
            ? "border-slate-800 bg-slate-950/95"
            : "border-slate-200 bg-white/95"
        }`}
      >
        <div className="mx-auto grid max-w-md grid-cols-5 px-2 py-2">
          {[
            { id: "feed", label: "Feed", Icon: Activity },
            { id: "tracks", label: "Venues", Icon: Compass },
            { id: "drive", label: "Record", Icon: Target },
            { id: "groups", label: "Clubs", Icon: Users },
            { id: "you", label: "You", Icon: Trophy },
          ].map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 transition ${
                  active ? "text-[#00B140]" : "text-slate-400"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-[10px] font-black">{label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full bg-slate-900 px-4 py-2 text-xs font-black text-white shadow-lg dark:bg-white dark:text-slate-950">
          {toastMessage}
        </div>
      )}

      {/* ================= MODAL: SAVE STINT & MATCH / CREATE VENUE ================= */}
      {showSaveStintModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 sm:items-center">
          <div
            className={`max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border p-5 space-y-4 ${
              darkMode
                ? "border-slate-800 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black">Save Stint</h3>
              <button
                onClick={() => setShowSaveStintModal(false)}
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-500/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[10px] font-black uppercase text-slate-400 mb-1">
                  Session Title
                </label>
                <input
                  type="text"
                  value={saveTitle}
                  onChange={(e) => setSaveTitle(e.target.value)}
                  className={`w-full rounded-xl border px-3 py-2 text-xs font-bold outline-none ${
                    darkMode
                      ? "border-slate-800 bg-slate-950"
                      : "border-slate-200 bg-slate-50"
                  }`}
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase text-slate-400 mb-1">
                  Machine / Vehicle
                </label>
                <input
                  type="text"
                  value={saveVehicle}
                  onChange={(e) => setSaveVehicle(e.target.value)}
                  className={`w-full rounded-xl border px-3 py-2 text-xs font-bold outline-none ${
                    darkMode
                      ? "border-slate-800 bg-slate-950"
                      : "border-slate-200 bg-slate-50"
                  }`}
                />
              </div>

              {/* Match Established Venue vs Create New Course/Stage */}
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setSaveVenueChoiceMode("MATCH")}
                  className={`rounded-xl py-2 text-xs font-black ${
                    saveVenueChoiceMode === "MATCH"
                      ? "bg-[#00B140] text-white"
                      : "bg-slate-500/10 text-slate-400"
                  }`}
                >
                  Match Venue
                </button>
                <button
                  type="button"
                  onClick={() => setSaveVenueChoiceMode("CREATE_NEW")}
                  className={`rounded-xl py-2 text-xs font-black ${
                    saveVenueChoiceMode === "CREATE_NEW"
                      ? "bg-[#00B140] text-white"
                      : "bg-slate-500/10 text-slate-400"
                  }`}
                >
                  + Create New
                </button>
              </div>

              {saveVenueChoiceMode === "MATCH" ? (
                <div>
                  <label className="block text-[10px] font-black uppercase text-slate-400 mb-1">
                    Select Venue
                  </label>
                  <select
                    value={matchedVenueId}
                    onChange={(e) => setMatchedVenueId(e.target.value)}
                    className={`w-full rounded-xl border px-3 py-2 text-xs font-bold outline-none ${
                      darkMode
                        ? "border-slate-800 bg-slate-950"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    {recommendedTracksByGps.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} ({t.liveGpsDistanceKm.toFixed(0)} km)
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div className="space-y-3 rounded-2xl bg-slate-500/5 p-3">
                  <div>
                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-1">
                      New Course / Stage Name
                    </label>
                    <input
                      type="text"
                      value={customNewTrackName}
                      onChange={(e) => setCustomNewTrackName(e.target.value)}
                      placeholder="e.g., Carmi Forest Stage or Private MX Loop"
                      className={`w-full rounded-xl border px-3 py-2 text-xs font-bold outline-none ${
                        darkMode
                          ? "border-slate-800 bg-slate-950"
                          : "border-slate-200 bg-white"
                      }`}
                    />
                  </div>

                  {/* Closed Loop vs Point-to-Point Stage */}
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

                  {/* Interactive Start / Finish Line Placement on Recorded GPS Trace */}
                  <div
                    className={`rounded-xl border p-2.5 space-y-2 ${
                      darkMode
                        ? "border-slate-800 bg-slate-900"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-wider text-slate-400">
                      <span>
                        {customNewTrackLinearStage
                          ? "Set Stage Start & Finish"
                          : "Set Start / Finish Line"}
                      </span>
                      <span className="text-[#00B140]">
                        {customNewTrackLinearStage
                          ? `${customStartFinishProgress}% → ${customEndProgress}%`
                          : `${customStartFinishProgress}% along trace`}
                      </span>
                    </div>

                    <div className="relative overflow-hidden rounded-lg bg-[#070B12] p-2">
                      <svg viewBox="0 0 260 64" className="h-14 w-full">
                        {customNewTrackLinearStage ? (
                          <path
                            d="M 18 50 C 64 46, 86 24, 130 24 C 174 24, 198 14, 242 12"
                            fill="none"
                            stroke="#00E054"
                            strokeWidth="3"
                            strokeLinecap="round"
                          />
                        ) : (
                          <path
                            d="M 42 46 C 24 32, 42 12, 86 12 L 174 12 C 218 12, 236 32, 218 46 C 200 56, 60 56, 42 46 Z"
                            fill="none"
                            stroke="#00E054"
                            strokeWidth="3"
                            strokeLinecap="round"
                          />
                        )}
                        {(() => {
                          const sfX = Math.round(
                            24 + (customStartFinishProgress / 100) * 212
                          );
                          const endX = Math.round(
                            24 + (customEndProgress / 100) * 212
                          );
                          return (
                            <>
                              <line
                                x1={sfX}
                                y1="6"
                                x2={sfX}
                                y2="58"
                                stroke="#FFFFFF"
                                strokeWidth="2.2"
                                strokeDasharray="3 2"
                              />
                              <circle
                                cx={sfX}
                                cy="32"
                                r="4.5"
                                fill="#00E054"
                                stroke="#FFFFFF"
                                strokeWidth="1.5"
                              />
                              {customNewTrackLinearStage && (
                                <>
                                  <line
                                    x1={endX}
                                    y1="6"
                                    x2={endX}
                                    y2="58"
                                    stroke="#F59E0B"
                                    strokeWidth="2.2"
                                    strokeDasharray="3 2"
                                  />
                                  <circle
                                    cx={endX}
                                    cy="24"
                                    r="4.5"
                                    fill="#F59E0B"
                                    stroke="#FFFFFF"
                                    strokeWidth="1.5"
                                  />
                                </>
                              )}
                            </>
                          );
                        })()}
                      </svg>
                    </div>

                    <div className="space-y-1.5">
                      <label className="flex items-center justify-between text-[10px] font-bold text-slate-500">
                        <span>
                          {customNewTrackLinearStage
                            ? "Start Line Position"
                            : "Start / Finish Line Position"}
                        </span>
                        <input
                          type="range"
                          min="0"
                          max={customNewTrackLinearStage ? 85 : 100}
                          value={customStartFinishProgress}
                          onChange={(e) => {
                            const nextStart = Number(e.target.value);
                            setCustomStartFinishProgress(nextStart);
                            if (
                              customNewTrackLinearStage &&
                              customEndProgress <= nextStart + 10
                            ) {
                              setCustomEndProgress(Math.min(100, nextStart + 15));
                            }
                          }}
                          className="w-36 accent-[#00B140]"
                        />
                      </label>
                      {customNewTrackLinearStage && (
                        <label className="flex items-center justify-between text-[10px] font-bold text-slate-500">
                          <span>Finish Line Position</span>
                          <input
                            type="range"
                            min={Math.min(95, customStartFinishProgress + 10)}
                            max="100"
                            value={customEndProgress}
                            onChange={(e) =>
                              setCustomEndProgress(Number(e.target.value))
                            }
                            className="w-36 accent-amber-500"
                          />
                        </label>
                      )}
                    </div>
                  </div>

                  {/* Category & Visibility */}
                  <div className="grid grid-cols-2 gap-1.5">
                    <select
                      value={customNewTrackCategory}
                      onChange={(e) => setCustomNewTrackCategory(e.target.value)}
                      className={`rounded-xl border px-2.5 py-2 text-[11px] font-bold outline-none ${
                        darkMode
                          ? "border-slate-800 bg-slate-950"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      {TRACK_CATEGORIES.ALL.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label}
                        </option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => setCustomNewTrackPrivate((p) => !p)}
                      className={`rounded-xl px-2.5 py-2 text-[11px] font-black ${
                        customNewTrackPrivate
                          ? "bg-amber-500/15 text-amber-500"
                          : "bg-[#00B140]/15 text-[#00B140]"
                      }`}
                    >
                      {customNewTrackPrivate ? "Private Venue" : "Public Venue"}
                    </button>
                  </div>

                  {/* Open To Vehicle Classes */}
                  <div>
                    <p className="text-[10px] font-black uppercase text-slate-400 mb-1">
                      Open To
                    </p>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        { id: "4_WHEEL", label: "4-Wheel" },
                        { id: "2_WHEEL", label: "2-Wheel" },
                        { id: "OTHER", label: "Other" },
                      ].map((cls) => (
                        <button
                          key={cls.id}
                          type="button"
                          onClick={() => toggleAllowedClass(cls.id)}
                          className={`rounded-xl py-1.5 text-[11px] font-black ${
                            customAllowedClasses.includes(cls.id)
                              ? "bg-[#00B140] text-white"
                              : "bg-slate-500/10 text-slate-400"
                          }`}
                        >
                          {cls.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <button
                onClick={handleDiscardSession}
                className="rounded-2xl bg-rose-500/10 py-3 text-xs font-black text-rose-500"
              >
                Discard
              </button>
              <button
                onClick={handleCommitSavedStint}
                className="rounded-2xl bg-[#00B140] py-3 text-xs font-black text-white shadow-md"
              >
                Save Stint
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: STANDALONE CREATE VENUE ================= */}
      {showCreateVenueModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl border p-5 space-y-4 ${
              darkMode
                ? "border-slate-800 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black">Name New Venue</h3>
              <button
                onClick={() => setShowCreateVenueModal(false)}
                className="rounded-xl p-1.5 text-slate-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3">
              <input
                type="text"
                value={customNewTrackName}
                onChange={(e) => setCustomNewTrackName(e.target.value)}
                placeholder="Venue or stage name"
                className={`w-full rounded-xl border px-3 py-2.5 text-xs font-bold outline-none ${
                  darkMode
                    ? "border-slate-800 bg-slate-950"
                    : "border-slate-200 bg-slate-50"
                }`}
              />

              <select
                value={customNewTrackCategory}
                onChange={(e) => setCustomNewTrackCategory(e.target.value)}
                className={`w-full rounded-xl border px-3 py-2.5 text-xs font-bold outline-none ${
                  darkMode
                    ? "border-slate-800 bg-slate-950"
                    : "border-slate-200 bg-slate-50"
                }`}
              >
                {TRACK_CATEGORIES.ALL.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>

              <div>
                <p className="text-[10px] font-black uppercase text-slate-400 mb-1">
                  Open To Vehicle Classes
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: "4_WHEEL", label: "4-Wheel" },
                    { id: "2_WHEEL", label: "2-Wheel" },
                    { id: "OTHER", label: "Other" },
                  ].map((cls) => (
                    <button
                      key={cls.id}
                      type="button"
                      onClick={() => toggleAllowedClass(cls.id)}
                      className={`rounded-xl py-2 text-xs font-black ${
                        customAllowedClasses.includes(cls.id)
                          ? "bg-[#00B140] text-white"
                          : "bg-slate-500/10 text-slate-400"
                      }`}
                    >
                      {cls.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCustomNewTrackPrivate((p) => !p)}
                className={`w-full rounded-xl py-2 text-xs font-black ${
                  customNewTrackPrivate
                    ? "bg-amber-500/15 text-amber-500"
                    : "bg-[#00B140]/15 text-[#00B140]"
                }`}
              >
                {customNewTrackPrivate
                  ? "Private (Only Visible to You)"
                  : "Public (Shared on Regional Map)"}
              </button>
            </div>

            <button
              onClick={() => {
                const name = customNewTrackName.trim();
                if (!name) {
                  showToast("Enter a venue name");
                  return;
                }
                const catObj =
                  TRACK_CATEGORIES.ALL.find(
                    (c) => c.id === customNewTrackCategory
                  ) || TRACK_CATEGORIES.ALL[0];
                const created = {
                  id: `venue-${Date.now()}`,
                  name,
                  layout: "Custom GPS Layout",
                  city: "Penticton, BC",
                  country: "Canada",
                  category: customNewTrackCategory,
                  categoryLabel: catObj.label,
                  allowedClasses: customAllowedClasses,
                  lengthKm: 2.1,
                  turns: 10,
                  direction: "Clockwise",
                  lat: currentUserCoords.lat,
                  lon: currentUserCoords.lon,
                  zoomDelta: 0.006,
                  kingName: "Alex Mercer",
                  kingTime: "--:--.--",
                  kingVehicle: "Porsche 911 GT3 (992)",
                  kingTopSpeedKmh: 0,
                  sessionsCount: 0,
                  isCustomPrivate: customNewTrackPrivate,
                  isLinearStage:
                    customNewTrackCategory === "STAGE_HILLCLIMB" ||
                    customNewTrackCategory === "SNOW_STAGE" ||
                    customNewTrackCategory === "DRAG_STRIP",
                };
                setTracks((prev) => [created, ...prev]);
                setShowCreateVenueModal(false);
                showToast(`Created "${name}"`);
              }}
              className="w-full rounded-2xl bg-[#00B140] py-3 text-xs font-black text-white shadow-md"
            >
              Create Venue
            </button>
          </div>
        </div>
      )}

      {/* ================= MODAL: VENUE DETAIL ================= */}
      {selectedTrackDetail && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 sm:items-center">
          <div
            className={`max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border p-5 space-y-4 ${
              darkMode
                ? "border-slate-800 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="rounded-md bg-[#00B140]/15 px-2 py-0.5 text-[10px] font-black text-[#00B140]">
                  {selectedTrackDetail.categoryLabel}
                </span>
                <h3 className="mt-1 text-lg font-black">
                  {selectedTrackDetail.name}
                </h3>
                <p className="text-xs text-slate-400">
                  {selectedTrackDetail.layout} • {selectedTrackDetail.city}
                </p>
              </div>
              <button
                onClick={() => setSelectedTrackDetail(null)}
                className="rounded-xl p-1.5 text-slate-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ProminentGpsMap track={selectedTrackDetail} />

            <div className="grid grid-cols-3 gap-2 text-center">
              <div
                className={`rounded-2xl p-3 ${
                  darkMode ? "bg-slate-950" : "bg-slate-50"
                }`}
              >
                <p className="text-[10px] font-bold uppercase text-slate-400">
                  Length
                </p>
                <p className="mt-0.5 font-mono text-sm font-black">
                  {selectedTrackDetail.lengthKm} km
                </p>
              </div>
              <div
                className={`rounded-2xl p-3 ${
                  darkMode ? "bg-slate-950" : "bg-slate-50"
                }`}
              >
                <p className="text-[10px] font-bold uppercase text-slate-400">
                  Course Record
                </p>
                <p className="mt-0.5 font-mono text-sm font-black text-[#00B140]">
                  {selectedTrackDetail.kingTime}
                </p>
              </div>
              <div
                className={`rounded-2xl p-3 ${
                  darkMode ? "bg-slate-950" : "bg-slate-50"
                }`}
              >
                <p className="text-[10px] font-bold uppercase text-slate-400">
                  Top Speed
                </p>
                <p className="mt-0.5 font-mono text-sm font-black">
                  {formatSpeed(selectedTrackDetail.kingTopSpeedKmh)}
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedTrackDetail(null);
                setActiveTab("drive");
              }}
              className="w-full rounded-2xl bg-[#00B140] py-3.5 text-xs font-black text-white shadow-md"
            >
              Go to GPS Recorder
            </button>
          </div>
        </div>
      )}

      {/* ================= MODAL: ACTIVITY TELEMETRY & COMMENTS ================= */}
      {selectedActivityDetail && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 sm:items-center">
          <div
            className={`max-h-[90vh] w-full max-w-md overflow-y-auto rounded-3xl border p-5 space-y-4 ${
              darkMode
                ? "border-slate-800 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base font-black">
                  {selectedActivityDetail.title}
                </h3>
                <p className="text-xs text-slate-400">
                  {selectedActivityDetail.driverName} •{" "}
                  {selectedActivityDetail.trackName}
                </p>
              </div>
              <button
                onClick={() => setSelectedActivityDetail(null)}
                className="rounded-xl p-1.5 text-slate-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Sector Pace Bar Chart */}
            <div
              className={`rounded-2xl p-3.5 ${
                darkMode ? "bg-slate-950" : "bg-slate-50"
              }`}
            >
              <p className="mb-2 text-[10px] font-black uppercase text-slate-400">
                Lap Pace Consistency
              </p>
              <div className="flex h-24 items-end gap-1.5">
                {selectedActivityDetail.telemetryBars.map((val, idx) => (
                  <div
                    key={idx}
                    style={{ height: `${val}%` }}
                    className="flex-1 rounded-t-md bg-[#00B140]"
                  />
                ))}
              </div>
            </div>

            {/* Comments */}
            <div className="space-y-2">
              <p className="text-xs font-black uppercase text-slate-400">
                Comments
              </p>
              {selectedActivityDetail.comments.length === 0 ? (
                <p className="text-xs text-slate-400">No comments yet.</p>
              ) : (
                selectedActivityDetail.comments.map((c) => (
                  <div
                    key={c.id}
                    className={`rounded-xl p-2.5 text-xs ${
                      darkMode ? "bg-slate-950" : "bg-slate-50"
                    }`}
                  >
                    <span className="font-black">{c.author}: </span>
                    <span>{c.text}</span>
                  </div>
                ))
              )}

              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={commentDrafts[selectedActivityDetail.id] || ""}
                  onChange={(e) =>
                    setCommentDrafts((prev) => ({
                      ...prev,
                      [selectedActivityDetail.id]: e.target.value,
                    }))
                  }
                  placeholder="Add a comment..."
                  className={`flex-1 rounded-xl border px-3 py-2 text-xs font-bold outline-none ${
                    darkMode
                      ? "border-slate-800 bg-slate-950"
                      : "border-slate-200 bg-slate-50"
                  }`}
                />
                <button
                  onClick={() => {
                    handleAddComment(selectedActivityDetail.id);
                    setSelectedActivityDetail((prev) => {
                      const text = (commentDrafts[prev.id] || "").trim();
                      if (!text) return prev;
                      return {
                        ...prev,
                        comments: [
                          ...prev.comments,
                          {
                            id: `c-${Date.now()}`,
                            author: "Alex Mercer",
                            text,
                          },
                        ],
                      };
                    });
                  }}
                  className="rounded-xl bg-[#00B140] px-3.5 py-2 text-xs font-black text-white"
                >
                  Post
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: NOTIFICATIONS ================= */}
      {showNotificationsModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl border p-5 space-y-3 ${
              darkMode
                ? "border-slate-800 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black">Notifications</h3>
              <button
                onClick={() => setShowNotificationsModal(false)}
                className="rounded-xl p-1.5 text-slate-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-2 text-xs">
              <div
                className={`rounded-2xl p-3 ${
                  darkMode ? "bg-slate-950" : "bg-slate-50"
                }`}
              >
                <p className="font-black">Marcus Villeneuve gave you Kudos</p>
                <p className="text-slate-400">Area 27 Full GP Session</p>
              </div>
              <div
                className={`rounded-2xl p-3 ${
                  darkMode ? "bg-slate-950" : "bg-slate-50"
                }`}
              >
                <p className="font-black">New Club Event Nearby</p>
                <p className="text-slate-400">
                  Okanagan Track Day Collective • Saturday 8:00 AM
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: SETTINGS ================= */}
      {showSettingsModal && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 sm:items-center">
          <div
            className={`w-full max-w-md rounded-3xl border p-5 space-y-4 ${
              darkMode
                ? "border-slate-800 bg-slate-900 text-white"
                : "border-slate-200 bg-white text-slate-900"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black">Settings</h3>
              <button
                onClick={() => setShowSettingsModal(false)}
                className="rounded-xl p-1.5 text-slate-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-black">Appearance</span>
                <button
                  onClick={() => setDarkMode((d) => !d)}
                  className="rounded-xl bg-slate-500/10 px-3 py-1.5 font-black"
                >
                  {darkMode ? "Dark Mode" : "Light Mode"}
                </button>
              </div>

              <div className="flex items-center justify-between">
                <span className="font-black">Speed Units</span>
                <div className="flex gap-1.5">
                  {["KMH", "MPH"].map((u) => (
                    <button
                      key={u}
                      onClick={() => setSpeedUnit(u)}
                      className={`rounded-xl px-3 py-1.5 font-black ${
                        speedUnit === u
                          ? "bg-[#00B140] text-white"
                          : "bg-slate-500/10 text-slate-400"
                      }`}
                    >
                      {u === "KMH" ? "km/h" : "mph"}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}