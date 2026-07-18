const EF={elec:0.82,flight:90,
      bus:{
    diesel:{new:0.05,mid:0.07,old:0.10},
    cng:{new:0.03,mid:0.05,old:0.08},
    electric:{new:0.00,mid:0.00,old:0.00},
    petrol:{new:0.06,mid:0.08,old:0.11}
  },
bike:{
    "Hero MotoCorp":{
      "Splendor Plus":{petrol:{new:0.08,mid:0.10,old:0.12},electric:{new:0.00,mid:0.00,old:0.00}},
      "Passion Pro":{petrol:{new:0.09,mid:0.11,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
      "Glamour":{petrol:{new:0.10,mid:0.12,old:0.15},electric:{new:0.00,mid:0.00,old:0.00}},
      "Xtreme 160R":{petrol:{new:0.12,mid:0.15,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
      "HF Deluxe":{petrol:{new:0.07,mid:0.09,old:0.11},electric:{new:0.00,mid:0.00,old:0.00}},
      "Maestro Edge ":{petrol:{new:0.11,mid:0.14,old:0.17},electric:{new:0.00,mid:0.00,old:0.00}},
      "Destini 125":{petrol:{new:0.13,mid:0.16,old:0.19},electric:{new:0.02,mid:0.03,old:0.04}}
    },
    "Honda":{
      "Activa 6G":{petrol:{new:0.09,mid:0.11,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
      "CB Shine":{petrol:{new:0.10,mid:0.12,old:0.15},electric:{new:0.00,mid:0.00,old:0.00}},
      "Unicorn":{petrol:{new:0.11,mid:0.14,old:0.17},electric:{new:0.00,mid:0.00,old:0.00}},
      "CB Hornet 160R":{petrol:{new:0.12,mid:0.15,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
      "Dio":{petrol:{new:0.08,mid:0.10,old:0.12},electric:{new:0.00,mid:0.00,old:0.00}},
      "Livo":{petrol:{new:0.10,mid:0.12,old:0.15},electric:{new:0.00,mid:0.00,old:0.00}},
      "CBR 250R":{petrol:{new:0.14,mid:0.17,old:0.20},electric:{new:0.00,mid:0.04,old:0.05}},
      }
  },
  "TVS":{
      "Apache RTR 160":{petrol:{new:0.12,mid:0.15,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
      "Jupiter":{petrol:{new:0.10,mid:0.12,old:0.15},electric:{new:0.00,mid:0.00,old:0.00}},
      "Ntorq 125":{petrol:{new:0.11,mid:0.14,old:0.17},electric:{new:0.00,mid:0.00,old:0.00}},
      "XL10":{petrol:{new:0.09,mid:0.11,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
      "Sport":{petrol:{new:0.13,mid:0.16,old:0.19},electric:{new:0.00,mid:0.00,old:0.00}},
      "Zest":{petrol:{new:0.11,mid:0.14,old:0.17},electric:{new:0.00,mid:0.00,old:0.00}},
      "Star City Plus":{petrol:{new:0.10,mid:0.12,old:0.15},electric:{new:0.00,mid:0.00,old:0.00}}
  },
  "Bajaj":{
      "Pulsar 150":{petrol:{new:0.12,mid:0.15,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
      "CT 100":{petrol:{new:0.10,mid:0.12,old:0.15},electric:{new:0.00,mid:0.00,old:0.00}},
      "Dominar 400":{petrol:{new:0.14,mid:0.17,old:0.20},electric:{new:0.00,mid:0.00,old:0.00}},
      "Avenger Street 160":{petrol:{new:0.11,mid:0.14,old:0.17},electric:{new:0.00,mid:0.00,old:0.00}},
      "Platina 100":{petrol:{new:0.09,mid:0.11,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
      "V15":{petrol:{new:0.13,mid:0.16,old:0.19},electric:{new:0.00,mid:0.00,old:0.00}},
        "Pulsar NS200":{petrol:{new:0.13,mid:0.16,old:0.19},electric:{new:0.00,mid:0.00,old:0.00}}
    },
  "Royal Enfield":{
      "Himalayan ":{petrol:{new:0.14,mid:0.17,old:0.20},electric:{new:0.00,mid:0.00,old:0.00}},
      "Thunderbird 350":{petrol:{new:0.12,mid:0.15,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
      "Classic 350":{petrol:{new:0.13,mid:0.16,old:0.19},electric:{new:0.00,mid:0.00,old:0.00}},
      "Interceptor 650":{petrol:{new:0.15,mid:0.18,old:0.21},electric:{new:0.00,mid:0.00,old:0.00}},
      "Bullet 350":{petrol:{new:0.11,mid:0.14,old:0.17},electric:{new:0.00,mid:0.00,old:0.00}},
    "continental gt 650":{petrol:{new:0.16,mid:0.19,old:0.22},electric:{new:0.0,mid:0.00,old:0.00}},
    "Meteor 350":{petrol:{new:0.12,mid:0.15,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
    "Classic 500":{petrol:{new:0.14,mid:0.17,old:0.20},electric:{new:0.00,mid:0.00,old:0.00}}
},
"Yamaha":{
    "FZ25":{petrol:{new:0.12,mid:0.15,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
    "R15 V3":{petrol:{new:0.13,mid:0.16,old:0.19},electric:{new:0.00,mid:0.00,old:0.00}},
    "MT-15":{petrol:{new:0.14,mid:0.17,old:0.20},electric:{new:0.00,mid:0.00,old:0.00}},
    "FZ-S V3":{petrol:{new:0.11,mid:0.14,old:0.17},electric:{new:0.00,mid:0.00,old:0.00}},
    "YZF R3":{petrol:{new:0.15,mid:0.18,old:0.21},electric:{new:0.00,mid:0.00,old:0.00}},
    "Fascino 125":{petrol:{new:0.10,mid:0.12,old:0.15},electric:{new:0.00,mid:0.00,old:0.00}},
    "Ray ZR 125":{petrol:{new:0.11,mid:0.14,old:0.17},electric:{new:0.00,mid:0.00,old:0.00}}
},
"KTM":{ 
    "Duke 200":{petrol:{new:0.12,mid:0.15,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
    "RC 200":{petrol:{new:0.13,mid:0.16,old:0.19},electric:{new:0.00,mid:0.00,old:0.00}},
    "Duke 390":{petrol:{new:0.14,mid:0.17,old:0.20},electric:{new:0.00,mid:0.00,old:0.00}},
    "RC 390":{petrol:{new:0.15,mid:0.18,old:0.21},electric:{new:0.00,mid:0.00,old:0.00}},
    "Adventure 390":{petrol:{new:0.16,mid:0.19,old:0.22},electric:{new:0.00,mid:0.00,old:0.00}},
    "Duke 125":{petrol:{new:0.10,mid:0.12,old:0.15},electric:{new:0.00,mid:0.00,old:0.00}},
    "RC 125":{petrol:{new:0.11,mid:0.14,old:0.17},electric:{new:0.00,mid:0.00,old:0.00}
}

},

  car:{
    "Maruti Suzuki":{
      "Swift":{petrol:{new:0.12,mid:0.15,old:0.18},diesel:{new:0.10,mid:0.13,old:0.16},cng:{new:0.08,mid:0.10,old:0.12},electric:{new:0.00,mid:0.00,old:0.00}},
    
    "WagonR":{petrol:{new:0.14,mid:0.17,old:0.20},diesel:{new:0.12,mid:0.15,old:0.18},cng:{new:0.10,mid:0.12,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
    "Alto K10":{petrol:{new:0.10,mid:0.12,old:0.15},diesel:{new:0.08,mid:0.10,old:0.13},cng:{new:0.06,mid:0.08,old:0.10},electric:{new:0.00,mid:0.00,old:0.00}},
    "Dzire":{petrol:{new:0.13,mid:0.16,old:0.19},diesel:{new:0.11,mid:0.14,old:0.17},cng:{new:0.09,mid:0.11,old:0.13},electric:{new:0.00,mid:0.00,old:0.00}},
    "Baleno":{petrol:{new:0.15,mid:0.18,old:0.21},diesel:{new:0.13,mid:0.16,old:0.19},cng:{new:0.11,mid:0.13,old:0.15},electric:{new:0.00,mid:0.00,old:0.00}},
     "Fronx":{petrol:{new:0.16,mid:0.19,old:0.22},diesel:{new:0.14,mid:0.17,old:0.20},cng:{new:0.12,mid:0.14,old:0.16},electric:{new:0.00,mid:0.00,old:0.00}},
     "Brezza":{petrol:{new:0.17,mid:0.20,old:0.23},diesel:{new:0.15,mid:0.18,old:0.21},cng:{new:0.13,mid:0.15,old:0.17},electric:{new:0.00,mid:0.00,old:0.00}},
     "Grand Vitara":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}}, 
      "Ertiga":{petrol:{new:0.14,mid:0.17,old:0.20},diesel:{new:0.12,mid:0.15,old:0.18},cng:{new:0.10,mid:0.12,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},  
      "XL6":{petrol:{new:0.15,mid:0.18,old:0.21},diesel:{new:0.13,mid:0.16,old:0.19},cng:{new:0.11,mid:0.13,old:0.15},electric:{new:0.00,mid:0.00,old:0.00}},
      "Jimny":{petrol:{new:0.20,mid:0.25,old:0.30},diesel:{new:0.18,mid:0.22,old:0.28},cng:{new:0.15,mid:0.20,old:0.25},electric:{new:0.00,mid:0.00,old:0.00}}
    },
    "Toyota": {
      "Camry Hybrid":{petrol:{new:0.08,mid:0.10,old:0.12},diesel:{new:0.06,mid:0.08,old:0.10},cng:{new:0.04,mid:0.06,old:0.08},electric:{new:0.00,mid:0.00,old:0.00}},
      "Prius":{petrol:{new:0.07,mid:0.09,old:0.11},diesel:{new:0.05,mid:0.07,old:0.09},cng:{new:0.03,mid:0.05,old:0.07},electric:{new:0.00,mid:0.00,old:0.00}},
      "Glanza":{petrol:{new:0.12,mid:0.15,old:0.18},diesel:{new:0.10,mid:0.13,old:0.16},cng:{new:0.08,mid:0.10,old:0.12},electric:{new:0.00,mid:0.00,old:0.00}},
      "Urban Cruiser":{petrol:{new:0.14,mid:0.17,old:0.20},diesel:{new:0.12,mid:0.15,old:0.18},cng:{new:0.10,mid:0.12,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
      "Vellfire":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
      "Fortuner":{petrol:{new:0.20,mid:0.25,old:0.30},diesel:{new:0.18,mid:0.22,old:0.28},cng:{new:0.15,mid:0.20,old:0.25},electric:{new:0.00,mid:0.00,old:0.00}},
      "Innova Crysta":{petrol:{new:0.16,mid:0.19,old:0.22},diesel:{new:0.14,mid:0.17,old:0.20},cng:{new:0.12,mid:0.14,old:0.16},electric:{new:0.00,mid:0.00,old:0.00}}

    },
      "Honda": {
        "City":{petrol:{new:0.13,mid:0.16,old:0.19},diesel:{new:0.11,mid:0.14,old:0.17},cng:{new:0.09,mid:0.11,old:0.13},electric:{new:0.00,mid:0.00,old:0.00}},
        "Amaze":{petrol:{new:0.12,mid:0.15,old:0.18},diesel:{new:0.10,mid:0.13,old:0.16},cng:{new:0.08,mid:0.10,old:0.12},electric:{new:0.00,mid:0.00,old:0.00}},
        "City e:HEV":{petrol:{new:0.08,mid:0.10,old:0.12},diesel:{new:0.06,mid:0.08,old:0.10},cng:{new:0.04,mid:0.06,old:0.08},electric:{new:0.00,mid:0.00,old:0.00}},
        "Elevate":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}}
  },
  "Ford": {
    "Mustang Mach-E":{petrol:{new:0.10,mid:0.12,old:0.15},diesel:{new:0.08,mid:0.10,old:0.13},cng:{new:0.06,mid:0.08,old:0.10},electric:{new:0.00,mid:0.00,old:0.00}},
    "Figo":{petrol:{new:0.14,mid:0.17,old:0.20},diesel:{new:0.12,mid:0.15,old:0.18},cng:{new:0.10,mid:0.12,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
    "Freestyle":{petrol:{new:0.15,mid:0.18,old:0.21},diesel:{new:0.13,mid:0.16,old:0.19},cng:{new:0.11,mid:0.13,old:0.15},electric:{new:0.00,mid:0.00,old:0.00}},
    "EcoSport":{petrol:{new:0.16,mid:0.19,old:0.22},diesel:{new:0.14,mid:0.17,old:0.20},cng:{new:0.12,mid:0.14,old:0.16},electric:{new:0.00,mid:0.00,old:0.00}},
    "Endeavour":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}}
  },
  "BMW":{

  "i3":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}},
    "i4":{petrol:{new:0.06,mid:0.08,old:0.11},diesel:{new:0.04,mid:0.06,old:0.09},cng:{new:0.03,mid:0.05,old:0.07},electric:{new:0.00,mid:0.00,old:0.00}},
    "iX":{petrol:{new:0.07,mid:0.09,old:0.12},diesel:{new:0.05,mid:0.07,old:0.10},cng:{new:0.04,mid:0.06,old:0.08},electric:{new:0.00,mid:0.00,old:0.00}},
    "X1":{petrol:{new:0.15,mid:0.18,old:0.21},diesel:{new:0.13,mid:0.16,old:0.19},cng:{new:0.11,mid:0.13,old:0.15},electric:{new:0.00,mid:0.00,old:0.00}},  
    "X3":{petrol:{new:0.16,mid:0.19,old:0.22},diesel:{new:0.14,mid:0.17,old:0.20},cng:{new:0.12,mid:0.14,old:0.16},electric:{new:0.00,mid:0.00,old:0.00}},
    "X5":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
    "3 Series":{petrol:{new:0.14,mid:0.17,old:0.20},diesel:{new:0.12,mid:0.15,old:0.18},cng:{new:0.10,mid:0.12,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
    "5 Series":{petrol:{new:0.16,mid:0.19,old:0.22},diesel:{new:0.14,mid:0.17,old:0.20},cng:{new:0.12,mid:0.14,old:0.16},electric:{new:0.00,mid:0.00,old:0.00}},
    "7 Series":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}}
  },
  "Mercedes": {
    "EQS":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}},
    "EQC":{petrol:{new:0.06,mid:0.08,old:0.11},diesel:{new:0.04,mid:0.06,old:0.09},cng:{new:0.03,mid:0.05,old:0.07},electric:{new:0.00,mid:0.00,old:0.00}},
    "S-Class":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
    "E-Class":{petrol:{new:0.14,mid:0.17,old:0.20},diesel:{new:0.12,mid:0.15,old:0.18},cng:{new:0.10,mid:0.12,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
    "C-Class":{petrol:{new:0.13,mid:0.16,old:0.19},diesel:{new:0.11,mid:0.14,old:0.17},cng:{new:0.09,mid:0.11,old:0.13},electric:{new:0.00,mid:0.00,old:0.00}},
    "A-Class":{petrol:{new:0.12,mid:0.15,old:0.18},diesel:{new:0.10,mid:0.13,old:0.16},cng:{new:0.08,mid:0.10,old:0.12},electric:{new:0.00,mid:0.00,old:0.00}},
    "GLA":{petrol:{new:0.15,mid:0.18,old:0.21},diesel:{new:0.13,mid:0.16,old:0.19},cng:{new:0.11,mid:0.13,old:0.15},electric:{new:0.00,mid:0.00,old:0.00}},
    "GLC":{petrol:{new:0.16,mid:0.19,old:0.22},diesel:{new:0.14,mid:0.17,old:0.20},cng:{new:0.12,mid:0.14,old:0.16},electric:{new:0.00,mid:0.00,old:0.00}},
    "GLE":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}}
},
"Audi": {
  "Q5":{petrol:{new:0.15,mid:0.18,old:0.21},diesel:{new:0.13,mid:0.16,old:0.19},cng:{new:0.11,mid:0.13,old:0.15},electric:{new:0.00,mid:0.00,old:0.00}},
  "Q7":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
  "Q3":{petrol:{new:0.14,mid:0.17,old:0.20},diesel:{new:0.12,mid:0.15,old:0.18},cng:{new:0.10,mid:0.12,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
  "Vento":{petrol:{new:0.14,mid:0.17,old:0.20},diesel:{new:0.12,mid:0.15,old:0.18},cng:{new:0.10,mid:0.12,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
  "Taigun":{petrol:{new:0.16,mid:0.19,old:0.22},diesel:{new:0.14,mid:0.17,old:0.20},cng:{new:0.12,mid:0.14,old:0.16},electric:{new:0.00,mid:0.00,old:0.00}},
  "T-Roc":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
  "Tiguan":{petrol:{new:0.20,mid:0.25,old:0.30},diesel:{new:0.18,mid:0.22,old:0.28},cng:{new:0.15,mid:0.20,old:0.25},electric:{new:0.00,mid:0.00,old:0.00}},
  "Touareg":{petrol:{new:0.22,mid:0.28,old:0.35},diesel:{new:0.20,mid:0.25,old:0.30},cng:{new:0.18,mid:0.22,old:0.28},electric:{new:0.06,mid:0.08,old:0.12}},
  "ID.3":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}},
  "ID.4":{petrol:{new:0.06,mid:0.08,old:0.11},diesel:{new:0.04,mid:0.06,old:0.09},cng:{new:0.03,mid:0.05,old:0.07},electric:{new:0.00,mid:0.00,old:0.00}}
},
"Hyundai  ": {
  "i20":{petrol:{new:0.12,mid:0.15,old:0.18},diesel:{new:0.10,mid:0.13,old:0.16},cng:{new:0.08,mid:0.10,old:0.12},electric:{new:0.00,mid:0.00,old:0.00}},
  "Grand i10 Nios":{petrol:{new:0.14,mid:0.17,old:0.20},diesel:{new:0.12,mid:0.15,old:0.18},cng:{new:0.10,mid:0.12,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
  "Aura":{petrol:{new:0.16,mid:0.19,old:0.22},diesel:{new:0.14,mid:0.17,old:0.20},cng:{new:0.12,mid:0.14,old:0.16},electric:{new:0.00,mid:0.00,old:0.00}},
  "Venue":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
  "Creta":{petrol:{new:0.20,mid:0.25,old:0.30},diesel:{new:0.18,mid:0.22,old:0.28},cng:{new:0.15,mid:0.20,old:0.25},electric:{new:0.00,mid:0.00,old:0.00}},
  "Alcazar":{petrol:{new:0.22,mid:0.28,old:0.35},diesel:{new:0.20,mid:0.25,old:0.30},cng:{new:0.18,mid:0.22,old:0.28},electric:{new:0.00,mid:0.00,old:0.00}},
  "Verna":{petrol:{new:0.14,mid:0.17,old:0.20},diesel:{new:0.12,mid:0.15,old:0.18},cng:{new:0.10,mid:0.12,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
  "Tucson":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
  "Ioniq 5":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}},
  "Kona EV":{petrol:{new:0.06,mid:0.08,old:0.11},diesel:{new:0.04,mid:0.06,old:0.09},cng:{new:0.03,mid:0.05,old:0.07},electric:{new:0.00,mid:0.00,old:0.00}},
  "Exter":{petrol:{new:0.16,mid:0.19,old:0.22},diesel:{new:0.14,mid:0.17,old:0.20},cng:{new:0.12,mid:0.14,old:0.16},electric:{new:0.00,mid:0.00,old:0.00}}  
},
"Kia": {
  "Sonet EV":{petrol:{new:0.12,mid:0.15,old:0.18},diesel:{new:0.10,mid:0.13,old:0.16},cng:{new:0.08,mid:0.10,old:0.12},electric:{new:0.00,mid:0.00,old:0.00}},
  "Seltos ":{petrol:{new:0.14,mid:0.17,old:0.20},diesel:{new:0.12,mid:0.15,old:0.18},cng:{new:0.10,mid:0.12,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
  "EV6":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}},
  "Carnival":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
  "Carens":{petrol:{new:0.16,mid:0.19,old:0.22},diesel:{new:0.14,mid:0.17,old:0.20},cng:{new:0.12,mid:0.14,old:0.16},electric:{new:0.00,mid:0.00,old:0.00}},
  "Niro EV":{petrol:{new:0.20,mid:0.25,old:0.30},diesel:{new:0.18,mid:0.22,old:0.28},cng:{new:0.15,mid:0.20,old:0.25},electric:{new:0.00,mid:0.00,old:0.00}}
},
"chevrolet": {
  "Camaro":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
  "Bolt EV":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}},
  "Sail":{petrol:{new:0.12,mid:0.15,old:0.18},diesel:{new:0.10,mid:0.13,old:0.16},cng:{new:0.08,mid:0.10,old:0.12},electric:{new:0.00,mid:0.00,old:0.00}},
  "Beat":{petrol:{new:0.14,mid:0.17,old:0.20},diesel:{new:0.12,mid:0.15,old:0.18},cng:{new:0.10,mid:0.12,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
  "Enjoy":{petrol:{new:0.16,mid:0.19,old:0.22},diesel:{new:0.14,mid:0.17,old:0.20},cng:{new:0.12,mid:0.14,old:0.16},electric:{new:0.00,mid:0.00,old:0.00}},
  "Cruze":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
  "Trailblazer":{petrol:{new:0.20,mid:0.25,old:0.30},diesel:{new:0.18,mid:0.22,old:0.28},cng:{new:0.15,mid:0.20,old:0.25},electric:{new:0.00,mid:0.00,old:0.00}}
  },
  "Nissan": {
    "Leaf EV":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}},
    "Micra":{petrol:{new:0.12,mid:0.15,old:0.18},diesel:{new:0.10,mid:0.13,old:0.16},cng:{new:0.08,mid:0.10,old:0.12},electric:{new:0.00,mid:0.00,old:0.00}},
    "Sunny":{petrol:{new:0.14,mid:0.17,old:0.20},diesel:{new:0.12,mid:0.15,old:0.18},cng:{new:0.10,mid:0.12,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
    "Kicks":{petrol:{new:0.16,mid:0.19,old:0.22},diesel:{new:0.14,mid:0.17,old:0.20},cng:{new:0.12,mid:0.14,old:0.16},electric:{new:0.00,mid:0.00,old:0.00}},
    "Magnite":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
    "Altima":{petrol:{new:0.20,mid:0.25,old:0.30},diesel:{new:0.18,mid:0.22,old:0.28},cng:{new:0.15,mid:0.20,old:0.25},electric:{new:0.00,mid:0.00,old:0.00}},
},
"Subaru": {
  "XV":{petrol:{new:0.14,mid:0.17,old:0.20},diesel:{new:0.12,mid:0.15,old:0.18},cng:{new:0.10,mid:0.12,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
  "Forester":{petrol:{new:0.16,mid:0.19,old:0.22},diesel:{new:0.14,mid:0.17,old:0.20},cng:{new:0.12,mid:0.14,old:0.16},electric:{new:0.00,mid:0.00,old:0.00}},
  "Outback":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
  "Impre za":{petrol:{new:0.12,mid:0.15,old:0.18},diesel:{new:0.10,mid:0.13,old:0.16},cng:{new:0.08,mid:0.10,old:0.12},electric:{new:0.00,mid:0.00,old:0.00}},
  "WRX":{petrol:{new:0.20,mid:0.25,old:0.30},diesel:{new:0.18,mid:0.22,old:0.28},cng:{new:0.15,mid:0.20,old:0.25},electric:{new:0.00,mid:0.00,old:0.00}},
},
"Volvo": {
  "XC40":{petrol:{new:0.14,mid:0.17,old:0.20},diesel:{new:0.12,mid:0.15,old:0.18},cng:{new:0.10,mid:0.12,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
  "XC60":{petrol:{new:0.16,mid:0.19,old:0.22},diesel:{new:0.14,mid:0.17,old:0.20},cng:{new:0.12,mid:0.14,old:0.16},electric:{new:0.00,mid:0.00,old:0.00}},
  "XC90":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
  "S60":{petrol:{new:0.12,mid:0.15,old:0.18},diesel:{new:0.10,mid:0.13,old:0.16},cng:{new:0.08,mid:0.10,old:0.12},electric:{new:0.00,mid:0.00,old:0.00}},
  "S90":{petrol:{new:0.16,mid:0.19,old:0.22},diesel:{new:0.14,mid:0.17,old:0.20},cng:{new:0.12,mid:0.14,old:0.16},electric:{new:0.00,mid:0.00,old:0.00}},
  "V60":{petrol:{new:0.14,mid:0.17,old:0.20},diesel:{new:0.12,mid:0.15,old:0.18},cng:{new:0.10,mid:0.12,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
  "V90":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
  "XC40 Recharge":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}}  
},
"Jaguar": {
  "XE":{petrol:{new:0.14,mid:0.17,old:0.20},diesel:{new:0.12,mid:0.15,old:0.18},cng:{new:0.10,mid:0.12,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
  "XF":{petrol:{new:0.16,mid:0.19,old:0.22},diesel:{new:0.14,mid:0.17,old:0.20},cng:{new:0.12,mid:0.14,old:0.16},electric:{new:0.00,mid:0.00,old:0.00}},
  "XJ":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
  "F-Pace":{petrol:{new:0.20,mid:0.25,old:0.30},diesel:{new:0.18,mid:0.22,old:0.28},cng:{new:0.15,mid:0.20,old:0.25},electric:{new:0.00,mid:0.00,old:0.00}},
  "E-Pace":{petrol:{new:0.16,mid:0.19,old:0.22},diesel:{new:0.14,mid:0.17,old:0.20},cng:{new:0.12,mid:0.14,old:0.16},electric:{new:0.00,mid:0.00,old:0.00}},
  "I-Pace":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}}
},
"Land Rover": {
  "Range Rover Evoque":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
  "Range Rover Sport":{petrol:{new:0.20,mid:0.25,old:0.30},diesel:{new:0.18,mid:0.22,old:0.28},cng:{new:0.15,mid:0.20,old:0.25},electric:{new:0.00,mid:0.00,old:0.00}},
  "Range Rover Velar":{petrol:{new:0.16,mid:0.19,old:0.22},diesel:{new:0.14,mid:0.17,old:0.20},cng:{new:0.12,mid:0.14,old:0.16},electric:{new:0.00,mid:0.00,old:0.00}},
  "Defender":{petrol:{new:0.22,mid:0.28,old:0.35},diesel:{new:0.20,mid:0.25,old:0.30},cng:{new:0.18,mid:0.22,old:0.28},electric:{new:0.00,mid:0.00,old:0.00}},
  "Discovery":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
},
"Porsche": {
  "Macan":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
  "Cayenne":{petrol:{new:0.20,mid:0.25,old:0.30},diesel:{new:0.18,mid:0.22,old:0.28},cng:{new:0.15,mid:0.20,old:0.25},electric:{new:0.00,mid:0.00,old:0.00}},
  "Taycan":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}},
  "Panamera":{petrol:{new:0.16,mid:0.19,old:0.22},diesel:{new:0.14,mid:0.17,old:0.20},cng:{new:0.12,mid:0.14,old:0.16},electric:{new:0.00,mid:0.00,old:0.00}}
   

  },
"Ferrari": {
  "Roma":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
  "Portofino":{petrol:{new:0.20,mid:0.25,old:0.30},diesel:{new:0.18,mid:0.22,old:0.28},cng:{new:0.15,mid:0.20,old:0.25},electric:{new:0.00,mid:0.00,old:0.00}},
  "F8 Tributo":{petrol:{new:0.22,mid:0.28,old:0.35},diesel:{new:0.20,mid:0.25,old:0.30},cng:{new:0.18,mid:0.22,old:0.28},electric:{new:0.00,mid:0.00,old:0.00}},
  "SF90 Stradale":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}},
   "812 Superfast":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}}
  },
"Lamborghini": {
  "Huracan":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
  "Aventador":{petrol:{new:0.20,mid:0.25,old:0.30},diesel:{new:0.18,mid:0.22,old:0.28},cng:{new:0.15,mid:0.20,old:0.25},electric:{new:0.00,mid:0.00,old:0.00}},
  "Urus":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}},
    
  },
"McLaren": {
  "Artura":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
  "720S":{petrol:{new:0.20,mid:0.25,old:0.30},diesel:{new:0.18,mid:0.22,old:0.28},cng:{new:0.15,mid:0.20,old:0.25},electric:{new:0.00,mid:0.00,old:0.00}},
  "GT":{petrol:{new:0.22,mid:0.28,old:0.35},diesel:{new:0.20,mid:0.25,old:0.30},cng:{new:0.18,mid:0.22,old:0.28},electric:{new:0.00,mid:0.00,old:0.00}},
  "p1":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}}

  },
  

"Bugatti": {
  "Chiron":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
  "Divo":{petrol:{new:0.20,mid:0.25,old:0.30},diesel:{new:0.18,mid:0.22,old:0.28},cng:{new:0.15,mid:0.20,old:0.25},electric:{new:0.00,mid:0.00,old:0.00}},
  "Centodieci":{petrol:{new:0.22,mid:0.28,old:0.35},diesel:{new:0.20,mid:0.25,old:0.30},cng:{new:0.18,mid:0.22,old:0.28},electric:{new:0.00,mid:0.00,old:0.00}}
},
"Koenigsegg": {
  "Agera":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
  "Regera":{petrol:{new:0.20,mid:0.25,old:0.30},diesel:{new:0.18,mid:0.22,old:0.28},cng:{new:0.15,mid:0.20,old:0.25},electric:{new:0.00,mid:0.00,old:0.00}},
  "Jesko":{petrol:{new:0.22,mid:0.28,old:0.35},diesel:{new:0.20,mid:0.25,old:0.30},cng:{new:0.18,mid:0.22,old:0.28},electric:{new:0.00,mid:0.00,old:0.00}} 
},
"Pagani": {
  "Huayra":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
  "Zonda":{petrol:{new:0.20,mid:0.25,old:0.30},diesel:{new:0.18,mid:0.22,old:0.28},cng:{new:0.15,mid:0.20,old:0.25},electric:{new:0.00,mid:0.00,old:0.00}}
  },
"Rimac": {
  "C_Two":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}},
  "Nevera":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}}
},
"Tata": {
  "Tiago":{petrol:{new:0.12,mid:0.15,old:0.18},diesel:{new:0.10,mid:0.13,old:0.16},cng:{new:0.08,mid:0.10,old:0.12},electric:{new:0.00,mid:0.00,old:0.00}},
  "Tiago EV":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}},
  "Tigor":{petrol:{new:0.14,mid:0.17,old:0.20},diesel:{new:0.12,mid:0.15,old:0.18},cng:{new:0.10,mid:0.12,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
  "Tigor EV":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}},
  "Altroz":{petrol:{new:0.16,mid:0.19,old:0.22},diesel:{new:0.14,mid:0.17,old:0.20},cng:{new:0.12,mid:0.14,old:0.16},electric:{new:0.00,mid:0.00,old:0.00}},
  "Nexon":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
  "Nexon EV":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}},
  "Harrier":{petrol:{new:0.20,mid:0.25,old:0.30},diesel:{new:0.18,mid:0.22,old:0.28},cng:{new:0.15,mid:0.20,old:0.25},electric:{new:0.00,mid:0.00,old:0.00}},
  "Safari":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}}

},
"Mahindra": {
  "Scorpio-N":{petrol:{new:0.12,mid:0.15,old:0.18},diesel:{new:0.10,mid:0.13,old:0.16},cng:{new:0.08,mid:0.10,old:0.12},electric:{new:0.00,mid:0.00,old:0.00}},
  "Thar":{petrol:{new:0.14,mid:0.17,old:0.20},diesel:{new:0.12,mid:0.15,old:0.18},cng:{new:0.10,mid:0.12,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
  "XUV700":{petrol:{new:0.16,mid:0.19,old:0.22},diesel:{new:0.14,mid:0.17,old:0.20},cng:{new:0.12,mid:0.14,old:0.16},electric:{new:0.00,mid:0.00,old:0.00}},
  "Bolero":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
  "Bolero Neo":{petrol:{new:0.20,mid:0.25,old:0.30},diesel:{new:0.18,mid:0.22,old:0.28},cng:{new:0.15,mid:0.20,old:0.25},electric:{new:0.00,mid:0.00,old:0.00}},
  "XUV300 (3XO)":{petrol:{new:0.14,mid:0.17,old:0.20},diesel:{new:0.12,mid:0.15,old:0.18},cng:{new:0.10,mid:0.12,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
  "XUV400 EV":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}}
},
"Renault": {
  "Kwid":{petrol:{new:0.12,mid:0.15,old:0.18},diesel:{new:0.10,mid:0.13,old:0.16},cng:{new:0.08,mid:0.10,old:0.12},electric:{new:0.00,mid:0.00,old:0.00}},
  "Triber":{petrol:{new:0.14,mid:0.17,old:0.20},diesel:{new:0.12,mid:0.15,old:0.18},cng:{new:0.10,mid:0.12,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
  "Duster":{petrol:{new:0.16,mid:0.19,old:0.22},diesel:{new:0.14,mid:0.17,old:0.20},cng:{new:0.12,mid:0.14,old:0.16},electric:{new:0.00,mid:0.00,old:0.00}},
  "Captur":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
  "Kiger":{petrol:{new:0.20,mid:0.25,old:0.30},diesel:{new:0.18,mid:0.22,old:0.28},cng:{new:0.15,mid:0.20,old:0.25},electric:{new:0.00,mid:0.00,old:0.00}},
  "Zoe EV":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}}
  },
  "Mitsubishi": {
  "Mirage":{petrol:{new:0.12,mid:0.15,old:0.18},diesel:{new:0.10,mid:0.13,old:0.16},cng:{new:0.08,mid:0.10,old:0.12},electric:{new:0.00,mid:0.00,old:0.00}},
  "Eclipse Cross":{petrol:{new:0.14,mid:0.17,old:0.20},diesel:{new:0.12,mid:0.15,old:0.18},cng:{new:0.10,mid:0.12,old:0.14},electric:{new:0.00,mid:0.00,old:0.00}},
  "Outlander":{petrol:{new:0.16,mid:0.19,old:0.22},diesel:{new:0.14,mid:0.17,old:0.20},cng:{new:0.12,mid:0.14,old:0.16},electric:{new:0.00,mid:0.00,old:0.00}},
  "Pajero Sport":{petrol:{new:0.18,mid:0.21,old:0.24},diesel:{new:0.16,mid:0.19,old:0.22},cng:{new:0.14,mid:0.16,old:0.18},electric:{new:0.00,mid:0.00,old:0.00}},
  "Triton":{petrol:{new:0.20,mid:0.25,old:0.30},diesel:{new:0.18,mid:0.22,old:0.28},cng:{new:0.15,mid:0.20,old:0.25},electric:{new:0.00,mid:0.00,old:0.00}}
},
"Tesla": {
  "Model 3":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}},
  "Model S":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}},
  "Model X":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}},
  "Model Y":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}},
  "Cybertruck":{petrol:{new:0.05,mid:0.07,old:0.10},diesel:{new:0.03,mid:0.05,old:0.08},cng:{new:0.02,mid:0.04,old:0.06},electric:{new:0.00,mid:0.00,old:0.00}}
}
}
};


let total=0;

const backgrounds={
//  1: "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1920&q=80')",
//   2: "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80')",
//   3: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80')",
//   4: "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1920&q=80')",
//   5: "url('https://images.unsplash.com/photo-1508873696983-2dfd5898f08b?auto=format&fit=crop&w=1920&q=80')"
  1:"url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1920&q=80')",
2:"url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1920&q=80')",
3:"url('https://images.unsplash.com/photo-1494783367193-149034c05e8f?auto=format&fit=crop&w=1920&q=80')",
4:"url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80')",
5:"url('https://images.unsplash.com/photo-1508873696983-2dfd5898f08b?auto=format&fit=crop&w=1920&q=80')",
6:"url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80')"



};
function setBackground(step){
  document.body.style.background=`${backgrounds[step]} no-repeat center center/cover`;
}

function hideAll(){
  for(let i=1;i<=5;i++){document.getElementById(`step${i}`).classList.add('hidden');}
}

// Navigation functions
function goToCalc(){
  const name=document.getElementById('name').value.trim();
  const email=document.getElementById('email').value.trim();
  const city=document.getElementById('city').value.trim();
  if(!name||!email||!city){alert("Please fill all fields 🙂");return;}
  document.getElementById('userName').textContent=name;
  hideAll();
  document.getElementById('step2').classList.remove('hidden');
  setBackground(2);
}
function backToIntro(){hideAll();document.getElementById('step1').classList.remove('hidden');setBackground(1);}
 document.getElementById('step1').classList.remove('hidden');setBackground(1);
const carModels = {
    "Mahindra": ["Scorpio-N", "Thar", "XUV700", "Bolero", "Bolero Neo", "XUV300 (3XO)", "XUV400 EV"],
    "Tata": ["Tiago", "Tiago EV", "Tigor", "Tigor EV", "Altroz", "Nexon", "Nexon EV", "Harrier", "Safari"],
    "Maruti Suzuki": ["Alto K10", "WagonR", "Swift", "Dzire", "Baleno", "Fronx", "Brezza", "Grand Vitara", "Ertiga", "XL6", "Jimny"],
    "Hyundai": ["Exter", "i20", "Grand i10 Nios", "Aura", "Venue", "Creta", "Alcazar", "Verna", "Tucson", "Ioniq 5", "Kona EV"],
    "Honda": ["Amaze", "City", "City e:HEV", "Elevate"],
    "Toyota": ["Glanza", "Urban Cruiser", "Vellfire", "Fortuner", "Innova Crysta", "Camry Hybrid", "Prius"],
    "Ford": ["Figo", "Freestyle", "EcoSport", "Endeavour", "Mustang Mach-E"],
    "BMW": ["3 Series", "5 Series", "7 Series", "X1", "X3", "X5", "i3", "i4", "iX"],
    "Mercedes": ["A-Class", "C-Class", "E-Class", "S-Class    ", "GLA", "GLC", "GLE", "EQC", "EQS"],
    "Audi": ["A3", "A4", "A6", "A8", "Q3", "Q5", "Q7", "Q8", "e-tron"],
    "Volkswagen": ["Polo", "Vento", "Taigun", "T-Roc", "Tiguan", "Touareg", "ID.3", "ID.4"],
    "Skoda": ["Slavia", "Kushaq", "Octavia", "Superb", "Kodiaq", "Enyaq iV"],
    "Renault": ["Kwid", "Triber", "Duster", "Captur", "Kiger", "Zoe EV"],
    "Mitsubishi": ["Mirage", "Eclipse Cross", "Outlander", "Pajero Sport", "Triton"],
    "Chevrolet": ["Sail", "Beat", "Enjoy", "Cruze", "Trailblazer", "Camaro", "Bolt EV"],
    "Nissan": ["Micra", "Sunny", "Kicks", "Magnite    ", "Altima", "Leaf EV"],
    "Subaru": ["XV", "Forester", "Outback", "Impre  za", "WRX"],
    "Volvo": ["XC40", "XC60", "XC90", "S60", "S90", "V60", "V90", "XC40 Recharge"],
    "Jaguar": ["XE", "XF", "XJ", "F-Pace", "E-Pace", "I-Pace"],
    "Land Rover": ["Range Rover Evoque", "Range Rover Velar", "Range Rover Sport", "Range Rover", "Defender"],
    "Porsche": ["Macan", "Cayenne", "Panamera", "Taycan"],
    "Ferrari": ["Portofino", "Roma", "F8 Tributo", "SF90 Stradale", "812 Superfast"],
    "Lamborghini": ["Huracan", "Aventador", "Urus"],    
    "McLaren": ["Artura", "GT", "720S", "P1"],
    "Bugatti": ["Chiron", "Divo", "Centodieci"],
    "Koenigsegg": ["Agera", "Regera", "Jesko"],
    "Pagani": ["Huayra", "Zonda"],
    "Rimac": ["C_Two", "Nevera"],
    "Tesla": ["Model 3", "Model Y", "Model S", "Model X", "Cybertruck"],
    "Kia":["Sonet EV","Seltos","Carnival","Carens","EV6","Niro EV"]

};
const companySelect=document.getElementById('carCompany');
const modelSelect=document.getElementById('carModel');
 const ageSelect=document.getElementById('carAge');
 const fuelSelect=document.getElementById('carFuel');
 const busFuelSelect=document.getElementById('busFuel');
const busAgeSelect=document.getElementById('busAge');

  companySelect.addEventListener("change", function () {
    const selectedCompany = this.value;
    modelSelect.innerHTML = "<option>Select Model</option>"; // reset

    if (carModels[selectedCompany]) {
      carModels[selectedCompany].forEach(model => {
        let opt = document.createElement("option");
        opt.value = model;
        opt.innerText = model;
        modelSelect.appendChild(opt);
      });
    }
    });
    const bikeModels={
      "Hero MotoCorp": ["Splendor Plus", "HF Deluxe", "Passion Pro", "Glamour", "Xtreme 160R", "Maestro Edge", "Destiny 125"],
      "Honda": ["Activa 6G", "CB Shine", "Unicorn", "CB Hornet 160R", "Dio", "Livo", "CB Twister"],
      "TVS": ["Jupiter", "Apache RTR 160", "Ntorq 125", "Sport", "XL100", "Zest", "Star City Plus"],
      "Bajaj": ["Pulsar 150", "CT 100", "Avenger Street 160", "Dominar 400", "Platina 100", "V15", "Pulsar NS200"],
      "Yamaha": ["FZ-S V3", "FZ25", "R15 V3", "Fascino 125", "Ray ZR 125", "MT-15", "YZF R3"],
      "Royal Enfield": ["Classic 350", "Bullet 350", "Himalayan", "Interceptor 650", "Continental GT 650", "Meteor 350", "Classic 500"],
      "KTM": ["Duke 200", "Duke 390", "RC 200", "RC 390", "Adventure 390", "Duke 125", "RC 125"],
      
    
    };
    
const bikeCompanySelect=document.getElementById('bikeCompany');
const bikeModelSelect=document.getElementById('bikeModel');

  bikeCompanySelect.addEventListener("change", function () {
    const selectedCompany = this.value;
    bikeModelSelect.innerHTML = "<option>Select Model</option>"; // reset

    if (bikeModels[selectedCompany]) {
      bikeModels[selectedCompany].forEach(model => {
        let opt = document.createElement("option");
        opt.value = model;
        opt.innerText = model;
        bikeModelSelect.appendChild(opt);
      });
    }
    });

    


// }
 function backToCalc(){hideAll();document.getElementById('step2').classList.remove('hidden');setBackground(2);}

const ecoTips = {
     "car": [
     { "tip": "Use carpooling to reduce the number of vehicles on the road", "reduction": "Avoiding 20 km of solo driving can cut ~2–3 kg CO₂ per week" },
       { "tip": "Ensure regular vehicle servicing to maintain fuel efficiency", "reduction": "Well‑maintained engines reduce ~1 kg CO₂ emissions each week" },
       { "tip": "Consider switching to CNG or electric vehicles for cleaner transport", "reduction": "Transitioning to CNG/EV lowers emissions by ~20–30% overall" },
        { "tip": "Plan routes to avoid traffic and reduce idling time", "reduction": "Efficient routing can save ~0.5–1 kg CO₂ weekly" }
   ],
   "bike": [
       { "tip": "Practice smooth driving and avoid unnecessary acceleration", "reduction": "Gentle riding can save ~0.5–1 kg CO₂ weekly" },
       { "tip": "Maintain proper tire pressure for better efficiency", "reduction": "Correct tire pressure prevents ~0.3–0.5 kg CO₂ waste per week" },
       { "tip": "Choose walking or cycling for short distances instead of driving", "reduction": "Replacing bike trips with walking/cycling can save ~1–2 kg CO₂ weekly" }
       
   ],
     "bus": [
       { "tip": "Continue using public transport as it is more efficient than cars", "reduction": "Replacing car travel with buses saves ~5–10 kg CO₂ weekly" },
        { "tip": "Advocate for cleaner fuel options in public transport", "reduction": "Cleaner buses can reduce emissions by ~15–20%" }
      
       
   ],
     "elec": [
       { "tip": "Replace traditional bulbs with LED bulbs", "reduction": "Switching 10 bulbs saves ~2–3 kg CO₂ per week (≈10 kWh)" },
       { "tip": "Switch off unused appliances to avoid waste", "reduction": "Turning off idle devices prevents ~1–2 kg CO₂ weekly" },
       { "tip": "Use energy‑efficient appliances to lower electricity consumption", "reduction": "Efficient appliances reduce ~10–15% of household emissions" },
       { "tip": "Set air conditioners to 24–26°C for optimal efficiency", "reduction": "Smart AC use saves ~5–8 kg CO₂ per week" }
     ],
     "flight": [
       { "tip": "Prefer trains for short trips instead of flights", "reduction": "Avoiding one flight hour prevents ~90 kg CO₂ emissions" },
       { "tip": "Choose direct flights to reduce fuel consumption", "reduction": "Direct routes cut ~10–15% of flight emissions" },
       { "tip": "Use carbon offset programs to compensate for emissions", "reduction": "Offsets can neutralize ~50–100 kg CO₂ per trip" }
     ]
   };
 const overallScore = {
     "low": "Excellent! Your carbon footprint is very low. Keep maintaining your current sustainable habits.",
     "medium": "Average! With a few additional changes, you can further reduce your emissions.",
     "high": "Your footprint is above average. Focus on optimizing transport and electricity usage to lower emissions."
   };


function calculateEmissions() {
  const company = document.getElementById('carCompany').value || "none";
  const model   = document.getElementById('carModel').value || "none";
  const fuel    = document.getElementById('fuelType').value || "none";
  const age     = document.getElementById('carAge').value || "none";
  const busfuel = document.getElementById('busfuel').value || "none";
  const busage  = document.getElementById('busage').value || "none";
  const bikeCompany = document.getElementById('bikeCompany').value || "none";
  const bikeModel   = document.getElementById('bikeModel').value || "none";
  const bikeAge     = document.getElementById('bikeAge').value || "none";
  const bikeType    = document.getElementById('bikeType').value || "none";

  const vals = {
    car: parseFloat(document.getElementById('car').value) || 0,
    bus: parseFloat(document.getElementById('bus').value) || 0,
    bike: parseFloat(document.getElementById('bike').value) || 0,
    elec: parseFloat(document.getElementById('elec').value) || 0,
    flight: parseFloat(document.getElementById('flight').value) || 0
  };

  let carEmission = 0, busEmission = 0, bikeEmission = 0;

  if (company !== "none" && model !== "none" && fuel !== "none" && age !== "none" &&
      EF.car[company] && EF.car[company][model] && EF.car[company][model][fuel] && EF.car[company][model][fuel][age]) {
    carEmission = vals.car * EF.car[company][model][fuel][age];
  }

  if (busfuel !== "none" && busage !== "none" && EF.bus[busfuel] && EF.bus[busfuel][busage]) {
    busEmission = vals.bus * EF.bus[busfuel][busage];
  }

  if (bikeCompany !== "none" && bikeModel !== "none" && bikeType !== "none" && bikeAge !== "none" &&
      EF.bike[bikeCompany] && EF.bike[bikeCompany][bikeModel] && EF.bike[bikeCompany][bikeModel][bikeType] && EF.bike[bikeCompany][bikeModel][bikeType][bikeAge]) {
    bikeEmission = vals.bike * EF.bike[bikeCompany][bikeModel][bikeType][bikeAge];
  }

  const elecEmission   = vals.elec * EF.elec;
  const flightEmission = vals.flight * EF.flight;

  return {
    car: carEmission,
    bus: busEmission,
    bike: bikeEmission,
    elec: elecEmission,
    flight: flightEmission
  };
}

// 2. Chart banane ka function
function renderChart(emissions) {
  const total = Object.values(emissions).reduce((a, b) => a + b, 0);
  document.getElementById('result').innerHTML =
    `Your estimated total CO₂ footprint is <span>${total.toFixed(2)} kg</span>`;

      let ratingText = "";
  if (total < 40) {
    ratingText = "Very Low ( Excellent 🌿)";
  } else if (total >= 40 && total < 100) {
    ratingText = " Low ( Good 🌱)";
  } else if (total >= 100 && total < 250) {
    ratingText = "Medium ( Average 🌾)";
  } else {
    ratingText = " High (Hazardous ⚠️) ";
  }
  document.querySelector("#smartness").textContent = ratingText;

  hideAll();
  document.getElementById('step3').classList.remove('hidden');
  setBackground(3);

  if (window.carbonChartInstance) window.carbonChartInstance.destroy();

  const ctx = document.getElementById('carbonChart').getContext('2d');
  window.carbonChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Car','Bus','Bike','Electricity','Flights'],
      datasets: [{
        label: 'CO₂ Emissions (kg)',
        data: [
          emissions.car.toFixed(2),
          emissions.bus.toFixed(2),
          emissions.bike.toFixed(2),
          emissions.elec.toFixed(2),
          emissions.flight.toFixed(2)
        ],
        backgroundColor: ['#58d1b8','#7fffd4','#ffa07a','#f08080','#20b2aa']
      }]
    },
    options: { responsive:true, plugins:{ legend:{display:false} } }
  });
}
function goToChart() {
  const emissions = calculateEmissions(); // values nikalna
  renderChart(emissions);                 // chart banana + step3 show karna
}
// let footprint = total; // yeh tumhara calculated value hai
// let ratingText = "";


// if (footprint < 100) {
//   ratingText = "Excellent 🌿";
// } else if (footprint >= 100 && footprint < 200) {
//   ratingText = "Good 🌱";
// } else if (footprint >= 200 && footprint < 300) {
//   ratingText = "Average 🌾";
// } else {
//   ratingText = "High ⚠️";
// }

// document.querySelector("#smartness").textContent = ratingText;


// 3. Tips show karne ka function
function goToTips() {
  const emissions = calculateEmissions(); // sirf values
  hideAll();
  document.getElementById('step4').classList.remove('hidden');
  setBackground(4);

  const total = Object.values(emissions).reduce((a, b) => a + b, 0);
  const maxMode = Object.keys(emissions).reduce((a, b) => emissions[a] > emissions[b] ? a : b);
  const selected = Object.keys(emissions).filter(mode => emissions[mode] > 0);

  /*let tipsHtml = `🌍 Highest emission is from <b>${maxMode}</b>.<br>`;*/
  let tipsHtml = `🌍 You selected <b>${selected.join(", ")}</b>. Highest emission is from <b>${maxMode}</b>.`;
  

  ecoTips[maxMode].forEach(t => {
    tipsHtml += `• ${t.tip}<br>📉 ${t.reduction}<br>`;
  });

  if (total < 50) tipsHtml += `<br>${overallScore.low}`;
  else if (total < 150) tipsHtml += `<br>${overallScore.medium}`;
  else tipsHtml += `<br>${overallScore.high}`;

  document.getElementById('tipText').innerHTML = tipsHtml;
}

function goToOffset() {
  hideAll();
  document.getElementById('step6').classList.remove('hidden');
  setBackground(6); // background change karega

  // Current score from last calculation
  const emissions = calculateEmissions();
  const total = Object.values(emissions).reduce((a, b) => a + b, 0);


  document.getElementById('offsetText').innerHTML =
    `🌳 Your footprint is <b>${total.toFixed(2)} kg CO₂</b>.<br>
       You can also offset remaining CO₂ by planting trees </br> 
       or using renewable energy like solar panels.<br><br>`;
     
}
function hideAll() {
  const steps = document.querySelectorAll('[id^="step"]');
  steps.forEach(step => step.classList.add('hidden'));
}


function backToplant() {
  hideAll();
  document.getElementById('step4').classList.remove('hidden'); 
  setBackground(4); // wapas comparison/tips page par
}
 
function goToCommunity() {
  hideAll();
  document.getElementById('step5').classList.remove('hidden');
  setBackground(5); // community background
}


function backToResult(){hideAll();document.getElementById('step3').classList.remove('hidden');setBackground(3);}
function goToCommunity(){hideAll();document.getElementById('step5').classList.remove('hidden');setBackground(5);}
function backToTips(){hideAll();document.getElementById('step4').classList.remove('hidden');setBackground(4);}
function backToOffset(){hideAll();document.getElementById('step6').classList.remove('hidden');setBackground(6);}

function addPost(){
  const name=document.getElementById('postName').value.trim();
  const msg=document.getElementById('postMsg').value.trim();
  if(!name||!msg){alert("Please fill both fields.");return;}
  const postContainer=document.getElementById('postsContainer');
  const div=document.createElement('div');
  div.className="post";
  div.innerHTML=`<strong>${name}</strong><br>${msg}`;
  postContainer.appendChild(div);
  document.getElementById('postName').value='';
  document.getElementById('postMsg').value='';
}

// Initialize first page
setBackground(1);
