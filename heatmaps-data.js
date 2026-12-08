// Northern Ireland High-Resolution Heatmap Datasets (6 Counties: Homes, Wealth, Size-Weighted Businesses, 3-Phase Diurnal Cellular Hubs & Road Corridors)
window.STATUS_HEAT_DATA = {
  // Ward & neighbourhood residential housing density across all 6 NI counties: [lat, lon, densityWeight, spreadDeg]
  homes: [
    // Belfast City & Inner Suburbs
    [54.6075, -5.9325, 0.96, 0.008], // Inner North / New Lodge / Sailortown
    [54.6005, -5.9440, 0.94, 0.007], // Shankill Lower / Westlink
    [54.6145, -5.9690, 0.95, 0.009], // Shankill Upper / Woodvale / Ardoyne
    [54.6225, -5.9555, 0.92, 0.008], // Cliftonville / Waterworks / Antrim Rd Lower
    [54.6320, -5.9520, 0.90, 0.009], // Cavehill / Fortwilliam
    [54.6420, -5.9040, 0.88, 0.009], // Greencastle / Shore Rd
    [54.6350, -5.9790, 0.89, 0.009], // Ballysillan / Ligoniel
    [54.5975, -5.8810, 0.95, 0.009], // Ballyhackamore / Bloomfield
    [54.6050, -5.8935, 0.92, 0.008], // Sydenham / Connswater / Strandtown
    [54.5990, -5.8540, 0.88, 0.009], // Belmont / Stormont Edge
    [54.5945, -5.8220, 0.91, 0.010], // Dundonald
    [54.5850, -5.8965, 0.94, 0.008], // Woodstock / Beersbridge / Ravenhill
    [54.5740, -5.8780, 0.93, 0.009], // Castlereagh / Cregagh
    [54.5665, -5.8620, 0.84, 0.009], // Braniel / Gilnahirk
    [54.5735, -5.9275, 0.96, 0.009], // Ormeau / Rosetta
    [54.5590, -5.9185, 0.88, 0.009], // Four Winds / Newtownbreda
    [54.5815, -5.9420, 0.95, 0.008], // Stranmillis / Malone Lower / Queen's
    [54.5680, -5.9505, 0.89, 0.009], // Malone / Balmoral
    [54.5605, -5.9660, 0.93, 0.009], // Finaghy / Blacks Rd
    [54.5880, -5.9735, 0.98, 0.009], // Falls / Andersonstown
    [54.5945, -5.9585, 0.96, 0.008], // Lower Falls / Divis / Clonard
    [54.5840, -5.9955, 0.93, 0.009], // Turf Lodge / Ballymurphy / Whiterock
    [54.5735, -5.9960, 0.91, 0.009], // Lenadoon / Suffolk
    [54.5570, -6.0085, 0.92, 0.010], // Twinbrook / Poleglass / Lagmore
    [54.5515, -6.0260, 0.84, 0.009], // Colin / Hannahstown Foothills
    // Newtownabbey, Glengormley & Belfast North Shore
    [54.6640, -5.9480, 0.91, 0.010], // Glengormley
    [54.6780, -5.9080, 0.94, 0.010], // Newtownabbey / Rathcoole
    [54.6790, -5.8850, 0.86, 0.009], // Whiteabbey / Jordanstown
    [54.6960, -5.8620, 0.78, 0.009], // Greenisland
    [54.6790, -5.9480, 0.86, 0.009], // Carnmoney / Ballyduff
    [54.6940, -5.9780, 0.74, 0.009], // Mallusk Residential / Ballyhenry
    [54.5082, -5.8895, 0.80, 0.010], // Carryduff

    // Lisburn, Lagan Valley, Moira & Castlereagh
    [54.5162, -6.0580, 0.93, 0.010], // Lisburn City Centre / Hilden
    [54.5245, -6.0420, 0.86, 0.008], // Tonagh / Old Warren / Hillhall
    [54.5045, -6.0740, 0.85, 0.009], // Knockmore / Ballinderry Rd
    [54.5120, -6.0900, 0.78, 0.008], // Maze / Ballymacash
    [54.5280, -6.0260, 0.84, 0.009], // Lambeg / Derriaghy
    [54.5495, -5.9985, 0.87, 0.009], // Dunmurry
    [54.4622, -6.0804, 0.70, 0.009], // Royal Hillsborough
    [54.4820, -6.2240, 0.70, 0.009], // Moira
    [54.5060, -6.1865, 0.58, 0.008], // Maghaberry
    [54.5135, -6.2650, 0.46, 0.007], // Aghalee
    [54.5285, -6.1480, 0.52, 0.007], // Lower Ballinderry
    [54.5565, -6.0980, 0.44, 0.007], // Stoneyford
    [54.6200, -6.2125, 0.66, 0.009], // Crumlin
    [54.5880, -6.2140, 0.50, 0.008], // Glenavy
    [54.3910, -6.0240, 0.52, 0.008], // Dromara

    // North Down & Ards Peninsula
    [54.6536, -5.6689, 0.94, 0.010], // Bangor Central / Bloomfield
    [54.6610, -5.6390, 0.86, 0.009], // Ballyholme / Groomsport Rd
    [54.6480, -5.7010, 0.87, 0.009], // Bangor West / Kilcooley
    [54.6360, -5.6540, 0.82, 0.008], // Bangor South / Conlig Edge
    [54.6685, -5.6110, 0.52, 0.007], // Groomsport
    [54.6388, -5.8390, 0.85, 0.009], // Holywood
    [54.5916, -5.6914, 0.90, 0.010], // Newtownards
    [54.6020, -5.6720, 0.80, 0.008], // Scrabo / West Winds (Newtownards)
    [54.5485, -5.7440, 0.76, 0.009], // Comber
    [54.6440, -5.5390, 0.72, 0.009], // Donaghadee
    [54.6050, -5.5240, 0.52, 0.007], // Millisle
    [54.5440, -5.4890, 0.44, 0.007], // Ballywalter
    [54.3805, -5.5465, 0.50, 0.007], // Portaferry
    [54.4030, -5.6460, 0.52, 0.007], // Killyleagh
    [54.4670, -5.6960, 0.46, 0.007], // Killinchy
    [54.5395, -5.5620, 0.42, 0.007], // Greyabbey
    [54.5760, -5.5810, 0.40, 0.006], // Carrowdore

    // Derry / Londonderry & Strabane
    [54.9966, -7.3086, 0.96, 0.009], // Derry Cityside / Bogside
    [55.0020, -7.3340, 0.92, 0.009], // Creggan / Rosemount
    [55.0210, -7.3160, 0.88, 0.009], // Pennyburn / Ballymagroarty
    [55.0315, -7.3260, 0.87, 0.009], // Shantallow / Galliagh
    [55.0410, -7.2740, 0.80, 0.009], // Culmore
    [54.9945, -7.2910, 0.92, 0.009], // Waterside / Ebrington / Clooney
    [54.9850, -7.2740, 0.84, 0.008], // Altnagelvin / Kilfennan
    [55.0060, -7.2740, 0.78, 0.008], // Caw / Limavady Rd
    [54.9770, -7.2480, 0.62, 0.008], // Drumahoe
    [55.0250, -7.2320, 0.70, 0.009], // Strathfoyle / Eglinton
    [54.9610, -7.3130, 0.66, 0.008], // Newbuildings
    [54.9140, -7.1570, 0.42, 0.007], // Claudy
    [54.8237, -7.4692, 0.80, 0.010], // Strabane
    [54.7830, -7.4340, 0.50, 0.007], // Sion Mills
    [54.7080, -7.5800, 0.52, 0.008], // Castlederg
    [54.7160, -7.3810, 0.46, 0.007], // Newtownstewart

    // Armagh, Banbridge, Craigavon, Lurgan & Portadown
    [54.4470, -6.3870, 0.90, 0.010], // Central Craigavon / Brownlow
    [54.4555, -6.3560, 0.82, 0.008], // Legahory / Tullygally
    [54.4647, -6.3326, 0.91, 0.010], // Lurgan Central
    [54.4740, -6.3180, 0.80, 0.008], // Mourneview / Taghnevan (Lurgan)
    [54.4510, -6.2710, 0.56, 0.007], // Dollingstown / Magheralin
    [54.4420, -6.2080, 0.62, 0.008], // Waringstown
    [54.4070, -6.2450, 0.48, 0.007], // Donaghcloney
    [54.4237, -6.4472, 0.90, 0.010], // Portadown
    [54.4140, -6.4690, 0.80, 0.008], // Obins / Ballyoran (Portadown)
    [54.3503, -6.6528, 0.84, 0.010], // Armagh City
    [54.3489, -6.2704, 0.82, 0.010], // Banbridge
    [54.4140, -6.1530, 0.66, 0.008], // Dromore
    [54.3740, -6.5440, 0.50, 0.007], // Richhill
    [54.3550, -6.4120, 0.56, 0.008], // Tandragee
    [54.3710, -6.3720, 0.48, 0.007], // Gilford
    [54.2940, -6.5280, 0.48, 0.007], // Markethill
    [54.2490, -6.7060, 0.52, 0.007], // Keady
    [54.2360, -6.1580, 0.54, 0.008], // Rathfriland
    [54.4030, -6.5970, 0.40, 0.006], // Loughgall

    // Antrim, Ballymena, Larne & Carrickfergus
    [54.7186, -6.2206, 0.88, 0.010], // Antrim Town
    [54.7290, -6.1920, 0.82, 0.008], // Stiles / Greystone (Antrim)
    [54.7540, -5.9980, 0.68, 0.009], // Ballyclare
    [54.6880, -6.1030, 0.58, 0.008], // Templepatrick
    [54.7490, -6.3160, 0.60, 0.008], // Randalstown
    [54.7600, -6.4620, 0.46, 0.007], // Toomebridge
    [54.7430, -6.0460, 0.44, 0.007], // Doagh / Ballyeaston
    [54.8636, -6.2764, 0.91, 0.010], // Ballymena Central
    [54.8530, -6.2660, 0.84, 0.008], // Harryville / Ballee
    [54.8670, -6.3220, 0.74, 0.008], // Galgorm / Gracehill
    [54.8920, -6.2050, 0.54, 0.007], // Broughshane
    [54.8640, -6.3570, 0.52, 0.007], // Ahoghill
    [54.9180, -6.3480, 0.52, 0.007], // Cullybackey
    [54.8030, -6.2160, 0.46, 0.007], // Kells / Connor
    [54.8536, -5.8235, 0.83, 0.010], // Larne
    [54.8670, -5.8440, 0.72, 0.008], // Craigyhill / Antiville (Larne)
    [54.7158, -5.8058, 0.88, 0.010], // Carrickfergus
    [54.7280, -5.7790, 0.78, 0.008], // Eden / Sunnylands
    [54.7530, -5.7060, 0.62, 0.008], // Whitehead
    [54.7820, -5.7540, 0.42, 0.006], // Ballycarry
    [54.9680, -5.9530, 0.42, 0.007], // Glenarm
    [54.9940, -5.9890, 0.40, 0.007], // Carnlough

    // Causeway Coast & Glens
    [55.1326, -6.6680, 0.87, 0.010], // Coleraine
    [55.1460, -6.6490, 0.78, 0.008], // Ballysally / Millburn (Coleraine)
    [55.2044, -6.6525, 0.74, 0.009], // Portrush
    [55.1820, -6.7120, 0.76, 0.009], // Portstewart
    [55.0710, -6.5170, 0.72, 0.009], // Ballymoney
    [55.2045, -6.2455, 0.64, 0.009], // Ballycastle
    [55.0510, -6.9510, 0.77, 0.010], // Limavady
    [55.0430, -7.0240, 0.50, 0.007], // Ballykelly
    [54.9280, -6.9230, 0.56, 0.008], // Dungiven
    [54.9820, -6.6780, 0.48, 0.007], // Garvagh
    [54.9480, -6.5590, 0.46, 0.007], // Kilrea
    [55.2040, -6.5240, 0.50, 0.007], // Bushmills
    [55.0790, -6.0590, 0.44, 0.007], // Cushendall
    [55.1260, -6.0380, 0.36, 0.006], // Cushendun
    [55.1650, -6.7870, 0.44, 0.007], // Castlerock

    // Mid Ulster (Magherafelt, Cookstown, Dungannon)
    [54.7565, -6.6095, 0.76, 0.009], // Magherafelt
    [54.7690, -6.5570, 0.52, 0.007], // Castledawson
    [54.8080, -6.5210, 0.46, 0.007], // Bellaghy
    [54.8430, -6.6750, 0.58, 0.008], // Maghera
    [54.7920, -6.8420, 0.46, 0.007], // Draperstown
    [54.6950, -6.6730, 0.48, 0.007], // Moneymore
    [54.6435, -6.7445, 0.78, 0.010], // Cookstown
    [54.5760, -6.6720, 0.46, 0.007], // Stewartstown
    [54.5034, -6.7672, 0.82, 0.010], // Dungannon
    [54.5390, -6.6980, 0.68, 0.009], // Coalisland
    [54.4470, -6.6930, 0.50, 0.007], // Moy
    [54.4210, -6.9700, 0.44, 0.007], // Aughnacloy
    [54.5570, -6.9250, 0.44, 0.007], // Pomeroy

    // Newry, Mourne & South Down
    [54.1751, -6.3402, 0.90, 0.010], // Newry
    [54.1980, -6.3940, 0.62, 0.008], // Bessbrook
    [54.1750, -6.4040, 0.52, 0.007], // Camlough
    [54.1010, -6.2560, 0.72, 0.009], // Warrenpoint
    [54.1020, -6.1990, 0.54, 0.007], // Rostrevor
    [54.0620, -6.0040, 0.66, 0.009], // Kilkeel
    [54.1070, -5.9410, 0.46, 0.007], // Annalong
    [54.2130, -5.8895, 0.74, 0.009], // Newcastle
    [54.2590, -5.9550, 0.56, 0.008], // Castlewellan
    [54.2580, -5.8400, 0.44, 0.007], // Dundrum
    [54.4015, -5.8970, 0.68, 0.009], // Ballynahinch
    [54.4605, -5.8750, 0.58, 0.008], // Saintfield
    [54.4010, -5.7740, 0.52, 0.007], // Crossgar
    [54.3270, -5.7145, 0.77, 0.010], // Downpatrick
    [54.3710, -5.5520, 0.44, 0.007], // Strangford
    [54.2620, -5.6080, 0.44, 0.007], // Ardglass
    [54.0790, -6.6090, 0.52, 0.008], // Crossmaglen
    [54.1360, -6.4470, 0.42, 0.007], // Forkhill
    [54.1850, -6.1340, 0.42, 0.007], // Hilltown
    [54.1780, -6.2240, 0.44, 0.007], // Mayobridge

    // Fermanagh & Omagh
    [54.5997, -7.3091, 0.84, 0.010], // Omagh
    [54.6110, -7.2870, 0.74, 0.008], // Strathroy / Lisanelly (Omagh)
    [54.5250, -7.4560, 0.46, 0.007], // Dromore (Tyrone)
    [54.4960, -7.3160, 0.48, 0.007], // Fintona
    [54.5580, -7.1750, 0.42, 0.007], // Beragh
    [54.5940, -7.0600, 0.44, 0.007], // Carrickmore
    [54.3446, -7.6317, 0.83, 0.010], // Enniskillen
    [54.3540, -7.6610, 0.70, 0.008], // Silverhill / Cornagrade (Enniskillen)
    [54.4720, -7.6350, 0.52, 0.008], // Irvinestown
    [54.2530, -7.4450, 0.56, 0.008], // Lisnaskea
    [54.3830, -7.2240, 0.48, 0.007], // Fivemiletown
    [54.4150, -7.7360, 0.42, 0.007], // Kesh / Killadeas
    [54.4810, -8.0910, 0.42, 0.007], // Belleek
    [54.1890, -7.5680, 0.48, 0.008], // Derrylin
    [54.3980, -7.5890, 0.46, 0.007]  // Ballinamallard
  ],

  // Affluent & highest property-value corridors in NI: [lat, lon, affluenceWeight, spreadDeg]
  wealth: [
    // South & East Belfast Prime Corridors
    [54.5655, -5.9510, 1.00, 0.009], // BT9 Malone Road / Upper Malone
    [54.5765, -5.9465, 0.99, 0.008], // BT9 Malone Park / Deramore
    [54.5835, -5.9395, 0.94, 0.008], // BT9 Stranmillis / Windsor / Lisburn Rd
    [54.5540, -5.9660, 0.86, 0.008], // BT10 Upper Lisburn Rd / Lady Dixon
    [54.5715, -5.9150, 0.88, 0.008], // BT7 Annadale / Galwally / Ormeau Parkside
    [54.5590, -5.9185, 0.85, 0.008], // BT8 Four Winds / Newtownbreda Hills
    [54.5445, -5.9210, 0.86, 0.009], // BT8 Drumbo / Ballylesson / Belvoir
    [54.5390, -5.8420, 0.84, 0.009], // BT8 Moneyreagh / Gilnahirk Hills
    [54.5082, -5.8895, 0.82, 0.008], // BT8 Carryduff
    [54.5990, -5.8440, 0.94, 0.009], // BT4 Stormont / Knock
    [54.5970, -5.8690, 0.90, 0.008], // BT4 Belmont / Ballyhackamore Prime
    [54.5895, -5.8290, 0.83, 0.008], // BT16 Dundonald Hills
    [54.6335, -5.9450, 0.82, 0.008], // BT15 Cavehill / Ben Madigan
    // North Down & Ards Affluent Coast
    [54.6485, -5.7980, 1.00, 0.009], // BT18 Cultra / Craigavad
    [54.6430, -5.8250, 0.96, 0.008], // BT18 Marino / Holywood Hills
    [54.6330, -5.8440, 0.89, 0.008], // BT18 Holywood Town
    [54.6665, -5.7390, 0.97, 0.009], // BT19 Helen's Bay / Crawfordsburn
    [54.6640, -5.6320, 0.92, 0.008], // BT20 Ballyholme / Bangor Coast
    [54.6685, -5.6110, 0.86, 0.007], // BT19 Groomsport Harbour
    [54.6580, -5.6890, 0.84, 0.008], // BT19 Bangor West / Bryansburn
    [54.6440, -5.5390, 0.83, 0.009], // BT21 Donaghadee / Millisle Coast
    [54.5485, -5.7440, 0.78, 0.008], // BT23 Comber Executive Housing
    [54.4810, -5.6610, 0.85, 0.009], // BT23 Killinchy / Whiterock / Strangford Shore
    [54.4020, -5.6460, 0.77, 0.008], // BT30 Killyleagh Shoreside
    [54.3710, -5.5520, 0.80, 0.008], // BT22/30 Strangford / Portaferry
    // Lagan Valley, Royal Hillsborough, Moira & Lisburn
    [54.4622, -6.0804, 0.97, 0.010], // BT26 Royal Hillsborough & Culcavy
    [54.4420, -6.0480, 0.84, 0.008], // BT26 Anahilt / Ballynahinch Rd
    [54.5350, -6.0380, 0.82, 0.008], // BT28 Lisburn Pond Park / Derriaghy Grange
    [54.5160, -6.0510, 0.80, 0.007], // BT28 Castle St / Wallace Park (Lisburn)
    [54.4820, -6.2240, 0.86, 0.009], // BT67 Royal Moira Executive Belt
    [54.5060, -6.1865, 0.75, 0.008], // BT67 Maghaberry Executive Rural
    [54.5135, -6.2650, 0.72, 0.007], // BT67 Aghalee
    [54.4420, -6.2080, 0.77, 0.008], // BT66 Waringstown
    [54.4580, -6.1390, 0.76, 0.008], // BT26 Dromore Rd / Ravarnet
    // North Coast & Mid/East Antrim
    [55.1845, -6.7160, 0.93, 0.009], // Portstewart Coast & Golf Links
    [55.2065, -6.6340, 0.92, 0.009], // Portrush Whiterocks / Royal Portrush
    [55.2240, -6.5190, 0.82, 0.008], // Bushmills / Portballintrae
    [55.2045, -6.2455, 0.79, 0.008], // Ballycastle / Fair Head
    [55.0790, -6.0590, 0.74, 0.007], // Cushendall Glens
    [54.6860, -5.8750, 0.87, 0.009], // Jordanstown / Whiteabbey Loughshore
    [54.7530, -5.7060, 0.80, 0.008], // Whitehead Coastal
    [54.8670, -6.3220, 0.86, 0.009], // Galgorm / Gracehill (Ballymena)
    [54.8920, -6.2050, 0.77, 0.008], // Broughshane
    [54.6960, -6.0920, 0.82, 0.008], // Templepatrick / Lylehill
    [54.7490, -6.3160, 0.75, 0.007], // Randalstown / Shane's Castle
    // Derry / North-West
    [55.0410, -7.2740, 0.87, 0.009], // Culmore Point (Derry)
    [54.9770, -7.3080, 0.81, 0.008], // Prehen / Victoria Rd (Derry)
    [55.0220, -7.2030, 0.77, 0.008], // Eglinton / Faughanvale
    [55.0510, -6.9510, 0.74, 0.008], // Limavady / Roe Valley
    // Mourne Coast & South Down
    [54.2130, -5.8895, 0.86, 0.009], // Newcastle / Donard Foothills
    [54.0990, -6.1990, 0.85, 0.009], // Rostrevor / Mourne Coast
    [54.1010, -6.2560, 0.78, 0.008], // Warrenpoint Promenade
    [54.2980, -5.7920, 0.72, 0.007], // Seaforde / Clough
    [54.4605, -5.8750, 0.78, 0.008], // Saintfield
    // Armagh, Craigavon, Mid Ulster & Fermanagh
    [54.3510, -6.6520, 0.78, 0.008], // Armagh Mall / Palace Demesne
    [54.3740, -6.5440, 0.74, 0.007], // Richhill
    [54.4820, -6.3780, 0.79, 0.008], // Kinnego / Oxford Island Shore
    [54.4470, -6.6930, 0.77, 0.008], // Moy Village
    [54.7565, -6.6095, 0.73, 0.008], // Magherafelt
    [54.4020, -7.7160, 0.85, 0.009], // Killadeas / Lough Erne Resort
    [54.3446, -7.6317, 0.76, 0.008], // Enniskillen Island Town
    [54.5997, -7.3091, 0.74, 0.008]  // Omagh Mountfield / Crevenagh
  ],

  // Large employers, corporate HQs, factories, mega-retail parks, ports, airports & hospitals: [lat, lon, sizeWeight, spreadDeg]
  megaBusinesses: [
    // Belfast Core, Harbour, Hospitals & Campuses
    [54.5973, -5.9301, 1.00, 0.009], // Belfast City Centre Financial/Tech Core (PwC, Citi, Danske, Allstate, Kainos, Victoria Sq)
    [54.6020, -5.9330, 0.94, 0.008], // Cathedral Quarter & CastleCourt Retail Core
    [54.6115, -5.9010, 1.00, 0.010], // Spirit AeroSystems / Queen's Island / Titanic Quarter / Harland & Wolff
    [54.6230, -5.9040, 0.97, 0.011], // Belfast Harbour Estate & Port Logistics
    [54.6365, -5.8960, 0.91, 0.010], // Belfast Docks North / Victoria Terminal
    [54.6105, -5.8722, 0.90, 0.010], // George Best Belfast City Airport & Sydenham Aerospace
    [54.6020, -5.8820, 0.86, 0.008], // Thales Defence & Castlereagh Tech Park
    [54.5735, -5.9635, 0.94, 0.010], // Boucher Road Commercial, Retail & Motor Mile
    [54.5844, -5.9340, 0.90, 0.008], // Queen's University Belfast & Tech Innovation District
    [54.6042, -5.9288, 0.89, 0.008], // Ulster University Belfast Campus
    [54.5939, -5.9558, 0.94, 0.009], // Royal Victoria Hospital Complex
    [54.5865, -5.9430, 0.88, 0.008], // Belfast City Hospital
    [54.6005, -5.8050, 0.88, 0.009], // Ulster Hospital Dundonald
    [54.5585, -5.8990, 0.84, 0.008], // Forestside Shopping Centre
    [54.5760, -5.8990, 0.85, 0.008], // Musgrave NI Central Hub & East Belfast Industrial
    [54.5820, -5.9840, 0.82, 0.008], // Kennedy Centre & Blackstaff Industrial Estate
    // Greater Belfast North, Antrim & Lisburn Corridor
    [54.6870, -5.9840, 0.95, 0.011], // Mallusk Enterprise & Logistics Park (Henderson Group / Distribution)
    [54.6770, -5.9150, 0.88, 0.009], // Abbey Centre & Newtownabbey Retail Core
    [54.6880, -5.9210, 0.83, 0.008], // Caterpillar Monkstown Plant
    [54.6880, -5.8800, 0.82, 0.008], // Ulster University Jordanstown / North Foreshore
    [54.6575, -6.2158, 0.92, 0.011], // Belfast International Airport & Air Freight
    [54.6610, -6.2240, 0.91, 0.010], // Randox Laboratories HQ (Crumlin/Antrim)
    [54.6990, -6.2080, 0.87, 0.009], // The Junction Retail & Industrial Antrim
    [54.7160, -6.2140, 0.85, 0.008], // Antrim Area Hospital
    [54.5450, -6.0040, 0.87, 0.009], // Montupet / Linamar Plant (Dunmurry)
    [54.5130, -6.0460, 0.85, 0.008], // Bow St Mall & Lisburn Commercial Core
    [54.5045, -6.0385, 0.82, 0.008], // Lagan Valley Hospital & Civic Centre
    [54.4990, -6.0580, 0.92, 0.010], // Sprucefield Retail Park & M1 Hub
    [54.5020, -6.0820, 0.89, 0.010], // Knockmore Hill Business Park / Coca-Cola HBC NI
    [54.4950, -6.2093, 0.74, 0.007], // Moira A26 / M1 Jct 9 Forecourt & Commercial Hub
    // North Down & East Antrim Coast
    [54.6410, -5.6610, 0.85, 0.009], // Bloomfield Shopping Centre & Balloo Industrial (Bangor)
    [54.6285, -5.8470, 0.84, 0.009], // Holywood Exchange / IKEA / Sainsbury's
    [54.5940, -5.6950, 0.80, 0.008], // Ards Shopping Centre & Industrial Estate
    [54.7250, -5.7880, 0.84, 0.009], // Ryobi Aluminium Casting (Carrickfergus)
    [54.7295, -5.7360, 0.83, 0.009], // Kilroot Power Station & Energy Park
    [54.8470, -5.8040, 0.92, 0.010], // Larne Port & Caterpillar/FG Wilson Manufacturing
    [54.8490, -5.7890, 0.82, 0.009], // Ballylumford Power Station (Islandmagee)
    // Craigavon, Lurgan, Portadown, Armagh & Banbridge
    [54.4420, -6.3910, 0.97, 0.011], // Almac Group Global HQ & Pharma Campus (Craigavon)
    [54.4470, -6.3820, 0.89, 0.009], // Rushmere Shopping Centre & Craigavon Business Hub
    [54.4430, -6.3410, 0.87, 0.009], // Moy Park Craigavon Food Processing
    [54.4130, -6.4160, 0.88, 0.009], // Craigavon Area Hospital
    [54.4320, -6.4470, 0.84, 0.009], // Carn Industrial Estate & Portadown Commercial Core
    [54.4640, -6.3320, 0.80, 0.008], // Lurgan Town & Silverwood Industrial
    [54.3650, -6.2710, 0.84, 0.009], // The Boulevard Designer Outlet (Banbridge)
    [54.3510, -6.6520, 0.80, 0.008], // Armagh Commercial & Civic Core
    // Ballymena & Causeway Coast
    [54.8920, -6.3060, 0.94, 0.011], // Wrightbus Factory & Michelin Logistics Hub (Ballymena)
    [54.8640, -6.2720, 0.85, 0.009], // Fairhill Shopping Centre & Ballymena Industrial Core
    [54.8720, -6.2350, 0.80, 0.008], // Woodside Rd Industrial / Agri-Food (Ballymena)
    [55.1480, -6.6780, 0.86, 0.010], // Ulster University Coleraine & Riverside Retail
    [55.1250, -6.6580, 0.82, 0.008], // Causeway Hospital & Somerset Industrial (Coleraine)
    // Derry / Londonderry & North-West
    [54.9960, -7.2910, 0.93, 0.010], // Seagate Technology Wafer Plant (Springtown/Derry)
    [54.9966, -7.3190, 0.90, 0.009], // Foyleside Shopping Centre & Derry Commercial Core
    [55.0080, -7.3180, 0.85, 0.008], // Ulster University Magee Campus
    [54.9830, -7.2900, 0.88, 0.009], // Altnagelvin Area Hospital
    [55.0430, -7.2240, 0.86, 0.010], // Lisahally Port & Coolkeeragh Power/Industrial
    [55.0420, -7.1620, 0.82, 0.009], // City of Derry Airport & Maydown Industrial
    [54.8250, -7.4690, 0.78, 0.008], // Strabane Retail & Industrial Core
    // Newry, Mid Ulster & Fermanagh/Omagh
    [54.1720, -6.3380, 0.91, 0.010], // Norbrook Laboratories HQ & Plant (Newry)
    [54.1750, -6.3420, 0.88, 0.009], // The Quays & Buttercrane Shopping Centres (Newry)
    [54.1810, -6.3440, 0.82, 0.008], // Daisy Hill Hospital & Carnbane Business Park
    [54.1240, -6.2520, 0.85, 0.009], // Warrenpoint Commercial Port
    [54.5010, -6.7480, 0.90, 0.010], // Terex / Powerscreen & Moy Park (Dungannon)
    [54.5060, -6.7150, 0.85, 0.009], // Linden Foods & Granville Industrial (Dungannon)
    [54.6440, -6.7360, 0.84, 0.009], // Dale Farm & Cookstown Agri-Food Core
    [54.7565, -6.6095, 0.80, 0.008], // Magherafelt Commercial & Mid Ulster Hub
    [54.5950, -7.2960, 0.84, 0.009], // Terex Finlay / Omagh Business & Hospital Core
    [54.3450, -7.6240, 0.82, 0.009], // Enniskillen Erneside & South West Acute Hospital
    [54.1760, -7.5680, 0.90, 0.010]  // Encirc Glass & Quinn Industrial (Derrylin)
  ],

  // 3-Phase Diurnal Non-GPS Cellular/Footfall Hubs: [lat, lon, dayWeight, eveningWeight, nightWeight, spreadDeg]
  phoneHubs: [
    // Belfast Metro Hubs
    [54.5973, -5.9301, 1.00, 0.84, 0.56, 0.009], // Belfast City Centre / Donegall Sq
    [54.6020, -5.9270, 0.92, 0.88, 0.50, 0.008], // Cathedral Quarter / St Anne's
    [54.5945, -5.9365, 0.92, 0.78, 0.44, 0.008], // Great Victoria St / Europa / Grand Central Hub
    [54.5855, -5.9355, 0.94, 0.86, 0.72, 0.009], // Queen's Quarter / Botanic / Student Hub
    [54.5945, -5.9520, 0.91, 0.68, 0.54, 0.008], // Royal Victoria Hospital / Westlink
    [54.5740, -5.9630, 0.92, 0.58, 0.30, 0.009], // Boucher Road & M1 Broadway
    [54.5825, -5.9640, 0.80, 0.70, 0.36, 0.007], // Windsor Park / Lisburn Rd Corridor
    [54.6115, -5.9010, 0.88, 0.64, 0.30, 0.009], // Titanic Quarter / SSE Arena
    [54.6230, -5.9040, 0.84, 0.36, 0.24, 0.009], // Belfast Harbour Estate
    [54.6095, -5.8725, 0.84, 0.66, 0.30, 0.008], // George Best Belfast City Airport
    [54.5975, -5.8810, 0.84, 0.78, 0.58, 0.008], // Ballyhackamore / Upper Newtownards Rd
    [54.6005, -5.8050, 0.85, 0.62, 0.44, 0.008], // Ulster Hospital / Dundonald
    [54.5585, -5.8990, 0.82, 0.66, 0.40, 0.008], // Forestside / Upper Galwally
    [54.6770, -5.9150, 0.88, 0.72, 0.55, 0.009], // Abbey Centre / Newtownabbey
    [54.6870, -5.9840, 0.84, 0.44, 0.32, 0.009], // Mallusk / M2 Sandyknowes
    [54.6575, -6.2158, 0.88, 0.74, 0.42, 0.010], // Belfast International Airport
    // Lisburn, Moira, Maghaberry & North Down
    [54.5162, -6.0580, 0.90, 0.74, 0.62, 0.009], // Lisburn City & Bow St Mall
    [54.4990, -6.0580, 0.90, 0.66, 0.30, 0.009], // Sprucefield / M1 Jct 7
    [54.4820, -6.2240, 0.74, 0.62, 0.48, 0.008], // Moira / M1 Jct 9
    [54.4950, -6.2093, 0.78, 0.64, 0.40, 0.007], // Moira Glenavy Rd / A26 SPAR-Subway-BP
    [54.5060, -6.1865, 0.60, 0.56, 0.50, 0.007], // Maghaberry Village
    [54.6536, -5.6689, 0.88, 0.76, 0.64, 0.009], // Bangor Central & Marina
    [54.6410, -5.6610, 0.84, 0.62, 0.36, 0.008], // Bloomfield Bangor
    [54.5916, -5.6914, 0.84, 0.70, 0.58, 0.009], // Newtownards
    [54.6285, -5.8470, 0.82, 0.60, 0.36, 0.008], // Holywood Exchange / A2
    // Regional Cities & Major Towns (All 6 Counties)
    [54.9966, -7.3190, 0.95, 0.82, 0.64, 0.009], // Derry City Centre & Foyleside
    [54.9945, -7.2910, 0.84, 0.72, 0.58, 0.009], // Derry Waterside & Peace Bridge
    [54.9830, -7.2900, 0.84, 0.64, 0.48, 0.008], // Altnagelvin Hospital Derry
    [54.4470, -6.3870, 0.88, 0.72, 0.54, 0.009], // Craigavon & Rushmere
    [54.4130, -6.4160, 0.84, 0.62, 0.46, 0.008], // Craigavon Area Hospital
    [54.4647, -6.3326, 0.82, 0.70, 0.60, 0.009], // Lurgan
    [54.4237, -6.4472, 0.84, 0.70, 0.58, 0.009], // Portadown
    [54.3503, -6.6528, 0.80, 0.66, 0.54, 0.009], // Armagh City
    [54.3489, -6.2704, 0.80, 0.66, 0.52, 0.009], // Banbridge & A1 Boulevard
    [54.1751, -6.3402, 0.89, 0.74, 0.58, 0.009], // Newry City & The Quays
    [54.1010, -6.2560, 0.70, 0.60, 0.46, 0.008], // Warrenpoint Port & Promenade
    [54.7186, -6.2206, 0.83, 0.66, 0.54, 0.009], // Antrim & The Junction
    [54.8636, -6.2764, 0.87, 0.70, 0.58, 0.009], // Ballymena Central
    [54.8536, -5.8235, 0.78, 0.60, 0.48, 0.009], // Larne Harbour & Town
    [54.7158, -5.8058, 0.79, 0.68, 0.56, 0.009], // Carrickfergus
    [55.1326, -6.6680, 0.85, 0.70, 0.56, 0.009], // Coleraine & UU Campus
    [55.2044, -6.6525, 0.80, 0.72, 0.50, 0.008], // Portrush Coast
    [55.1820, -6.7120, 0.74, 0.66, 0.50, 0.008], // Portstewart
    [55.0710, -6.5170, 0.72, 0.60, 0.48, 0.008], // Ballymoney
    [55.0510, -6.9510, 0.74, 0.62, 0.50, 0.008], // Limavady
    [54.7565, -6.6095, 0.76, 0.62, 0.48, 0.008], // Magherafelt
    [54.6435, -6.7445, 0.76, 0.62, 0.48, 0.008], // Cookstown
    [54.5034, -6.7672, 0.80, 0.64, 0.52, 0.009], // Dungannon / M1 End
    [54.5997, -7.3091, 0.82, 0.66, 0.52, 0.009], // Omagh
    [54.8237, -7.4692, 0.76, 0.62, 0.50, 0.009], // Strabane
    [54.3446, -7.6317, 0.81, 0.66, 0.52, 0.009], // Enniskillen
    [54.3270, -5.7145, 0.75, 0.60, 0.48, 0.008], // Downpatrick
    [54.2130, -5.8895, 0.77, 0.68, 0.48, 0.008], // Newcastle Promenade
    [54.4015, -5.8970, 0.68, 0.58, 0.46, 0.008]  // Ballynahinch
  ],

  // Major NI Motorway & Trunk Road Corridors (for realistic commuter & transit heat ribbons)
  corridors: [
    {
      name: 'M1 Motorway (Belfast - Lisburn - Craigavon - Dungannon)',
      weight: 0.72,
      pts: [
        [54.5880, -5.9480], [54.5660, -5.9740], [54.5390, -6.0080], [54.4990, -6.0580],
        [54.4920, -6.1420], [54.4860, -6.2240], [54.4690, -6.3100], [54.4550, -6.3820],
        [54.4420, -6.4580], [54.4780, -6.5880], [54.4990, -6.7350]
      ]
    },
    {
      name: 'M2 / M22 (Belfast - Antrim - Ballymena)',
      weight: 0.70,
      pts: [
        [54.6060, -5.9260], [54.6360, -5.9150], [54.6740, -5.9480], [54.6870, -5.9840],
        [54.6960, -6.0920], [54.7160, -6.2050], [54.7490, -6.3160], [54.8120, -6.2940],
        [54.8636, -6.2764]
      ]
    },
    {
      name: 'Westlink (M1 - M2 Connector)',
      weight: 0.78,
      pts: [
        [54.5880, -5.9480], [54.5960, -5.9440], [54.6060, -5.9360], [54.6060, -5.9260]
      ]
    },
    {
      name: 'M3 / A2 Sydenham Bypass (Belfast - Holywood - Bangor)',
      weight: 0.68,
      pts: [
        [54.6060, -5.9260], [54.6075, -5.8980], [54.6220, -5.8620], [54.6388, -5.8390],
        [54.6540, -5.7740], [54.6536, -5.6689]
      ]
    },
    {
      name: 'M5 / A2 Shore Corridor (Belfast - Carrickfergus - Larne)',
      weight: 0.56,
      pts: [
        [54.6740, -5.9100], [54.6960, -5.8620], [54.7158, -5.8058], [54.7680, -5.7540],
        [54.8160, -5.7920], [54.8536, -5.8235]
      ]
    },
    {
      name: 'A6 Corridor (Randalstown - Magherafelt - Dungiven - Derry)',
      weight: 0.56,
      pts: [
        [54.7490, -6.3160], [54.7600, -6.4620], [54.7690, -6.5570], [54.8430, -6.6750],
        [54.9280, -6.9230], [54.9770, -7.1450], [54.9945, -7.2910]
      ]
    },
    {
      name: 'A1 Dual Carriageway (Sprucefield - Banbridge - Newry)',
      weight: 0.64,
      pts: [
        [54.4990, -6.0580], [54.4622, -6.0804], [54.4140, -6.1530], [54.3489, -6.2704],
        [54.2620, -6.3150], [54.1751, -6.3402], [54.1220, -6.3450]
      ]
    },
    {
      name: 'A4 Corridor (Dungannon - Ballygawley - Enniskillen)',
      weight: 0.48,
      pts: [
        [54.4990, -6.7350], [54.4640, -7.0220], [54.3830, -7.2240], [54.3540, -7.4280],
        [54.3446, -7.6317]
      ]
    },
    {
      name: 'A5 Corridor (Omagh - Strabane - Derry)',
      weight: 0.50,
      pts: [
        [54.4640, -7.0220], [54.5997, -7.3091], [54.7160, -7.3810], [54.8237, -7.4692],
        [54.9380, -7.3620], [54.9945, -7.2910]
      ]
    },
    {
      name: 'A26 Corridor (Moira - Glenavy - Airport - Antrim - Ballymena - Coleraine)',
      weight: 0.54,
      pts: [
        [54.4860, -6.2240], [54.4950, -6.2093], [54.5880, -6.2140], [54.6200, -6.2125],
        [54.6575, -6.2158], [54.7186, -6.2206], [54.8636, -6.2764], [54.9820, -6.4100],
        [55.0710, -6.5170], [55.1326, -6.6680]
      ]
    },
    {
      name: 'A20 / A24 (Belfast - Dundonald - Newtownards & Carryduff - Ballynahinch)',
      weight: 0.52,
      pts: [
        [54.5973, -5.8810], [54.5945, -5.8220], [54.5916, -5.6914]
      ]
    },
    {
      name: 'A24 Corridor (Belfast - Carryduff - Ballynahinch - Newcastle)',
      weight: 0.48,
      pts: [
        [54.5590, -5.9185], [54.5082, -5.8895], [54.4015, -5.8970], [54.3040, -5.8840],
        [54.2130, -5.8895]
      ]
    },
    {
      name: 'A8 Corridor (Newtownabbey - Ballynure - Larne)',
      weight: 0.48,
      pts: [
        [54.6870, -5.9840], [54.7540, -5.9980], [54.8120, -5.9080], [54.8536, -5.8235]
      ]
    },
    {
      name: 'A29 Corridor (Armagh - Dungannon - Cookstown - Maghera - Coleraine)',
      weight: 0.44,
      pts: [
        [54.3503, -6.6528], [54.4470, -6.6930], [54.5034, -6.7672], [54.6435, -6.7445],
        [54.8430, -6.6750], [54.9820, -6.6780], [55.1326, -6.6680]
      ]
    }
  ]
};
