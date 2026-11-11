---
problem_id: <% tp.date.now("YYYYMMDDHHmm") %>
folder_path: <% tp.file.folder() %>
field: computer-science
topic: <% tp.file.cursor(1) %> 
source: leetcode
source_id: <% tp.file.cursor(2) %> 
difficulty: <% tp.file.cursor(3) %>
created: <% tp.date.now("YYYY-MM-DD") %>
---
# <% tp.file.title %>

## Problem Statement
> [!abstract] Problem
> 

## Intuition & Sketches


## Implementation
![[./scripts/<% tp.file.title %>.cpp]]