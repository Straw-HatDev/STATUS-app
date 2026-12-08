// Northern Ireland Specialized Heatmap Datasets (Homes, Wealth, Size-Weighted Businesses, Non-GPS Cell/Crowd Hubs)
window.STATUS_HEAT_DATA = {
  // Residential housing estates & dwelling density hubs across Northern Ireland: [lat, lon, weight, spreadDeg]
  homes: [
    // Greater Belfast
    [54.6075, -5.9325, 0.96, 0.016], // Belfast Inner North / New Lodge / Sailortown
    [54.5975, -5.8810, 0.94, 0.018], // Ballyhackamore / Bloomfield
    [54.5945, -5.8220, 0.90, 0.018], // Dundonald
    [54.5740, -5.8780, 0.92, 0.018], // Castlereagh / Cregagh
    [54.5735, -5.9275, 0.95, 0.018], // Ormeau / Rosetta
    [54.5815, -5.9420, 0.94, 0.016], // Stranmillis / Malone Lower
    [54.5605, -5.9660, 0.92, 0.018], // Finaghy / Blacks Rd
    [54.5880, -5.9735, 0.98, 0.018], // Falls / Andersonstown
    [54.5570, -6.0085, 0.91, 0.018], // Twinbrook / Poleglass / Colin
    [54.6145, -5.9690, 0.94, 0.018], // Shankill / Woodvale / Ardoyne
    [54.6320, -5.9520, 0.89, 0.018], // Cavehill / Antrim Rd
    [54.6640, -5.9480, 0.90, 0.020], // Glengormley
    [54.6780, -5.9080, 0.93, 0.020], // Newtownabbey / Rathcoole
    [54.6790, -5.8850, 0.85, 0.016], // Whiteabbey / Jordanstown
    [54.6420, -5.9040, 0.88, 0.016], // Greencastle / Shore Rd
    [54.5082, -5.8895, 0.78, 0.016], // Carryduff

    // Lisburn, Lagan Valley & Moira
    [54.5162, -6.0580, 0.92, 0.018], // Lisburn City Centre / Hilden
    [54.5045, -6.0740, 0.84, 0.015], // Knockmore / Ballinderry Rd
    [54.5280, -6.0260, 0.82, 0.015], // Lambeg / Derriaghy
    [54.5495, -5.9985, 0.85, 0.015], // Dunmurry
    [54.4622, -6.0804, 0.68, 0.014], // Hillsborough
    [54.4820, -6.2240, 0.66, 0.014], // Moira
    [54.5060, -6.1865, 0.56, 0.012], // Maghaberry
    [54.5135, -6.2650, 0.44, 0.011], // Aghalee
    [54.6200, -6.2125, 0.62, 0.014], // Crumlin
    [54.5880, -6.2140, 0.48, 0.012], // Glenavy

    // North Down & Ards
    [54.6536, -5.6689, 0.93, 0.018], // Bangor Central / Bloomfield
    [54.6610, -5.6390, 0.84, 0.015], // Ballyholme / Groomsport Rd
    [54.6480, -5.7010, 0.85, 0.015], // Bangor West / Kilcooley
    [54.6388, -5.8390, 0.83, 0.015], // Holywood
    [54.5916, -5.6914, 0.88, 0.018], // Newtownards
    [54.5485, -5.7440, 0.72, 0.015], // Comber
    [54.6440, -5.5390, 0.68, 0.014], // Donaghadee

    // Derry / Londonderry
    [54.9966, -7.3086, 0.96, 0.018], // Derry Cityside / Bogside
    [55.0020, -7.3340, 0.90, 0.016], // Creggan / Rosemount
    [55.0210, -7.3160, 0.86, 0.016], // Pennyburn / Ballymagroarty
    [55.0410, -7.2740, 0.79, 0.016], // Culmore
    [54.9945, -7.2910, 0.91, 0.018], // Waterside / Ebrington / Clooney
    [55.0250, -7.2320, 0.68, 0.014], // Strathfoyle / Eglinton
    [54.9610, -7.3130, 0.64, 0.014], // Newbuildings

    // Armagh, Craigavon, Lurgan, Portadown, Banbridge, Newry
    [54.4470, -6.3870, 0.89, 0.018], // Central Craigavon / Brownlow
    [54.4647, -6.3326, 0.89, 0.018], // Lurgan
    [54.4237, -6.4472, 0.88, 0.018], // Portadown
    [54.3503, -6.6528, 0.82, 0.016], // Armagh City
    [54.3489, -6.2704, 0.79, 0.016], // Banbridge
    [54.4140, -6.1530, 0.62, 0.013], // Dromore
    [54.1751, -6.3402, 0.89, 0.018], // Newry
    [54.1010, -6.2560, 0.68, 0.014], // Warrenpoint
    [54.0620, -6.0040, 0.62, 0.014], // Kilkeel

    // Antrim, Ballymena, Larne, Carrickfergus, Mid & East Antrim
    [54.7186, -6.2206, 0.86, 0.018], // Antrim
    [54.8636, -6.2764, 0.90, 0.018], // Ballymena
    [54.8536, -5.8235, 0.80, 0.016], // Larne
    [54.7158, -5.8058, 0.86, 0.017], // Carrickfergus
    [54.7540, -5.9980, 0.62, 0.013], // Ballyclare
    [54.6880, -6.1030, 0.56, 0.013], // Templepatrick

    // Causeway Coast & Glens
    [55.1326, -6.6680, 0.86, 0.018], // Coleraine
    [55.2044, -6.6525, 0.72, 0.014], // Portrush
    [55.1820, -6.7120, 0.75, 0.014], // Portstewart
    [55.0710, -6.5170, 0.68, 0.014], // Ballymoney
    [55.2045, -6.2455, 0.60, 0.014], // Ballycastle
    [55.0510, -6.9510, 0.74, 0.016], // Limavady

    // Mid Ulster, Tyrone, Fermanagh & South Down
    [54.7565, -6.6095, 0.74, 0.015], // Magherafelt
    [54.6435, -6.7445, 0.76, 0.015], // Cookstown
    [54.5034, -6.7672, 0.80, 0.016], // Dungannon
    [54.5390, -6.6980, 0.65, 0.014], // Coalisland
    [54.5997, -7.3091, 0.82, 0.017], // Omagh
    [54.8237, -7.4692, 0.78, 0.016], // Strabane
    [54.3446, -7.6317, 0.81, 0.017], // Enniskillen
    [54.3270, -5.7145, 0.75, 0.015], // Downpatrick
    [54.2130, -5.8895, 0.72, 0.015], // Newcastle
    [54.4015, -5.8970, 0.65, 0.013], // Ballynahinch
    [54.4605, -5.8750, 0.56, 0.012]  // Saintfield
  ],

  // Affluent & highest residential property-value corridors in NI: [lat, lon, weight, spreadDeg]
  wealth: [
    [54.5655, -5.9510, 1.00, 0.014], // BT9 Malone Road / Upper Malone
    [54.5765, -5.9465, 0.98, 0.013], // BT9 Malone Park / Deramore
    [54.5835, -5.9395, 0.94, 0.012], // BT9 Stranmillis / Windsor / Lisburn Rd
    [54.6485, -5.7980, 0.99, 0.014], // BT18 Cultra / Craigavad
    [54.6430, -5.8250, 0.95, 0.013], // BT18 Marino / Holywood Hills
    [54.6665, -5.7390, 0.96, 0.014], // BT19 Helen's Bay / Crawfordsburn
    [54.6640, -5.6320, 0.91, 0.013], // BT20 Ballyholme / Bangor Coast
    [54.6580, -5.6890, 0.84, 0.012], // BT19 Bangor West / Bryansburn
    [54.4622, -6.0804, 0.95, 0.015], // BT26 Royal Hillsborough & Culcavy
    [54.5990, -5.8440, 0.92, 0.014], // BT4 Stormont / Knock
    [54.5970, -5.8690, 0.89, 0.013], // BT4 Belmont / Ballyhackamore Prime
    [54.5715, -5.9150, 0.86, 0.012], // BT7 Annadale / Galwally / Ormeau Parkside
    [54.5445, -5.9210, 0.84, 0.013], // BT8 Drumbo / Ballylesson / Belvoir
    [54.5390, -5.8420, 0.82, 0.013], // BT8 Moneyreagh / Gilnahirk Hills
    [55.1845, -6.7160, 0.92, 0.013], // Portstewart Coast & Golf Links
    [55.2065, -6.6340, 0.90, 0.013], // Portrush Whiterocks / Royal Portrush
    [55.2240, -6.5190, 0.81, 0.012], // Bushmills / Portballintrae
    [54.4820, -6.2240, 0.84, 0.013], // Royal Moira Executive Belt
    [54.5060, -6.1865, 0.72, 0.011], // Maghaberry Executive Rural
    [54.5350, -6.0380, 0.80, 0.012], // Lisburn Pond Park / Derriaghy Grange
    [54.4810, -5.6610, 0.83, 0.013], // Killinchy / Whiterock / Strangford Shore
    [54.4020, -5.6460, 0.76, 0.012], // Killyleagh Shoreside
    [54.3710, -5.5520, 0.79, 0.012], // Strangford / Portaferry
    [54.6440, -5.5390, 0.82, 0.013], // Donaghadee / Millisle Coast
    [54.5485, -5.7440, 0.74, 0.012], // Comber Executive Housing
    [54.2130, -5.8895, 0.84, 0.014], // Newcastle / Donard Foothills
    [54.0990, -6.1990, 0.83, 0.013], // Rostrevor / Mourne Coast
    [54.1010, -6.2560, 0.76, 0.012], // Warrenpoint Promenade
    [54.6860, -5.8750, 0.86, 0.013], // Jordanstown / Whiteabbey Loughshore
    [54.7530, -5.7060, 0.78, 0.012], // Whitehead Coastal
    [54.8670, -6.3220, 0.85, 0.013], // Galgorm / Gracehill (Ballymena)
    [54.6960, -6.0920, 0.81, 0.012], // Templepatrick / Lylehill
    [55.0410, -7.2740, 0.85, 0.014], // Culmore Point (Derry)
    [54.9770, -7.3080, 0.79, 0.012], // Prehen / Victoria Rd (Derry)
    [54.4020, -7.7160, 0.83, 0.014], // Killadeas / Lough Erne Resort
    [54.3510, -6.6520, 0.75, 0.012], // Armagh Mall / Richhill
    [54.4820, -6.3780, 0.78, 0.012], // Kinnego / Oxford Island Shore
    [54.4420, -6.2080, 0.74, 0.012]  // Waringstown
  ],

  // Large employers, corporate HQ districts, factories, mega-retail parks, ports, airports & hospitals: [lat, lon, sizeWeight, spreadDeg]
  megaBusinesses: [
    [54.5973, -5.9301, 1.00, 0.015], // Belfast City Centre Financial/Tech Core (PwC, Citi, Danske, Allstate, Kainos, Victoria Sq)
    [54.6115, -5.9010, 1.00, 0.016], // Spirit AeroSystems / Queen's Island / Titanic Quarter / Harland & Wolff
    [54.6230, -5.9040, 0.96, 0.016], // Belfast Harbour Estate & Logistics
    [54.6870, -5.9840, 0.94, 0.016], // Mallusk Enterprise & Logistics Park (Henderson Group / Distribution)
    [54.5735, -5.9635, 0.93, 0.014], // Boucher Road Commercial, Retail & Motor Mile
    [54.5844, -5.9340, 0.89, 0.012], // Queen's University Belfast & Tech Innovation District
    [54.6042, -5.9288, 0.88, 0.012], // Ulster University Belfast Campus
    [54.5939, -5.9558, 0.92, 0.012], // Royal Victoria Hospital Complex
    [54.5865, -5.9430, 0.86, 0.011], // Belfast City Hospital
    [54.6105, -5.8722, 0.89, 0.014], // George Best Belfast City Airport & Sydenham Aerospace
    [54.6575, -6.2158, 0.91, 0.016], // Belfast International Airport & Logistics
    [54.6610, -6.2240, 0.90, 0.014], // Randox Laboratories HQ (Crumlin/Antrim)
    [54.6990, -6.2080, 0.86, 0.013], // The Junction Retail & Industrial Antrim
    [54.6770, -5.9150, 0.87, 0.013], // Abbey Centre & Newtownabbey Retail Core
    [54.6005, -5.8050, 0.86, 0.012], // Ulster Hospital Dundonald
    [54.5585, -5.8990, 0.83, 0.011], // Forestside Shopping Centre
    [54.5450, -6.0040, 0.86, 0.013], // Montupet / Linamar Plant (Dunmurry)
    [54.4990, -6.0580, 0.90, 0.014], // Sprucefield Retail Park & M1 Hub
    [54.5020, -6.0820, 0.88, 0.014], // Knockmore Hill Business Park / Coca-Cola HBC NI
    [54.4420, -6.3910, 0.96, 0.016], // Almac Group Global HQ & Pharma Campus (Craigavon)
    [54.4470, -6.3820, 0.88, 0.013], // Rushmere Shopping Centre & Craigavon Business Hub
    [54.4430, -6.3410, 0.85, 0.013], // Moy Park Craigavon Food Processing
    [54.4130, -6.4160, 0.86, 0.012], // Craigavon Area Hospital
    [54.8920, -6.3060, 0.93, 0.015], // Wrightbus Factory & Michelin Logistics Hub (Ballymena)
    [54.8640, -6.2720, 0.84, 0.013], // Fairhill & Ballymena Industrial Core
    [54.8470, -5.8040, 0.91, 0.015], // Larne Port & Caterpillar/FG Wilson Manufacturing
    [54.6880, -5.9210, 0.82, 0.013], // Caterpillar Monkstown Plant
    [54.7250, -5.7880, 0.83, 0.013], // Ryobi Aluminium Casting (Carrickfergus)
    [54.9960, -7.2910, 0.92, 0.014], // Seagate Technology Wafer Plant (Springtown/Derry)
    [54.9966, -7.3190, 0.88, 0.013], // Foyleside Shopping Centre & Derry Commercial Core
    [54.9830, -7.2900, 0.85, 0.012], // Altnagelvin Area Hospital
    [54.1720, -6.3380, 0.90, 0.014], // Norbrook Laboratories HQ & Plant (Newry)
    [54.1750, -6.3420, 0.86, 0.013], // The Quays & Buttercrane Shopping Centres (Newry)
    [54.1240, -6.2520, 0.83, 0.013], // Warrenpoint Commercial Port
    [54.5010, -6.7480, 0.89, 0.014], // Terex / Powerscreen & Moy Park (Dungannon)
    [54.5950, -7.2960, 0.82, 0.013], // Terex Finlay / Omagh Business Core
    [54.1760, -7.5680, 0.88, 0.015], // Encirc Glass & Quinn Industrial (Derrylin)
    [54.6440, -6.7360, 0.83, 0.013], // Dale Farm & Cookstown Agri-Food Core
    [54.3650, -6.2710, 0.83, 0.013], // The Boulevard Designer Outlet (Banbridge)
    [54.6410, -5.6610, 0.84, 0.013], // Bloomfield Shopping Centre & Business Park (Bangor)
    [55.1480, -6.6780, 0.84, 0.014], // Ulster University Coleraine & Riverside Retail
    [54.5760, -5.8990, 0.84, 0.012], // Musgrave NI Central Hub & East Belfast Industrial
    [54.6020, -5.8820, 0.85, 0.012]  // Thales Defence & Castlereagh Tech Park
  ],

  // Non-GPS Cellular/Footfall Hubs (mast clusters, transit nodes, campuses, commercial centres): [lat, lon, dayWeight, nightWeight, spreadDeg]
  phoneHubs: [
    [54.5973, -5.9301, 1.00, 0.62, 0.015], // Belfast City Centre
    [54.5855, -5.9355, 0.92, 0.72, 0.013], // Queen's Quarter / Botanic / Student Hub
    [54.5945, -5.9520, 0.89, 0.56, 0.012], // Royal Victoria / Westlink
    [54.5740, -5.9630, 0.90, 0.35, 0.014], // Boucher Road & M1 Broadway
    [54.6115, -5.9010, 0.86, 0.32, 0.014], // Titanic Quarter & Docks
    [54.6095, -5.8725, 0.82, 0.34, 0.013], // Belfast City Airport
    [54.6575, -6.2158, 0.86, 0.44, 0.015], // Belfast International Airport
    [54.6770, -5.9150, 0.86, 0.58, 0.015], // Abbey Centre / Newtownabbey
    [54.6870, -5.9840, 0.82, 0.36, 0.014], // Mallusk / M2 Sandyknowes
    [54.5162, -6.0580, 0.88, 0.66, 0.016], // Lisburn City & Bow St Mall
    [54.4990, -6.0580, 0.88, 0.34, 0.014], // Sprucefield / M1 Jct 7
    [54.4820, -6.2240, 0.72, 0.52, 0.013], // Moira / M1 Jct 9
    [54.4950, -6.2093, 0.76, 0.44, 0.010], // Moira Glenavy Rd / A26 Corridor
    [54.6536, -5.6689, 0.87, 0.68, 0.016], // Bangor Central
    [54.6410, -5.6610, 0.83, 0.38, 0.013], // Bloomfield Bangor
    [54.5916, -5.6914, 0.82, 0.62, 0.015], // Newtownards
    [54.6388, -5.8390, 0.76, 0.54, 0.013], // Holywood Exchange / A2
    [54.9966, -7.3190, 0.94, 0.68, 0.016], // Derry City Centre & Foyleside
    [54.9945, -7.2910, 0.82, 0.62, 0.015], // Derry Waterside & Peace Bridge
    [54.4470, -6.3870, 0.86, 0.58, 0.016], // Craigavon & Rushmere
    [54.4647, -6.3326, 0.80, 0.64, 0.015], // Lurgan
    [54.4237, -6.4472, 0.82, 0.62, 0.015], // Portadown
    [54.3503, -6.6528, 0.78, 0.56, 0.014], // Armagh City
    [54.3489, -6.2704, 0.78, 0.56, 0.014], // Banbridge & A1 Boulevard
    [54.1751, -6.3402, 0.87, 0.62, 0.016], // Newry City & The Quays
    [54.7186, -6.2206, 0.81, 0.58, 0.015], // Antrim & The Junction
    [54.8636, -6.2764, 0.85, 0.62, 0.016], // Ballymena Central
    [54.8536, -5.8235, 0.76, 0.52, 0.014], // Larne Harbour & Town
    [54.7158, -5.8058, 0.77, 0.60, 0.014], // Carrickfergus
    [55.1326, -6.6680, 0.83, 0.60, 0.015], // Coleraine & UU Campus
    [55.2044, -6.6525, 0.78, 0.54, 0.013], // Portrush Coast
    [54.7565, -6.6095, 0.74, 0.52, 0.013], // Magherafelt
    [54.6435, -6.7445, 0.74, 0.52, 0.013], // Cookstown
    [54.5034, -6.7672, 0.78, 0.55, 0.014], // Dungannon / M1 End
    [54.5997, -7.3091, 0.80, 0.56, 0.015], // Omagh
    [54.8237, -7.4692, 0.74, 0.54, 0.014], // Strabane
    [54.3446, -7.6317, 0.79, 0.56, 0.015], // Enniskillen
    [54.3270, -5.7145, 0.73, 0.52, 0.013], // Downpatrick
    [54.2130, -5.8895, 0.75, 0.50, 0.013]  // Newcastle Promenade
  ]
};
