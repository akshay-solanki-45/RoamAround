const sampleListings = [
  {
    "title": "Cozy Studio near Eiffel Tower",
    "description": "A charming studio apartment with a balcony view of the Eiffel Tower, perfect for couples.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=80" },
    "price": 120,
    "location": "Paris",
    "country": "France"
  },
  {
    "title": "Beachfront Villa with Pool",
    "description": "Luxury villa right on the beach with private pool and modern interiors.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80" },
    "price": 350,
    "location": "Malibu",
    "country": "USA"
  },
  {
    "title": "Traditional Ryokan Experience",
    "description": "Stay in a Japanese-style inn with tatami mats, futons, and hot spring baths.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80" },
    "price": 95,
    "location": "Kyoto",
    "country": "Japan"
  },
  {
    "title": "Rustic Cabin in the Woods",
    "description": "A peaceful log cabin surrounded by pine forests, ideal for nature lovers.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80" },
    "price": 80,
    "location": "Colorado",
    "country": "USA"
  },
  {
    "title": "Modern Apartment Downtown",
    "description": "Stylish apartment in the heart of the city with skyline views.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80" },
    "price": 150,
    "location": "Toronto",
    "country": "Canada"
  },
  {
    "title": "Santorini Cliffside Suite",
    "description": "Romantic suite with panoramic views of the caldera and sunset.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80" },
    "price": 220,
    "location": "Santorini",
    "country": "Greece"
  },
  {
    "title": "Safari Lodge Adventure",
    "description": "Stay close to wildlife in a luxury safari lodge with guided tours.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80" },
    "price": 300,
    "location": "Maasai Mara",
    "country": "Kenya"
  },
  {
    "title": "Historic Stone Cottage",
    "description": "Quaint stone cottage with fireplace and garden in the countryside.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80" },
    "price": 70,
    "location": "Cotswolds",
    "country": "UK"
  },
  {
    "title": "Skyline Penthouse",
    "description": "Luxury penthouse with rooftop terrace and panoramic city views.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80" },
    "price": 500,
    "location": "New York",
    "country": "USA"
  },
  {
    "title": "Desert Dome Stay",
    "description": "Unique dome house in the desert with stargazing opportunities.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80" },
    "price": 110,
    "location": "Joshua Tree",
    "country": "USA"
  },
  {
    "title": "Lakeview Treehouse Retreat",
    "description": "A cozy treehouse overlooking a serene lake, perfect for a romantic getaway.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1505843513577-22bb7d21e455?auto=format&fit=crop&w=1200&q=80" },
    "price": 130,
    "location": "Lake Tahoe",
    "country": "USA"
  },
  {
    "title": "Charming Canal Apartment",
    "description": "Bright apartment with large windows and views of Amsterdam’s iconic canals.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1517736996303-4eec4a66bb17?auto=format&fit=crop&w=1200&q=80" },
    "price": 160,
    "location": "Amsterdam",
    "country": "Netherlands"
  },
  {
    "title": "Mountain Chalet Escape",
    "description": "Rustic chalet with fireplace and balcony views of the Swiss Alps.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80" },
    "price": 250,
    "location": "Zermatt",
    "country": "Switzerland"
  },
  {
    "title": "Luxury Desert Camp",
    "description": "Stay in a glamorous desert tent with private dining and camel rides.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80" },
    "price": 180,
    "location": "Merzouga",
    "country": "Morocco"
  },
  {
    "title": "Tropical Bungalow Hideaway",
    "description": "Beachside bungalow surrounded by palm trees, steps away from turquoise waters.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80" },
    "price": 140,
    "location": "Phuket",
    "country": "Thailand"
  },
  {
    "title": "Historic Loft Apartment",
    "description": "Stylish loft in a converted warehouse with exposed brick and modern amenities.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80" },
    "price": 175,
    "location": "Berlin",
    "country": "Germany"
  },
  {
    "title": "Countryside Farm Stay",
    "description": "Experience rural life in a farmhouse with fresh produce and open fields.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80" },
    "price": 90,
    "location": "Punjab",
    "country": "India"
  },
  {
    "title": "Oceanfront Condo",
    "description": "Modern condo with balcony views of the Pacific Ocean and direct beach access.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80" },
    "price": 200,
    "location": "Honolulu",
    "country": "USA"
  },
  {
    "title": "Rainforest Eco Lodge",
    "description": "Sustainable lodge deep in the rainforest with guided nature walks.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80" },
    "price": 120,
    "location": "Costa Rica",
    "country": "Costa Rica"
  },
  {
    "title": "City Center Studio",
    "description": "Compact studio in the heart of the city, walking distance to major attractions.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80" },
    "price": 100,
    "location": "Barcelona",
    "country": "Spain"
  },
  {
    "title": "Clifftop Ocean Villa",
    "description": "A luxurious villa perched on a cliff with sweeping ocean views.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/clifftopvilla/400/300" },
    "price": 400,
    "location": "Bali",
    "country": "Indonesia"
  },
  {
    "title": "Countryside Vineyard Stay",
    "description": "Stay among rolling vineyards with wine tasting tours included.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/vineyardstay/400/300" },
    "price": 180,
    "location": "Tuscany",
    "country": "Italy"
  },
  {
    "title": "Urban Loft with Skyline View",
    "description": "Modern loft apartment with floor-to-ceiling windows overlooking the city.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/urbanloft/400/300" },
    "price": 220,
    "location": "Chicago",
    "country": "USA"
  },
  {
    "title": "Island Overwater Bungalow",
    "description": "Private bungalow built over turquoise waters with glass floor panels.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/overwaterbungalow/400/300" },
    "price": 500,
    "location": "Maldives",
    "country": "Maldives"
  },
  {
    "title": "Historic Colonial House",
    "description": "Elegant colonial-style home with antique furnishings and a lush garden.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/colonialhouse/400/300" },
    "price": 150,
    "location": "Cartagena",
    "country": "Colombia"
  },
  {
    "title": "Snowy Mountain Cabin",
    "description": "Cozy cabin with fireplace and ski-in/ski-out access.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/snowcabin/400/300" },
    "price": 200,
    "location": "Aspen",
    "country": "USA"
  },
  {
    "title": "Jungle Treehouse Escape",
    "description": "Elevated treehouse surrounded by lush jungle and wildlife sounds.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/jungletreehouse/400/300" },
    "price": 120,
    "location": "Ubud",
    "country": "Indonesia"
  },
  {
    "title": "Luxury Marina Apartment",
    "description": "Apartment with balcony overlooking yachts and the marina skyline.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/marinaapt/400/300" },
    "price": 260,
    "location": "Dubai",
    "country": "UAE"
  },
  {
    "title": "Rustic Desert Adobe",
    "description": "Traditional adobe house with rustic charm and desert views.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/adobehouse/400/300" },
    "price": 90,
    "location": "Santa Fe",
    "country": "USA"
  },
  {
    "title": "Secluded Forest Cottage",
    "description": "Hidden cottage surrounded by tall pines, perfect for solitude.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/forestcottage/400/300" },
    "price": 100,
    "location": "Oregon",
    "country": "USA"
  },
  {
    "title": "Modern Beach Condo",
    "description": "Stylish condo with direct beach access and oceanfront balcony.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/beachcondo/400/300" },
    "price": 210,
    "location": "Miami",
    "country": "USA"
  },
  {
    "title": "Traditional Stone House",
    "description": "Charming stone house with rustic interiors and mountain views.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/stonehouse/400/300" },
    "price": 130,
    "location": "Crete",
    "country": "Greece"
  },
  {
    "title": "City Penthouse with Rooftop Pool",
    "description": "Penthouse apartment featuring a private rooftop pool and lounge.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/rooftoppool/400/300" },
    "price": 600,
    "location": "Bangkok",
    "country": "Thailand"
  },
  {
    "title": "Eco-Friendly Bamboo Hut",
    "description": "Sustainable bamboo hut with open-air design and natural cooling.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/bamboohut/400/300" },
    "price": 80,
    "location": "Chiang Mai",
    "country": "Thailand"
  },
  {
    "title": "Luxury Ski Chalet",
    "description": "Spacious chalet with hot tub, fireplace, and mountain views.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/skichalet/400/300" },
    "price": 350,
    "location": "Chamonix",
    "country": "France"
  },
  {
    "title": "Historic Castle Stay",
    "description": "Live like royalty in a medieval castle with grand halls.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/castlestay/400/300" },
    "price": 700,
    "location": "Edinburgh",
    "country": "UK"
  },
  {
    "title": "Tropical Jungle Villa",
    "description": "Private villa surrounded by tropical gardens and infinity pool.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/junglevilla/400/300" },
    "price": 280,
    "location": "Bali",
    "country": "Indonesia"
  },
  {
    "title": "City Studio Apartment",
    "description": "Compact studio with modern amenities in the city center.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/citystudio2/400/300" },
    "price": 95,
    "location": "Madrid",
    "country": "Spain"
  },
  {
    "title": "Countryside Barn Conversion",
    "description": "Renovated barn with rustic charm and modern comforts.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/barnconversion/400/300" },
    "price": 160,
    "location": "Devon",
    "country": "UK"
  },
  {
    "title": "Island Cliffside Retreat",
    "description": "Secluded retreat with panoramic sea views and private terrace.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/cliffretreat/400/300" },
    "price": 300,
    "location": "Madeira",
    "country": "Portugal"
  },
  {
    "title": "Clifftop Ocean Villa",
    "description": "A luxurious villa perched on a cliff with sweeping ocean views.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/clifftopvilla/400/300" },
    "price": 400,
    "location": "Bali",
    "country": "Indonesia"
  },
  {
    "title": "Countryside Vineyard Stay",
    "description": "Stay among rolling vineyards with wine tasting tours included.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/vineyardstay/400/300" },
    "price": 180,
    "location": "Tuscany",
    "country": "Italy"
  },
  {
    "title": "Urban Loft with Skyline View",
    "description": "Modern loft apartment with floor-to-ceiling windows overlooking the city.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/urbanloft/400/300" },
    "price": 220,
    "location": "Chicago",
    "country": "USA"
  },
  {
    "title": "Island Overwater Bungalow",
    "description": "Private bungalow built over turquoise waters with glass floor panels.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/overwaterbungalow/400/300" },
    "price": 500,
    "location": "Maldives",
    "country": "Maldives"
  },
  {
    "title": "Historic Colonial House",
    "description": "Elegant colonial-style home with antique furnishings and a lush garden.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/colonialhouse/400/300" },
    "price": 150,
    "location": "Cartagena",
    "country": "Colombia"
  },
  {
    "title": "Snowy Mountain Cabin",
    "description": "Cozy cabin with fireplace and ski-in/ski-out access.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/snowcabin/400/300" },
    "price": 200,
    "location": "Aspen",
    "country": "USA"
  },
  {
    "title": "Jungle Treehouse Escape",
    "description": "Elevated treehouse surrounded by lush jungle and wildlife sounds.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/jungletreehouse/400/300" },
    "price": 120,
    "location": "Ubud",
    "country": "Indonesia"
  },
  {
    "title": "Luxury Marina Apartment",
    "description": "Apartment with balcony overlooking yachts and the marina skyline.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/marinaapt/400/300" },
    "price": 260,
    "location": "Dubai",
    "country": "UAE"
  },
  {
    "title": "Rustic Desert Adobe",
    "description": "Traditional adobe house with rustic charm and desert views.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/adobehouse/400/300" },
    "price": 90,
    "location": "Santa Fe",
    "country": "USA"
  },
  {
    "title": "Secluded Forest Cottage",
    "description": "Hidden cottage surrounded by tall pines, perfect for solitude.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/forestcottage/400/300" },
    "price": 100,
    "location": "Oregon",
    "country": "USA"
  },
  {
    "title": "Modern Beach Condo",
    "description": "Stylish condo with direct beach access and oceanfront balcony.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/beachcondo/400/300" },
    "price": 210,
    "location": "Miami",
    "country": "USA"
  },
  {
    "title": "Traditional Stone House",
    "description": "Charming stone house with rustic interiors and mountain views.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/stonehouse/400/300" },
    "price": 130,
    "location": "Crete",
    "country": "Greece"
  },
  {
    "title": "City Penthouse with Rooftop Pool",
    "description": "Penthouse apartment featuring a private rooftop pool and lounge.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/rooftoppool/400/300" },
    "price": 600,
    "location": "Bangkok",
    "country": "Thailand"
  },
  {
    "title": "Eco-Friendly Bamboo Hut",
    "description": "Sustainable bamboo hut with open-air design and natural cooling.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/bamboohut/400/300" },
    "price": 80,
    "location": "Chiang Mai",
    "country": "Thailand"
  },
  {
    "title": "Luxury Ski Chalet",
    "description": "Spacious chalet with hot tub, fireplace, and mountain views.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/skichalet/400/300" },
    "price": 350,
    "location": "Chamonix",
    "country": "France"
  },
  {
    "title": "Historic Castle Stay",
    "description": "Live like royalty in a medieval castle with grand halls.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/castlestay/400/300" },
    "price": 700,
    "location": "Edinburgh",
    "country": "UK"
  },
  {
    "title": "Tropical Jungle Villa",
    "description": "Private villa surrounded by tropical gardens and infinity pool.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/junglevilla/400/300" },
    "price": 280,
    "location": "Bali",
    "country": "Indonesia"
  },
  {
    "title": "City Studio Apartment",
    "description": "Compact studio with modern amenities in the city center.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/citystudio2/400/300" },
    "price": 95,
    "location": "Madrid",
    "country": "Spain"
  },
  {
    "title": "Countryside Barn Conversion",
    "description": "Renovated barn with rustic charm and modern comforts.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/barnconversion/400/300" },
    "price": 160,
    "location": "Devon",
    "country": "UK"
  },
  {
    "title": "Island Cliffside Retreat",
    "description": "Secluded retreat with panoramic sea views and private terrace.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/cliffretreat/400/300" },
    "price": 300,
    "location": "Madeira",
    "country": "Portugal"
  },
  {
    "title": "Velvet Garden House",
    "description": "Bright home with lush garden paths and a cozy reading nook.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80" },
    "price": 135,
    "location": "Marrakech",
    "country": "Morocco"
  },
  {
    "title": "Aurora Cabin Retreat",
    "description": "Warm cabin with northern lights views and private fire pit.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80" },
    "price": 170,
    "location": "Reykjavik",
    "country": "Iceland"
  },
  {
    "title": "Harbor View Loft",
    "description": "Modern loft overlooking the harbor with exposed beams and natural light.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80" },
    "price": 190,
    "location": "Sydney",
    "country": "Australia"
  },
  {
    "title": "Misty Highlands Cottage",
    "description": "Quaint cottage surrounded by green hills and quiet walking trails.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80" },
    "price": 115,
    "location": "Scottish Highlands",
    "country": "UK"
  },
  {
    "title": "Sunset Riverside Villa",
    "description": "Elegant villa with a riverside deck and outdoor dining area.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80" },
    "price": 320,
    "location": "Napa Valley",
    "country": "USA"
  },
  {
    "title": "Lakeside Glass House",
    "description": "Contemporary stay with dramatic lake views and floor-to-ceiling windows.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80" },
    "price": 240,
    "location": "Queenstown",
    "country": "New Zealand"
  },
  {
    "title": "Golden Hour Apartment",
    "description": "Stylish city apartment with sunset balconies and boutique interiors.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/goldenhour/400/300" },
    "price": 145,
    "location": "Lisbon",
    "country": "Portugal"
  },
  {
    "title": "Cedar Forest Hideout",
    "description": "Peaceful hideout tucked within cedar trees and mountain air.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/cedarhideout/400/300" },
    "price": 125,
    "location": "Vancouver Island",
    "country": "Canada"
  },
  {
    "title": "Marina Breeze Suite",
    "description": "Sleek suite with marina views and a private lounge terrace.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/marinabreeze/400/300" },
    "price": 230,
    "location": "Antalya",
    "country": "Turkey"
  },
  {
    "title": "Butterfly Garden Cottage",
    "description": "Charming cottage surrounded by flowers, herbs, and quiet gardens.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80" },
    "price": 110,
    "location": "Provence",
    "country": "France"
  },
  {
    "title": "Oceanview Casita",
    "description": "Cozy casita with open terraces and beautiful sea breeze all day.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80" },
    "price": 155,
    "location": "Tenerife",
    "country": "Spain"
  },
  {
    "title": "Alpine Panorama House",
    "description": "Spacious alpine home with ski access and dramatic mountain views.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/alpinepanorama/400/300" },
    "price": 360,
    "location": "St. Anton",
    "country": "Austria"
  },
  {
    "title": "Garden Courtyard Stay",
    "description": "Private courtyard retreat with vines, lanterns, and handmade decor.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/gardencourtyard/400/300" },
    "price": 140,
    "location": "Kyoto",
    "country": "Japan"
  },
  {
    "title": "Mesa Sunset Retreat",
    "description": "Minimalist desert retreat with sunset views and modern furnishings.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80" },
    "price": 165,
    "location": "Sedona",
    "country": "USA"
  },
  {
    "title": "Rooftop Garden Flat",
    "description": "City flat with a rooftop garden, lounge seating, and skyline views.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/rooftopgarden/400/300" },
    "price": 175,
    "location": "Seoul",
    "country": "South Korea"
  },
  {
    "title": "Pine Valley Cabin",
    "description": "Rustic cabin near trails, streams, and quiet mountain mornings.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/pinevalley/400/300" },
    "price": 130,
    "location": "Bozeman",
    "country": "USA"
  },
  {
    "title": "Lagoon Side Bungalow",
    "description": "Relaxing bungalow with direct lagoon access and open-air showers.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/lagoonbungalow/400/300" },
    "price": 210,
    "location": "Bora Bora",
    "country": "French Polynesia"
  },
  {
    "title": "Old Town Loft",
    "description": "Historic loft in a cobblestone district with warm wooden interiors.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80" },
    "price": 160,
    "location": "Prague",
    "country": "Czech Republic"
  },
  {
    "title": "Palm Grove Villa",
    "description": "Private villa surrounded by palms, hammocks, and tropical gardens.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80" },
    "price": 290,
    "location": "Aruba",
    "country": "Netherlands"
  },
  {
    "title": "Saffron House",
    "description": "Colorful home with handcrafted details and soft courtyard lighting.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/saffronhouse/400/300" },
    "price": 150,
    "location": "Fes",
    "country": "Morocco"
  },
  {
    "title": "Moonlight Bay House",
    "description": "Relaxing seaside house with lanterns, decks, and evening breezes.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/moonlightbay/400/300" },
    "price": 220,
    "location": "Halong Bay",
    "country": "Vietnam"
  },
  {
    "title": "Waveside Studio",
    "description": "Compact studio with ocean sounds, natural textures, and warm lighting.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80" },
    "price": 120,
    "location": "Porthleven",
    "country": "UK"
  },
  {
    "title": "Highland Meadow Lodge",
    "description": "Lodge with wide meadows, mountain views, and easy hiking access.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/highlandmeadow/400/300" },
    "price": 270,
    "location": "Banff",
    "country": "Canada"
  },
  {
    "title": "Canal Side Maison",
    "description": "Elegant home overlooking peaceful canals with cozy terrace seating.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1517736996303-4eec4a66bb17?auto=format&fit=crop&w=1200&q=80" },
    "price": 205,
    "location": "Bruges",
    "country": "Belgium"
  },
  {
    "title": "Cove View Residence",
    "description": "Bright residence nestled near a quiet cove and scenic shoreline.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/coveview/400/300" },
    "price": 250,
    "location": "Amalfi",
    "country": "Italy"
  },
  {
    "title": "Desert Bloom House",
    "description": "Warm desert home with courtyards, arches, and star-filled nights.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80" },
    "price": 180,
    "location": "Wadi Rum",
    "country": "Jordan"
  },
  {
    "title": "Forest Lantern Cabin",
    "description": "Woodsy cabin complete with lantern lighting and a private sauna.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/forestlantern/400/300" },
    "price": 195,
    "location": "Asheville",
    "country": "USA"
  },
  {
    "title": "Tidal House Escape",
    "description": "Modern home with tidal views, outdoor soaking tub, and calm interiors.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80" },
    "price": 310,
    "location": "Martha's Vineyard",
    "country": "USA"
  },
  {
    "title": "Citrus Courtyard Villa",
    "description": "Sunny villa filled with citrus trees and shaded outdoor lounges.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/citruscourtyard/400/300" },
    "price": 235,
    "location": "Valencia",
    "country": "Spain"
  },
  {
    "title": "Maple Ridge Chalet",
    "description": "Cozy chalet framed by maple trees and crisp mountain air.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/mapleridge/400/300" },
    "price": 280,
    "location": "Whistler",
    "country": "Canada"
  },
  {
    "title": "Blue Door Apartment",
    "description": "Charming apartment with a blue front door and warm neighborhood charm.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80" },
    "price": 135,
    "location": "Porto",
    "country": "Portugal"
  },
  {
    "title": "Solstice Beach House",
    "description": "Open-plan beach house with sunrise decks and breezy interiors.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/solsticebeach/400/300" },
    "price": 260,
    "location": "Cabo San Lucas",
    "country": "Mexico"
  },
  {
    "title": "North Shore Escape",
    "description": "Light-filled home near the coast with a wraparound deck.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80" },
    "price": 225,
    "location": "Maui",
    "country": "USA"
  },
  {
    "title": "Monsoon Grove House",
    "description": "Refreshing house with lush greenery and quiet spaces for rest.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80" },
    "price": 170,
    "location": "Kerala",
    "country": "India"
  },
  {
    "title": "Winter Lantern Chalet",
    "description": "Elegant chalet with warm interiors, snow views, and a private hot tub.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/winterlantern/400/300" },
    "price": 340,
    "location": "Zermatt",
    "country": "Switzerland"
  },
  {
    "title": "Harbor Light Residence",
    "description": "Modern residence with harbor lights, polished wood, and waterfront terraces.",
    "image": { filename: "listingimage", url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80" },
    "price": 245,
    "location": "Oslo",
    "country": "Norway"
  },
  {
    "title": "Stone Market House",
    "description": "Historic retreat close to local markets and quiet courtyards.",
    "image": { filename: "listingimage", url: "https://picsum.photos/seed/stonemarket/400/300" },
    "price": 145,
    "location": "Santander",
    "country": "Spain",
  },
];

module.exports= { data: sampleListings };
