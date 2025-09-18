/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react';
import { ChevronRight, ChevronDown, Calendar, Users, AlertTriangle, TrendingUp } from 'lucide-react';

const PoliticalPolarizationTimeline = () => {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [expandedEras, setExpandedEras] = useState<Record<string, boolean>>({});

  interface Era {
    id: string;
    era: string;
    period: string;
    description: string;
    color: string;
    bgColor: string;
    borderColor: string;
    events: Event[];
  }

  interface Event {
    id: string;
    year: string;
    title: string;
    description: string;
    impact: string;
    type: string;
  }

  const toggleEra = (eraId: string): void => {
    setExpandedEras((prev: Record<string, boolean>) => ({
      ...prev,
      [eraId]: !prev[eraId]
    }));
  };

  const timelineData: Era[] = [
    {
      id: 'early_polarization',
      era: 'Early Constitutional Crises',
      period: '1820-1860',
      description: 'Slavery-driven constitutional battles that established polarization patterns',
      color: 'bg-rose-600',
      bgColor: 'bg-rose-50',
      borderColor: 'border-rose-200',
      events: [
        {
          id: 'missouri_compromise',
          year: '1820',
          title: 'Missouri Compromise - The First Great Divide',
          description: 'Slavery extension issue creates first major sectional crisis and party polarization',
          impact: 'Jefferson called it "like a firebell in the night" - established precedent for geographic/ideological division',
          type: 'constitutional'
        },
        {
          id: 'anti_masonic_party',
          year: '1826-1838',
          title: 'Anti-Masonic Party - First Conspiracy Theory Party',
          description: 'First third party built on conspiracy theories about Freemason secret society controlling government',
          impact: 'Established template for anti-elite conspiracy politics and paranoid political movements',
          type: 'movement'
        },
        {
          id: 'nat_turner_rebellion',
          year: '1831',
          title: 'Nat Turner\'s Rebellion - Southern Racial Panic',
          description: 'Slave uprising kills 60 whites, triggers massive retaliation and restrictive slave codes',
          impact: 'Hardened Southern pro-slavery positions and created permanent fear of racial violence',
          type: 'racial_conflict'
        },
        {
          id: 'bank_war',
          year: '1832-1836',
          title: 'Bank War - Jackson vs. Financial Elite',
          description: 'Andrew Jackson destroys National Bank, frames as "common man" vs. financial aristocracy',
          impact: 'Created lasting populist vs. elite divide and suspicion of centralized financial power',
          type: 'policy'
        },
        {
          id: 'nullification_crisis',
          year: '1832-1833',
          title: 'Nullification Crisis - States vs Federal Authority',
          description: 'South Carolina attempts to nullify federal tariffs, threatens secession over federal power',
          impact: 'Established precedent for states defying federal authority; preview of secession crisis',
          type: 'constitutional'
        },
        {
          id: 'panic_1837',
          year: '1837',
          title: 'Panic of 1837 - Economic Class Warfare',
          description: 'Economic depression following Jackson\'s bank war intensifies class divisions and anti-financial elite sentiment',
          impact: 'Established economic anxiety as driver of anti-establishment politics; created lasting suspicion of financial institutions',
          type: 'crisis'
        },
        {
          id: 'mexican_war',
          year: '1846-1848',
          title: 'Mexican-American War & Wilmot Proviso',
          description: 'Territorial expansion reignites slavery debates, Wilmot Proviso attempts to ban slavery in new territories',
          impact: 'Created new sectional crisis over slavery expansion; strengthened Free Soil movement',
          type: 'conflict'
        },
        {
          id: 'mexican_cession_debates',
          year: '1848-1850',
          title: 'Mexican Cession Debates - Sectional Balance Crisis',
          description: 'Debates over slavery in territories acquired from Mexico disrupt Missouri Compromise sectional balance',
          impact: 'Made sectional balance impossible to maintain; accelerated march toward civil war',
          type: 'constitutional'
        },
        {
          id: 'compromise_1850',
          year: '1850',
          title: 'Compromise of 1850 - Temporary Truce',
          description: 'Complex compromise admits California as free state, strengthens Fugitive Slave Act, popular sovereignty in territories',
          impact: 'Temporarily delayed crisis but satisfied neither side; made slavery a national issue through Fugitive Slave Act',
          type: 'constitutional'
        },
        {
          id: 'fugitive_slave_act',
          year: '1850',
          title: 'Fugitive Slave Act - Forced Northern Compliance',
          description: 'Federal law requires Northern states to return escaped slaves, deputizes citizens as slave catchers',
          impact: 'Radicalized Northern abolitionists by forcing complicity in slavery; made slavery a national rather than regional issue',
          type: 'constitutional'
        },
        {
          id: 'know_nothing_party',
          year: '1854-1856',
          title: 'Know-Nothing Party - Anti-Immigrant Nativism',
          description: 'Anti-Catholic, anti-immigrant political movement wins major elections across the country',
          impact: 'Established nativism and religious prejudice as major polarizing forces in American politics',
          type: 'movement'
        },
        {
          id: 'bleeding_kansas',
          year: '1854-1859',
          title: 'Bleeding Kansas - First Armed Political Conflict',
          description: 'Pro and anti-slavery settlers engage in guerrilla warfare over Kansas territory',
          impact: 'Proved that democratic compromise on slavery was impossible; violence became acceptable political tool',
          type: 'conflict'
        },
        {
          id: 'dred_scott',
          year: '1857',
          title: 'Dred Scott Decision',
          description: 'Supreme Court rules African Americans cannot be citizens, Congress cannot ban slavery in territories',
          impact: 'Eliminated legal path to slavery compromise; convinced Republicans that "Slave Power" controlled government',
          type: 'constitutional'
        }
      ]
    },
    {
      id: 'reconstruction',
      era: 'Reconstruction & Abandonment',
      period: '1865-1877',
      description: 'Federal occupation, racial progress, and ultimate abandonment create lasting resentment',
      color: 'bg-amber-600',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
      events: [
        {
          id: 'reconstruction_acts',
          year: '1867-1877',
          title: 'Reconstruction Acts - Federal Occupation',
          description: 'Military occupation of South, Black political participation, federal civil rights enforcement',
          impact: 'Created "Lost Cause" mythology and lasting Southern resentment of federal power',
          type: 'policy'
        },
        {
          id: 'compromise_1877',
          year: '1877',
          title: 'Compromise of 1877 - The Great Betrayal',
          description: 'End federal troops in South in exchange for Hayes presidency, abandon African Americans',
          impact: 'Established precedent of sacrificing civil rights for political expediency; enabled Jim Crow era',
          type: 'realignment'
        }
      ]
    },
    {
      id: 'populist_origins',
      era: 'Populist Origins',
      period: '1890s-1920s',
      description: 'Economic anxiety, immigration fears, and anti-establishment politics emerge',
      color: 'bg-yellow-600',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      events: [
      // Additional events to add to existing eras

// ADD TO 'early_polarization' era (1820-1860):
{
  id: 'anti_masonic_party',
  year: '1826-1838',
  title: 'Anti-Masonic Party - First Conspiracy Theory Party',
  description: 'First third party built on conspiracy theories about Freemason secret society controlling government',
  impact: 'Established template for anti-elite conspiracy politics and paranoid political movements',
  type: 'movement'
},
{
  id: 'bank_war',
  year: '1832-1836',
  title: 'Bank War - Jackson vs. Financial Elite',
  description: 'Andrew Jackson destroys National Bank, frames as "common man" vs. financial aristocracy',
  impact: 'Created lasting populist vs. elite divide and suspicion of centralized financial power',
  type: 'policy'
},
{
  id: 'nat_turner_rebellion',
  year: '1831',
  title: 'Nat Turner\'s Rebellion - Southern Racial Panic',
  description: 'Slave uprising kills 60 whites, triggers massive retaliation and restrictive slave codes',
  impact: 'Hardened Southern pro-slavery positions and created permanent fear of racial violence',
  type: 'racial_conflict'
},

// ADD TO 'populist_origins' era (1890s-1920s):
{
  id: 'chinese_exclusion_act',
  year: '1882',
  title: 'Chinese Exclusion Act - First Racial Immigration Ban',
  description: 'First major race-based immigration restriction targets Chinese workers',
  impact: 'Established precedent for racial nativism and exclusionary immigration policy',
  type: 'policy'
},
{
  id: 'haymarket_affair',
  year: '1886',
  title: 'Haymarket Affair - Labor Violence Backlash',
  description: 'Bomb kills police at labor rally, triggers anti-anarchist hysteria and union crackdown',
  impact: 'Created permanent "law and order" vs. worker rights divide in American politics',
  type: 'conflict'
        },
        {
          id: 'populist_movement',
          year: '1892-1896',
          title: 'Populist Party - Rural vs Urban Divide',
          description: 'Farmers\' movement creates anti-establishment politics, rural vs urban cultural divide',
          impact: 'Established template for anti-elite populism and rural-urban political divide',
          type: 'movement'
        },
{
  id: 'plessy_ferguson',
  year: '1896',
  title: 'Plessy v. Ferguson - Legal Segregation',
  description: 'Supreme Court upholds "separate but equal" doctrine, legalizes Jim Crow segregation',
  impact: 'Institutionalized racial hierarchy and created legal framework for systematic discrimination',
  type: 'constitutional'
        },
        {
          id: 'spanish_american_war',
          year: '1898',
          title: 'Spanish-American War - Imperial Debate',
          description: 'First major debate over American imperialism creates isolationist vs interventionist divide',
          impact: 'Established permanent foreign policy divide between isolationists and interventionists',
          type: 'foreign_policy'
        },
{
  id: 'sacco_vanzetti',
  year: '1920-1927',
  title: 'Sacco and Vanzetti Case - Anti-Immigrant Hysteria',
  description: 'Italian anarchists executed for murder on questionable evidence, becomes international cause',
  impact: 'Crystallized nativist vs. civil liberties divide; made immigration status marker of political loyalty',
  type: 'scandal'
}
      ]
    },
    {
      id: 'foundation',
      era: 'Foundation Era',
      period: '1900-1950s',
      description: 'Post-WWII consensus and New Deal realignment',
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      events: [
        {
          id: 'wwi_sedition_act',
          year: '1917-1918',
          title: 'WWI Sedition Act - Wartime Suppression',
          description: 'Federal laws criminalize criticism of government during wartime, mass arrests of dissenters',
          impact: 'Established precedent for suppressing dissent during national crises; normalized political persecution',
          type: 'constitutional'
        },
        {
          id: 'palmer_raids',
          year: '1919-1920',
          title: 'Palmer Raids - Political Persecution Precedent',
          description: 'Attorney General raids homes of suspected radicals, deports thousands without due process',
          impact: 'Established precedent for political persecution during crises; normalized violation of civil liberties for security',
          type: 'constitutional'
        },
        {
          id: 'red_scare_1919',
          year: '1919-1920',
          title: 'First Red Scare - Anti-Socialist Hysteria',
          description: 'Palmer Raids target suspected communists and anarchists, mass deportations of immigrants',
          impact: 'Established pattern of using fear of internal enemies for political gain; normalized political persecution',
          type: 'scandal'
        },
        {
          id: 'scopes_trial',
          year: '1925',
          title: 'Scopes Trial - Science vs. Religion',
          description: 'Tennessee teacher prosecuted for teaching evolution, creates national debate over science in schools',
          impact: 'Established urban-rural, science-religion divide that prefigures modern culture wars',
          type: 'cultural'
        },
        {
          id: 'father_coughlin',
          year: '1930-1940',
          title: 'Father Coughlin\'s Radio Demagogue',
          description: 'Catholic priest reaches 30 million listeners with anti-Semitic, populist radio broadcasts',
          impact: 'Pioneered mass media manipulation and conspiracy theories; template for modern media demagogues',
          type: 'media'
        },
        {
          id: 'bonus_army',
          year: '1932',
          title: 'Bonus Army Massacre - Government vs Veterans',
          description: 'Federal troops attack WWI veterans protesting for early bonus payments, killing several',
          impact: 'Deepened Depression-era distrust of government; showed federal willingness to use force against citizens',
          type: 'conflict'
        },
        {
          id: 'court_packing_plan',
          year: '1937',
          title: 'Court-Packing Plan - Constitutional Crisis',
          description: 'FDR attempts to expand Supreme Court to overcome conservative opposition to New Deal',
          impact: 'Created lasting tension over judicial independence; established precedent for institutional manipulation',
          type: 'constitutional'
        },
        {
          id: 'executive_order_9066',
          year: '1942',
          title: 'Japanese American Internment - Racial Targeting',
          description: 'FDR orders mass incarceration of Japanese Americans without trial during WWII',
          impact: 'Normalized racial targeting during national crises; established precedent for emergency powers abuse',
          type: 'constitutional'
        },
        {
          id: 'taft_hartley',
          year: '1947',
          title: 'Taft-Hartley Act - Anti-Union Legislation',
          description: 'Republican Congress restricts union power over Truman\'s veto, splits labor from business permanently',
          impact: 'Created lasting business vs. labor divide; weakened union political power for decades',
          type: 'policy'
        },
        {
          id: 'alger_hiss',
          year: '1948-1950',
          title: 'Alger Hiss Case - Cold War Paranoia',
          description: 'State Department official accused of spying for Soviets, conviction launches Nixon\'s career',
          impact: 'Made anti-communism a partisan Republican issue; established "soft on communism" attack line',
          type: 'scandal'
        },
        {
          id: 'dixiecrats',
          year: '1948',
          title: 'Dixiecrat Revolt - States\' Rights Party',
          description: 'Strom Thurmond leads Southern Democrats out of party over Truman\'s civil rights platform',
          impact: 'First major crack in Democratic solid South; preview of Southern realignment',
          type: 'realignment'
        },
        {
          id: 'new_deal',
          year: '1933-1938',
          title: 'New Deal - The Great Realignment',
          description: 'FDR creates modern liberal state, triggers conservative backlash and American Liberty League formation',
          impact: 'Established permanent ideological divide over role of government that persists today',
          type: 'policy'
        },
        {
          id: 'mccarthyism',
          year: '1950-1956',
          title: 'McCarthyism - Anti-Communist Witch Hunts',
          description: 'Senator Joseph McCarthy destroys careers through unsubstantiated communist accusations',
          impact: 'Normalized political persecution and loyalty tests; created lasting paranoia about internal enemies',
          type: 'scandal'
        }
      ]
    },
    {
      id: 'civil_rights',
      era: 'Civil Rights Catalyst',
      period: '1954-1965',
      description: 'The beginning of the great political realignment',
      color: 'bg-red-500',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      events: [
        {
          id: 'brown',
          year: '1954',
          title: 'Brown v. Board Decision',
          description: 'Supreme Court ruling that fueled violent resistance in Southern states',
          impact: 'Triggered the breakdown of the Democratic solid South',
          type: 'conflict'
        },
        {
          id: 'southern_manifesto',
          year: '1956',
          title: 'Southern Manifesto - Institutional Resistance',
          description: '101 congressmen formally oppose Brown v. Board, pledge to use "all lawful means" to reverse integration',
          impact: 'Institutionalized resistance to civil rights within Congress; made opposition to integration official policy',
          type: 'constitutional'
        },
        {
          id: 'little_rock_nine',
          year: '1957',
          title: 'Little Rock Nine - Federal vs. State Authority',
          description: 'Eisenhower sends federal troops to enforce school integration against Arkansas governor',
          impact: 'Crystallized federal vs. state authority divide; made civil rights enforcement federal issue',
          type: 'conflict'
        },
        {
          id: 'birmingham_campaign',
          year: '1963',
          title: 'Birmingham Campaign - Televised Brutality',
          description: 'Images of police attacking peaceful protesters including children galvanize national opinion',
          impact: 'Made civil rights struggle visual and immediate; forced national confrontation with Southern violence',
          type: 'racial_conflict'
        },
        {
          id: 'freedom_summer_murders',
          year: '1964',
          title: 'Freedom Summer Murders - Civil Rights Martyrdom',
          description: 'KKK murders three civil rights workers in Mississippi, FBI investigation exposes conspiracy',
          impact: 'Exposed depth of Southern violent resistance; galvanized Northern support for civil rights',
          type: 'racial_conflict'
        },
        {
          id: 'civil_rights_act',
          year: '1964',
          title: 'Civil Rights Act - The Great Realignment',
          description: 'Black voters complete shift to Democratic Party, white Southern voters begin Republican migration',
          impact: 'Fundamentally restructured American political coalitions',
          type: 'realignment'
        },
        {
          id: 'goldwater_campaign',
          year: '1964',
          title: 'Goldwater Campaign - Conservative Capture',
          description: 'Conservative takeover of Republican Party, "extremism in defense of liberty is no vice" speech',
          impact: 'Established ideological purity over moderation; created template for conservative movement politics',
          type: 'realignment'
        },
        {
          id: 'watts_riots',
          year: '1965',
          title: 'Watts Riots - Urban Unrest Backlash',
          description: 'Six days of rioting in Los Angeles leaves 34 dead, triggers white suburban fear',
          impact: 'Created "law and order" backlash politics; made urban unrest symbol of liberal failure',
          type: 'racial_conflict'
        },
        {
          id: 'busing_crisis',
          year: '1974-1976',
          title: 'Boston Busing Crisis - Northern Liberal Hypocrisy',
          description: 'Violent resistance to school integration in liberal Boston exposes Northern racism',
          impact: 'Revealed that racial polarization was national, not just Southern; undermined liberal moral authority',
          type: 'racial_conflict'
        },
      ]
    },
    {
      id: 'cultural_revolution',
      era: 'Cultural Revolution',
      period: '1960s',
      description: 'Vietnam War and counterculture create deep societal divisions',
      color: 'bg-purple-500',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      events: [
        {
          id: 'vietnam',
          year: '1965-1975',
          title: 'Vietnam War Polarization Machine',
          description: 'Anti-war movement creates generational and ideological divide',
          impact: '95% of anti-war activists came from Democratic households',
          type: 'conflict'
        },
        {
          id: 'protests_68',
          year: '1968',
          title: 'The 1968 Explosion',
          description: 'Worldwide protests, first satellite TV coverage, crystallization of "silent majority" vs protesters',
          impact: 'Polarized nation between protesters and Nixon\'s "silent majority"',
          type: 'conflict'
        }
      ]
    },
    {
      id: 'trust_collapse',
      era: 'Trust Collapse',
      period: '1970s',
      description: 'Watergate and Southern Strategy institutionalize cynicism',
      color: 'bg-gray-600',
      bgColor: 'bg-gray-50',
      borderColor: 'border-gray-200',
      events: [
        {
          id: 'watergate',
          year: '1972-1974',
          title: 'Watergate - Government Trust Apocalypse',
          description: 'Greatest political scandal destroys faith in government permanently',
          impact: 'Created lasting cynicism and distrust of political institutions',
          type: 'scandal'
        },
        {
          id: 'roe_wade',
          year: '1973',
          title: 'Roe v. Wade - Abortion Rights Polarization',
          description: 'Supreme Court establishes constitutional right to abortion',
          impact: 'Created permanent culture war issue; mobilized religious right as political force',
          type: 'constitutional'
        }
      ]
    },
    {
      id: 'structural_changes',
      era: 'Structural Polarization Forces',
      period: '1970s-Present',
      description: 'Long-term changes in media, economics, and geography that enabled polarization',
      color: 'bg-teal-600',
      bgColor: 'bg-teal-50',
      borderColor: 'border-teal-200',
      events: [
        {
          id: 'am_radio_deregulation',
          year: '1981',
          title: 'AM Radio Deregulation - Talk Radio Revolution',
          description: 'FCC removes content restrictions on AM radio, enables partisan talk radio explosion',
          impact: 'Created first mass partisan media format; established template for conservative media empire',
          type: 'deregulation'
        },
        {
          id: 'big_sort_acceleration',
          year: '1976-2008',
          title: 'The Big Sort - Geographic Political Segregation',
          description: 'Americans increasingly move to politically homogeneous communities, reducing cross-party contact',
          impact: 'Reduced cross-cutting political relationships; made representatives more ideologically extreme',
          type: 'demographic'
        },
        {
          id: 'union_decline',
          year: '1970s-Present',
          title: 'Union Decline - Mediating Institution Collapse',
          description: 'Private sector union membership falls from 35% to 6%, reducing cross-class political dialogue',
          impact: 'Eliminated major institution that bridged class and party lines; reduced working-class political power',
          type: 'institutional'
        },
        {
          id: 'cable_tv_expansion',
          year: '1980s-1990s',
          title: 'Cable TV Expansion - Media Fragmentation',
          description: 'Cable television breaks three-network consensus, creates niche programming and targeted audiences',
          impact: 'Ended shared national media experience; enabled ideological sorting of news consumption',
          type: 'technology'
        },
        {
          id: 'internet_echo_chambers',
          year: '1990s-Present',
          title: 'Internet Echo Chambers - Algorithmic Polarization',
          description: 'Online algorithms create personalized information bubbles, reinforcing existing beliefs',
          impact: 'Accelerated ideological sorting; made cross-cutting information exposure less likely',
          type: 'technology'
        },
        {
          id: 'primary_system_polarization',
          year: '1970s-Present',
          title: 'Primary System Polarization - Activist Control',
          description: 'Primary elections dominated by ideological activists punish moderation, reward extremism',
          impact: 'Systematically removed moderate politicians; made compromise politically dangerous',
          type: 'electoral'
        }
      ]
    },
    {
      id: 'conservative_revolution',
      era: 'Conservative Revolution',
      period: '1980s',
      description: 'Reagan coalition, Reaganomics, and media deregulation reshape politics',
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      events: [
        {
          id: 'moral_majority',
          year: '1979-1989',
          title: 'Moral Majority - Evangelical Political Mobilization',
          description: 'Jerry Falwell organizes evangelical Christians as major political force supporting Reagan',
          impact: 'Made evangelical Christianity central to Republican identity; established religion as partisan divide',
          type: 'movement'
        },
        {
          id: 'cnn_launch',
          year: '1980',
          title: 'CNN Launch - 24-Hour News Cycle',
          description: 'First 24-hour cable news network creates constant political coverage and crisis mentality',
          impact: 'Accelerated political news cycle; created demand for constant political content and conflict',
          type: 'media'
        },
        {
          id: 'reagan',
          year: '1980-1988',
          title: 'Reagan Revolution',
          description: 'Conservative intellectual victory combining libertarianism, traditionalism, and anti-communism',
          impact: 'Established conservative movement as dominant force in Republican Party',
          type: 'movement'
        },
        {
          id: 'fairness_doctrine',
          year: '1987',
          title: 'Fairness Doctrine Death',
          description: 'FCC eliminates requirement for balanced political coverage',
          impact: 'Enabled partisan talk radio and later cable news echo chambers',
          type: 'deregulation'
        }
      ]
    },
    {
      id: 'culture_wars',
      era: 'Culture War Escalation',
      period: '1990s-2000s',
      description: 'Gender, sexuality, and cultural issues become central political battlegrounds',
      color: 'bg-pink-600',
      bgColor: 'bg-pink-50',
      borderColor: 'border-pink-200',
      events: [
        {
          id: 'nra_transformation',
          year: '1977-1990s',
          title: 'NRA Political Transformation - From Sports to Politics',
          description: 'National Rifle Association transforms from sportsmen group to powerful political lobby',
          impact: 'Made gun rights central conservative identity marker; normalized absolute opposition to gun regulation',
          type: 'movement'
        },
        {
          id: 'limbaugh_rise',
          year: '1988-1995',
          title: 'Rush Limbaugh\'s Talk Radio Revolution',
          description: 'Conservative talk radio pioneer reaches 20 million listeners, creates template for partisan media',
          impact: 'Pioneered partisan talk radio format; created first mass conservative media echo chamber',
          type: 'media'
        },
        {
          id: 'gingrich_warfare',
          year: '1984-1994',
          title: 'Gingrich\'s Warfare Politics Innovation',
          description: 'C-SPAN weaponization and inflammatory political language',
          impact: 'Institutionalized aggressive partisan tactics in Congress',
          type: 'innovation'
        },
        {
          id: 'rodney_king',
          year: '1991-1992',
          title: 'Rodney King Beating and LA Riots',
          description: 'First viral police brutality video, all-white jury acquits officers, triggers massive riots',
          impact: 'Exposed fundamental divide on police brutality and racial justice that persists today',
          type: 'racial_conflict'
        },
        {
          id: 'nafta',
          year: '1994',
          title: 'NAFTA - Globalization Backlash Begins',
          description: 'North American Free Trade Agreement creates bipartisan divide on trade and globalization',
          impact: 'Made trade policy a cultural identity issue; created anti-globalization populist movements',
          type: 'policy'
        },
        {
          id: 'prop_187',
          year: '1994',
          title: 'California Proposition 187 - Anti-Immigration Backlash',
          description: 'California voters approve measure to deny services to undocumented immigrants',
          impact: 'Made immigration a wedge issue; drove Latino voters to Democratic Party permanently',
          type: 'policy'
        },
        {
          id: 'drudge_report',
          year: '1995',
          title: 'Drudge Report - First Political Blog',
          description: 'Matt Drudge breaks Clinton scandals online, creates first major political news aggregation site',
          impact: 'Pioneered citizen journalism and conspiracy-driven news; bypassed mainstream media gatekeepers',
          type: 'media'
        },
        {
          id: 'fox_news',
          year: '1996',
          title: 'Fox News Launch - Cable News Polarization',
          description: 'Roger Ailes creates first major partisan cable news network with "Fair and Balanced" branding',
          impact: 'Established cable news as partisan tool; created competing information ecosystems',
          type: 'media'
        },
        {
          id: 'clinton_impeachment',
          year: '1998-1999',
          title: 'Clinton Impeachment - Partisan Weaponization',
          description: 'House impeaches Clinton over Monica Lewinsky affair; Senate acquits along party lines',
          impact: 'Normalized impeachment as partisan weapon; established precedent for tribal loyalty over accountability',
          type: 'scandal'
        }
      ]
    },
    {
      id: 'backlash_1990s',
      era: 'Backlash Politics',
      period: '1990s',
      description: 'Anti-government movements, racial tensions, and early internet culture wars',
      color: 'bg-slate-600',
      bgColor: 'bg-slate-50',
      borderColor: 'border-slate-200',
      events: [
        {
          id: 'anita_hill_hearings',
          year: '1991',
          title: 'Anita Hill Hearings - Gender Politics Explosion',
          description: 'Sexual harassment allegations against Clarence Thomas create partisan gender divide',
          impact: 'Made gender politics central to Supreme Court confirmations; mobilized feminist political activism',
          type: 'constitutional'
        },
        {
          id: 'ruby_ridge',
          year: '1992',
          title: 'Ruby Ridge - Anti-Government Radicalization',
          description: 'FBI standoff with white separatist family leaves wife and son dead, becomes militia rallying cry',
          impact: 'Radicalized anti-government movements; created martyrdom narrative against federal law enforcement',
          type: 'conflict'
        },
        {
          id: 'militia_movement_growth',
          year: '1992-1995',
          title: 'Militia Movement Growth - Armed Anti-Government Networks',
          description: 'Ruby Ridge and Waco fuel growth of armed militia groups across rural America',
          impact: 'Created organized anti-government networks; established armed resistance as legitimate political response',
          type: 'movement'
        },
        {
          id: 'waco_siege',
          year: '1993',
          title: 'Waco Siege - Government Overreach Symbol',
          description: 'ATF and FBI siege of Branch Davidian compound ends in fire killing 76 people including children',
          impact: 'Became symbol of government tyranny for militia movements; inspired domestic terrorism',
          type: 'conflict'
        },
        {
          id: 'crime_bill_1994',
          year: '1994',
          title: '1994 Crime Bill - Tough on Crime Consensus',
          description: 'Bipartisan legislation creates mass incarceration through mandatory minimums and police expansion',
          impact: 'Later became symbol of racial injustice; created lasting divide over criminal justice reform',
          type: 'policy'
        },
        {
          id: 'oklahoma_city_bombing',
          year: '1995',
          title: 'Oklahoma City Bombing - Domestic Terrorism',
          description: 'Timothy McVeigh kills 168 people including 19 children in federal building bombing',
          impact: 'Linked anti-government rhetoric to mass violence; made domestic terrorism major security concern',
          type: 'crisis'
        },
        {
          id: 'defense_of_marriage_act',
          year: '1996',
          title: 'Defense of Marriage Act - Marriage Culture War',
          description: 'Federal law defines marriage as between man and woman, preempts state same-sex marriage',
          impact: 'Made same-sex marriage central wedge issue for two decades; mobilized religious conservative voters',
          type: 'policy'
        },
        {
          id: 'telecommunications_act',
          year: '1996',
          title: 'Telecommunications Act - Media Consolidation',
          description: 'Deregulation allows massive media consolidation, reduces local news and diverse viewpoints',
          impact: 'Concentrated media ownership; reduced diverse local perspectives in favor of national partisan narratives',
          type: 'deregulation'
        },
        {
          id: 'dotcom_crash',
          year: '2000',
          title: 'Dot-Com Bubble Burst - Tech Economy Collapse',
          description: 'Technology stock crash wipes out $5 trillion in market value, creates economic anxiety',
          impact: 'Created economic disruption that preceded political upheaval; undermined faith in new economy',
          type: 'crisis'
        },
      ]
    },
    {
      id: 'digital_acceleration',
      era: 'Digital & Economic Backlash',
      period: '2000s-2010s',
      description: 'Media fragmentation, financial crisis, and technological disruption',
      color: 'bg-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      events: [
        {
          id: 'wage_stagnation',
          year: '1970s-Present',
          title: 'Wage Stagnation & Inequality Growth',
          description: 'Real wages stagnate while productivity grows, wealth concentrates among top 1%',
          impact: 'Created economic anxiety driving populist movements; made inequality major political divide',
          type: 'policy'
        },
        {
          id: 'bush_gore',
          year: '2000',
          title: 'Bush v. Gore - Court Decides Election',
          description: 'Supreme Court stops Florida recount, effectively decides presidential election for Bush',
          impact: 'Delegitimized Supreme Court for Democrats; established precedent for judicial election intervention',
          type: 'constitutional'
        },
        {
          id: 'september_11',
          year: '2001',
          title: '9/11 Attacks - Security vs. Liberty Divide',
          description: 'Terrorist attacks kill 3,000 Americans, trigger "War on Terror" and massive expansion of government surveillance',
          impact: 'Created permanent divide over civil liberties vs. security; established "you\'re either with us or against us" political mentality',
          type: 'crisis'
        },
        {
          id: 'patriot_act',
          year: '2001',
          title: 'USA PATRIOT Act - Surveillance State',
          description: 'Sweeping expansion of government surveillance powers passed with minimal debate in terror aftermath',
          impact: 'Normalized mass surveillance and erosion of civil liberties; created lasting divide over government power',
          type: 'constitutional'
        },
        {
          id: 'blogger_rise',
          year: '2002-2008',
          title: 'Political Blogosphere - Partisan Online Communities',
          description: 'Daily Kos, RedState, and other partisan blogs create first major online political echo chambers',
          impact: 'Created partisan online activism infrastructure; bypassed mainstream media for political organizing',
          type: 'media'
        },
        {
          id: 'iraq_war',
          year: '2003-2011',
          title: 'Iraq War - WMD Lies and Anti-War Movement',
          description: 'Bush administration invades Iraq based on false WMD claims, creates massive anti-war protests',
          impact: 'Destroyed faith in government intelligence; created permanent foreign policy hawk vs. dove divide',
          type: 'foreign_policy'
        },
        {
          id: 'social_media_rise',
          year: '2004-2012',
          title: 'Social Media Echo Chambers',
          description: 'Facebook, Twitter algorithms create personalized information bubbles and viral misinformation',
          impact: 'Accelerated political polarization through algorithmic echo chambers and tribal validation',
          type: 'technology'
        },
        {
          id: 'hurricane_katrina',
          year: '2005',
          title: 'Hurricane Katrina - Government Incompetence Exposed',
          description: 'Federal response to New Orleans flooding exposes racial and class divisions, government incompetence',
          impact: 'Revealed deep inequalities and government failure; undermined faith in federal disaster response',
          type: 'crisis'
        },
        {
          id: 'obama_birther_conspiracy',
          year: '2008-2017',
          title: 'Obama Birther Conspiracy - Racist Delegitimization',
          description: 'Racist conspiracy theory claims Obama not born in US, Trump becomes leading promoter',
          impact: 'Normalized conspiracy theories in mainstream politics; prefigured Trump\'s rise and "Big Lie"',
          type: 'conspiracy'
        },
        {
          id: 'financial_crisis',
          year: '2008',
          title: '2008 Financial Crisis and Bailouts',
          description: 'Wall Street collapse leads to taxpayer bailouts of banks while homeowners foreclosed',
          impact: 'Created Tea Party and Occupy movements; established "Main Street vs Wall Street" populist divide',
          type: 'crisis'
        },
        {
          id: 'affordable_care_act',
          year: '2009-2010',
          title: 'Affordable Care Act Passage - Healthcare Divide',
          description: 'Obama healthcare reform passes without Republican support, creates "death panels" conspiracy theories',
          impact: 'Made healthcare a permanent partisan divide; established pattern of major legislation along party lines',
          type: 'policy'
        },
        {
          id: 'tea_party',
          year: '2009-2012',
          title: 'Tea Party Movement',
          description: 'Grassroots conservative revolt against Obama policies, especially healthcare reform',
          impact: 'Pulled Republican Party further right; established anti-establishment precedent for Trump',
          type: 'movement'
        },
        {
          id: 'citizens_united',
          year: '2010',
          title: 'Citizens United - Money as Speech',
          description: 'Supreme Court allows unlimited corporate political spending as free speech',
          impact: 'Created "system is rigged" narrative; accelerated perception of corruption in politics',
          type: 'constitutional'
        },
        {
          id: 'arizona_sb_1070',
          year: '2010',
          title: 'Arizona SB 1070 - "Papers Please" Law',
          description: 'Arizona passes strictest immigration law requiring police to check immigration status',
          impact: 'Made immigration enforcement a culture war issue; established state vs federal immigration conflicts',
          type: 'policy'
        },
        {
          id: 'occupy_wall_street',
          year: '2011',
          title: 'Occupy Wall Street - Left-Wing Populism',
          description: 'Anti-inequality protests spread nationwide, "We are the 99%" vs "1%" narrative',
          impact: 'Created left-wing populist movement; established wealth inequality as major political issue',
          type: 'movement'
        },
        {
          id: 'obama_you_didnt_build_that',
          year: '2012',
          title: 'Obama "You Didn\'t Build That" Controversy',
          description: 'Obama speech about infrastructure sparks business community backlash over government role',
          impact: 'Crystallized business vs government divide; became symbol of ideological differences on success',
          type: 'cultural'
        },
        {
          id: 'trayvon_martin',
          year: '2012',
          title: 'Trayvon Martin Case - Stand Your Ground Divide',
          description: 'Killing of unarmed Black teenager by neighborhood watch volunteer sparks national protests',
          impact: 'Made racial profiling and self-defense laws partisan issues; preview of later police brutality debates',
          type: 'racial_conflict'
        },
        {
          id: 'sandy_hook_shooting',
          year: '2012',
          title: 'Sandy Hook Shooting - Gun Control & Conspiracy',
          description: '20 children killed in elementary school massacre, conspiracy theorists claim it was staged',
          impact: 'Made gun control impossible despite child victims; normalized harassment of mass shooting victims',
          type: 'crisis'
        },
        {
          id: 'snowden_revelations',
          year: '2013',
          title: 'Edward Snowden NSA Revelations - Surveillance State Exposed',
          description: 'NSA contractor reveals massive domestic surveillance programs, flees to Russia',
          impact: 'Divided civil libertarians from authoritarians; made surveillance vs. security permanent partisan issue',
          type: 'scandal'
        },
      ]
    },
    {
      id: 'trump_era',
      era: 'Trump Era Acceleration',
      period: '2016-2021',
      description: 'Norm-breaking presidency accelerates democratic backsliding',
      color: 'bg-red-900',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      events: [
        {
          id: 'charlottesville',
          year: '2017',
          title: 'Charlottesville "Very Fine People"',
          description: 'Trump equivocates between neo-Nazis and counter-protesters after deadly white supremacist rally',
          impact: 'Crystallized racial tensions; convinced many that president legitimized white supremacy',
          type: 'racial_conflict'
        },
        {
          id: 'january_6',
          year: '2021',
          title: 'January 6th Capitol Attack',
          description: 'Trump supporters storm Capitol to prevent certification of Biden election victory',
          impact: 'First violent interruption of peaceful transfer of power since Civil War; 147 Republicans still voted to overturn election',
          type: 'crisis'
        }
      ]
    },
    {
      id: 'current_polarization',
      era: 'Current Crisis Era',
      period: '2020-Present',
      description: 'Public health, culture wars, and democratic institutions under strain',
      color: 'bg-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200',
      events: [
        {
          id: 'red_pill_movement',
          year: '2012-2016',
          title: 'Red Pill Movement - Anti-Feminist Radicalization',
          description: 'Online communities promote misogynistic ideology through "pickup artist" culture and men\'s rights activism',
          impact: 'Created pipeline from gender grievances to political extremism; established online radicalization tactics later used by alt-right',
          type: 'cultural'
        },
        {
          id: 'gamergate',
          year: '2014',
          title: 'Gamergate - Online Harassment Campaign',
          description: 'Coordinated harassment of women in gaming becomes testing ground for alt-right tactics',
          impact: 'Pioneered online mob tactics and harassment strategies later used in political campaigns',
          type: 'cultural'
        },
        {
          id: 'ferguson_blm',
          year: '2014-2016',
          title: 'Ferguson & Black Lives Matter Movement',
          description: 'Michael Brown shooting triggers sustained movement against police brutality',
          impact: 'Made police reform a sustained partisan issue; crystallized racial justice divide',
          type: 'racial_conflict'
        },
        {
          id: 'russian_interference',
          year: '2016',
          title: '2016 Russian Election Interference',
          description: 'Foreign election meddling confirmed by intelligence agencies, creates "fake news" narrative',
          impact: 'Undermined faith in election integrity; created competing narratives about foreign influence',
          type: 'crisis'
        },
        {
          id: 'pizzagate',
          year: '2016',
          title: 'Pizzagate - First QAnon-Style Conspiracy',
          description: 'False conspiracy theory about Clinton child trafficking ring leads to armed attack on pizza restaurant',
          impact: 'Established template for viral conspiracy theories driving real-world violence',
          type: 'conspiracy'
        },
        {
          id: 'manosphere_rise',
          year: '2016-2020',
          title: 'Manosphere - Male Grievance Politics',
          description: 'Broader coalition of men\'s rights activists, incels, MGTOW, and pickup artists creates unified anti-feminist political movement',
          impact: 'Merged male sexual frustration with political extremism; became recruiting ground for far-right movements and mass violence',
          type: 'cultural'
        },
        {
          id: 'metoo_movement',
          year: '2017-2018',
          title: '#MeToo Movement - Gender Politics Divide',
          description: 'Sexual assault allegations against powerful men become partisan political issue',
          impact: 'Made gender politics and sexual assault a major partisan divide',
          type: 'cultural'
        },
        {
          id: 'unite_the_right',
          year: '2017',
          title: 'Unite the Right Rally - White Supremacist Mainstreaming',
          description: 'Neo-Nazis and white supremacists march in Charlottesville, kill counter-protester',
          impact: 'Brought white supremacist ideology into mainstream Republican politics',
          type: 'racial_conflict'
        },
        {
          id: 'family_separation',
          year: '2018',
          title: 'Family Separation Policy - Immigration Cruelty',
          description: 'Trump administration separates migrant children from parents as deterrent policy',
          impact: 'Made immigration enforcement a humanitarian crisis issue; normalized cruelty as policy',
          type: 'policy'
        },
        {
          id: 'kavanaugh_hearings',
          year: '2018',
          title: 'Kavanaugh Hearings - #MeToo Meets Supreme Court',
          description: 'Sexual assault allegations against Supreme Court nominee create partisan battle over believability',
          impact: 'Made Supreme Court confirmations explicitly partisan; crystallized gender politics divide',
          type: 'constitutional'
        },
{
  id: 'epstein_arrest_2019',
  year: '2019',
  title: 'Jeffrey Epstein Arrest - Elite Sex Trafficking Ring',
  description: 'Billionaire financier arrested for sex trafficking minors, client list includes politicians and celebrities',
  impact: 'Created bipartisan distrust of elite networks; suggested corruption reaches highest levels of power',
  type: 'scandal'
        },
        {
          id: 'epstein_scandal',
          year: '2019',
          title: 'Jeffrey Epstein Death & Elite Conspiracy Theories',
          description: 'Financier with connections to Trump, Clinton, Prince Andrew dies in federal custody awaiting sex trafficking trial',
          impact: 'Fueled conspiracy theories about elite corruption and cover-ups; "Epstein didn\'t kill himself" became bipartisan rallying cry against establishment',
          type: 'scandal'
        },

{
  id: 'epstein_death',
  year: '2019',
  title: 'Epstein Death in Custody - "Suicide" Conspiracy',
  description: 'Epstein found dead in federal jail under suspicious circumstances before trial, guards asleep, cameras malfunctioned',
  impact: 'Generated rare bipartisan conspiracy theory; reinforced belief that elites escape justice through cover-ups',
  type: 'conspiracy'
},
        {
          id: 'covid_polarization',
          year: '2020-2022',
          title: 'COVID-19 Mask & Vaccine Wars',
          description: 'Public health measures become symbols of political identity rather than medical necessity',
          impact: 'Made basic public health measures partisan; established pattern of rejecting expertise',
          type: 'policy'
        },
        {
          id: 'crt_panic',
          year: '2020-2022',
          title: 'Critical Race Theory Panic',
          description: 'Conservatives mobilize against teaching about racism in schools',
          impact: 'Made local school boards partisan battlegrounds; created template for manufactured culture war issues',
          type: 'cultural'
        },
        {
          id: 'big_lie_2020',
          year: '2020-2021',
          title: 'The "Big Lie" - Election Fraud Claims',
          description: 'Trump falsely claims 2020 election was stolen, 147 Republicans vote to overturn results',
          impact: 'Undermined faith in election integrity; established precedent for rejecting election results',
          type: 'crisis'
        },
        {
          id: 'george_floyd_protests',
          year: '2020',
          title: 'George Floyd Murder & Nationwide Protests',
          description: 'Police murder of George Floyd triggers largest civil rights protests in US history',
          impact: 'Made police reform central political issue; created massive "law and order" backlash',
          type: 'racial_conflict'
        },
        {
          id: 'stop_the_steal',
          year: '2020-2021',
          title: 'Stop the Steal Movement - Election Denial',
          description: 'Broader movement claiming election fraud before and after 2020 election',
          impact: 'Undermined faith in democratic institutions; made election denial mainstream Republican position',
          type: 'crisis'
        },
        {
          id: 'book_banning_movement',
          year: '2021-2025',
          title: 'Book Banning Movement - Library Wars',
          description: 'Coordinated campaigns to remove books from schools and libraries, targeting LGBTQ+ and racial content',
          impact: 'Made local libraries and school boards partisan battlegrounds; established censorship as mainstream conservative position',
          type: 'cultural'
        },
        {
          id: 'ghislaine_maxwell_trial',
          year: '2021',
          title: 'Ghislaine Maxwell Trial - Elite Network Exposed',
          description: 'Epstein associate convicted of sex trafficking, but client list largely remains sealed',
          impact: 'Maintained suspicion of elite protection networks; fueled ongoing conspiracy theories about hidden corruption',
          type: 'scandal'
        },
        {
          id: 'dobbs_decision',
          year: '2022',
          title: 'Dobbs v. Jackson - Roe Overturned',
          description: 'Supreme Court overturns Roe v. Wade, eliminates constitutional right to abortion',
          impact: 'Reignited abortion as central political issue; mobilized both pro-choice and pro-life movements',
          type: 'constitutional'
        },
        {
          id: 'dobbs_leak',
          year: 'May 2022',
          title: 'Dobbs Decision Leak - Supreme Court Breach',
          description: 'Unprecedented leak of draft Supreme Court opinion overturning Roe creates institutional crisis',
          impact: 'Undermined Supreme Court confidentiality; intensified institutional distrust and abortion polarization',
          type: 'constitutional'
        },
        {
          id: 'twitter_acquisition',
          year: '2022',
          title: 'Twitter/X Acquisition - Platform Disruption',
          description: 'Elon Musk buys Twitter, changes content moderation policies, affects political discourse',
          impact: 'Altered social media landscape; changed how political information spreads and debates occur',
          type: 'media'
        },
        {
          id: 'current_extremes',
          year: '2024-2025',
          title: 'Current Polarization Peak',
          description: '77% of Republicans conservative, only 34% of Americans moderate',
          impact: 'Most polarized since Reconstruction Era',
          type: 'crisis'
        }
      ]
    }
  ];

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'constitutional': return <AlertTriangle className="w-4 h-4" />;
      case 'policy': return <TrendingUp className="w-4 h-4" />;
      case 'consensus': return <Users className="w-4 h-4" />;
      case 'conflict': return <AlertTriangle className="w-4 h-4" />;
      case 'realignment': return <TrendingUp className="w-4 h-4" />;
      case 'cultural': return <Calendar className="w-4 h-4" />;
      case 'scandal': return <AlertTriangle className="w-4 h-4" />;
      case 'strategy': return <TrendingUp className="w-4 h-4" />;
      case 'movement': return <Users className="w-4 h-4" />;
      case 'deregulation': return <TrendingUp className="w-4 h-4" />;
      case 'innovation': return <Calendar className="w-4 h-4" />;
      case 'electoral': return <Users className="w-4 h-4" />;
      case 'declaration': return <AlertTriangle className="w-4 h-4" />;
      case 'media': return <Calendar className="w-4 h-4" />;
      case 'demographic': return <TrendingUp className="w-4 h-4" />;
      case 'technology': return <Calendar className="w-4 h-4" />;
      case 'institutional': return <Users className="w-4 h-4" />;
      case 'racial_conflict': return <AlertTriangle className="w-4 h-4" />;
      case 'conspiracy': return <AlertTriangle className="w-4 h-4" />;
      case 'crisis': return <AlertTriangle className="w-4 h-4" />;
      case 'foreign_policy': return <AlertTriangle className="w-4 h-4" />;
      default: return <Calendar className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            The Road to Political Polarization: 1820-2025
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            An interactive timeline exploring the key meta-events that shaped America's journey 
            from early constitutional crises to today's unprecedented political divide.
          </p>
        </header>

        <div className="relative">
          {/* Main Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-gray-300"></div>

          {timelineData.map((era) => (
            <div key={era.id} className={`mb-8 ${era.bgColor} rounded-lg border-2 ${era.borderColor}`}>
              {/* Era Header */}
              <div
                className="p-6 cursor-pointer hover:bg-opacity-80 transition-all duration-200"
                onClick={() => toggleEra(era.id)}
              >
                <div className="flex items-center">
                  <div className={`w-6 h-6 ${era.color} rounded-full border-4 border-white shadow-lg z-10 relative mr-6`}></div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900">{era.era}</h2>
                        <p className="text-lg font-semibold text-gray-700">{era.period}</p>
                        <p className="text-gray-600 mt-1">{era.description}</p>
                      </div>
                      <div className="flex items-center">
                        <span className="text-sm text-gray-500 mr-2">
                          {era.events.length} events
                        </span>
                        {expandedEras[era.id] ? (
                          <ChevronDown className="w-6 h-6 text-gray-400" />
                        ) : (
                          <ChevronRight className="w-6 h-6 text-gray-400" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Era Events */}
              {expandedEras[era.id] && (
                <div className="px-6 pb-6">
                  <div className="ml-12 space-y-4">
                    {era.events.map((event) => (
                      <div
                        key={event.id}
                        className={`p-4 bg-white rounded-lg shadow-sm border cursor-pointer transition-all duration-200 hover:shadow-md ${
                          selectedEvent?.id === event.id ? 'ring-2 ring-blue-500' : ''
                        }`}
                        onClick={() => setSelectedEvent(selectedEvent?.id === event.id ? null : event)}
                      >
                        <div className="flex items-start">
                          <div className={`p-2 ${era.color} bg-opacity-20 rounded-lg mr-4 flex-shrink-0`}>
                            {getEventIcon(event.type)}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="text-lg font-semibold text-gray-900">{event.title}</h3>
                              <span className="text-sm font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                {event.year}
                              </span>
                            </div>
                            <p className="text-gray-700 mb-2">{event.description}</p>
                            {selectedEvent?.id === event.id && (
                              <div className="mt-3 p-3 bg-gray-50 rounded border-l-4 border-blue-500">
                                <h4 className="font-semibold text-gray-900 mb-1">Impact:</h4>
                                <p className="text-gray-700">{event.impact}</p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-500">
          <p className="text-sm">
            Click on era headers to expand and explore specific events.
            Click on individual events to see their long-term impact.
          </p>
        </footer>
      </div>
    </div>
  );
};

export { PoliticalPolarizationTimeline };