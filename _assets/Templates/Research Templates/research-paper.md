---
title: <% tp.system.prompt("Full Title") %>
author: [<% tp.system.prompt("Author Name (comma separation)") %>]
type: paper
year: <% tp.system.prompt("Year") %>
date_added: <% tp.date.now("YYYY-MM-DD") %>
topic: [<% tp.system.prompt("Topic (comma separation)") %>]
status: <% tp.system.prompt("Status (read, not, partly, paused, stopped)") %>
relevancy: <% tp.system.prompt("Relevancy (na, low, mid, high)") %>
direction: "[[../../Directions/structures-of-learning/structures-of-learning|structures-of-learning]]"

publish: false
slug:
date_published:
---