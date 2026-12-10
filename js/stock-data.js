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
    name: "BMW M550i LCI",
    year: "2023",
    make: "BMW",
    model: "M550i LCI",
    registration: "NSW EZF86E",
    odometer: "69,876 km",
    notes: ["Approx. 600 hp"],
    blurb: "One of the last M550i built. Most M550i on the market are the Pure spec, whereas this is a fully optioned LCI in stunning Tanzanite Blue. Never parked in a shopping centre; always VIP parking. No dents.",
    price: "$109,990",
    specs: {
      facts: [
        ["Paintwork", "Tanzanite Blue"],
        ["Built", "10/2022"],
        ["First registered", "June 2023"],
        ["Warranty", "Balance of 5-year BMW factory warranty (from June 2023)"],
        ["Servicing", "5-year / 100,000 km BMW servicing included"]
      ]
    },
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
        src: "assets/stock/m550i-yard.jpg",
        webp: "assets/stock/m550i-yard.webp",
        alt: "BMW M550i LCI, front three-quarter on a dealer yard, registration NSW EZF86E",
        label: "Dealer yard"
      },
      {
        src: "assets/stock/m550i-treasury.jpg",
        webp: "assets/stock/m550i-treasury.webp",
        alt: "BMW M550i LCI at night outside the Treasury heritage hotel, registration NSW EZF86E",
        label: "Treasury"
      },
      {
        src: "assets/stock/m550i-bathurst.jpg",
        webp: "assets/stock/m550i-bathurst.webp",
        alt: "BMW M550i LCI side-on outside a Bathurst dealership, registration NSW EZF86E",
        label: "Bathurst"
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
    odometer: "6,213 km",
    notes: [],
    price: "$149,990",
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
    silhouette: "suv",
    specs: {
      facts: [
        ["Paintwork", "M Marina Bay Blue metallic"],
        ["Engine", "8 cylinder, 4,395 cc, 390 kW"],
        ["Average consumption", "11.9 L/100 km"],
        ["Doors", "5"],
        ["Servicing", "3-year / 60,000 km BMW servicing included"]
      ],
      specification: [
        ["Model", "X5 M60i"],
        ["Cylinders", "8 cylinder"],
        ["Capacity", "4,395 cc"],
        ["Power", "390 kW"],
        ["Average consumption", "11.9 L/100 km"],
        ["Doors", "5"],
        ["Paintwork", "M Marina Bay Blue metallic"],
        ["Wheels", "1SM-22\" M Lt/Aly wheels V-spoke 747 M Bicolour / MT"],
        ["Upholstery", "Merino Black"],
        ["Interior trim", "4MC-M Interior trim finishers Carbon Fibre"]
      ],
      options: [
        "Panorama glass roof",
        "M Interior trim finishers Carbon Fibre"
      ],
      packages: [
        {
          name: "M Sport Package Pro",
          items: [
            "M Sport brake, red high-gloss",
            "M Lights Shadow Line",
            "M seat belts",
            "M High-Gloss Shadow Line with extended contents"
          ]
        }
      ],
      equipment: [
        {
          heading: "Wheel",
          items: [
            "22\" M Lt/Aly wheels V-spoke 747 M Bicolour / MT",
            "Emergency spare wheel"
          ]
        },
        {
          heading: "Audio & Entertainment",
          items: [
            "DAB+ Tuner",
            "Harman Kardon surround sound system"
          ]
        },
        {
          heading: "Comfort & Interior Equipment",
          items: [
            "Comfort access system",
            "Soft-Close function for doors",
            "Luggage-compartment net",
            "Floor mats in velour",
            "Seat Adjustment Electric with Memory",
            "Sport seats for driver and front passenger",
            "Lumbar support for driver and front passenger",
            "Seat heating for driver and front passenger",
            "Travel & Comfort System",
            "BMW Individual instrument panel finished in leather",
            "Automatic air conditioning with 4-zone control",
            "Exterior mirrors, automatic anti-dazzle function",
            "M leather steering wheel",
            "M headliner anthracite"
          ]
        },
        {
          heading: "Communications & Information",
          items: [
            "Wireless charging storage",
            "Personal eSIM",
            "BMW Live Cockpit Professional"
          ]
        },
        {
          heading: "Connected Drive",
          items: [
            "Intelligent emergency calling",
            "TeleServices",
            "ConnectedDrive Services",
            "Connected Package Professional"
          ]
        },
        {
          heading: "Driver Assistance Systems",
          items: [
            "Tyre Pressure Monitor",
            "Driving Assistant Professional",
            "Active Guard",
            "Parking Assistant Professional"
          ]
        },
        {
          heading: "Driving Dynamics",
          items: [
            "Recovery system",
            "M Sport Exhaust system",
            "M sport differential",
            "Sports automatic transmission Steptronic",
            "Integral Active Steering",
            "Adaptive M Suspension Professional",
            "Active Protection"
          ]
        },
        {
          heading: "Exterior Design",
          items: [
            "M Roof Rails High-Gloss Shadow Line",
            "M Aerodynamics package",
            "M High-Gloss Shadow Line"
          ]
        },
        {
          heading: "Light & Sight",
          items: [
            "Ambient light"
          ]
        }
      ]
    }
  }
];

window.CH_SOLD = [
  {
    id: "sold-landcruiser-200",
    name: "Toyota LandCruiser 200 Series",
    make: "Toyota",
    model: "LandCruiser 200 Series",
    notes: ["Silver", "Bull bar", "Roof rack"],
    sold: true,
    photos: [
      {
        src: "assets/stock/sold-landcruiser.jpg",
        webp: "assets/stock/sold-landcruiser.webp",
        alt: "Craig Henderson kneeling beside a silver Toyota LandCruiser 200 Series with a bull bar and roof rack",
        label: "LandCruiser 200 Series"
      }
    ]
  }
];
