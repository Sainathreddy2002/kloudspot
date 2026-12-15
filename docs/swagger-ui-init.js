
window.onload = function() {
  // Build a system
  var url = window.location.search.match(/url=([^&]+)/);
  if (url && url.length > 1) {
    url = decodeURIComponent(url[1]);
  } else {
    url = window.location.origin;
  }
  var options = {
  "swaggerDoc": {
    "openapi": "3.0.0",
    "info": {
      "title": "Node Socket SSE API",
      "version": "1.1.0",
      "description": "Express + Socket.IO + JWT + Swagger + SSE + Redis rate limiting"
    },
    "components": {
      "securitySchemes": {
        "bearerAuth": {
          "type": "http",
          "scheme": "bearer",
          "bearerFormat": "JWT"
        }
      }
    },
    "security": [
      {
        "bearerAuth": []
      }
    ],
    "paths": {
      "/api/analytics/footfall": {
        "post": {
          "summary": "Count total number of entries during a period (NOT unique visitors)",
          "tags": [
            "Analytics"
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "siteId": {
                      "type": "string"
                    },
                    "fromUtc": {
                      "type": "number"
                    },
                    "toUtc": {
                      "type": "number"
                    }
                  },
                  "required": [
                    "siteId",
                    "fromUtc",
                    "toUtc"
                  ]
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "Footfall count based on \"entry\" events",
              "content": {
                "application/json": {
                  "schema": {
                    "type": "object",
                    "properties": {
                      "siteId": {
                        "type": "string"
                      },
                      "fromUtc": {
                        "type": "number"
                      },
                      "toUtc": {
                        "type": "number"
                      },
                      "footfall": {
                        "type": "number",
                        "description": "Total number of entries (count of entry events)"
                      }
                    }
                  }
                }
              }
            }
          }
        }
      },
      "/api/analytics/dwell": {
        "post": {
          "summary": "Get average dwell duration (minutes) for a site within a period",
          "tags": [
            "Analytics"
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "siteId": {
                      "type": "string"
                    },
                    "fromUtc": {
                      "type": "number"
                    },
                    "toUtc": {
                      "type": "number"
                    }
                  },
                  "required": [
                    "siteId",
                    "fromUtc",
                    "toUtc"
                  ]
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "Average dwell time in minutes for all recorded dwell events",
              "content": {
                "application/json": {
                  "schema": {
                    "type": "object",
                    "properties": {
                      "siteId": {
                        "type": "string"
                      },
                      "fromUtc": {
                        "type": "number"
                      },
                      "toUtc": {
                        "type": "number"
                      },
                      "avgDwellMinutes": {
                        "type": "number",
                        "description": "Average dwell minutes (rounded to 2 decimals)"
                      },
                      "dwellRecords": {
                        "type": "number",
                        "description": "Number of dwell events considered"
                      }
                    }
                  }
                }
              }
            }
          }
        }
      },
      "/api/analytics/occupancy": {
        "post": {
          "summary": "Get hourly occupancy analytics for a site",
          "tags": [
            "Analytics"
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "siteId": {
                      "type": "string"
                    },
                    "fromUtc": {
                      "type": "number"
                    },
                    "toUtc": {
                      "type": "number"
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "Occupancy buckets for the given time range"
            }
          }
        }
      },
      "/api/analytics/demographics": {
        "post": {
          "summary": "Get hourly gender demographics analytics for a site",
          "tags": [
            "Analytics"
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "siteId": {
                      "type": "string"
                    },
                    "fromUtc": {
                      "type": "number"
                    },
                    "toUtc": {
                      "type": "number"
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "Male/Female counts for each hour bucket"
            }
          }
        }
      },
      "/api/analytics/entry-exit": {
        "post": {
          "summary": "Get combined entry–exit session history for a site (paginated)",
          "tags": [
            "Analytics"
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "siteId": {
                      "type": "string"
                    },
                    "fromUtc": {
                      "type": "number",
                      "description": "Start time UTC epoch millis"
                    },
                    "toUtc": {
                      "type": "number",
                      "description": "End time UTC epoch millis"
                    },
                    "pageSize": {
                      "type": "number",
                      "default": 50
                    },
                    "pageNumber": {
                      "type": "number",
                      "default": 1
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "Combined entry–exit session list (paginated)",
              "content": {
                "application/json": {
                  "schema": {
                    "type": "object",
                    "properties": {
                      "siteId": {
                        "type": "string"
                      },
                      "totalRecords": {
                        "type": "number"
                      },
                      "totalPages": {
                        "type": "number"
                      },
                      "pageNumber": {
                        "type": "number"
                      },
                      "pageSize": {
                        "type": "number"
                      },
                      "records": {
                        "type": "array",
                        "items": {
                          "type": "object",
                          "properties": {
                            "personId": {
                              "type": "string"
                            },
                            "personName": {
                              "type": "string"
                            },
                            "zoneId": {
                              "type": "string"
                            },
                            "zoneName": {
                              "type": "string"
                            },
                            "severity": {
                              "type": "string"
                            },
                            "entryUtc": {
                              "type": "number"
                            },
                            "entryLocal": {
                              "type": "string"
                            },
                            "exitUtc": {
                              "type": "number",
                              "nullable": true
                            },
                            "exitLocal": {
                              "type": "string",
                              "nullable": true
                            },
                            "dwellMinutes": {
                              "type": "number",
                              "nullable": true
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      },
      "/api/auth/login": {
        "post": {
          "summary": "Login and get JWT token",
          "tags": [
            "Auth"
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "properties": {
                    "email": {
                      "type": "string"
                    },
                    "password": {
                      "type": "string"
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "200": {
              "description": "JWT token"
            },
            "401": {
              "description": "Invalid credentials"
            }
          }
        }
      },
      "/api/health": {
        "get": {
          "summary": "Public health check",
          "tags": [
            "Health"
          ],
          "responses": {
            "200": {
              "description": "OK"
            }
          }
        }
      },
      "/api/health/secure": {
        "get": {
          "summary": "Secured health check",
          "security": [
            {
              "bearerAuth": []
            }
          ],
          "tags": [
            "Health"
          ],
          "responses": {
            "200": {
              "description": "OK with user info"
            },
            "401": {
              "description": "Unauthorized"
            }
          }
        }
      },
      "/api/sim/start": {
        "get": {
          "summary": "Start the live occupancy simulation",
          "description": "Begins synthetic movement of 1000 users across sites and zones. Emits real-time events using Socket.IO and stores datasets under /assets/dataset.",
          "security": [
            {
              "bearerAuth": []
            }
          ],
          "tags": [
            "Simulation"
          ],
          "responses": {
            "200": {
              "description": "Simulation started",
              "content": {
                "application/json": {
                  "example": {
                    "message": "Simulation started"
                  }
                }
              }
            },
            "401": {
              "description": "Unauthorized – missing or invalid JWT token"
            },
            "409": {
              "description": "Simulation already running (optional handling)"
            }
          }
        }
      },
      "/api/sim/stop": {
        "get": {
          "summary": "Stop the live occupancy simulation",
          "description": "Halts the generator; no more events or dataset writes until restarted.",
          "security": [
            {
              "bearerAuth": []
            }
          ],
          "tags": [
            "Simulation"
          ],
          "responses": {
            "200": {
              "description": "Simulation stopped",
              "content": {
                "application/json": {
                  "example": {
                    "message": "Simulation stopped"
                  }
                }
              }
            },
            "401": {
              "description": "Unauthorized – missing or invalid JWT token"
            },
            "409": {
              "description": "Simulation is not running (optional handling)"
            }
          }
        }
      },
      "/api/sites": {
        "get": {
          "summary": "Get all sites",
          "description": "Returns a list of all available sites",
          "security": [
            {
              "bearerAuth": []
            }
          ],
          "tags": [
            "Sites"
          ],
          "responses": {
            "200": {
              "description": "List of sites",
              "content": {
                "application/json": {
                  "schema": {
                    "type": "array",
                    "items": {
                      "type": "object",
                      "properties": {
                        "siteId": {
                          "type": "string",
                          "example": "SITE-AE-DXB-001"
                        },
                        "name": {
                          "type": "string",
                          "example": "Dubai Mall"
                        },
                        "timezone": {
                          "type": "string",
                          "example": "Asia/Dubai"
                        },
                        "country": {
                          "type": "string",
                          "example": "UAE"
                        },
                        "city": {
                          "type": "string",
                          "example": "Dubai"
                        },
                        "zones": {
                          "type": "array",
                          "items": {
                            "type": "object",
                            "properties": {
                              "zoneId": {
                                "type": "string",
                                "example": "Z-AE-DXB-001-H"
                              },
                              "name": {
                                "type": "string",
                                "example": "Luxury Retail Wing"
                              },
                              "securityLevel": {
                                "type": "string",
                                "enum": [
                                  "high",
                                  "medium",
                                  "low"
                                ],
                                "example": "high"
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            },
            "401": {
              "description": "Unauthorized"
            }
          }
        }
      },
      "/api/sites/{id}": {
        "get": {
          "summary": "Get site details by ID",
          "description": "Returns details of a single site based on `siteId`",
          "security": [
            {
              "bearerAuth": []
            }
          ],
          "tags": [
            "Sites"
          ],
          "parameters": [
            {
              "in": "path",
              "name": "id",
              "required": true,
              "schema": {
                "type": "string"
              },
              "example": "SITE-AE-DXB-001"
            }
          ],
          "responses": {
            "200": {
              "description": "Site found",
              "content": {
                "application/json": {
                  "schema": {
                    "type": "object",
                    "properties": {
                      "siteId": {
                        "type": "string"
                      },
                      "name": {
                        "type": "string"
                      },
                      "timezone": {
                        "type": "string"
                      },
                      "country": {
                        "type": "string"
                      },
                      "city": {
                        "type": "string"
                      },
                      "zones": {
                        "type": "array",
                        "items": {
                          "type": "object",
                          "properties": {
                            "zoneId": {
                              "type": "string"
                            },
                            "name": {
                              "type": "string"
                            },
                            "securityLevel": {
                              "type": "string",
                              "enum": [
                                "high",
                                "medium",
                                "low"
                              ]
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            },
            "401": {
              "description": "Unauthorized"
            },
            "404": {
              "description": "Site not found",
              "content": {
                "application/json": {
                  "schema": {
                    "type": "object",
                    "properties": {
                      "errorMessage": {
                        "type": "string",
                        "example": "Site not found"
                      }
                    }
                  }
                }
              }
            }
          }
        }
      },
      "/api/user/create": {
        "post": {
          "summary": "Create a new user (Admin Only)",
          "description": "Creates a new user and appends the user record to `users.ndjson`.\nOnly users with role **admin** can call this API.\n",
          "tags": [
            "Users"
          ],
          "security": [
            {
              "bearerAuth": []
            }
          ],
          "requestBody": {
            "required": true,
            "content": {
              "application/json": {
                "schema": {
                  "type": "object",
                  "required": [
                    "name",
                    "email"
                  ],
                  "properties": {
                    "name": {
                      "type": "string",
                      "example": "John Doe"
                    },
                    "email": {
                      "type": "string",
                      "format": "email",
                      "example": "johndoe@example.com"
                    }
                  }
                }
              }
            }
          },
          "responses": {
            "201": {
              "description": "User created successfully",
              "content": {
                "application/json": {
                  "example": {
                    "message": "User created successfully"
                  }
                }
              }
            },
            "400": {
              "description": "Invalid payload"
            },
            "403": {
              "description": "The requester does not have admin privileges",
              "content": {
                "application/json": {
                  "example": {
                    "errorMessage": "You are not allowed to create user"
                  }
                }
              }
            },
            "500": {
              "description": "Internal server error"
            }
          }
        }
      }
    },
    "tags": [
      {
        "name": "Analytics",
        "description": "Provides analytical insights on live simulation data generated inside the system. The controller exposes read-only APIs that operate on NDJSON time-series datasets written by the occupancy simulator.\nThese APIs do not emit live events and do not modify any data. They aggregate raw simulator history files into time-bucketed analytics.\nCurrently supported analytics:\n  • Hourly occupancy analytics — average number of people present in the site per hour\n  • Hourly demographics analytics — male/female count trend based on entry/exit events\n  • Paginated entry-exit logs\n\nTime is always stored in **UTC**. Clients must send `fromUtc` and `toUtc` in epoch-millis.\n⚠ These endpoints are **read-heavy** and optimized for NDJSON streaming, not WebSocket/SSE.\n"
      },
      {
        "name": "Simulation",
        "description": "Start and stop the live occupancy simulator"
      },
      {
        "name": "Sites",
        "description": "Site management APIs"
      }
    ]
  },
  "customOptions": {}
};
  url = options.swaggerUrl || url
  var urls = options.swaggerUrls
  var customOptions = options.customOptions
  var spec1 = options.swaggerDoc
  var swaggerOptions = {
    spec: spec1,
    url: url,
    urls: urls,
    dom_id: '#swagger-ui',
    deepLinking: true,
    presets: [
      SwaggerUIBundle.presets.apis,
      SwaggerUIStandalonePreset
    ],
    plugins: [
      SwaggerUIBundle.plugins.DownloadUrl
    ],
    layout: "StandaloneLayout"
  }
  for (var attrname in customOptions) {
    swaggerOptions[attrname] = customOptions[attrname];
  }
  var ui = SwaggerUIBundle(swaggerOptions)

  if (customOptions.oauth) {
    ui.initOAuth(customOptions.oauth)
  }

  if (customOptions.preauthorizeApiKey) {
    const key = customOptions.preauthorizeApiKey.authDefinitionKey;
    const value = customOptions.preauthorizeApiKey.apiKeyValue;
    if (!!key && !!value) {
      const pid = setInterval(() => {
        const authorized = ui.preauthorizeApiKey(key, value);
        if(!!authorized) clearInterval(pid);
      }, 500)

    }
  }

  if (customOptions.authAction) {
    ui.authActions.authorize(customOptions.authAction)
  }

  window.ui = ui
}
