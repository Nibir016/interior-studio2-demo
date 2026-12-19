/* IMAGE LINKS. Stand-in stock photos for now. To use your own photo, replace the value with your image link,
   e.g. C:"https://yourlink/kitchen.jpg". The same keys are used on the home page and the projects page. */
const SRC={
 A:"https://images.unsplash.com/photo-1524061662617-6a29d732e3ef",
 B:"https://images.unsplash.com/photo-1632829401795-2745c905ac77",
 C:"https://images.unsplash.com/photo-1755272853203-1469840c4c60",
 D:"https://images.unsplash.com/photo-1546555802-01af0341ec23",
 G1:"https://images.unsplash.com/photo-1738441611332-93237a80f57b",
 G2:"https://images.unsplash.com/photo-1632119580908-ae947d4c7691",
 L1:"https://images.unsplash.com/photo-1761864294727-3c9f6b3e7425",
 L2:"https://images.unsplash.com/photo-1577076095415-ae202f98fa5d",
 P:"https://images.unsplash.com/photo-1552558636-f6a8f071c2b3",
 BA:"https://images.unsplash.com/photo-1762418362644-a4daad168fb9",
 hs1:"https://images.pexels.com/photos/157117/pexels-photo-157117.jpeg",
 hs2:"https://images.pexels.com/photos/16523008/pexels-photo-16523008/free-photo-of-dining-room-in-rural-house.jpeg",
 hs3:"https://images.pexels.com/photos/15096879/pexels-photo-15096879/free-photo-of-living-room-interior-design.jpeg",
 hs4:"https://images.pexels.com/photos/30507546/pexels-photo-30507546/free-photo-of-cozy-rustic-dining-area-with-fireplace-ambiance.jpeg",
 hs5:"https://images.pexels.com/photos/7746626/pexels-photo-7746626.jpeg",
 hs6:"https://images.pexels.com/photos/16624438/pexels-photo-16624438/free-photo-of-interior-design-with-table-and-chairs.jpeg",
 hs7:"https://images.pexels.com/photos/35001112/pexels-photo-35001112/free-photo-of-cozy-asian-inspired-home-library-interior.jpeg",
 rs6:"https://images.pexels.com/photos/34252330/pexels-photo-34252330/free-photo-of-disposicio-de-taula-de-menjador-de-restaurant-modern.jpeg",
 rs10:"https://images.pexels.com/photos/31168388/pexels-photo-31168388/free-photo-of-cozy-dining-area-with-natural-light.jpeg",
 rs11:"https://images.pexels.com/photos/276681/pexels-photo-276681.jpeg",
 cf1:"https://images.pexels.com/photos/4450334/pexels-photo-4450334.jpeg",
 cf8:"https://images.pexels.com/photos/29036509/pexels-photo-29036509/free-photo-of-modern-cafe-interior-with-customers-at-counter.jpeg",
 cf10:"https://images.pexels.com/photos/34673923/pexels-photo-34673923/free-photo-of-cozy-cafe-interior-with-natural-light.jpeg",
 cf12:"https://images.pexels.com/photos/10966832/pexels-photo-10966832.jpeg",
};
function u(k,w){const s=SRC[k]||k;
 if(s.includes('images.unsplash.com')&&!s.includes('?'))return s+'?fm=jpg&q=70&w='+w+'&auto=format&fit=crop';
 if(s.includes('images.pexels.com')&&!s.includes('?'))return s+'?auto=compress&cs=tinysrgb&w='+w;
 return s}
document.querySelectorAll('img[data-k]').forEach(i=>{i.src=u(i.dataset.k,+i.dataset.w||900)});
