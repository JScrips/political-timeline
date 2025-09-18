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
      id: 'foundation',
      era: 'Foundation Era',
      period: '1900-1950s',
      description: 'Post-WWII consensus and New Deal realignment',
      color: 'bg-blue-500',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      events: [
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
          id: 'civil_rights_act',
          year: '1964',
          title: 'Civil Rights Act - The Great Realignment',
          description: 'Black voters complete shift to Democratic Party, white Southern voters begin Republican migration',
          impact: 'Fundamentally restructured American political coalitions',
          type: 'realignment'
        }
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
      id: 'conservative_revolution',
      era: 'Conservative Revolution',
      period: '1980s',
      description: 'Reagan coalition, Reaganomics, and media deregulation reshape politics',
      color: 'bg-orange-500',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      events: [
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
          id: 'rodney_king',
          year: '1991-1992',
          title: 'Rodney King Beating and LA Riots',
          description: 'First viral police brutality video, all-white jury acquits officers, triggers massive riots',
          impact: 'Exposed fundamental divide on police brutality and racial justice that persists today',
          type: 'racial_conflict'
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
      id: 'digital_acceleration',
      era: 'Digital & Economic Backlash',
      period: '2000s-2010s',
      description: 'Media fragmentation, financial crisis, and technological disruption',
      color: 'bg-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      events: [
        {
          id: 'bush_gore',
          year: '2000',
          title: 'Bush v. Gore - Court Decides Election',
          description: 'Supreme Court stops Florida recount, effectively decides presidential election for Bush',
          impact: 'Delegitimized Supreme Court for Democrats; established precedent for judicial election intervention',
          type: 'constitutional'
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
          id: 'tea_party',
          year: '2009-2012',
          title: 'Tea Party Movement',
          description: 'Grassroots conservative revolt against Obama policies, especially healthcare reform',
          impact: 'Pulled Republican Party further right; established anti-establishment precedent for Trump',
          type: 'movement'
        }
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