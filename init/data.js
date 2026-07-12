const sampleListings = [
  {
    "title": "Cozy Studio near Eiffel Tower",
    "description": "A charming studio apartment with a balcony view of the Eiffel Tower, perfect for couples.",
    "image": "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=80",
    "price": 120,
    "location": "Paris",
    "country": "France"
  },
  {
    "title": "Beachfront Villa with Pool",
    "description": "Luxury villa right on the beach with private pool and modern interiors.",
    "image": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    "price": 350,
    "location": "Malibu",
    "country": "USA"
  },
  {
    "title": "Traditional Ryokan Experience",
    "description": "Stay in a Japanese-style inn with tatami mats, futons, and hot spring baths.",
    "image": "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
    "price": 95,
    "location": "Kyoto",
    "country": "Japan"
  },
  {
    "title": "Rustic Cabin in the Woods",
    "description": "A peaceful log cabin surrounded by pine forests, ideal for nature lovers.",
    "image": "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80",
    "price": 80,
    "location": "Colorado",
    "country": "USA"
  },
  {
    "title": "Modern Apartment Downtown",
    "description": "Stylish apartment in the heart of the city with skyline views.",
    "image": "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
    "price": 150,
    "location": "Toronto",
    "country": "Canada"
  },
  {
    "title": "Santorini Cliffside Suite",
    "description": "Romantic suite with panoramic views of the caldera and sunset.",
    "image": "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80",
    "price": 220,
    "location": "Santorini",
    "country": "Greece"
  },
  {
    "title": "Safari Lodge Adventure",
    "description": "Stay close to wildlife in a luxury safari lodge with guided tours.",
    "image": "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80",
    "price": 300,
    "location": "Maasai Mara",
    "country": "Kenya"
  },
  {
    "title": "Historic Stone Cottage",
    "description": "Quaint stone cottage with fireplace and garden in the countryside.",
    "image": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    "price": 70,
    "location": "Cotswolds",
    "country": "UK"
  },
  {
    "title": "Skyline Penthouse",
    "description": "Luxury penthouse with rooftop terrace and panoramic city views.",
    "image": "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=80",
    "price": 500,
    "location": "New York",
    "country": "USA"
  },
  {
    "title": "Desert Dome Stay",
    "description": "Unique dome house in the desert with stargazing opportunities.",
    "image": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
    "price": 110,
    "location": "Joshua Tree",
    "country": "USA"
  },
  {
    "title": "Lakeview Treehouse Retreat",
    "description": "A cozy treehouse overlooking a serene lake, perfect for a romantic getaway.",
    "image": "https://images.unsplash.com/photo-1505843513577-22bb7d21e455?auto=format&fit=crop&w=1200&q=80",
    "price": 130,
    "location": "Lake Tahoe",
    "country": "USA"
  },
  {
    "title": "Charming Canal Apartment",
    "description": "Bright apartment with large windows and views of Amsterdam’s iconic canals.",
    "image": "https://images.unsplash.com/photo-1517736996303-4eec4a66bb17?auto=format&fit=crop&w=1200&q=80",
    "price": 160,
    "location": "Amsterdam",
    "country": "Netherlands"
  },
  {
    "title": "Mountain Chalet Escape",
    "description": "Rustic chalet with fireplace and balcony views of the Swiss Alps.",
    "image": "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80",
    "price": 250,
    "location": "Zermatt",
    "country": "Switzerland"
  },
  {
    "title": "Luxury Desert Camp",
    "description": "Stay in a glamorous desert tent with private dining and camel rides.",
    "image": "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    "price": 180,
    "location": "Merzouga",
    "country": "Morocco"
  },
  {
    "title": "Tropical Bungalow Hideaway",
    "description": "Beachside bungalow surrounded by palm trees, steps away from turquoise waters.",
    "image": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
    "price": 140,
    "location": "Phuket",
    "country": "Thailand"
  },
  {
    "title": "Historic Loft Apartment",
    "description": "Stylish loft in a converted warehouse with exposed brick and modern amenities.",
    "image": "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
    "price": 175,
    "location": "Berlin",
    "country": "Germany"
  },
  {
    "title": "Countryside Farm Stay",
    "description": "Experience rural life in a farmhouse with fresh produce and open fields.",
    "image": "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
    "price": 90,
    "location": "Punjab",
    "country": "India"
  },
  {
    "title": "Oceanfront Condo",
    "description": "Modern condo with balcony views of the Pacific Ocean and direct beach access.",
    "image": "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
    "price": 200,
    "location": "Honolulu",
    "country": "USA"
  },
  {
    "title": "Rainforest Eco Lodge",
    "description": "Sustainable lodge deep in the rainforest with guided nature walks.",
    "image": "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    "price": 120,
    "location": "Costa Rica",
    "country": "Costa Rica"
  },
  {
    "title": "City Center Studio",
    "description": "Compact studio in the heart of the city, walking distance to major attractions.",
    "image": "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1200&q=80",
    "price": 100,
    "location": "Barcelona",
    "country": "Spain"
  },
  {
    "title": "Clifftop Ocean Villa",
    "description": "A luxurious villa perched on a cliff with sweeping ocean views.",
    "image": "https://picsum.photos/seed/clifftopvilla/400/300",
    "price": 400,
    "location": "Bali",
    "country": "Indonesia"
  },
  {
    "title": "Countryside Vineyard Stay",
    "description": "Stay among rolling vineyards with wine tasting tours included.",
    "image": "https://picsum.photos/seed/vineyardstay/400/300",
    "price": 180,
    "location": "Tuscany",
    "country": "Italy"
  },
  {
    "title": "Urban Loft with Skyline View",
    "description": "Modern loft apartment with floor-to-ceiling windows overlooking the city.",
    "image": "https://picsum.photos/seed/urbanloft/400/300",
    "price": 220,
    "location": "Chicago",
    "country": "USA"
  },
  {
    "title": "Island Overwater Bungalow",
    "description": "Private bungalow built over turquoise waters with glass floor panels.",
    "image": "https://picsum.photos/seed/overwaterbungalow/400/300",
    "price": 500,
    "location": "Maldives",
    "country": "Maldives"
  },
  {
    "title": "Historic Colonial House",
    "description": "Elegant colonial-style home with antique furnishings and a lush garden.",
    "image": "https://picsum.photos/seed/colonialhouse/400/300",
    "price": 150,
    "location": "Cartagena",
    "country": "Colombia"
  },
  {
    "title": "Snowy Mountain Cabin",
    "description": "Cozy cabin with fireplace and ski-in/ski-out access.",
    "image": "https://picsum.photos/seed/snowcabin/400/300",
    "price": 200,
    "location": "Aspen",
    "country": "USA"
  },
  {
    "title": "Jungle Treehouse Escape",
    "description": "Elevated treehouse surrounded by lush jungle and wildlife sounds.",
    "image": "https://picsum.photos/seed/jungletreehouse/400/300",
    "price": 120,
    "location": "Ubud",
    "country": "Indonesia"
  },
  {
    "title": "Luxury Marina Apartment",
    "description": "Apartment with balcony overlooking yachts and the marina skyline.",
    "image": "https://picsum.photos/seed/marinaapt/400/300",
    "price": 260,
    "location": "Dubai",
    "country": "UAE"
  },
  {
    "title": "Rustic Desert Adobe",
    "description": "Traditional adobe house with rustic charm and desert views.",
    "image": "https://picsum.photos/seed/adobehouse/400/300",
    "price": 90,
    "location": "Santa Fe",
    "country": "USA"
  },
  {
    "title": "Secluded Forest Cottage",
    "description": "Hidden cottage surrounded by tall pines, perfect for solitude.",
    "image": "https://picsum.photos/seed/forestcottage/400/300",
    "price": 100,
    "location": "Oregon",
    "country": "USA"
  },
  {
    "title": "Modern Beach Condo",
    "description": "Stylish condo with direct beach access and oceanfront balcony.",
    "image": "https://picsum.photos/seed/beachcondo/400/300",
    "price": 210,
    "location": "Miami",
    "country": "USA"
  },
  {
    "title": "Traditional Stone House",
    "description": "Charming stone house with rustic interiors and mountain views.",
    "image": "https://picsum.photos/seed/stonehouse/400/300",
    "price": 130,
    "location": "Crete",
    "country": "Greece"
  },
  {
    "title": "City Penthouse with Rooftop Pool",
    "description": "Penthouse apartment featuring a private rooftop pool and lounge.",
    "image": "https://picsum.photos/seed/rooftoppool/400/300",
    "price": 600,
    "location": "Bangkok",
    "country": "Thailand"
  },
  {
    "title": "Eco-Friendly Bamboo Hut",
    "description": "Sustainable bamboo hut with open-air design and natural cooling.",
    "image": "https://picsum.photos/seed/bamboohut/400/300",
    "price": 80,
    "location": "Chiang Mai",
    "country": "Thailand"
  },
  {
    "title": "Luxury Ski Chalet",
    "description": "Spacious chalet with hot tub, fireplace, and mountain views.",
    "image": "https://picsum.photos/seed/skichalet/400/300",
    "price": 350,
    "location": "Chamonix",
    "country": "France"
  },
  {
    "title": "Historic Castle Stay",
    "description": "Live like royalty in a medieval castle with grand halls.",
    "image": "https://picsum.photos/seed/castlestay/400/300",
    "price": 700,
    "location": "Edinburgh",
    "country": "UK"
  },
  {
    "title": "Tropical Jungle Villa",
    "description": "Private villa surrounded by tropical gardens and infinity pool.",
    "image": "https://picsum.photos/seed/junglevilla/400/300",
    "price": 280,
    "location": "Bali",
    "country": "Indonesia"
  },
  {
    "title": "City Studio Apartment",
    "description": "Compact studio with modern amenities in the city center.",
    "image": "https://picsum.photos/seed/citystudio2/400/300",
    "price": 95,
    "location": "Madrid",
    "country": "Spain"
  },
  {
    "title": "Countryside Barn Conversion",
    "description": "Renovated barn with rustic charm and modern comforts.",
    "image": "https://picsum.photos/seed/barnconversion/400/300",
    "price": 160,
    "location": "Devon",
    "country": "UK"
  },
  {
    "title": "Island Cliffside Retreat",
    "description": "Secluded retreat with panoramic sea views and private terrace.",
    "image": "https://picsum.photos/seed/cliffretreat/400/300",
    "price": 300,
    "location": "Madeira",
    "country": "Portugal"
  },
  {
    "title": "Clifftop Ocean Villa",
    "description": "A luxurious villa perched on a cliff with sweeping ocean views.",
    "image": "https://picsum.photos/seed/clifftopvilla/400/300",
    "price": 400,
    "location": "Bali",
    "country": "Indonesia"
  },
  {
    "title": "Countryside Vineyard Stay",
    "description": "Stay among rolling vineyards with wine tasting tours included.",
    "image": "https://picsum.photos/seed/vineyardstay/400/300",
    "price": 180,
    "location": "Tuscany",
    "country": "Italy"
  },
  {
    "title": "Urban Loft with Skyline View",
    "description": "Modern loft apartment with floor-to-ceiling windows overlooking the city.",
    "image": "https://picsum.photos/seed/urbanloft/400/300",
    "price": 220,
    "location": "Chicago",
    "country": "USA"
  },
  {
    "title": "Island Overwater Bungalow",
    "description": "Private bungalow built over turquoise waters with glass floor panels.",
    "image": "https://picsum.photos/seed/overwaterbungalow/400/300",
    "price": 500,
    "location": "Maldives",
    "country": "Maldives"
  },
  {
    "title": "Historic Colonial House",
    "description": "Elegant colonial-style home with antique furnishings and a lush garden.",
    "image": "https://picsum.photos/seed/colonialhouse/400/300",
    "price": 150,
    "location": "Cartagena",
    "country": "Colombia"
  },
  {
    "title": "Snowy Mountain Cabin",
    "description": "Cozy cabin with fireplace and ski-in/ski-out access.",
    "image": "https://picsum.photos/seed/snowcabin/400/300",
    "price": 200,
    "location": "Aspen",
    "country": "USA"
  },
  {
    "title": "Jungle Treehouse Escape",
    "description": "Elevated treehouse surrounded by lush jungle and wildlife sounds.",
    "image": "https://picsum.photos/seed/jungletreehouse/400/300",
    "price": 120,
    "location": "Ubud",
    "country": "Indonesia"
  },
  {
    "title": "Luxury Marina Apartment",
    "description": "Apartment with balcony overlooking yachts and the marina skyline.",
    "image": "https://picsum.photos/seed/marinaapt/400/300",
    "price": 260,
    "location": "Dubai",
    "country": "UAE"
  },
  {
    "title": "Rustic Desert Adobe",
    "description": "Traditional adobe house with rustic charm and desert views.",
    "image": "https://picsum.photos/seed/adobehouse/400/300",
    "price": 90,
    "location": "Santa Fe",
    "country": "USA"
  },
  {
    "title": "Secluded Forest Cottage",
    "description": "Hidden cottage surrounded by tall pines, perfect for solitude.",
    "image": "https://picsum.photos/seed/forestcottage/400/300",
    "price": 100,
    "location": "Oregon",
    "country": "USA"
  },
  {
    "title": "Modern Beach Condo",
    "description": "Stylish condo with direct beach access and oceanfront balcony.",
    "image": "https://picsum.photos/seed/beachcondo/400/300",
    "price": 210,
    "location": "Miami",
    "country": "USA"
  },
  {
    "title": "Traditional Stone House",
    "description": "Charming stone house with rustic interiors and mountain views.",
    "image": "https://picsum.photos/seed/stonehouse/400/300",
    "price": 130,
    "location": "Crete",
    "country": "Greece"
  },
  {
    "title": "City Penthouse with Rooftop Pool",
    "description": "Penthouse apartment featuring a private rooftop pool and lounge.",
    "image": "https://picsum.photos/seed/rooftoppool/400/300",
    "price": 600,
    "location": "Bangkok",
    "country": "Thailand"
  },
  {
    "title": "Eco-Friendly Bamboo Hut",
    "description": "Sustainable bamboo hut with open-air design and natural cooling.",
    "image": "https://picsum.photos/seed/bamboohut/400/300",
    "price": 80,
    "location": "Chiang Mai",
    "country": "Thailand"
  },
  {
    "title": "Luxury Ski Chalet",
    "description": "Spacious chalet with hot tub, fireplace, and mountain views.",
    "image": "https://picsum.photos/seed/skichalet/400/300",
    "price": 350,
    "location": "Chamonix",
    "country": "France"
  },
  {
    "title": "Historic Castle Stay",
    "description": "Live like royalty in a medieval castle with grand halls.",
    "image": "https://picsum.photos/seed/castlestay/400/300",
    "price": 700,
    "location": "Edinburgh",
    "country": "UK"
  },
  {
    "title": "Tropical Jungle Villa",
    "description": "Private villa surrounded by tropical gardens and infinity pool.",
    "image": "https://picsum.photos/seed/junglevilla/400/300",
    "price": 280,
    "location": "Bali",
    "country": "Indonesia"
  },
  {
    "title": "City Studio Apartment",
    "description": "Compact studio with modern amenities in the city center.",
    "image": "https://picsum.photos/seed/citystudio2/400/300",
    "price": 95,
    "location": "Madrid",
    "country": "Spain"
  },
  {
    "title": "Countryside Barn Conversion",
    "description": "Renovated barn with rustic charm and modern comforts.",
    "image": "https://picsum.photos/seed/barnconversion/400/300",
    "price": 160,
    "location": "Devon",
    "country": "UK"
  },
  {
    "title": "Island Cliffside Retreat",
    "description": "Secluded retreat with panoramic sea views and private terrace.",
    "image": "https://picsum.photos/seed/cliffretreat/400/300",
    "price": 300,
    "location": "Madeira",
    "country": "Portugal"
  },

];

module.exports= { data: sampleListings };
