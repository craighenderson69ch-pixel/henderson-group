/* Stock available — edit this file to add vehicles, photographs, or prices.
   photos: array of { src, webp, alt }. First item is the main card image.
   photo: single JPEG path, used only if photos is empty.
   price: display string. Keep "Price on application" until a figure is confirmed.
   notes: only facts you are happy to publish. Do not invent kilometres, colour, or extras.
   silhouette: "saloon" or "suv" — used only when no photograph is set.
*/
window.CH_STOCK = [
  {
    id: "m550i-2023",
    year: "2023",
    make: "BMW",
    model: "M550i",
    registration: "NSW EZF86E",
    notes: ["Approx. 600 hp"],
    price: "Price on application",
    photo: "",
    photos: [
      {
        src: "assets/stock/m550i-front.jpg",
        webp: "assets/stock/m550i-front.webp",
        alt: "2023 BMW M550i, front three-quarter under a carport, registration NSW EZF86E",
        label: "Front three-quarter"
      },
      {
        src: "assets/stock/m550i-rear.jpg",
        webp: "assets/stock/m550i-rear.webp",
        alt: "2023 BMW M550i, rear three-quarter, registration NSW EZF86E",
        label: "Rear three-quarter"
      },
      {
        src: "assets/stock/m550i-selfie.jpg",
        webp: "assets/stock/m550i-selfie.webp",
        alt: "Craig Henderson beside the 2023 BMW M550i rear M550i badge",
        label: "Rear badge",
        fit: "contain"
      }
    ],
    silhouette: "saloon"
  },
  {
    id: "x5-m60i",
    year: "",
    make: "BMW",
    model: "X5 M60i",
    registration: "481A3C",
    notes: [],
    price: "Price on application",
    photo: "",
    photos: [
      {
        src: "assets/stock/x5-m60i-side.jpg",
        webp: "assets/stock/x5-m60i-side.webp",
        alt: "BMW X5 M60i, side profile, registration 481A3C",
        label: "Side profile"
      },
      {
        src: "assets/stock/x5-m60i-front.jpg",
        webp: "assets/stock/x5-m60i-front.webp",
        alt: "BMW X5 M60i, front three-quarter, registration 481A3C",
        label: "Front three-quarter"
      },
      {
        src: "assets/stock/x5-m60i-rear.jpg",
        webp: "assets/stock/x5-m60i-rear.webp",
        alt: "BMW X5 M60i, rear M60i badge and tail light",
        label: "Rear M60i badge"
      }
    ],
    silhouette: "suv"
  }
];
