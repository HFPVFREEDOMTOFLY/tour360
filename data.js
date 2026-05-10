var APP_DATA = {
  "scenes": [
    {
      "id": "0-exterior",
      "name": "exterior",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1440,
      "initialViewParameters": {
        "yaw": -1.2421150191551273,
        "pitch": 0.11431385383614945,
        "fov": 1.3474042771833745
      },
      "linkHotspots": [
        {
          "yaw": 0.031243207326587807,
          "pitch": 0.1673848448962545,
          "rotation": 0,
          "target": "1-interior"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-interior",
      "name": "interior",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1440,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.5375794382414503,
          "pitch": 0.02689753959436736,
          "rotation": 0,
          "target": "0-exterior"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "tour360",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
