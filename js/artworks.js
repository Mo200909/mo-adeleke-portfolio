/*
  The collection. The site renders every page from this list, in this order.
  Source files: C:\\Users\\mofol\\ProjectsPortfolio (converted by tools/convert_images.ps1).

  Titles come from the file names (numbered files are "Untitled N"). Year is the file date.
  Dimensions are the original render size in pixels. Description is empty until you write one;
  empty fields are simply not shown. "7 (2).bmp" is left out: it is the same render as "6.bmp"
  at a lower resolution.

  To add a work, copy one entry and change it:
    id           unique, lowercase, used in the URL (work.html?id=...)
    image        { src, width, height, srcset }  width/height of the largest file, used to keep the ratio
    alt          what the image shows, for screen readers
    featured     true for the one work that leads the home page
    selected     true to show on the home page (first four are used)
    placeholder  true while the image or text is a sample
*/
window.ARTWORKS = [
  {
    "id": "wallpaper-1",
    "title": "Wallpaper 1",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1919 × 1436 px",
    "description": "",
    "image": {
      "src": "images/works/wallpaper-1-1600.jpg",
      "width": 1600,
      "height": 1197,
      "srcset": [
        {
          "src": "images/works/wallpaper-1-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/wallpaper-1-1600.jpg",
          "width": 1600
        }
      ]
    },
    "alt": "A floating blue crystal island over a rippling sea, with a cut-out cube, a glass pyramid and chrome lens shapes standing in the water",
    "featured": true
  },
  {
    "id": "wallpaper-4",
    "title": "Wallpaper 4",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1920 × 1436 px",
    "description": "",
    "image": {
      "src": "images/works/wallpaper-4-1600.jpg",
      "width": 1600,
      "height": 1197,
      "srcset": [
        {
          "src": "images/works/wallpaper-4-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/wallpaper-4-1600.jpg",
          "width": 1600
        }
      ]
    },
    "alt": "Chrome rings, a stair of floating rods and an orange cut-out cube over a pink floor under a teal sky",
    "selected": true
  },
  {
    "id": "wallpapaer-2",
    "title": "Wallpaper 2",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1920 × 1436 px",
    "description": "",
    "image": {
      "src": "images/works/wallpapaer-2-1600.jpg",
      "width": 1600,
      "height": 1197,
      "srcset": [
        {
          "src": "images/works/wallpapaer-2-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/wallpapaer-2-1600.jpg",
          "width": 1600
        }
      ]
    },
    "alt": "A yellow cut-out cube and a mirrored pyramid hovering between two rust-coloured floating rocks above a pale white plain"
  },
  {
    "id": "wallpaper-3",
    "title": "Wallpaper 3",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1920 × 1440 px",
    "description": "",
    "image": {
      "src": "images/works/wallpaper-3-1600.jpg",
      "width": 1600,
      "height": 1200,
      "srcset": [
        {
          "src": "images/works/wallpaper-3-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/wallpaper-3-1600.jpg",
          "width": 1600
        }
      ]
    },
    "alt": "A dark tilted block hanging over a night sea, with a black mountain ridge in the foreground under a streaked sky"
  },
  {
    "id": "wallpaper-5",
    "title": "Wallpaper 5",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1920 × 1440 px",
    "description": "",
    "image": {
      "src": "images/works/wallpaper-5-1600.jpg",
      "width": 1600,
      "height": 1200,
      "srcset": [
        {
          "src": "images/works/wallpaper-5-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/wallpaper-5-1600.jpg",
          "width": 1600
        }
      ]
    },
    "alt": "Two icy blue floating cliffs framing a hovering crystal block and two glass shards in glowing water"
  },
  {
    "id": "10",
    "title": "Untitled 10",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1920 × 1440 px",
    "description": "",
    "image": {
      "src": "images/works/10-1600.jpg",
      "width": 1600,
      "height": 1200,
      "srcset": [
        {
          "src": "images/works/10-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/10-1600.jpg",
          "width": 1600
        }
      ]
    },
    "alt": "Three dark chrome rings and a red and black diamond floating between two bright green mountains over blue water",
    "selected": true
  },
  {
    "id": "9",
    "title": "Untitled 9",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1920 × 1440 px",
    "description": "",
    "image": {
      "src": "images/works/9-1600.jpg",
      "width": 1600,
      "height": 1200,
      "srcset": [
        {
          "src": "images/works/9-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/9-1600.jpg",
          "width": 1600
        }
      ]
    },
    "alt": "A magenta cube hovering under an upside-down rock island, with green mountains and a glowing light in the water",
    "selected": true
  },
  {
    "id": "6",
    "title": "Untitled 6",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1920 × 1440 px",
    "description": "",
    "image": {
      "src": "images/works/6-1600.jpg",
      "width": 1600,
      "height": 1200,
      "srcset": [
        {
          "src": "images/works/6-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/6-1600.jpg",
          "width": 1600
        }
      ]
    },
    "alt": "A pale cut-out cube between two brown pillars in the sea, with a glass sphere above and two floating cliffs at the sides"
  },
  {
    "id": "5",
    "title": "Untitled 5",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1200 × 900 px",
    "description": "",
    "image": {
      "src": "images/works/5-1600.jpg",
      "width": 1200,
      "height": 900,
      "srcset": [
        {
          "src": "images/works/5-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/5-1600.jpg",
          "width": 1200
        }
      ]
    },
    "alt": "A brown cut-out cube between two brown pillars in the sea, with a glass sphere above and two floating cliffs at the sides"
  },
  {
    "id": "8",
    "title": "Untitled 8",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1200 × 900 px",
    "description": "",
    "image": {
      "src": "images/works/8-1600.jpg",
      "width": 1200,
      "height": 900,
      "srcset": [
        {
          "src": "images/works/8-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/8-1600.jpg",
          "width": 1200
        }
      ]
    },
    "alt": "Glass and chrome shapes, a ring inside a cut-out cube and a pink cylinder, floating above white cut-out blocks in a blue sea"
  },
  {
    "id": "1",
    "title": "Untitled 1",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1220 × 915 px",
    "description": "",
    "image": {
      "src": "images/works/1-1600.jpg",
      "width": 1220,
      "height": 915,
      "srcset": [
        {
          "src": "images/works/1-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/1-1600.jpg",
          "width": 1220
        }
      ]
    },
    "alt": "Two red cut-out cubes floating above a blue sea, with a dark cylinder in the water and a rock island at the top right"
  },
  {
    "id": "2",
    "title": "Untitled 2",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1220 × 915 px",
    "description": "",
    "image": {
      "src": "images/works/2-1600.jpg",
      "width": 1220,
      "height": 915,
      "srcset": [
        {
          "src": "images/works/2-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/2-1600.jpg",
          "width": 1220
        }
      ]
    },
    "alt": "Translucent violet cubes and rings drifting over blue water between two mossy floating cliffs"
  },
  {
    "id": "3",
    "title": "Untitled 3",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1220 × 915 px",
    "description": "",
    "image": {
      "src": "images/works/3-1600.jpg",
      "width": 1220,
      "height": 915,
      "srcset": [
        {
          "src": "images/works/3-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/3-1600.jpg",
          "width": 1220
        }
      ]
    },
    "alt": "Shiny blue and violet rings and cubes floating over a green and violet gradient ground, casting soft shadows"
  },
  {
    "id": "4-2",
    "title": "Untitled 4",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1200 × 900 px",
    "description": "",
    "image": {
      "src": "images/works/4-2-1600.jpg",
      "width": 1200,
      "height": 900,
      "srcset": [
        {
          "src": "images/works/4-2-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/4-2-1600.jpg",
          "width": 1200
        }
      ]
    },
    "alt": "Glass arches standing in a yellow sea under a hanging glass drop, with brown cut-out cubes and two violet floating cliffs"
  },
  {
    "id": "scene6",
    "title": "Scene 6",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1250 × 937 px",
    "description": "",
    "image": {
      "src": "images/works/scene6-1600.jpg",
      "width": 1250,
      "height": 937,
      "srcset": [
        {
          "src": "images/works/scene6-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/scene6-1600.jpg",
          "width": 1250
        }
      ]
    },
    "alt": "A grey stone landscape under a cloudy sky: a cylinder, a pyramid, a tall ellipse and a small floating island on a dark plane",
    "selected": true
  },
  {
    "id": "scene7",
    "title": "Scene 7",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1250 × 937 px",
    "description": "",
    "image": {
      "src": "images/works/scene7-1600.jpg",
      "width": 1250,
      "height": 937,
      "srcset": [
        {
          "src": "images/works/scene7-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/scene7-1600.jpg",
          "width": 1250
        }
      ]
    },
    "alt": "Olive cubes and rings floating over a hilly plain under an orange sky, with a cracked stone block and a floating rock"
  },
  {
    "id": "scene9",
    "title": "Scene 9",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1250 × 937 px",
    "description": "",
    "image": {
      "src": "images/works/scene9-1600.jpg",
      "width": 1250,
      "height": 937,
      "srcset": [
        {
          "src": "images/works/scene9-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/scene9-1600.jpg",
          "width": 1250
        }
      ]
    },
    "alt": "Dark green rings floating between two tall dark cylinders, casting a ring-shaped shadow on a pale green floor"
  },
  {
    "id": "scene5",
    "title": "Scene 5",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1200 × 675 px",
    "description": "",
    "image": {
      "src": "images/works/scene5-1600.jpg",
      "width": 1200,
      "height": 675,
      "srcset": [
        {
          "src": "images/works/scene5-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/scene5-1600.jpg",
          "width": 1200
        }
      ]
    },
    "alt": "A grey ellipse and cylinder floating over a jagged pale mountain range under a green sky"
  },
  {
    "id": "scene4",
    "title": "Scene 4",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1200 × 675 px",
    "description": "",
    "image": {
      "src": "images/works/scene4-1600.jpg",
      "width": 1200,
      "height": 675,
      "srcset": [
        {
          "src": "images/works/scene4-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/scene4-1600.jpg",
          "width": 1200
        }
      ]
    },
    "alt": "A dark ellipse, cylinder and two cubes on a turquoise floor under a yellow-green sky"
  },
  {
    "id": "scene1",
    "title": "Scene 1",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "400 × 144 px",
    "description": "",
    "image": {
      "src": "images/works/scene1-800.jpg",
      "width": 400,
      "height": 144,
      "srcset": [
        {
          "src": "images/works/scene1-800.jpg",
          "width": 400
        }
      ]
    },
    "alt": "Dark block shapes, a ring and a pyramid in silhouette against a magenta sky"
  },
  {
    "id": "piece-2",
    "title": "Piece 2",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1080 × 720 px",
    "description": "",
    "image": {
      "src": "images/works/piece-2-1600.jpg",
      "width": 1080,
      "height": 720,
      "srcset": [
        {
          "src": "images/works/piece-2-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/piece-2-1600.jpg",
          "width": 1080
        }
      ]
    },
    "alt": "A dark block with a magenta edge and an olive slab floating around a transparent cube between rust-coloured mountains"
  },
  {
    "id": "first-piece",
    "title": "First Piece",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1080 × 720 px",
    "description": "",
    "image": {
      "src": "images/works/first-piece-1600.jpg",
      "width": 1080,
      "height": 720,
      "srcset": [
        {
          "src": "images/works/first-piece-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/first-piece-1600.jpg",
          "width": 1080
        }
      ]
    },
    "alt": "Golden glowing mountains, spheres and a cone under an amber sky"
  },
  {
    "id": "first-prototype",
    "title": "First Prototype",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1080 × 720 px",
    "description": "",
    "image": {
      "src": "images/works/first-prototype-1600.jpg",
      "width": 1080,
      "height": 720,
      "srcset": [
        {
          "src": "images/works/first-prototype-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/first-prototype-1600.jpg",
          "width": 1080
        }
      ]
    },
    "alt": "A navy and gold cube above two brown pillars, with grey domed blocks and floating cliffs on a misty plain"
  },
  {
    "id": "first-prototype-1",
    "title": "First Prototype (version 2)",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1080 × 720 px",
    "description": "",
    "image": {
      "src": "images/works/first-prototype-1-1600.jpg",
      "width": 1080,
      "height": 720,
      "srcset": [
        {
          "src": "images/works/first-prototype-1-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/first-prototype-1-1600.jpg",
          "width": 1080
        }
      ]
    },
    "alt": "A cyan and black cube above two brown pillars, with grey domed blocks and floating cliffs on a misty plain"
  },
  {
    "id": "prototype1",
    "title": "Prototype 1",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "1080 × 720 px",
    "description": "",
    "image": {
      "src": "images/works/prototype1-1600.jpg",
      "width": 1080,
      "height": 720,
      "srcset": [
        {
          "src": "images/works/prototype1-800.jpg",
          "width": 800
        },
        {
          "src": "images/works/prototype1-1600.jpg",
          "width": 1080
        }
      ]
    },
    "alt": "Pale blue rings, an ellipse and a peak reflected in a still turquoise sea under a white sky"
  },
  {
    "id": "portfolio",
    "title": "Portfolio",
    "year": 2026,
    "medium": "3D render",
    "dimensions": "480 × 360 px",
    "description": "",
    "image": {
      "src": "images/works/portfolio-800.jpg",
      "width": 480,
      "height": 360,
      "srcset": [
        {
          "src": "images/works/portfolio-800.jpg",
          "width": 480
        }
      ]
    },
    "alt": "A spiral staircase rising from a pink floor, with a dark sphere and two cut-out cubes floating in a violet sky"
  }
];
