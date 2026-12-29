/* Texts of the service pages: main text, FAQ, title and description.
   The wording is approved by the practice, so do not rephrase it here.
   "title" gets " | <name of the practice>" added on the page, "longTitle" stands alone.
   Import this file in server components only, so the texts stay out of the browser code. */

export const SERVICE_TEXTS = {
  "allgemeine-untersuchung": {
    "sections": [
      {
        "heading": "Was ist das?",
        "text": "In unserer Hausarztpraxis in Zürich-Seefeld beginnt vieles mit der allgemeinen Untersuchung. Ob Sie mit einer konkreten Frage kommen oder sich einfach durchchecken lassen möchten: Wir nehmen uns Zeit für Ihre Krankengeschichte, Ihre Medikamente und Ihre aktuellen Beschwerden. So entsteht ein vollständiges Bild Ihrer Gesundheit, auf dem alle weiteren Schritte aufbauen."
      },
      {
        "heading": "Ablauf",
        "text": "Nach dem Gespräch untersuchen wir Sie körperlich. Wir hören Herz und Lunge ab, messen Blutdruck, Puls und Gewicht und kontrollieren je nach Situation weitere Vitalzeichen. Wenn nötig, bestimmen wir im Praxislabor Stoffwechselwerte wie Blutzucker, Blutfette, Nieren- oder Leberwerte. Viele Resultate besprechen wir noch am selben Tag mit Ihnen."
      },
      {
        "heading": "Danach",
        "text": "Sie erhalten eine klare Einschätzung und, falls nötig, einen Behandlungsplan. Braucht es eine weitere Abklärung, organisieren wir diese für Sie – in der Praxis oder bei einer Fachärztin, einem Facharzt."
      },
      {
        "heading": "Kosten",
        "text": "Die allgemeine Untersuchung ist eine Leistung der Grundversicherung. Sie bezahlen Ihre Franchise und den Selbstbehalt."
      }
    ]
  },
  "akutsprechstunde": {
    "h1": "Akutsprechstunde in Zürich-Seefeld",
    "title": "Akutsprechstunde in Seefeld",
    "metaDesc": "Fieber, Husten, Infekt oder kleine Verletzung? Akutsprechstunde in Zürich-Seefeld, wenn möglich am selben Tag. Nur mit Termin: online oder per Telefon.",
    "sections": [
      {
        "heading": "Was ist das?",
        "text": "Plötzlich krank? Die Akutsprechstunde in Zürich-Seefeld ist für Beschwerden da, die nicht warten sollten: Fieber, Husten, Halsschmerzen, Ohrenschmerzen, Magen-Darm-Infekte, Harnwegsinfekte, Rückenschmerzen, Hautausschläge oder kleine Verletzungen. Auch wenn Sie unsicher sind, ob Ihre Beschwerden ernst sind, sind Sie bei uns richtig."
      },
      {
        "heading": "Ablauf",
        "text": "Rufen Sie uns an oder buchen Sie online einen Akuttermin. Wir arbeiten nur mit Termin, suchen bei akuten Beschwerden aber einen Termin so rasch wie möglich, wenn möglich am selben Tag. In der Praxis klären wir die Ursache gezielt ab, oft mit einem Schnelltest im Praxislabor (zum Beispiel CRP, Blutbild oder Urinstatus) oder einem EKG. So können wir rasch entscheiden, ob zum Beispiel ein Antibiotikum nötig ist oder nicht."
      },
      {
        "heading": "Dringende Fälle",
        "text": "Dringende Situationen versorgen wir in der Praxis zuerst und leiten wenn nötig die Weiterbehandlung im Spital ein. Ausserhalb unserer Öffnungszeiten hilft das AERZTEFON des Kantons Zürich unter 0800 33 66 55. Bei Lebensgefahr – zum Beispiel starken Brustschmerzen, Atemnot oder Lähmungen – wählen Sie sofort 144."
      },
      {
        "heading": "Kosten",
        "text": "Die Behandlung wird über die Grundversicherung abgerechnet. Ein Arztzeugnis für Ihren Arbeitgeber stellen wir bei Bedarf direkt aus."
      }
    ],
    "faqs": [
      {
        "q": "Bekomme ich noch am selben Tag einen Termin?",
        "a": "Bei akuten Beschwerden bemühen wir uns um einen Termin am selben Tag. Rufen Sie uns unter 044 422 24 13 an oder buchen Sie online einen Akuttermin."
      },
      {
        "q": "Kann ich ohne Termin vorbeikommen?",
        "a": "Nein, wir arbeiten nur mit Termin. So können wir akute Fälle rasch einplanen und die Wartezeiten kurz halten."
      },
      {
        "q": "Was mache ich, wenn die Praxis geschlossen ist?",
        "a": "Ausserhalb der Öffnungszeiten hilft das AERZTEFON des Kantons Zürich unter 0800 33 66 55 (gratis, rund um die Uhr). Bei Lebensgefahr wählen Sie 144."
      },
      {
        "q": "Erhalte ich ein Arztzeugnis für meinen Arbeitgeber?",
        "a": "Ja, wenn Sie aus gesundheitlichen Gründen nicht arbeiten können, stellen wir das Zeugnis nach der Konsultation aus."
      }
    ],
    "relatedSlugs": [
      "therapien",
      "labor",
      "herzuntersuchung",
      "roentgenuntersuchung"
    ]
  },
  "chronische-krankheiten": {
    "sections": [
      {
        "heading": "Was ist das?",
        "text": "Manche Krankheiten bleiben über viele Jahre ein Thema: Bluthochdruck, Diabetes, erhöhte Blutfette, Herzschwäche, Asthma, COPD oder Schilddrüsenerkrankungen. Als Hausarztpraxis in Zürich-Seefeld betreuen wir Sie dabei langfristig. Ziel ist, dass die Krankheit gut eingestellt bleibt, Folgeschäden vermieden werden und Sie Ihren Alltag möglichst ohne Einschränkungen leben."
      },
      {
        "heading": "Ablauf",
        "text": "Bei regelmässigen Kontrollen messen wir die wichtigen Werte – zum Beispiel Blutdruck, Blutzucker und HbA1c, Blutfette oder Nierenwerte – und besprechen, wie es Ihnen geht. Wir passen die Medikamente an, prüfen Wechselwirkungen und halten Ihren Medikamentenplan aktuell. Wenn nötig, koordinieren wir die Betreuung mit Spezialistinnen und Spezialisten, mit dem Spital, der Physiotherapie oder der Spitex."
      },
      {
        "heading": "Ihr Vorteil",
        "text": "Sie haben eine feste Ansprechperson, die Ihre ganze Krankengeschichte kennt. Alle Befunde laufen bei uns zusammen."
      },
      {
        "heading": "Kosten",
        "text": "Die Betreuung chronischer Krankheiten ist eine Leistung der Grundversicherung."
      }
    ]
  },
  "therapien": {
    "h1": "Therapien & Wundversorgung in Zürich-Seefeld",
    "title": "Wundversorgung in Seefeld",
    "metaDesc": "Wundversorgung, Verbandswechsel, Injektionen und Infusionen nach ärztlicher Indikation in der Hausarztpraxis in Zürich-Seefeld. Behandlung nur mit Termin.",
    "sections": [
      {
        "heading": "Was ist das?",
        "text": "Für viele Behandlungen müssen Sie nicht ins Spital: Wir führen sie direkt in unserer Praxis in Zürich-Seefeld durch. Dazu gehören Infusionen nach ärztlicher Indikation, zum Beispiel bei Flüssigkeitsmangel oder Eisenmangel, sowie Injektionen, etwa von Vitamin B12 oder Schmerzmitteln."
      },
      {
        "heading": "Wundversorgung",
        "text": "Wir versorgen kleine Schnitt- und Schürfwunden sowie leichte Verbrennungen, wechseln Verbände, kontrollieren den Heilungsverlauf und entfernen Fäden nach einer Operation. Bei grösseren oder tiefen Wunden prüfen wir zusätzlich den Tetanusschutz."
      },
      {
        "heading": "Ablauf",
        "text": "Vor jeder Therapie klären wir ab, ob sie für Sie sinnvoll ist. Eine Infusion dauert je nach Mittel etwa 15 bis 60 Minuten. Sie sitzen dabei bequem und werden von unserem Praxisteam betreut. Bei Wunden kommen Sie wenn möglich am selben Tag, damit die Versorgung rechtzeitig erfolgt."
      },
      {
        "heading": "Kosten",
        "text": "Ärztlich notwendige Therapien bezahlt die Grundversicherung. Behandlungen auf Wunsch, ohne medizinische Indikation, sind selbst zu bezahlen; wir informieren Sie vorher."
      }
    ],
    "faqs": [
      {
        "q": "Versorgen Sie auch frische Wunden?",
        "a": "Ja, kleine Schnitt- und Schürfwunden sowie leichte Verbrennungen versorgen wir in der Praxis. Rufen Sie uns vorher an, damit Sie wenn möglich am selben Tag kommen können."
      },
      {
        "q": "Wie lange dauert eine Infusion?",
        "a": "Je nach Mittel etwa 15 bis 60 Minuten. Unser Praxisteam betreut Sie während dieser Zeit."
      },
      {
        "q": "Entfernen Sie Fäden nach einer Operation?",
        "a": "Ja. Wir entfernen Fäden, wechseln Verbände und kontrollieren, ob die Wunde gut heilt."
      }
    ],
    "relatedSlugs": [
      "akutsprechstunde",
      "eisenmangel",
      "impfungen-reisemedizin",
      "ohrenspuelung"
    ]
  },
  "ohrenspuelung": {
    "h1": "Ohrenspülung in Zürich-Seefeld",
    "title": "Ohrenspülung Zürich-Seefeld",
    "metaDesc": "Ohr verstopft? Schonende Ohrenspülung und Ohrenreinigung mit körperwarmem Wasser in der Hausarztpraxis in Zürich-Seefeld. Sprechstunde nur mit Termin.",
    "sections": [
      {
        "heading": "Was ist das?",
        "text": "Hören Sie plötzlich dumpf, steckt oft nur Ohrenschmalz dahinter. Eigentlich schützt es das Ohr; sammelt es sich aber an, kann es den Gehörgang verstopfen. Typische Zeichen sind ein Druckgefühl, schlechteres Hören, Pfeifen im Ohr oder Juckreiz. Wattestäbchen verschlimmern das oft, weil sie das Schmalz tiefer hineinschieben."
      },
      {
        "heading": "Ablauf",
        "text": "In der Praxis in Zürich-Seefeld schauen wir zuerst mit dem Otoskop in den Gehörgang und prüfen, ob wirklich Ohrenschmalz die Ursache ist. Ist der Pfropf sehr hart, geben wir Ihnen Tropfen mit, die ihn einige Tage lang aufweichen. Danach spülen wir den Gehörgang mit körperwarmem Wasser schonend aus. Die Spülung dauert nur wenige Minuten und ist in der Regel schmerzfrei. Die meisten Patientinnen und Patienten hören danach sofort besser."
      },
      {
        "heading": "Wann nicht?",
        "text": "Bei einem Loch im Trommelfell, nach einer Ohroperation oder bei einer akuten Ohrenentzündung spülen wir nicht. Sagen Sie uns deshalb, wenn Sie früher Probleme mit den Ohren hatten. In diesen Fällen finden wir eine andere Lösung oder überweisen Sie an eine HNO-Ärztin, einen HNO-Arzt."
      },
      {
        "heading": "Kosten",
        "text": "Die Ohrenspülung wird über die Grundversicherung abgerechnet."
      }
    ],
    "faqs": [
      {
        "q": "Machen Sie eine Ohrenreinigung in der Praxis?",
        "a": "Ja. Wir prüfen zuerst mit dem Otoskop, ob Ohrenschmalz die Ursache ist, und spülen den Gehörgang dann schonend mit körperwarmem Wasser aus."
      },
      {
        "q": "Ist die Ohrenspülung schmerzhaft?",
        "a": "In der Regel nicht. Wir spülen mit körperwarmem Wasser und schonend; das dauert nur wenige Minuten."
      },
      {
        "q": "Warum sollte man keine Wattestäbchen verwenden?",
        "a": "Wattestäbchen schieben das Ohrenschmalz tiefer in den Gehörgang und können Haut oder Trommelfell verletzen."
      },
      {
        "q": "Darf bei einem Loch im Trommelfell gespült werden?",
        "a": "Nein. In diesem Fall finden wir eine andere Lösung oder überweisen Sie an eine HNO-Ärztin, einen HNO-Arzt."
      }
    ],
    "when": {
      "heading": "Wann ist eine Ohrenspülung nötig?",
      "items": [
        "Plötzliche oder schleichende Hörminderung, dumpfes Hören oder das Gefühl, Watte im Ohr zu haben.",
        "Verschlechterung des Hörvermögens nach dem Duschen, Baden oder Schwimmen, da der Schmalzpfropf durch Wasser aufquillt.",
        "Druckgefühl, Völlegefühl oder dumpfer Schmerz im betroffenen Ohr.",
        "Juckreiz oder Irritationen im Gehörgang durch verkrustetes Ohrenschmalz."
      ]
    },
    "relatedSlugs": [
      "akutsprechstunde",
      "therapien",
      "vorsorge-checkup"
    ]
  },
  "eisenmangel": {
    "h1": "Eisenmangel & Eiseninfusion in Zürich-Seefeld",
    "title": "Eiseninfusion Zürich-Seefeld",
    "metaDesc": "Müde und erschöpft? Abklärung von Eisenmangel im Praxislabor und Eiseninfusion nach ärztlicher Indikation in Zürich-Seefeld. Sprechstunde nur mit Termin.",
    "sections": [
      {
        "heading": "Was ist das?",
        "text": "Ständig müde und erschöpft? Dahinter kann ein Eisenmangel stecken, der besonders bei Frauen häufig ist. Er zeigt sich oft durch Müdigkeit, Erschöpfung, Konzentrationsprobleme, Haarausfall oder Kurzatmigkeit bei Anstrengung. Ob wirklich ein Eisenmangel vorliegt, zeigt eine Blutuntersuchung."
      },
      {
        "heading": "Ablauf",
        "text": "Im Praxislabor in Zürich-Seefeld messen wir Ihr Ferritin, den Eisenspeicher, und das Blutbild. Wir suchen auch nach der Ursache des Mangels. Oft genügen Eisentabletten. Reichen sie nicht aus oder vertragen Sie sie nicht, ist eine Eiseninfusion eine gute Möglichkeit: Das Eisen wird direkt in die Vene gegeben und füllt die Speicher rasch auf. Die Infusion dauert etwa 15 bis 30 Minuten; danach bleiben Sie zur Sicherheit noch kurz in der Praxis. Nach einigen Wochen kontrollieren wir die Werte erneut."
      },
      {
        "heading": "Kosten: Was kostet eine Eiseninfusion?",
        "text": "Bei nachgewiesenem Eisenmangel und ärztlicher Indikation bezahlt die Grundversicherung die Abklärung und die Infusion. Wir besprechen das vorher mit Ihnen."
      }
    ],
    "faqs": [
      {
        "q": "Kann ich die Eiseninfusion beim Hausarzt machen?",
        "a": "Ja. In unserer Hausarztpraxis in Zürich-Seefeld klären wir den Eisenmangel im Praxislabor ab und geben die Infusion nach ärztlicher Indikation direkt in der Praxis."
      },
      {
        "q": "Brauche ich bei Eisenmangel immer eine Infusion?",
        "a": "Nein. Oft genügen Eisentabletten. Eine Infusion kommt infrage, wenn Tabletten nicht ausreichen oder Sie sie nicht vertragen."
      },
      {
        "q": "Wie lange dauert die Eiseninfusion?",
        "a": "Etwa 15 bis 30 Minuten. Danach bleiben Sie zur Sicherheit noch kurz in der Praxis."
      },
      {
        "q": "Bezahlt die Krankenkasse die Eiseninfusion?",
        "a": "Bei nachgewiesenem Eisenmangel und ärztlicher Indikation bezahlt die Grundversicherung Abklärung und Infusion; Sie bezahlen Franchise und Selbstbehalt."
      }
    ],
    "when": {
      "heading": "Wann liegt ein behandlungsbedürftiger Eisenmangel vor?",
      "items": [
        "Chronische Müdigkeit, ständige Erschöpfung und morgendliche Antriebslosigkeit trotz ausreichendem Schlaf.",
        "Diffuser Haarausfall, dünnes Haar, brüchige Fingernägel und trockene Haut.",
        "Ständiges Frösteln, kalte Hände und Füsse sowie auffällige Blässe.",
        "Erhöhter Eisenbedarf bei Frauen mit starker Menstruationsblutung, in der Schwangerschaft, bei vegetarischer/veganer Ernährung oder bei Ausdauersportlern."
      ]
    },
    "relatedSlugs": [
      "labor",
      "therapien",
      "vorsorge-checkup"
    ]
  },
  "labor": {
    "h1": "Praxislabor in Zürich-Seefeld",
    "title": "Praxislabor Zürich-Seefeld",
    "metaDesc": "Blut- und Urinuntersuchung im Praxislabor in Zürich-Seefeld. Viele Resultate liegen noch während der Konsultation vor. Sprechstunde nur mit Termin.",
    "sections": [
      {
        "heading": "Was ist das?",
        "text": "Eine Blut- oder Urinuntersuchung gibt bei vielen Beschwerden rasch Klarheit: Entzündungen und Infekte, Blutarmut, Eisenmangel, Diabetes, erhöhte Blutfette, Nieren-, Leber- oder Schilddrüsenwerte. Auch bei chronischen Krankheiten und beim Check-up gehört das Labor dazu."
      },
      {
        "heading": "Ablauf",
        "text": "Die Blutentnahme dauert nur wenige Minuten und erfolgt direkt in der Praxis in Zürich-Seefeld. Viele Werte bestimmen wir im eigenen Praxislabor, zum Beispiel CRP, Blutbild, Blutzucker oder den Urinstatus. Diese Resultate liegen oft noch während Ihrer Konsultation vor, sodass wir sie gleich mit Ihnen besprechen und die Behandlung sofort beginnen können. Spezielle Werte schicken wir an ein externes Partnerlabor; diese Resultate erhalten wir in der Regel innert weniger Tage und informieren Sie darüber."
      },
      {
        "heading": "Vorbereitung",
        "text": "Für einige Werte, etwa Blutzucker oder Blutfette, sollten Sie nüchtern kommen, also am Morgen nichts essen. Wasser trinken ist erlaubt. Wir sagen Ihnen bei der Terminvereinbarung, ob das für Sie nötig ist. Bringen Sie, wenn möglich, frühere Laborresultate mit."
      },
      {
        "heading": "Kosten",
        "text": "Ärztlich verordnete Laboruntersuchungen bezahlt die Grundversicherung. Analysen auf eigenen Wunsch ohne medizinischen Grund sind selbst zu bezahlen."
      }
    ],
    "faqs": [
      {
        "q": "Muss ich für die Blutentnahme nüchtern sein?",
        "a": "Nur für einige Werte, etwa Blutzucker oder Blutfette. Wir sagen Ihnen bei der Terminvereinbarung, ob das für Sie nötig ist. Wasser trinken ist erlaubt."
      },
      {
        "q": "Wie schnell liegen die Resultate vor?",
        "a": "Viele Werte aus dem Praxislabor liegen noch während der Konsultation vor. Resultate aus dem externen Labor erhalten wir in der Regel innert weniger Tage."
      },
      {
        "q": "Bezahlt die Krankenkasse die Laboruntersuchung?",
        "a": "Ärztlich verordnete Untersuchungen bezahlt die Grundversicherung. Analysen auf eigenen Wunsch bezahlen Sie selbst."
      }
    ],
    "when": {
      "heading": "Wann ist eine Laboruntersuchung nötig?",
      "items": [
        "Akute Infektionskrankheiten mit Fieber, Husten oder Halsschmerzen zur Unterscheidung zwischen viralen und bakteriellen Erregern (CRP-Sofortwert).",
        "Kardiovaskuläre Basisabklärung und Risikoprofil-Bestimmung.",
        "Verlaufskontrollen bei chronischen Krankheiten wie Diabetes (HbA1c-Langzeitblutzucker) oder Nieren- und Leberfunktionsstörungen.",
        "Vorsorgeanalysen, Cholesterinprofil, Schilddrüsenparameter (TSH) und Ferritin-Bestimmung bei Erschöpfung."
      ]
    },
    "relatedSlugs": [
      "vorsorge-checkup",
      "eisenmangel",
      "akutsprechstunde",
      "herzuntersuchung"
    ]
  },
  "herzuntersuchung": {
    "h1": "EKG & Herzuntersuchung in Zürich-Seefeld",
    "title": "EKG in Zürich-Seefeld",
    "metaDesc": "EKG und Herzuntersuchung in Zürich-Seefeld bei Brustschmerzen, Herzstolpern, Schwindel oder Bluthochdruck. Resultat direkt besprochen, nur mit Termin.",
    "sections": [
      {
        "heading": "Was ist das?",
        "text": "Mit dem Elektrokardiogramm (EKG) machen wir die elektrische Aktivität Ihres Herzens sichtbar. Es zeigt, wie regelmässig und wie schnell Ihr Herz schlägt, und gibt Hinweise auf Durchblutungsstörungen oder eine Belastung des Herzmuskels. Wir machen ein EKG zum Beispiel bei Brustschmerzen, Herzstolpern, Herzrasen, Schwindel, Atemnot, bei Bluthochdruck, vor gewissen Medikamenten oder im Rahmen eines Check-ups."
      },
      {
        "heading": "Ablauf",
        "text": "Sie liegen entspannt auf der Liege. Wir kleben einige Elektroden auf Brust, Arme und Beine. Die Aufzeichnung selbst dauert nur wenige Minuten und ist völlig schmerzfrei. Die Ärztin oder der Arzt wertet das EKG direkt in der Praxis in Zürich-Seefeld aus und bespricht das Resultat mit Ihnen, zusammen mit Ihren Beschwerden, dem Blutdruck und wenn nötig den Laborwerten."
      },
      {
        "heading": "Danach",
        "text": "Ist das EKG unauffällig, ist das oft schon eine Beruhigung. Braucht es weitere Abklärungen, etwa ein Langzeit-EKG, einen Herzultraschall oder einen Belastungstest, organisieren wir diese für Sie bei einer Fachärztin oder einem Facharzt."
      },
      {
        "heading": "Kosten",
        "text": "Ein ärztlich angezeigtes EKG wird über die Grundversicherung abgerechnet."
      }
    ],
    "faqs": [
      {
        "q": "Ist ein EKG schmerzhaft?",
        "a": "Nein. Das EKG misst nur die elektrischen Signale Ihres Herzens; es wird kein Strom in den Körper geleitet."
      },
      {
        "q": "Muss ich für das EKG nüchtern sein?",
        "a": "Nein, für ein EKG müssen Sie nicht nüchtern sein."
      },
      {
        "q": "Wann erhalte ich das Resultat?",
        "a": "Die Ärztin oder der Arzt wertet das EKG direkt in der Praxis aus und bespricht es mit Ihnen."
      },
      {
        "q": "Was tue ich bei starken Brustschmerzen?",
        "a": "Wählen Sie sofort 144. Warten Sie nicht auf einen Termin in der Praxis."
      }
    ],
    "when": {
      "heading": "Wann ist eine Herzuntersuchung nötig?",
      "items": [
        "Engegefühl, Stechen oder drückende Schmerzen in der Brust.",
        "Spürbares Herzstolpern, Herzrasen (Palpitationen) oder unregelmässiger Puls in Ruhe oder bei leichter Belastung.",
        "Unerklärliche Atemnot oder Kurzatmigkeit beim Gehen, Treppensteigen oder im flachen Liegen.",
        "Wiederkehrender Schwindel, Benommenheit, Schwarzwerden vor den Augen oder kurzzeitige Ohnmachtsanfälle (Synkopen).",
        "Kardiovaskuläre Risikofaktoren wie Bluthochdruck (Hypertonie), hohe Cholesterinwerte, Diabetes, Rauchen oder familiäre Vorbelastung."
      ]
    },
    "relatedSlugs": [
      "lungenuntersuchungen",
      "labor",
      "vorsorge-checkup"
    ]
  },
  "lungenuntersuchungen": {
    "h1": "Lungenfunktionstest (Spirometrie) in Zürich-Seefeld",
    "title": "Lungenfunktionstest in Seefeld",
    "metaDesc": "Lungenfunktionstest (Spirometrie) in Zürich-Seefeld bei Husten, Atemnot oder Verdacht auf Asthma und COPD. Dauer rund 15 Minuten, nur mit Termin.",
    "sections": [
      {
        "heading": "Was ist das?",
        "text": "Wie gut arbeitet Ihre Lunge? Die Spirometrie zeigt, wie viel Luft Sie ein- und ausatmen können und wie schnell. Damit lassen sich Asthma, COPD (zum Beispiel bei Raucherinnen und Rauchern) und andere Lungenerkrankungen erkennen und im Verlauf kontrollieren. Wir empfehlen sie bei chronischem Husten, Atemnot, pfeifender Atmung oder wenn Sie bei Anstrengung schnell ausser Atem kommen."
      },
      {
        "heading": "Ablauf",
        "text": "Sie atmen über ein Mundstück in ein Messgerät, während eine Klammer die Nase verschliesst. Auf Anweisung unseres Teams atmen Sie tief ein und dann so kräftig und schnell wie möglich aus. Der Test wird meist dreimal wiederholt und dauert insgesamt etwa 10 bis 15 Minuten. Manchmal wiederholen wir die Messung nach einem Spray, der die Bronchien erweitert; so erkennen wir, ob sich die Atemwege öffnen lassen, wie es typisch für Asthma ist."
      },
      {
        "heading": "Vorbereitung",
        "text": "Bitte rauchen Sie vor dem Test nicht und tragen Sie bequeme Kleidung. Fragen Sie uns, ob Sie Ihre Inhalationsmedikamente am Untersuchungstag nehmen sollen."
      },
      {
        "heading": "Kosten",
        "text": "Die Spirometrie in der Praxis in Zürich-Seefeld wird über die Grundversicherung abgerechnet."
      }
    ],
    "faqs": [
      {
        "q": "Ist der Lungenfunktionstest anstrengend?",
        "a": "Das kräftige Ausatmen braucht kurz etwas Kraft. Zwischen den Messungen können Sie sich ausruhen."
      },
      {
        "q": "Soll ich meine Inhalationsmedikamente vorher nehmen?",
        "a": "Das hängt vom Ziel der Untersuchung ab. Fragen Sie uns bitte bei der Terminvereinbarung und setzen Sie nichts selbst ab."
      },
      {
        "q": "Wie lange dauert der Test?",
        "a": "Insgesamt etwa 10 bis 15 Minuten. Der Test wird meist dreimal wiederholt."
      }
    ],
    "when": {
      "heading": "Wann ist eine Lungenuntersuchung nötig?",
      "items": [
        "Anhaltender Husten über mehr als 3 bis 4 Wochen (trockener Reizhusten, verschleimter Auswurf oder ständiges Räuspern).",
        "Kurzatmigkeit oder Engegefühl in der Brust bei alltäglichen Aktivitäten wie Treppensteigen oder Spaziergängen am Zürichsee.",
        "Atemgeräusche wie Pfeifen, Giemen oder Brummen beim Ausatmen.",
        "Verdacht auf allergisches oder nicht-allergisches Asthma bronchiale, Heuschnupfenkomplikationen oder Belastungsasthma.",
        "Langjähriger Nikotinkonsum (Raucher-Check) zur Früherkennung von COPD (chronisch obstruktive Lungenerkrankung)."
      ]
    },
    "relatedSlugs": [
      "herzuntersuchung",
      "roentgenuntersuchung",
      "vorsorge-checkup"
    ]
  },
  "roentgenuntersuchung": {
    "h1": "Röntgen: Abklärung & Zuweisung in Zürich-Seefeld",
    "title": "Röntgen-Zuweisung Seefeld",
    "metaDesc": "Röntgen nötig? Wir klären es in Zürich-Seefeld ab, melden Sie direkt beim Radiologie-Institut an und besprechen das Resultat mit Ihnen. Nur mit Termin.",
    "sections": [
      {
        "heading": "Was ist das?",
        "text": "Viele Beschwerden lassen sich auch ohne Röntgenbild abklären. Bei Verdacht auf einen Knochenbruch, eine Lungenentzündung, nach einem Sturz oder bei anhaltenden Gelenk- und Rückenschmerzen kann eine Bildgebung aber wichtig sein. Wir klären zuerst in der Sprechstunde in Zürich-Seefeld ab, ob ein Röntgenbild, ein Ultraschall, ein CT oder ein MRI wirklich nötig ist und welche Untersuchung die richtige ist."
      },
      {
        "heading": "Ablauf",
        "text": "Wir untersuchen Sie und stellen die Indikation. Danach melden wir Sie direkt bei einem Radiologie-Institut in der Nähe an und senden die nötigen Angaben mit. Sie müssen sich also nicht selbst um eine Zuweisung kümmern. Eine Röntgenanlage haben wir in der Praxis nicht."
      },
      {
        "heading": "Danach",
        "text": "Der Befund der Radiologie kommt zu uns. Wir besprechen das Resultat mit Ihnen und legen das weitere Vorgehen fest, zum Beispiel eine Behandlung in der Praxis, Physiotherapie oder eine Überweisung an eine Fachärztin, einen Facharzt."
      },
      {
        "heading": "Kosten",
        "text": "Ärztlich angezeigte Bildgebung bezahlt die Grundversicherung. Die Radiologie rechnet ihre Leistung direkt ab."
      }
    ],
    "faqs": [
      {
        "q": "Machen Sie Röntgenbilder in der Praxis?",
        "a": "Nein, eine Röntgenanlage haben wir nicht. Wir klären ab, ob ein Bild nötig ist, und melden Sie direkt bei einem Radiologie-Institut in der Nähe an."
      },
      {
        "q": "Muss ich mich selbst um den Termin in der Radiologie kümmern?",
        "a": "Um die Zuweisung müssen Sie sich nicht kümmern: Wir melden Sie an und senden die nötigen Angaben mit."
      },
      {
        "q": "Wer bespricht das Resultat mit mir?",
        "a": "Der Befund kommt zu uns. Wir besprechen ihn mit Ihnen und legen das weitere Vorgehen fest."
      },
      {
        "q": "Ich bin schwanger. Was muss ich beachten?",
        "a": "Sagen Sie es uns und der Radiologie vor der Untersuchung, auch wenn eine Schwangerschaft nur möglich ist."
      }
    ],
    "relatedSlugs": [
      "akutsprechstunde",
      "lungenuntersuchungen",
      "therapien"
    ]
  },
  "vorsorge-checkup": {
    "h1": "Vorsorge & Check-up in Zürich-Seefeld",
    "title": "Check-up in Zürich-Seefeld",
    "metaDesc": "Vorsorge und Check-up in Zürich-Seefeld, abgestimmt auf Alter und Risiko: Untersuchung, Labor und Beratung. Kosten vorher geklärt, nur mit Termin.",
    "sections": [
      {
        "heading": "Was ist das?",
        "text": "Bluthochdruck, Diabetes oder erhöhte Blutfette spürt man oft jahrelang nicht. Ein Check-up erkennt solche Risiken früh, wenn sie noch gut behandelbar sind. Wir stellen die Vorsorge auf Ihr Alter, Ihre Familiengeschichte und Ihren Lebensstil ab, statt allen dasselbe Programm anzubieten."
      },
      {
        "heading": "Ablauf",
        "text": "Im Gespräch erfassen wir Ihre Vorgeschichte, Krankheiten in der Familie, Medikamente, Rauchen, Bewegung und Ernährung. Danach folgen die körperliche Untersuchung mit Blutdruck, Gewicht und Bauchumfang sowie je nach Bedarf Laborwerte wie Blutzucker, Blutfette, Nieren- und Leberwerte. Wenn sinnvoll, ergänzen wir ein EKG oder einen Lungenfunktionstest. Wir kontrollieren auch Ihren Impfausweis und besprechen empfohlene Vorsorgeuntersuchungen, zum Beispiel zur Darmkrebsvorsorge ab 50 Jahren."
      },
      {
        "heading": "Danach",
        "text": "Im Schlussgespräch erhalten Sie Ihre Resultate und konkrete Empfehlungen. Wo nötig, planen wir Kontrollen oder weitere Abklärungen in der Praxis in Zürich-Seefeld."
      },
      {
        "heading": "Kosten",
        "text": "Nicht jeder Check-up wird von der Grundversicherung bezahlt. Untersuchungen ohne Beschwerden oder Risikofaktoren sind oft selbst zu bezahlen; einzelne Vorsorgeleistungen übernimmt die Grundversicherung. Wir informieren Sie vor dem Check-up über die zu erwartenden Kosten."
      }
    ],
    "faqs": [
      {
        "q": "Bezahlt die Krankenkasse den Check-up?",
        "a": "Nicht jeden. Untersuchungen ohne Beschwerden oder Risikofaktoren sind oft selbst zu bezahlen. Wir informieren Sie vorher über die Kosten."
      },
      {
        "q": "Muss ich nüchtern kommen?",
        "a": "Für einzelne Werte wie Blutzucker oder Blutfette ja. Wir sagen es Ihnen bei der Terminvereinbarung."
      },
      {
        "q": "Was soll ich mitbringen?",
        "a": "Ihre Versichertenkarte, Ihren Impfausweis, eine Liste Ihrer Medikamente und wenn möglich frühere Laborresultate."
      }
    ],
    "when": {
      "heading": "Wann ist ein Vorsorge-Check-up sinnvoll?",
      "items": [
        "Basis-Vorsorge ab dem 35. bis 40. Lebensjahr zur Erfassung des individuellen kardiovaskulären Risikoprofils.",
        "Familiäre Vorbelastung für Herzinfarkte, Schlaganfälle, Krebserkrankungen oder Diabetes mellitus.",
        "Bestehende Zivilisationsrisiken wie chronischer beruflicher Stress, Übergewicht, Bewegungsmangel oder Rauchen."
      ]
    },
    "relatedSlugs": [
      "labor",
      "herzuntersuchung",
      "impfungen-reisemedizin",
      "verkehrsmedizin"
    ]
  },
  "impfungen-reisemedizin": {
    "h1": "Impfungen in Zürich-Seefeld",
    "title": "Impfungen in Zürich-Seefeld",
    "metaDesc": "Impfberatung, Kontrolle des Impfausweises, Grippeimpfung und Auffrischimpfungen in der Hausarztpraxis in Zürich-Seefeld. Impfung nur mit Termin.",
    "sections": [
      {
        "heading": "Was ist das?",
        "text": "Ist Ihr Impfschutz noch aktuell? Impfungen schützen Sie und Ihr Umfeld vor Krankheiten, die schwer verlaufen können. In der Praxis in Zürich-Seefeld prüfen wir Ihren Impfschutz und impfen nach den aktuellen Empfehlungen des Bundesamts für Gesundheit (BAG)."
      },
      {
        "heading": "Unser Angebot",
        "text": "Wir kontrollieren Ihren Impfausweis und ergänzen fehlende Impfungen. Dazu gehören Auffrischimpfungen gegen Starrkrampf (Tetanus), Diphtherie und Keuchhusten, die jährliche Grippeimpfung im Herbst – empfohlen vor allem ab 65 Jahren und bei chronischen Krankheiten – sowie weitere Impfungen je nach Alter, Gesundheit und Beruf."
      },
      {
        "heading": "Ablauf",
        "text": "Bringen Sie Ihren Impfausweis oder Ihr elektronisches Impfdossier mit. Wir besprechen, welche Impfungen für Sie sinnvoll sind, und klären ab, ob etwas dagegen spricht, etwa eine Allergie oder eine Schwangerschaft. Die Impfung selbst dauert nur einen Moment. Danach bleiben Sie zur Sicherheit noch einige Minuten in der Praxis. Wir tragen die Impfung in Ihren Impfausweis ein."
      },
      {
        "heading": "Kosten",
        "text": "Viele empfohlene Impfungen bezahlt die Grundversicherung, zum Beispiel die Grippeimpfung für Risikogruppen. Andere Impfungen sind meist selbst zu bezahlen. Wir sagen Ihnen vorher, was Ihre Impfung kostet."
      }
    ],
    "faqs": [
      {
        "q": "Ich finde meinen Impfausweis nicht. Kann ich trotzdem kommen?",
        "a": "Ja. Sagen Sie es uns bei der Terminvereinbarung; wir besprechen in der Praxis, welche Impfungen für Sie sinnvoll sind."
      },
      {
        "q": "Wann ist die Grippeimpfung sinnvoll?",
        "a": "Im Herbst. Empfohlen ist sie vor allem ab 65 Jahren und bei chronischen Krankheiten."
      },
      {
        "q": "Bezahlt die Krankenkasse die Impfung?",
        "a": "Viele empfohlene Impfungen bezahlt die Grundversicherung. Wir sagen Ihnen vorher, was Ihre Impfung kostet."
      }
    ],
    "relatedSlugs": [
      "vorsorge-checkup",
      "therapien",
      "akutsprechstunde"
    ]
  },
  "verkehrsmedizin": {
    "h1": "Verkehrsmedizinische Untersuchung in Zürich-Seefeld",
    "longTitle": "Verkehrsmedizinische Untersuchung in Zürich-Seefeld",
    "metaDesc": "Verkehrsmedizinische Untersuchung der Stufen 1 bis 3 in Zürich-Seefeld: Kontrolle ab 75 Jahren und für Berufschauffeure. Untersuchung nur mit Termin.",
    "sections": [
      {
        "heading": "Was ist das?",
        "text": "Ob Auto, Lastwagen oder Bus: Je nach Alter und Ausweiskategorie müssen Sie Ihre Fahreignung regelmässig ärztlich prüfen lassen. Diese Untersuchungen dürfen nur Ärztinnen und Ärzte mit einer kantonalen verkehrsmedizinischen Anerkennung durchführen. In der Praxis in Zürich-Seefeld bieten wir die Untersuchungen der Stufen 1, 2 und 3 an."
      },
      {
        "heading": "Unsere Untersuchungen",
        "items": [
          "Stufe 1 – Kontrolluntersuchung ab 75 Jahren: Wer 75 Jahre alt oder älter ist, muss alle zwei Jahre zur Kontrolle, um den Führerausweis zu behalten.",
          "Stufe 2 – höhere Ausweiskategorien: für Lastwagen- und Buschauffeure sowie für den berufsmässigen Personentransport, etwa im Taxi. Die Kontrolle ist alle fünf Jahre fällig, ab 50 Jahren alle drei und ab 75 Jahren alle zwei Jahre. Auch die erste Untersuchung für einen solchen Ausweis führen wir durch.",
          "Stufe 3 – weitergehende Abklärungen: zum Beispiel die erste Untersuchung, wenn Sie nach 75 Jahren einen Lernfahr- oder Führerausweis erwerben möchten, oder eine Abklärung, die das Strassenverkehrsamt anordnet."
        ]
      },
      {
        "heading": "Ablauf",
        "text": "Das Strassenverkehrsamt schickt Ihnen rechtzeitig ein Schreiben mit dem Formular. Vereinbaren Sie damit einen Termin bei uns. In der Untersuchung prüfen wir unter anderem Sehvermögen, Hören, Beweglichkeit, Reaktion und Gedächtnis, messen den Blutdruck und besprechen Ihre Krankheiten und Medikamente. Rechnen Sie mit etwa 30 bis 45 Minuten. Das Ergebnis senden wir an das Strassenverkehrsamt."
      },
      {
        "heading": "Mitbringen",
        "text": "Das Schreiben und Formular des Strassenverkehrsamts, Ihre Brille oder Kontaktlinsen, Ihr Hörgerät, eine Liste Ihrer Medikamente und einen Ausweis."
      },
      {
        "heading": "Kosten",
        "text": "Die verkehrsmedizinische Untersuchung ist keine Leistung der Krankenkasse und wird Ihnen direkt verrechnet. Den Preis nennen wir Ihnen bei der Terminvereinbarung."
      }
    ],
    "faqs": [
      {
        "q": "Ab welchem Alter muss ich zur Kontrolluntersuchung?",
        "a": "Ab 75 Jahren, danach alle zwei Jahre. Das Strassenverkehrsamt schickt Ihnen rechtzeitig ein Schreiben mit dem Formular."
      },
      {
        "q": "Wer bezahlt die Untersuchung?",
        "a": "Sie selbst. Die verkehrsmedizinische Untersuchung ist keine Leistung der Krankenkasse; den Preis nennen wir Ihnen bei der Terminvereinbarung."
      },
      {
        "q": "Wie oft müssen Berufschauffeure zur Kontrolle?",
        "a": "Alle fünf Jahre, ab 50 Jahren alle drei und ab 75 Jahren alle zwei Jahre."
      },
      {
        "q": "Was muss ich mitbringen?",
        "a": "Das Schreiben und Formular des Strassenverkehrsamts, Brille oder Kontaktlinsen, Hörgerät, Medikamentenliste und einen Ausweis."
      }
    ],
    "relatedSlugs": [
      "vorsorge-checkup",
      "labor",
      "herzuntersuchung"
    ]
  },
  "rezepte-zeugnisse-berichte": {
    "sections": [
      {
        "heading": "Was ist das?",
        "text": "Als Ihre Hausarztpraxis in Zürich-Seefeld übernehmen wir neben der Behandlung auch die Schreibarbeit rund um Ihre Gesundheit: Rezepte für Medikamente, Arbeitsunfähigkeitszeugnisse für Ihren Arbeitgeber, ärztliche Berichte und Bescheinigungen sowie Verordnungen, zum Beispiel für Physiotherapie, Spitex oder Hilfsmittel."
      },
      {
        "heading": "Ablauf",
        "text": "Ein Arztzeugnis stellen wir nach einer Konsultation aus, wenn Sie aus gesundheitlichen Gründen nicht arbeiten können. Bei Dauermedikamenten erneuern wir Ihr Rezept nach ärztlicher Kontrolle; bitte melden Sie sich rechtzeitig, bevor die Packung leer ist. Berichte für Versicherungen, Arbeitgeber oder Behörden schreiben wir auf Anfrage."
      },
      {
        "heading": "Kosten",
        "text": "Rezepte und Zeugnisse im Rahmen einer Behandlung laufen über die Grundversicherung. Berichte für Dritte, etwa für Versicherungen, werden je nach Auftrag separat verrechnet."
      }
    ]
  },
  "ueberweisung-koordination": {
    "sections": [
      {
        "heading": "Was ist das?",
        "text": "Ihre Hausarztpraxis in Zürich-Seefeld ist die erste Anlaufstelle und behält den Überblick über Ihre Gesundheit. Braucht es eine spezialisierte Abklärung oder Behandlung, überweisen wir Sie gezielt an die richtige Stelle: an Fachärztinnen und Fachärzte, an ein Spital, an die Physiotherapie oder an die Spitex."
      },
      {
        "heading": "Ablauf",
        "text": "Wir wählen mit Ihnen die passende Stelle aus, melden Sie an und senden die wichtigen Unterlagen mit, also Vorgeschichte, Medikamente und bisherige Befunde. So müssen Sie nicht alles noch einmal erzählen, und Untersuchungen werden nicht doppelt gemacht. Die Berichte kommen danach zu uns zurück. Wir besprechen sie mit Ihnen und planen die weitere Behandlung."
      },
      {
        "heading": "Hausarztmodell",
        "text": "Haben Sie bei Ihrer Krankenkasse ein Hausarzt-, HMO- oder Telmed-Modell, brauchen Sie für die meisten Fachärztinnen und Fachärzte eine Überweisung. Kommen Sie deshalb zuerst zu uns; wir stellen die Überweisung direkt aus."
      },
      {
        "heading": "Kosten",
        "text": "Die Koordination ist Teil der hausärztlichen Betreuung und wird über die Grundversicherung abgerechnet."
      }
    ]
  },
  "hauseigene-apotheke": {
    "sections": [
      {
        "heading": "Was ist das?",
        "text": "In unserer Praxisapotheke in Zürich-Seefeld erhalten Sie die Medikamente, die wir Ihnen verordnen, direkt nach der Konsultation. Sie sparen sich den Weg in die Apotheke und können die Behandlung sofort beginnen – besonders praktisch, wenn Sie krank sind."
      },
      {
        "heading": "Ablauf",
        "text": "Die Ärztin oder der Arzt bespricht mit Ihnen, wie und wie lange Sie das Medikament einnehmen. Unser Praxisteam gibt es Ihnen mit, erklärt die Einnahme und beantwortet Ihre Fragen. Wir kennen Ihre übrigen Medikamente und prüfen mögliche Wechselwirkungen. Ist ein Medikament nicht vorrätig, stellen wir Ihnen ein Rezept für die Apotheke aus."
      },
      {
        "heading": "Kosten",
        "text": "Die Medikamente werden wie in der Apotheke über Ihre Krankenkasse abgerechnet; es gelten dieselben Preise, Franchise und Selbstbehalt."
      }
    ],
    "relatedSlugs": [
      "therapien",
      "akutsprechstunde",
      "labor"
    ],
    "title": "Praxisapotheke in Seefeld",
    "h1": "Praxisapotheke in Zürich-Seefeld",
    "metaDesc": "Praxisapotheke in Zürich-Seefeld: Verordnete Medikamente erhalten Sie direkt nach der Konsultation, mit Erklärung zur Einnahme. Sprechstunde nur mit Termin."
  }
};
