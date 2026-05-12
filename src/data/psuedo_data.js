const companies = Array.from({ length: 100 }, (_, i) => {
  const categories = [
    "Fashion",
    "Food & Beverage",
    "Tech Retail",
    "Beauty & Cosmetics",
    "Logistics",
    "Agriculture",
    "Home Decor",
    "Wellness",
    "Entertainment",
    "Travel",
    "Automotive",
    "Education",
    "Health",
  ];

  const firstNames = [
    "Ayo","Zainab","Emeka","Fatima","Tunde","Blessing","Ibrahim","Amaka",
    "Daniel","Chisom","Musa","Grace","Victor","Ruth","Kelechi","John",
    "Adeola","Esther","Samuel","Mary","Hassan","Ngozi","Peter","Linda",
  ];

  const lastNames = [
    "Okafor","Bello","Adeyemi","Ibrahim","Nwosu","Johnson","Mohammed",
    "Eze","Balogun","Okoye","Smith","Brown","Patel","Mensah","Ali","Garcia",
  ];

  const companyPrefixes = [
    "Royal","Urban","Elite","Prime","Classic","Modern","Golden","Swift",
    "Luxe","Neo","Style","Trend","Vogue","Pure","UrbanX","Silver","Diamond",
  ];

  const companySuffixes = [
    "Wear","Studio","House","Hub","Craft","Works","Store","Line",
    "Collective","Brands","Atelier","Designs","Co","Lab",
  ];

  const cities = [
    "Lagos, Nigeria",
    "Abuja, Nigeria",
    "Ibadan, Nigeria",
    "Kano, Nigeria",
    "Accra, Ghana",
    "Nairobi, Kenya",
    "Cape Town, South Africa",
    "Dubai, UAE",
    "London, UK",
    "Paris, France",
  ];

  const category =
    categories[Math.floor(Math.random() * categories.length)];

  const ceo =
    `${firstNames[Math.floor(Math.random() * firstNames.length)]} ` +
    `${lastNames[Math.floor(Math.random() * lastNames.length)]}`;

  const companyName =
    `${companyPrefixes[Math.floor(Math.random() * companyPrefixes.length)]} ` +
    `${companySuffixes[Math.floor(Math.random() * companySuffixes.length)]}`;

  return {
    id: i + 1,
    companyName,
    ceoName: ceo,
    imageUrl: `https://source.unsplash.com/400x300/?fashion,shop&sig=${i}`,
    location: cities[Math.floor(Math.random() * cities.length)],
    category,
  };
});

export default companies;