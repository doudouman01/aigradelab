---
title: "Entscheidungsmodelle sind da: Google und Nvidia starten eine neue KI-Kategorie"
description: "Gemini Decision 2 und Nemotron 3.5 Decision eröffnen eine neue KI-Kategorie für schnelle Entscheidungen in Agenten-Workflows."
category: "Lab Notes"
categorySlug: "lab-notes"
date: "2026-12-16"
lastTested: "2026-12-16"
readTime: "5 Min. Lesezeit"
---

<h2>Eine neue Art von KI-Modell ist erschienen — gleich zweimal</h2>

<p>Am 16. Dezember 2026 haben sowohl Google als auch Nvidia die möglicherweise wichtigste neue Kategorie von KI-Modellen dieses Jahres veröffentlicht: Entscheidungsmodelle. Anders als die großen Sprachmodelle, die wir kennen — ChatGPT, Claude, Gemini — sind diese Modelle nicht dafür konzipiert, Texte zu verfassen, Bilder zu generieren oder Gespräche zu führen. Sie sind dafür gemacht, schnelle, strukturierte Entscheidungen zu treffen.</p>

<p>Google hat Gemini Decision 2 vorgestellt. Nvidia hat Nemotron 3.5 Decision veröffentlicht. Gemeinsam signalisieren sie, dass die KI-Branche eine neue Infrastrukturebene speziell für autonome Agenten aufbaut.</p>

<h2>Google Gemini Decision 2: Geschwindigkeit und Skalierung</h2>

<p>Gemini Decision 2 ist ein multimodales Modell, das Text, Bilder, Audio, Video und PDFs akzeptiert. Statt eine konventionelle Antwort zu generieren, gibt es Wahrscheinlichkeiten für strukturierte Fragen aus — Ja/Nein, Multiple-Choice oder rubrikenbasierte Bewertungen.</p>

<p>Die Kennzahlen sind beeindruckend. Es kann bis zu 1.000 Fragen gegen eine gemeinsame Eingabe in einem einzigen Durchlauf beantworten. Die Latenz liegt zwischen 120 und 170 Millisekunden. Es unterstützt ein Kontextfenster von 256.000 Tokens. Und es kostet nur 0,10 $ pro Million Eingabe-Tokens, ohne Gebühren für Ausgabe-Tokens.</p>

<p>Dieser Preis ist transformativ. Bei einem Zehntel Cent pro Million Tokens werden Entscheidungsmodelle günstig genug, um bei jedem Schritt eines Agenten-Workflows eingesetzt zu werden. Muss geprüft werden, ob eine Benutzeranfrage sicher ist? Soll sie an das richtige Spezialistenmodell weitergeleitet werden? Ein Bild klassifiziert werden, bevor es verarbeitet wird? Ein Entscheidungsmodell erledigt all das für praktisch nichts.</p>

<p>Gemini Decision 2 ist über Google AI Studio und in öffentlicher Vorschau über die Decisions API verfügbar.</p>

<h2>Nvidia Nemotron 3.5 Decision: die Open-Weight-Alternative</h2>

<p>Nvidia hat mit Nemotron 3.5 Decision einen anderen Ansatz gewählt. Es handelt sich um ein Open-Weight-Modell mit 8 Milliarden Parametern, das heruntergeladen, angepasst und vor Ort oder in jeder großen Cloud bereitgestellt werden kann.</p>

<p>Das Modell ist für dieselben Anwendungsfälle konzipiert — prüfen, ob eine Aktion sicher ist, das richtige Werkzeug auswählen oder unsichere Fälle an ein größeres Modell oder einen Menschen eskalieren. Da es Open-Weight ist, können Organisationen es mit ihren eigenen Daten feinabstimmen und lokal betreiben, ohne sensible Informationen an eine externe API zu senden.</p>

<p>Zu den ersten Nutzern gehören berichten zufolge CrowdStrike, DocuSign, SAP, ServiceNow und Writer — eine Mischung aus Cybersicherheit, Unternehmenssoftware und Content-Unternehmen. Das Modell ist für Nvidia-Hardware optimiert, läuft aber auch auf anderen Plattformen.</p>

<h2>Warum Entscheidungsmodelle wichtig sind</h2>

<p>Der Aufstieg der Entscheidungsmodelle spiegelt einen grundlegenden Wandel in der Architektur von KI-Systemen wider. Die aktuelle Generation von KI-Agenten stützt sich typischerweise für jeden Schritt auf große Sprachmodelle — Routing, Klassifizierung, Sicherheitsprüfungen und Inhaltsgenerierung laufen alle über dasselbe teure Modell.</p>

<p>Entscheidungsmodelle trennen das „Denken" vom „Urteilen". Ein günstiges, schnelles Entscheidungsmodell übernimmt Routing, Klassifizierung und Sicherheitsprüfungen. Das teure generative Modell wird nur aufgerufen, wenn es tatsächlich benötigt wird — zum Schreiben, Analysieren oder Erstellen.</p>

<p>Diese Architektur macht Agenten dramatisch schneller und günstiger im Betrieb. Wenn eine Entscheidung 0,10 $ pro Million Tokens kostet und 150 Millisekunden dauert, kann man sich Entscheidungs-Checkpoints in jeder Phase eines komplexen Workflows leisten, ohne das Budget zu sprengen oder die Abläufe zu verlangsamen.</p>

<h2>Was man im Auge behalten sollte</h2>

<p>Der gleichzeitige Start durch zwei große Akteure deutet darauf hin, dass Entscheidungsmodelle kein Experiment sind — sie werden zur Standardinfrastruktur. Folgendes sollte man beobachten:</p>

<p><strong>Agenten-Kosten werden sinken.</strong> Entscheidungsmodelle beseitigen den größten Kostentreiber in Agentensystemen: unnötige Aufrufe an Frontier-Modelle. Die Preise für Agent-as-a-Service dürften in den kommenden Monaten deutlich sinken.</p>

<p><strong>Der Open-Weight-Wettbewerb verschärft sich.</strong> Nvidias Entscheidung, Nemotron 3.5 als Open-Weight zu veröffentlichen, setzt Google und andere Anbieter unter Druck, vergleichbare Alternativen anzubieten. Das kommt Entwicklern und Unternehmen zugute, die mehr Kontrolle über ihren KI-Stack wollen.</p>

<p><strong>Sicherheit wird günstiger.</strong> Eines der größten Hindernisse für den Einsatz von KI-Agenten in Unternehmen war der Kosten- und Latenzaufwand für Sicherheitsprüfungen. Entscheidungsmodelle machen es wirtschaftlich machbar, mehrere Sicherheitsbewertungen für jede Agentenaktion durchzuführen.</p>

<h2>Wie sieht es in Deutschland aus?</h2>

<p>In Deutschland steigt die KI-Nutzung in Unternehmen rasant. Laut einer Ifo-Umfrage halten 20 Prozent der Unternehmen, die künstliche Intelligenz einsetzen, es für leicht oder sehr leicht, Hochschulabsolventen durch weniger qualifizierte Beschäftigte zu ersetzen. Entscheidungsmodelle könnten diesen Trend beschleunigen, indem sie KI-gestützte Automatisierung auch für mittelständische Unternehmen erschwinglich machen.</p>

<p>Deutschland steht beim Produktivitätsschub durch Künstliche Intelligenz und Automatisierung europaweit an der Spitze, wie eine neue McKinsey-Studie bestätigt. Die ELIAS Alliance vernetzt Europas KI-Forschung für Nachhaltigkeit und Ethik — drei der acht Knotenpunkte liegen in Deutschland. Diese Forschungsinfrastruktur könnte eine Schlüsselrolle bei der Entwicklung europäischer Entscheidungsmodelle spielen.</p>

<p>Mit dem Innovation Park Artificial Intelligence (IPAI) und starken Forschungszentren wie dem DFKI ist Deutschland gut positioniert, um von dieser neuen Modellkategorie zu profitieren — vorausgesetzt, die regulatorischen Rahmenbedingungen ermöglichen einen schnellen Einsatz.</p>

<p>Wenn Sie KI-Agenten-Plattformen aufbauen oder evaluieren, ist das Verständnis von Entscheidungsmodellen jetzt unerlässlich. Für mehr Informationen darüber, wie führende KI-Tools im Vergleich abschneiden, lesen Sie unseren <a href="/de/blog/chatgpt-vs-claude-vs-gemini-2026">Vergleich ChatGPT vs Claude vs Gemini</a> und unseren Leitfaden zu den <a href="/de/blog/best-ai-tools-for-developers-2026">besten KI-Tools für Entwickler</a>.</p>
